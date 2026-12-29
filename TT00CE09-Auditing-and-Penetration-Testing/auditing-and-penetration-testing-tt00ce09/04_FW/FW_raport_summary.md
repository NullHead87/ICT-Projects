# Firewall Audit Report — OPNsense

**Target:** OPNsense firewall (VMware VM, MAC 00:50:56:88:7C:14)  
**WAN IP:** 198.19.52.179 · **WAN subnet:** 198.19.52.0/24  
**Audit performed from:** Kali-WS 10.2.0.170 (Admin-net)  
**Date:** 2026-11-10, 16:36–17:22 EET (rescan; v1 preliminary run 2026-11-09)  
**Tools:** Nmap 7.99, hping3, tcpdump  
**Auditor:** Petra Korhonen AD4570  

---

## 1. Scope &amp; Methodology

### 1.1 In scope

- OPNsense firewall: all interfaces (10.1.0.1 WS-net, 10.2.0.1 Admin-net, 10.3.0.1 Servers-net, 10.4.0.1 DMZ, WAN 198.19.52.179)
- Inter-VLAN firewall rule behaviour from the Admin-net vantage point
- Servers-net (10.3.0.0/24), DMZ (10.4.0.0/24), WS-net (10.1.0.0/24) as reachable through the firewall

### 1.2 Out of scope

- Admin-net hosts (10.2.0.0/24)

### 1.3 Method


| Phase              | Technique                                       | Purpose                                    |
| ------------------ | ----------------------------------------------- | ------------------------------------------ |
| Discovery          | ARP sweep (own VLAN), ICMP sweep (other VLANs)  | Host inventory                             |
| Port scanning      | Full TCP SYN scan `-p-`, top-100 UDP            | Firewall service exposure                  |
| Firewall behaviour | ACK scan `-sA`                                  | Test stateful filtering                    |
| Segmentation       | Targeted SYN scans per VLAN                     | Inter-VLAN reachability                    |
| Evasion            | Fragmented slow scan `-f --max-rate 20`, hping3 | Filter robustness, drop vs reject          |
| Capture            | tcpdump during probing                          | Evidence of RST (reject) vs silence (drop) |


All scans run with `--reason` and `-oA` for evidence. Raw outputs in Appendix.

---

## 2. Network Overview


| VLAN        | Subnet         | Firewall interface | Discovered hosts                      |
| ----------- | -------------- | ------------------ | ------------------------------------- |
| WAN         | 198.19.52.0/24 | 198.19.52.179      | scanned; output not reviewed — see §7 |
| WS-net      | 10.1.0.0/24    | 10.1.0.1           | 10.1.0.100                            |
| Admin-net   | 10.2.0.0/24    | 10.2.0.1           | (out of scope)                        |
| Servers-net | 10.3.0.0/24    | 10.3.0.1           | 10.3.0.10 (DC01), 10.3.0.11 (WSUS)    |
| DMZ         | 10.4.0.0/24    | 10.4.0.1           | 10.4.0.10, 10.4.0.11                  |


**SRV01 (10.3.0.12) was not found in the rescan — host down or decommissioned.** All v1 findings referencing SRV01 are superseded.
WS-01 is not discovered. When checking, it has static IP, supposed to be DHCP.

ICMP discovery across VLANs returned replies within \~1 s (8/768 hosts up), confirming that the firewall permits cross-VLAN ICMP echo — host enumeration is possible from any VLAN.

---

## 3. Firewall Interface Exposure

**Gateway 10.2.0.1 (OPNsense, PTR: OPNsense.internal)** — full TCP scan of 65,535 ports:


| Port             | Protocol | State                  | Service            | Notes                              |
| ---------------- | -------- | ---------------------- | ------------------ | ---------------------------------- |
| 53               | TCP+UDP  | open                   | Unbound DNS 1.24.2 | version disclosed via dns-nsid     |
| 80               | TCP      | open                   | HTTP               | 301 redirect to HTTPS              |
| 443              | TCP      | open                   | HTTPS              | OPNsense web GUI, self-signed cert |
| 123              | UDP      | open                   | NTP                |                                    |
| 22               | TCP      | filtered               | —                  | SSH correctly not exposed          |
| other 65,532 TCP | TCP      | filtered (no-response) | —                  | default **drop** policy            |


**Other firewall interface IPs (10.1.0.1, 10.3.0.1, 10.4.0.1):** full scans show 53/80/443 open on each (identical to the gateway), all other ports filtered → the web GUI and DNS are exposed on **every** firewall interface, including Servers-net and DMZ (Finding F3).

**TLS configuration (443, ssl-enum-ciphers):** TLSv1.2 and TLSv1.3 only; all offered cipher suites are modern-grade (ECDHE/DHE key exchange, AES-GCM and ChaCha20-Poly1305, x25519 groups) — no SSLv3/TLS1.0/1.1, no CBC/RC4/3DES. Minor note: secp256r1 key-exchange group is weaker than the certificate key.

**TLS certificate (443):** self-signed, CN=OPNsense.internal, RSA 4096, valid 2026-08-12 → 2027-09-13. Security headers present: CSP, X-Frame-Options SAMEORIGIN, X-Content-Type-Options, HttpOnly + Secure cookies, SameSite=Lax. CSRF protection observed.

---

## 4. Segmentation Test Results (full-port scans, 65,535 TCP per host)

**Open ports per host (SYN scan from Admin-net):**


| Target                              | Open TCP ports (v2 rescan)                                                                | Notes                                                 |
| ----------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| 10.1.0.1 / 10.3.0.1 / 10.4.0.1 (FW) | 53, 80, 443                                                                               | DNS + GUI on every interface                          |
| 10.1.0.100 (WS-net)                 | 22 (OpenSSH 9.6p1, Ubuntu)                                                                | all other 65,534 ports **closed (RST)**, not filtered |
| 10.3.0.10 DC01                      | 53, 88, 135, 139, 389, 445, 464, 593, 636, 3268, 3269, 3389, 9389 + ephemeral 49666–49700 | full AD/DNS surface                                   |
| 10.3.0.11 WSUS                      | 80 (IIS 10.0), 135, 139, 445, 3389, 8530, 8531 + 49669, 60114                             | WSUS HTTP/HTTPS on 8530/8531                          |
| 10.4.0.10 DMZ                       | 22 (OpenSSH 8.0), 53 (BIND 9.11.36, RHEL 8)                                               | \~135 further ports rejected (admin-prohibited)       |
| 10.4.0.11 DMZ                       | 22 (OpenSSH 8.0), 80 (Apache 2.4.53), 443, 3306 (MySQL), 8080                             | all services fully reachable cross-VLAN               |


filt. = filtered (silent drop); rej. = admin-prohibited (reject rule); closed = host itself returned RST.

Key behavioural observations:

- **10.1.0.100** answers RST on 65,534 ports: traffic reaches the host unfiltered and the **host** closes the ports — the firewall is not interposing at all on WS-net hosts.
- **DC01 and WSUS** silently drop everything not listed — filtering there may be host firewall (Windows) or network; either way, the listed AD/WSUS ports are explicitly permitted end-to-end.
- **DMZ 10.4.0.10/10.4.0.11** return ICMP admin-prohibited on \~135 scattered ports while permitting the listed services.

hping3 confirmed SYN→445 on 10.3.0.10 answered with SYN-ACK (ttl 127, Windows), i.e. a complete TCP handshake path to the domain controller's SMB.

---

## 5. Firewall Behaviour Analysis

- **Statefulness:** ACK scan of gateway (ports 1–1024) = 100% filtered. Unsolicited ACK packets are dropped by the stateful firewall → default deny for non-established sessions.
- **Drop vs reject:** Servers-net and WS-net traffic is silently dropped (no-response) where filtered. DMZ traffic to 10.4.0.10/10.4.0.11 returns ICMP admin-prohibited on \~135 ports (reject rules). The inconsistent policy style is fingerprintable with nmap `--reason` and aids VLAN mapping by an attacker.
- **WS-net special case:** 10.1.0.100 returned RST (closed) for 65,534 ports rather than filtered — the firewall forwards WS-net-bound TCP to the host untouched, so only the host's own stack closes the ports.
- **Evasion resistance:** fragmented, padded, rate-limited SYN scan (-f, --data-length 16, --max-rate 20) produced identical open/filtered results as the normal scan → no fragment-based bypass.
- **hping3 evidence:** SYN/443 to gateway → SYN-ACK; SYN/445 to DC → SYN-ACK; ACK probes to 22 → no response.

---

## 6. Findings


| ID  | Severity     | Finding                                                                                                                                                                                                                                                                                                                                                | Evidence                                                                               | Recommendation                                                                                                               |
| --- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| F1  | **High**     | Admin-net → Servers-net segmentation failure: DC01 fully reachable on the entire AD surface (53, 88, 135, 139, 389, 445, 464, 593, 636, 3268, 3269, 3389, 9389 + ephemeral); WSUS on 80, 135, 139, 445, 3389, 8530/8531                                                                                                                                | 04\_full\_10\_3\_0\_10.xml, 04\_full\_10\_3\_0\_11.xml; hping SYN-ACK to 10.3.0.10:445 | Add deny rules Admin→Servers except explicitly required admin ports; block 445/3389 from user VLANs                          |
| F2  | **High**     | DMZ services reachable from Admin-net: 10.4.0.11 exposes Apache 2.4.53 (80/443), MySQL 3306, http-proxy 8080, SSH; 10.4.0.10 exposes SSH 8.0 and BIND 9.11.36                                                                                                                                                                                          | 04\_full\_10\_4\_0\_10.xml, 04\_full\_10\_4\_0\_11.xml                                 | Restrict DMZ access to required management protocols only; never expose 3306/8080 cross-VLAN                                 |
| F3  | **Medium**   | OPNsense web GUI (80/443) and DNS (53) answer on **every** firewall interface IP (10.1.0.1, 10.3.0.1, 10.4.0.1, 10.2.0.1), reachable cross-VLAN                                                                                                                                                                                                        | 04\_full\_10\_1\_0\_1.xml, 04\_full\_10\_3\_0\_1.xml, 04\_full\_10\_4\_0\_1.xml        | Restrict GUI access (System → Settings → Administration) to dedicated management interface/VLAN                              |
| F4  | **Medium**   | WS-net workstation 10.1.0.100 is fully reachable cross-VLAN: only SSH 22 open, but the remaining 65,534 ports are **closed by the host (RST)**, not filtered — the firewall forwards WS-net-bound TCP unmodified, so protection relies entirely on host hardening                                                                                      | 04\_full\_10\_1\_0\_100.xml                                                            | Add firewall rules limiting Admin/Server/DMZ → WS-net traffic to required ports; don't rely on host stack alone              |
| F5  | **Medium**   | Cross-VLAN ICMP permitted → host enumeration possible in seconds                                                                                                                                                                                                                                                                                       | 01\_discover.xml (8 hosts, /24 sweeps of 10.1/10.3/10.4)                               | Limit ICMP between VLANs to required types (e.g. echo to gateway only)                                                       |
| F6  | **Low**      | Self-signed TLS certificate on GUI                                                                                                                                                                                                                                                                                                                     | 02\_fw\_versions.xml ssl-cert                                                          | Replace with internal CA certificate                                                                                         |
| F7  | **Low**      | Version disclosure: Unbound 1.24.2 banner, `Server: OPNsense` header                                                                                                                                                                                                                                                                                   | dns-nsid, http-server-header                                                           | Disable DNS version reply / id.server; minimise banners                                                                      |
| F8  | **Info**     | Inconsistent drop vs reject policy between VLANs aids firewall fingerprinting                                                                                                                                                                                                                                                                          | --reason fields (no-response vs admin-prohibited)                                      | Standardise on silent drop for inter-VLAN denies                                                                             |
| F9  | **Medium**   | HTTP DoS (Slowloris, CVE-2007-6750) assessed **likely vulnerable** on the OPNsense GUI (80/443) on every interface — partial HTTP requests tie up connection slots                                                                                                                                                                                     | 02\_fw\_tcp\_all.xml http-slowloris-check                                              | Tune web server timeouts (System → Settings → Administration, advanced); consider GUI access restrictions (F3) as mitigation |
| F10 | **Low**      | Version-based CVE matches on exposed services (vulners NSE): OpenSSH 8.0 on DMZ hosts incl. CVE-2023-38408 (CVSS 9.8, agent-forwarding RCE — pre-auth surface limited), CVE-2026-123158 (8.1) and others; BIND 9.11.36, Apache 2.4.53, Unbound 1.24.2 lists. Many entries are version-string matches and likely false positives — verify before acting | 05\_vuln\_10\_4\_0\_10.xml, 05\_vuln\_10\_4\_0\_11.xml, 05\_vuln\_10\_2\_0\_1.xml      | Patch DMZ hosts (OpenSSH 8.0 is EOL-era for RHEL 8 backports — confirm patch level); treat vulners output as triage only     |
| P1  | **Positive** | Default-deny stateful filtering confirmed on all tested interfaces                                                                                                                                                                                                                                                                                     | 03\_ack\_gw.xml, 03\_ack\_fw\_ifaces.xml                                               | Maintain                                                                                                                     |
| P2  | **Positive** | SSH (22) not exposed on any firewall interface                                                                                                                                                                                                                                                                                                         | 02\_fw\_tcp\_all.xml                                                                   | Maintain                                                                                                                     |
| P3  | **Positive** | No evasion via fragmentation; GUI hardened with CSP, CSRF, HttpOnly cookies                                                                                                                                                                                                                                                                            | 05\_frag\_gw.xml, 02\_fw\_versions.xml                                                 | Maintain                                                                                                                     |
| P4  | **Positive** | GUI TLS limited to TLSv1.2 + TLSv1.3 with only modern cipher suites (ECDHE/DHE, AES-GCM, ChaCha20-Poly1305); no legacy/weak ciphers                                                                                                                                                                                                                    | ssl-enum-ciphers (02\_fw\_versions.xml)                                                | Maintain; optionally drop the secp256r1 kex group                                                                            |


---

## 7. Gaps &amp; Limitations

1. The v2 WAN-side scan of the firewall's own WAN IP (198.19.52.179) was executed, but its output was not retained/uploaded — results could not be reviewed for this report. TODO: rerun `nmap -sS -Pn -p- --reason 198.19.52.179` and, ideally, repeat from an external vantage point.
2. Admin-net hosts out of scope → Admin-net hosts beyond the gateway were not port-scanned.
3. Only the Admin-net vantage point was tested; rules may differ per source VLAN.
4. UDP coverage limited to the gateway.
5. PTR hostnames did not resolve for any scanned host — host naming in this report is inferred from roles, not DNS.
6. vulners NSE output is version-string matching; many CVE entries (especially the 2026 series) are probable false positives and were not individually verified.

---

## 8. Appendix — Raw Evidence

**v2 rescan (2026-11-10, fw\_audit\_v2\_20261110\_163632):**

- 00\_local\_position.txt — auditor position (10.2.0.170/24, GW 10.2.0.1)
- 00\_summary.txt — run log with timestamps (16:36–17:22)
- 01\_discover.xml — host discovery, 10.1/10.3/10.4 (/24 each), 8 hosts up
- 02\_fw\_tcp\_all.xml / 02\_fw\_udp.xml / 02\_fw\_versions.xml — gateway 10.2.0.1 port, UDP, version + TLS cipher + vuln checks
- 04\_full\_10\_1\_0\_1 / 04\_full\_10\_1\_0\_100 / 04\_full\_10\_3\_0\_1 / 04\_full\_10\_3\_0\_10 / 04\_full\_10\_3\_0\_11 / 04\_full\_10\_4\_0\_1 / 04\_full\_10\_4\_0\_10 / 04\_full\_10\_4\_0\_11 (.xml) — full 65,535-port SYN scans per live host
- 05\_vuln\_10\_1\_0\_1 / 05\_vuln\_10\_1\_0\_100 / 05\_vuln\_10\_2\_0\_1 / 05\_vuln\_10\_3\_0\_1 / 05\_vuln\_10\_3\_0\_10 / 05\_vuln\_10\_3\_0\_11 / 05\_vuln\_10\_4\_0\_1 / 05\_vuln\_10\_4\_0\_10 / 05\_vuln\_10\_4\_0\_11 (.xml) — service/version/vulners scans on confirmed-open hosts

**v1 preliminary run (2026-11-09) — superseded where v2 differs:**

- 01\_discover\_admin.xml / 01\_discover\_other.xml, 02\_fw\_tcp\_all.xml / 02\_fw\_udp.xml / 02\_fw\_versions.xml, 03\_ack\_gw.xml / 03\_ack\_fw\_ifaces.xml / 03\_ack\_wan.xml, 04\_syn\_servers.xml / 04\_syn\_dmz.xml / 04\_syn\_wsnet.xml, 05\_frag\_gw.xml / 05\_hping\_gw.txt / 05\_tcpdump\_gw.txt
