# NS1 Audit Report — 10.4.0.10 (DMZ)

**System:** NS1 — DNS name server (DMZ)
**IP address:** 10.4.0.10
**Operating system:** Rocky Linux 8.6 (Green Obsidian) — confirmed on host
**Auditor:** Yonis Mukhtar Abdullahi (AG3377)
**Dates:** 26 October 2026; host-level review 18 November 2026
**Tools used:** nmap (incl. NSE vulnerability scripts), dig; authenticated host-level review via console (os-release, sshd_config, login.defs, ss, systemctl, firewall-cmd, dnf, rpm, ping/curl egress test), plus a Lynis system audit for supporting evidence

Scanner results were treated as supporting evidence and, where possible, validated before being recorded as findings (for example, the zone name was confirmed from the server before testing the zone transfer). The external assessment was complemented with an authenticated host-level review performed on the console.

---

## Evidence collected (stored in scans/ and screenshots/)

- [NS1_10.4.0.10_nmap.txt](scans/NS1_10.4.0.10_nmap.txt)
- [NS1_10.4.0.10_nmap_udp.txt](scans/NS1_10.4.0.10_nmap_udp.txt)
- [NS1_10.4.0.10_dig_version.txt](scans/NS1_10.4.0.10_dig_version.txt)
- [NS1_10.4.0.10_dig_hostname.txt](scans/NS1_10.4.0.10_dig_hostname.txt)
- [NS1_10.4.0.10_axfr.txt](scans/NS1_10.4.0.10_axfr.txt)
- [NS1_10.4.0.10_dig_refused.txt](scans/NS1_10.4.0.10_dig_refused.txt)
- [NS1_10.4.0.10_nmap_vuln.txt](scans/NS1_10.4.0.10_nmap_vuln.txt)
- [NS1_10.4.0.10_os-release.png](screenshots/NS1_10.4.0.10_os-release.png)
- [NS1_10.4.0.10_sshd_config.png](screenshots/NS1_10.4.0.10_sshd_config.png)
- [NS1_10.4.0.10_login_defs.png](screenshots/NS1_10.4.0.10_login_defs.png)
- [NS1_10.4.0.10_uid0.png](screenshots/NS1_10.4.0.10_uid0.png)
- [NS1_10.4.0.10_file_perms.png](screenshots/NS1_10.4.0.10_file_perms.png)
- [NS1_10.4.0.10_ss_ports.png](screenshots/NS1_10.4.0.10_ss_ports.png)
- [NS1_10.4.0.10_services.png](screenshots/NS1_10.4.0.10_services.png)
- [NS1_10.4.0.10_rpm_bind.png](screenshots/NS1_10.4.0.10_rpm_bind.png)
- [NS1_10.4.0.10_dnf_updates.png](screenshots/NS1_10.4.0.10_dnf_updates.png)
- [NS1_10.4.0.10_dnf_count.png](screenshots/NS1_10.4.0.10_dnf_count.png)
- [NS1_10.4.0.10_firewall.png](screenshots/NS1_10.4.0.10_firewall.png)
- [NS1_10.4.0.10_auditd.png](screenshots/NS1_10.4.0.10_auditd.png)
- [NS1_10.4.0.10_ping_egress.png](screenshots/NS1_10.4.0.10_ping_egress.png)
- [NS1_10.4.0.10_curl_egress.png](screenshots/NS1_10.4.0.10_curl_egress.png)
- [NS1_10.4.0.10_lynis.png](screenshots/NS1_10.4.0.10_lynis.png)

---

## Findings

### 1. DNS zone transfer (AXFR) allowed to any client
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Network Security (Network Services and Protocols); Endpoint and System Hardening (DNS configuration)
- **Affected system:** NS1 (10.4.0.10), BIND DNS service, zone group1.kyberaudit.vle.fi
- **Observation:** An external, unauthorised client was able to pull the full zone (AXFR). The zone name was first confirmed from the server (hostname.bind), then the transfer of group1.kyberaudit.vle.fi succeeded (SOA, NS and A records, admin contact labranet.jamk.fi). Transfers of other zone names failed, confirming the test used the correct zone.
- **Evidence:** [NS1_10.4.0.10_axfr.txt](scans/NS1_10.4.0.10_axfr.txt); [NS1_10.4.0.10_dig_hostname.txt](scans/NS1_10.4.0.10_dig_hostname.txt)
- **Risk and impact:** Zone transfer should be limited to trusted secondary name servers. Open to anyone, it lets an attacker map all host names and IPs in one request.
- **Recommendation:** Restrict transfers in BIND, e.g. `allow-transfer { <secondary NS IP>; };`, or `allow-transfer { none; };` if there is no secondary.

### 2. Version and hostname information disclosure
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Endpoint and System Hardening; Policies and Systems (Configuration Baseline)
- **Affected system:** NS1 (10.4.0.10), BIND DNS service
- **Observation:** CHAOS-class queries revealed internal details: `version.bind` returned the exact version "9.11.36-RedHat-9.11.36-3.el8" and `hostname.bind` returned "ns1.group1.kyberaudit.vle.fi". The Lynis host audit independently flagged the same issue (warning NAME-4210, "Found BIND version in banner"), corroborating this finding.
- **Evidence:** [NS1_10.4.0.10_dig_version.txt](scans/NS1_10.4.0.10_dig_version.txt); [NS1_10.4.0.10_dig_hostname.txt](scans/NS1_10.4.0.10_dig_hostname.txt); [NS1_10.4.0.10_lynis.png](screenshots/NS1_10.4.0.10_lynis.png)
- **Risk and impact:** Exact version information helps an attacker pick matching exploits, and the host name aids mapping.
- **Recommendation:** Suppress these in BIND, e.g. `version "not available";` and `hostname none;`.

### 3. System not kept up to date (missing security updates)
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Endpoint and System Hardening; Policies and Systems (patch management / configuration baseline)
- **Affected system:** NS1 (10.4.0.10), Rocky Linux 8.6
- **Observation:** `dnf check-update` listed roughly 557 packages with available updates. Security-relevant packages are behind: BIND is installed as `bind-9.11.36-3.el8` while `9.11.36-18.el8_10` is available, and OpenSSL `1.1.1k-18.el8_10` is pending. (This also resolves the earlier "BIND patch level" validation item: the host is not current.)
- **Evidence:** [NS1_10.4.0.10_dnf_count.png](screenshots/NS1_10.4.0.10_dnf_count.png); [NS1_10.4.0.10_dnf_updates.png](screenshots/NS1_10.4.0.10_dnf_updates.png); [NS1_10.4.0.10_rpm_bind.png](screenshots/NS1_10.4.0.10_rpm_bind.png)
- **Risk and impact:** Unpatched packages leave the host exposed to known, already-fixed vulnerabilities, including in the internet-facing BIND and OpenSSL components.
- **Recommendation:** Apply pending updates (`dnf update`) and establish a regular patching routine.

### 4. Weak OS password policy
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Identity and Access Management (password policies)
- **Affected system:** NS1 (10.4.0.10)
- **Observation:** `/etc/login.defs` shows `PASS_MAX_DAYS 99999` (passwords effectively never expire) and `PASS_MIN_LEN 5` (minimum length only 5).
- **Evidence:** [NS1_10.4.0.10_login_defs.png](screenshots/NS1_10.4.0.10_login_defs.png)
- **Risk and impact:** Passwords that never expire and may be as short as 5 characters weaken resistance to credential compromise.
- **Recommendation:** Set a reasonable maximum age (e.g. 90–365 days) and enforce a stronger minimum length/complexity (PAM pwquality, min length 8+).

### 5. Direct root login over SSH permitted
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Identity and Access Management; Endpoint and System Hardening (SSH configuration)
- **Affected system:** NS1 (10.4.0.10), OpenSSH
- **Observation:** `sshd_config` has `PermitRootLogin yes`. The risk is reduced because `PasswordAuthentication no` means root can only log in with a key, but direct root login is still enabled.
- **Evidence:** [NS1_10.4.0.10_sshd_config.png](screenshots/NS1_10.4.0.10_sshd_config.png)
- **Risk and impact:** Allowing direct root login removes individual accountability and widens the impact if a key is compromised.
- **Recommendation:** Set `PermitRootLogin prohibit-password` (or `no`), and administer via a named account with sudo.

### 6. Unrestricted outbound internet access from a DMZ host
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Network Security (segmentation / egress filtering)
- **Affected system:** NS1 (10.4.0.10)
- **Observation:** From the host, `ping 8.8.8.8` succeeded (0% loss) and `curl -I https://www.google.com` returned `HTTP/2 200`, showing that the server has unrestricted outbound access to the internet (both ICMP and HTTPS). A transient DNS lookup error during testing was caused by a mistyped command; the corrected command resolved and connected normally.
- **Evidence:** [NS1_10.4.0.10_ping_egress.png](screenshots/NS1_10.4.0.10_ping_egress.png); [NS1_10.4.0.10_curl_egress.png](screenshots/NS1_10.4.0.10_curl_egress.png)
- **Risk and impact:** A DMZ server should generally have tightly restricted outbound access. Unrestricted egress lets a compromised host download additional tooling and exfiltrate data to the internet.
- **Recommendation:** Restrict outbound traffic to only what the server needs (e.g. specific update/repository hosts) via the perimeter firewall. (The same observation applies to WWW — see that report — so this should be addressed for the DMZ segment as a whole.)

---

## Controls found to be compliant (positive observations)

- **Compliance status:** Yes (compliant) — **Not an open resolver:** Queries returned "recursion requested but not available", so the server cannot be abused for DNS amplification (DDoS). (Evidence: dig outputs)
- **Compliance status:** Yes (compliant) — **Arbitrary queries refused:** Reverse (PTR) and ANY queries were answered REFUSED. (Evidence: [NS1_10.4.0.10_dig_refused.txt](scans/NS1_10.4.0.10_dig_refused.txt))
- **Compliance status:** Yes (compliant) — **No known vulnerabilities on exposed ports:** nmap `--script=vuln` on ports 22 and 53 reported no known vulnerabilities. (Evidence: [NS1_10.4.0.10_nmap_vuln.txt](scans/NS1_10.4.0.10_nmap_vuln.txt))
- **Compliance status:** Yes (compliant) — **SSH password authentication disabled:** `PasswordAuthentication no`, so SSH is not exposed to password brute-forcing. (Evidence: [NS1_10.4.0.10_sshd_config.png](screenshots/NS1_10.4.0.10_sshd_config.png))
- **Compliance status:** Yes (compliant) — **Small, appropriate attack surface:** only DNS (53) and SSH (22) are exposed to the network; rndc (953), chrony (323) and other services listen on localhost only. Running services are minimal and appropriate for a DNS server. (Evidence: [NS1_10.4.0.10_ss_ports.png](screenshots/NS1_10.4.0.10_ss_ports.png); [NS1_10.4.0.10_services.png](screenshots/NS1_10.4.0.10_services.png))
- **Compliance status:** Yes (compliant) — **Host firewall active:** firewalld is active on interface ens192 and permits only dns and ssh. (Evidence: [NS1_10.4.0.10_firewall.png](screenshots/NS1_10.4.0.10_firewall.png))
- **Compliance status:** Yes (compliant) — **Only one UID-0 account:** only `root` has UID 0. (Evidence: [NS1_10.4.0.10_uid0.png](screenshots/NS1_10.4.0.10_uid0.png))
- **Compliance status:** Yes (compliant) — **Correct permissions on credential files:** `/etc/passwd` is 644 and `/etc/shadow` is 000 (root-only). (Evidence: [NS1_10.4.0.10_file_perms.png](screenshots/NS1_10.4.0.10_file_perms.png))
- **Compliance status:** Yes (compliant) — **Audit logging enabled:** auditd is active (running) and enabled at boot. (Evidence: [NS1_10.4.0.10_auditd.png](screenshots/NS1_10.4.0.10_auditd.png))

---

## Summary

NS1 is a BIND DNS server on Rocky Linux 8.6. The DNS service itself is tightly configured (not an open resolver, refuses arbitrary queries, minimal attack surface, no known vulnerabilities on the exposed ports), and the host has several good controls (SSH password login disabled, host firewall active, audit logging on, only one root account, correct credential-file permissions). The main weaknesses are: DNS zone transfer open to any client; version and hostname disclosure; the host is significantly behind on security updates (including BIND and OpenSSL); a weak OS password policy; direct root login permitted over SSH; and unrestricted outbound internet access from the DMZ host. The two earlier "to validate" items (BIND patch level and SSH configuration) have now been assessed via the host-level review. A Lynis system audit gave a supporting hardening index of 67/100, with two warnings: the BIND version banner (corroborating finding 2) and only one responsive nameserver (minor); its hardening suggestions were treated as supporting advice, not as findings in themselves.

**Non-compliant findings: 6 · Items to validate: 0 · Compliant controls: 9**
