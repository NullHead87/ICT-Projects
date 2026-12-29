#!/usr/bin/env bash
# ============================================================
# OPNsense Firewall Audit - WAN interface scan (198.19.52.179)
# Run from Kali-WS:  sudo ./wan_audit.sh
# Output:            ./wan_audit_<timestamp>/
#
# Scope guard:
#  - ONLY the firewall's own WAN IP is scanned. Other hosts in
#    198.19.52.0/24 belong to other students' labs - NEVER scanned.
#  - Run from Admin-net, this tests the WAN interface with an
#    internal source (hairpin path). True WAN ingress can only be
#    verified from an EXTERNAL vantage point - noted as limitation.
# ============================================================
set -u

WAN_FW="198.19.52.179"     # firewall's own WAN IP - the ONLY target

TS=$(date +%Y%m%d_%H%M%S)
OUT="wan_audit_${TS}"
mkdir -p "${OUT}"
LOG="${OUT}/00_summary.txt"
log()   { echo "[$(date +%H:%M:%S)] $*" | tee -a "${LOG}"; }
banner(){ echo "" | tee -a "${LOG}"; echo "==== $* ====" | tee -a "${LOG}"; }

[ "$(id -u)" -eq 0 ] || { echo "Run as root: sudo $0" >&2; exit 1; }

# ---- hard scope guard: abort if anything else would be scanned ----
[ "${WAN_FW}" = "198.19.52.179" ] || { echo "Refusing: unexpected target" >&2; exit 1; }

banner "0. Local position"
{ ip a; ip route; } > "${OUT}/00_local_position.txt" 2>&1
log "Vantage: $(ip -4 addr show ppp0 | grep -o 'inet [0-9./]*' | head -1), GW: $(ip route | awk '/default/{print $3}')"

banner "1. WAN IP full TCP scan (all 65,535 ports)"
nmap -sS -Pn -p- --reason -T4 "${WAN_FW}" -oA "${OUT}/01_wan_tcp_all" >/dev/null
log "Full TCP scan done"

banner "2. UDP scan (top 200)"
nmap -sU --top-ports 200 --reason "${WAN_FW}" -oA "${OUT}/02_wan_udp" >/dev/null
log "UDP scan done"

banner "3. Service versions + scripts on open ports"
# scan only confirmed-open ports to keep the vuln phase accurate
OPEN=$(grep -oE '^[0-9]+/open//tcp' "${OUT}/01_wan_tcp_all.gnmap" 2>/dev/null | cut -d/ -f1 | paste -sd, -)
if [ -n "${OPEN}" ]; then
  nmap -sV -sC --script ssl-enum-ciphers,vuln,firewall-bypass \
       -p "${OPEN}" --reason "${WAN_FW}" -oA "${OUT}/03_wan_versions" >/dev/null
  log "Version/vuln scan done on open ports: ${OPEN}"
else
  log "No open TCP ports found - skipping version/vuln scan"
fi

banner "4. Statefulness (ACK scan, ports 1-1024 + common)"
nmap -sA -p 1-1024 --reason "${WAN_FW}" -oA "${OUT}/04_wan_ack" >/dev/null
log "ACK scan done"

banner "5. ICMP / reachability behaviour"
nmap -PE -PP -PM -sn --reason "${WAN_FW}" -oA "${OUT}/05_wan_icmp" >/dev/null
ping -c 3 -W 1 "${WAN_FW}" > "${OUT}/05_ping.txt" 2>&1
log "ICMP probes done"

banner "6. Packet-level drop-vs-reject evidence"
timeout 90 tcpdump -i ppp0 -n -c 200 icmp or "tcp[13]&0x4!=0" \
  > "${OUT}/06_tcpdrop.txt" 2>&1 &
CAP_PID=$!
sleep 1
for P in 22 80 443 3389 8080; do
  hping3 -S -p "${P}" -c 2 "${WAN_FW}" >> "${OUT}/06_hping.txt" 2>&1
done
kill ${CAP_PID} 2>/dev/null
log "hping3 + tcpdump done"

banner "SUMMARY"
{
  echo "--- WAN ${WAN_FW} open TCP ports ---"
  grep -E "^[0-9]+/tcp.*open" "${OUT}"/01_wan_tcp_all.nmap 2>/dev/null || echo "(none)"
  echo "--- WAN open UDP ports ---"
  grep -E "^[0-9]+/udp.*open" "${OUT}"/02_wan_udp.nmap 2>/dev/null || echo "(none)"
  echo "--- Ping ---"
  tail -2 "${OUT}/05_ping.txt" 2>/dev/null
} | tee -a "${LOG}"

echo ""
echo "Done. Evidence: ${OUT}/"
echo "Full summary: ${LOG}"
