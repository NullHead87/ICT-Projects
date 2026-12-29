#!/usr/bin/env bash
# ============================================================
# OPNsense Firewall Audit - scan script
# Run from Kali-WS:  sudo ./fw_audit.sh
# Output: ./fw_audit_v2_<timestamp>/
#
# script does:
#  - WAN scan now targets the firewall's OWN WAN IP (198.19.52.179),
#    not the upstream router; other external hosts are out of scope
#  - no sweep of own VLAN (Admin-net is out of scope)
#  - full -p- port scans on every live internal host (not just 5 ports)
#  - PTR hostname resolution for discovered hosts
#  - robust live-target list (no gnmap parsing)
#  - UDP + TLS-cipher checks on key hosts
#  - per-VLAN drop-vs-reject capture and traceroutes
# ============================================================
set -u

# ---------------- CONFIG ----------------
WAN_FW="198.19.52.179"                 # firewall's own WAN IP
GW="10.2.0.1"                          # verified: default via 10.2.0.1
FW_IFACES="10.1.0.1 10.3.0.1 10.4.0.1" # firewall's other interface IPs
SERVERS_NET="10.3.0.0/24"
DMZ_NET="10.4.0.0/24"
WS_NET="10.1.0.0/24"
VULN_PORTS="21,22,23,25,53,80,110,111,135,139,443,445,1433,3306,3389,5432,5900,8080,8443"
# -----------------------------------------

TS=$(date +%Y%m%d_%H%M%S)
OUT="fw_audit_v2_${TS}"
mkdir -p "${OUT}"
LOG="${OUT}/00_summary.txt"
log()   { echo "[$(date +%H:%M:%S)] $*" | tee -a "${LOG}"; }
banner(){ echo "" | tee -a "${LOG}"; echo "==== $* ====" | tee -a "${LOG}"; }

[ "$(id -u)" -eq 0 ] || { echo "Run as root: sudo $0" >&2; exit 1; }

banner "0. Local position"
{ ip a; ip route; } > "${OUT}/00_local_position.txt" 2>&1

banner "1. Discovery (other VLANs only - own VLAN out of scope)"
nmap -sn "${WS_NET}" "${SERVERS_NET}" "${DMZ_NET}" -oA "${OUT}/01_discover" >/dev/null
# Build live-target list directly from nmap output
LIVE=$(grep -h "Nmap scan report" "${OUT}/01_discover.nmap" | awk '{print $5}' | grep -v '\.0$\|\.255$')
log "Live internal targets: ${LIVE:-none}"
# Hostnames via the firewall's own Unbound (PTR) - identifies host roles
: > "${OUT}/01_hostnames.txt"
for H in ${LIVE}; do host "${H}" 10.2.0.1 >> "${OUT}/01_hostnames.txt" 2>&1; done

banner "2. Firewall gateway (full TCP + UDP)"
nmap -p- -sS -T4 --open --reason "${GW}" -oA "${OUT}/02_fw_tcp_all" >/dev/null
nmap -sU --top-ports 200 --reason "${GW}" -oA "${OUT}/02_fw_udp" >/dev/null
nmap -sV -sC --script ssl-enum-ciphers --reason "${GW}" -oA "${OUT}/02_fw_versions" >/dev/null
log "Gateway scan done (ssl-enum-ciphers for GUI TLS finding)"

banner "3. ACK scans (stateful behaviour, incl. firewall's own WAN IP)"
nmap -sA -p 1-1024 --reason "${GW}" -oA "${OUT}/03_ack_gw" >/dev/null
nmap -sA -p 22,80,443,8080 --reason ${FW_IFACES} -oA "${OUT}/03_ack_fw_ifaces" >/dev/null
# NOTE: tests hairpin/internal-source handling of the WAN interface only -
# true WAN ingress rules can only be verified from an external vantage point.
nmap -sA -p 22,80,443,3389,8080 --reason "${WAN_FW}" -oA "${OUT}/03_ack_wan_fw" >/dev/null
nmap -sS -Pn -p- --reason "${WAN_FW}" -oA "${OUT}/03_syn_wan_fw" >/dev/null
log "WAN interface scans done (${WAN_FW})"

banner "4. Full segmentation scans (every live host, every port)"
for H in ${LIVE}; do
  nmap -sS -Pn -p- --open --reason -T4 "${H}" -oA "${OUT}/04_full_${H//./_}" >/dev/null
  log "Full TCP scan done: ${H}"
done

banner "5. UDP + versions/vulns on all confirmed-open hosts"
for H in ${LIVE} ${GW}; do
  nmap -sU --top-ports 50 --reason "${H}" -oA "${OUT}/05_udp_${H//./_}" >/dev/null
  nmap -sV --script vuln,firewall-bypass -Pn --reason "${H}" \
    -oA "${OUT}/05_vuln_${H//./_}" >/dev/null
  log "UDP+vuln done: ${H}"
done

banner "6. Evasion & drop-vs-reject evidence"
timeout 90 tcpdump -i eth0 -n -c 200 icmp or "tcp[13]&0x4!=0" \
  > "${OUT}/06_tcpdrop_reject.txt" 2>&1 &
CAP_PID=$!
sleep 1
for T in "${GW}" 10.3.0.10 10.4.0.10 10.4.0.11; do
  for P in 22 80 443 445 3389; do
    hping3 -S -p "${P}" -c 2 "${T}" >> "${OUT}/06_hping.txt" 2>&1
  done
done
nmap -sS -f --data-length 16 --max-rate 20 -p 22,80,443,8080 "${GW}" \
  -oA "${OUT}/06_frag_gw" >/dev/null
for T in 10.3.0.10 10.4.0.10 10.4.0.11 10.1.0.10; do
  traceroute -T -p 443 -m 5 "${T}" >> "${OUT}/06_traceroute.txt" 2>&1
done
kill ${CAP_PID} 2>/dev/null
log "Evasion + traceroute done"

banner "SUMMARY"
{
  echo "--- Gateway open ports ---"
  grep -E "^[0-9]+/(tcp|udp).*open" "${OUT}"/02_fw_*.nmap 2>/dev/null
  echo "--- Open ports per internal host (segmentation findings) ---"
  grep -E "^[0-9]+/tcp.*open" "${OUT}"/04_full_*.nmap 2>/dev/null
  echo "--- Hostnames ---"
  grep -v "NXDOMAIN" "${OUT}/01_hostnames.txt" 2>/dev/null
} | tee -a "${LOG}"

echo ""
echo "Done. Evidence: ${OUT}/"
echo "Full summary: ${LOG}"
