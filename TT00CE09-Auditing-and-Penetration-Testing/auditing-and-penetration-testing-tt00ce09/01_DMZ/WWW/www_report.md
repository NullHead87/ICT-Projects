# WWW Audit Report — 10.4.0.11 (DMZ)

**System:** WWW — WordPress web server (DMZ)
**IP address:** 10.4.0.11
**Operating system:** Rocky Linux 8.5 (Green Obsidian) — confirmed on host
**Auditor:** Yonis Mukhtar Abdullahi (AG3377)
**Dates:** 22–24 October 2026; authenticated host-level review 18 November 2026
**Tools used:** nmap (incl. NSE vulnerability scripts), Nikto, sslscan, curl, wpscan; authenticated host-level review via console (os-release, docker, ss, sshd_config, login.defs, firewall-cmd, dnf, rpm, auditd) plus a Lynis system audit for supporting evidence.

Scanner results were treated as supporting evidence and, where possible, validated (for example with curl and browser checks) before being recorded as findings. The external assessment was complemented with an authenticated host-level review performed on the console. **Architecture note:** the WordPress stack runs in Docker containers on the host — an OWASP ModSecurity (Core Rule Set) reverse proxy on ports 80/443, a `custom/wordpress` application container published on port 8080, and a `mysql:5.7` database container published on port 3306.

---

## Evidence collected (stored in scans/ and screenshots/)

- [WWW_10.4.0.11_nmap_2026-10-22.txt](scans/WWW_10.4.0.11_nmap_2026-10-22.txt)
- [WWW_10.4.0.11_nikto_2026-10-22.txt](scans/WWW_10.4.0.11_nikto_2026-10-22.txt)
- [WWW_10.4.0.11_sslscan_2026-10-22.txt](scans/WWW_10.4.0.11_sslscan_2026-10-22.txt)
- [WWW_10.4.0.11_headers_2026-10-22.txt](scans/WWW_10.4.0.11_headers_2026-10-22.txt)
- [WWW_10.4.0.11_wpscan_2026-10-23.txt](scans/WWW_10.4.0.11_wpscan_2026-10-23.txt)
- [WWW_10.4.0.11_8080_headers_2026-10-23.txt](scans/WWW_10.4.0.11_8080_headers_2026-10-23.txt)
- [WWW_10.4.0.11_wpscan_users_2026-10-24.txt](scans/WWW_10.4.0.11_wpscan_users_2026-10-24.txt)
- [WWW_10.4.0.11_nmap_vuln.txt](scans/WWW_10.4.0.11_nmap_vuln.txt)
- [WWW_10.4.0.11_jmx-console_curl.txt](scans/WWW_10.4.0.11_jmx-console_curl.txt)
- [WWW_10.4.0.11_registration_2026-10-24.png](screenshots/WWW_10.4.0.11_registration_2026-10-24.png)
- [WWW_10.4.0.11_curl_osrelease.png](screenshots/WWW_10.4.0.11_curl_osrelease.png)
- [WWW_10.4.0.11_ping_egress.png](screenshots/WWW_10.4.0.11_ping_egress.png)
- [WWW_10.4.0.11_ss_ports.png](screenshots/WWW_10.4.0.11_ss_ports.png)
- [WWW_10.4.0.11_docker_ps.png](screenshots/WWW_10.4.0.11_docker_ps.png)
- [WWW_10.4.0.11_uid0.png](screenshots/WWW_10.4.0.11_uid0.png)
- [WWW_10.4.0.11_login_defs.png](screenshots/WWW_10.4.0.11_login_defs.png)
- [WWW_10.4.0.11_perms_ssh_firewall.png](screenshots/WWW_10.4.0.11_perms_ssh_firewall.png)
- [WWW_10.4.0.11_dnf_count.png](screenshots/WWW_10.4.0.11_dnf_count.png)
- [WWW_10.4.0.11_openssl_auditd.png](screenshots/WWW_10.4.0.11_openssl_auditd.png)
- [WWW_10.4.0.11_lynis_hardening.png](screenshots/WWW_10.4.0.11_lynis_hardening.png)
- [WWW_10.4.0.11_lynis_warnings.png](screenshots/WWW_10.4.0.11_lynis_warnings.png)
- [WWW_10.4.0.11_lynis_suggestions.png](screenshots/WWW_10.4.0.11_lynis_suggestions.png)

---

## Findings (external assessment)

### 1. Database service (MySQL) exposed on the network
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Network Security (Network Services and Protocols); Endpoint and System Hardening (Databases)
- **Affected system:** WWW (10.4.0.11), MySQL on port 3306
- **Observation:** nmap found port 3306 (MySQL 5.7.38) open and reachable over the network. The host-level review confirmed this: a `mysql:5.7` container publishes the database on `0.0.0.0:3306` (all interfaces), and MySQL 5.7 is itself end of life (support ended October 2023). The database is reachable even though the host firewall permits only `ssh` — see host finding 17 (Docker bypasses firewalld).
- **Evidence:** [WWW_10.4.0.11_nmap_2026-10-22.txt](scans/WWW_10.4.0.11_nmap_2026-10-22.txt); [WWW_10.4.0.11_ss_ports.png](screenshots/WWW_10.4.0.11_ss_ports.png); [WWW_10.4.0.11_docker_ps.png](screenshots/WWW_10.4.0.11_docker_ps.png)
- **Risk and impact:** A directly reachable database greatly increases the attack surface; an attacker could connect to and attack it directly. An end-of-life database version no longer receives security fixes.
- **Recommendation:** Bind MySQL to localhost (publish the container on `127.0.0.1:3306` only) or block port 3306 at the firewall, and upgrade to a supported MySQL/MariaDB version.

### 2. End-of-life PHP version (7.4.30)
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Endpoint and System Hardening; Policies and Systems (Configuration Baseline)
- **Affected system:** WWW (10.4.0.11)
- **Observation:** The server runs PHP 7.4.30, which is end of life and no longer receives security updates.
- **Evidence:** [WWW_10.4.0.11_nikto_2026-10-22.txt](scans/WWW_10.4.0.11_nikto_2026-10-22.txt); [WWW_10.4.0.11_headers_2026-10-22.txt](scans/WWW_10.4.0.11_headers_2026-10-22.txt)
- **Risk and impact:** Vulnerabilities in end-of-life software are never patched, leaving the server permanently exposed.
- **Recommendation:** Upgrade to a supported PHP version (8.x).

### 3. Outdated Apache version (2.4.53)
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Endpoint and System Hardening
- **Affected system:** WWW (10.4.0.11)
- **Observation:** The Server header shows Apache 2.4.53; the current version is at least 2.4.66.
- **Evidence:** [WWW_10.4.0.11_nikto_2026-10-22.txt](scans/WWW_10.4.0.11_nikto_2026-10-22.txt); [WWW_10.4.0.11_headers_2026-10-22.txt](scans/WWW_10.4.0.11_headers_2026-10-22.txt)
- **Risk and impact:** An outdated web server may contain known, unpatched vulnerabilities.
- **Recommendation:** Update Apache to the latest stable version.

### 4. Insecure WordPress core version (6.0)
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Web Application Security; Endpoint and System Hardening
- **Affected system:** WWW (10.4.0.11), WordPress
- **Observation:** wpscan identified WordPress 6.0 (released 24 May 2022) and flagged it as insecure.
- **Evidence:** [WWW_10.4.0.11_wpscan_2026-10-23.txt](scans/WWW_10.4.0.11_wpscan_2026-10-23.txt)
- **Risk and impact:** An outdated core contains known, unpatched vulnerabilities.
- **Recommendation:** Update WordPress to the current supported version.

### 5. Outdated theme (Twenty Twenty-Two, version 1.2)
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Endpoint and System Hardening
- **Affected system:** WWW (10.4.0.11), WordPress theme
- **Observation:** The active theme twentytwentytwo is version 1.2; the latest is 2.1 (flagged out of date).
- **Evidence:** [WWW_10.4.0.11_wpscan_2026-10-23.txt](scans/WWW_10.4.0.11_wpscan_2026-10-23.txt)
- **Risk and impact:** An outdated theme may contain unpatched vulnerabilities.
- **Recommendation:** Update the theme to the current version.

### 6. Missing HTTP security headers
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Web Application Security
- **Affected system:** WWW (10.4.0.11)
- **Observation:** Missing Strict-Transport-Security (HSTS), Content-Security-Policy, X-Content-Type-Options, Referrer-Policy and Permissions-Policy. Confirmed with curl.
- **Evidence:** [WWW_10.4.0.11_nikto_2026-10-22.txt](scans/WWW_10.4.0.11_nikto_2026-10-22.txt); [WWW_10.4.0.11_headers_2026-10-22.txt](scans/WWW_10.4.0.11_headers_2026-10-22.txt)
- **Risk and impact:** These headers protect against attacks such as cross-site scripting and clickjacking and enforce HTTPS; their absence increases exposure.
- **Recommendation:** Add the missing security headers in the web server configuration.

### 7. Information and version disclosure
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Web Application Security
- **Affected system:** WWW (10.4.0.11)
- **Observation:** The Server and X-Powered-By headers reveal exact versions (Apache 2.4.53, PHP 7.4.30), and /license.txt, /readme.html and /wp-links-opml.php reveal software and WordPress version information.
- **Evidence:** [WWW_10.4.0.11_nikto_2026-10-22.txt](scans/WWW_10.4.0.11_nikto_2026-10-22.txt); [WWW_10.4.0.11_headers_2026-10-22.txt](scans/WWW_10.4.0.11_headers_2026-10-22.txt); [WWW_10.4.0.11_wpscan_2026-10-23.txt](scans/WWW_10.4.0.11_wpscan_2026-10-23.txt)
- **Risk and impact:** Exact version information helps an attacker select matching exploits.
- **Recommendation:** Suppress version information and restrict access to version-revealing files.

### 8. XML-RPC interface enabled
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Web Application Security; Network Security (unnecessary services)
- **Affected system:** WWW (10.4.0.11), /xmlrpc.php
- **Observation:** The XML-RPC interface (/xmlrpc.php) is enabled, though the default installation uses no plugin that requires it.
- **Evidence:** [WWW_10.4.0.11_wpscan_2026-10-23.txt](scans/WWW_10.4.0.11_wpscan_2026-10-23.txt)
- **Risk and impact:** XML-RPC can be abused for brute-force amplification (system.multicall) and pingback-based denial-of-service attacks; known tooling exists.
- **Recommendation:** Disable XML-RPC if it is not required.

### 9. No HTTP-to-HTTPS enforcement, and a WAF-bypassing HTTP port (8080)
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Network Security (secure protocols); Data Security and Privacy (Encryption); Web Application Security
- **Affected system:** WWW (10.4.0.11), ports 80 and 8080
- **Observation:** The site is served unencrypted over HTTP on ports 80 and 8080, and HSTS is missing. The host-level review clarified the architecture: ports 80/443 are served by an OWASP ModSecurity (Core Rule Set) reverse proxy — a web application firewall — in front of WordPress, which is a good control. However, the `custom/wordpress` container is **also** published directly on `0.0.0.0:8080`, so requests to port 8080 reach WordPress **bypassing the ModSecurity WAF entirely**. The external scan's "extra HTTP port 8080" is therefore not just a duplicate: it is an unprotected path to the application.
- **Evidence:** [WWW_10.4.0.11_headers_2026-10-22.txt](scans/WWW_10.4.0.11_headers_2026-10-22.txt); [WWW_10.4.0.11_8080_headers_2026-10-23.txt](scans/WWW_10.4.0.11_8080_headers_2026-10-23.txt); [WWW_10.4.0.11_docker_ps.png](screenshots/WWW_10.4.0.11_docker_ps.png); [WWW_10.4.0.11_ss_ports.png](screenshots/WWW_10.4.0.11_ss_ports.png)
- **Risk and impact:** Traffic, including credentials, can travel in clear text, and the server does not force encrypted connections. The 8080 path lets an attacker reach WordPress without the WAF's protections, defeating the purpose of deploying the WAF.
- **Recommendation:** Redirect all HTTP traffic to HTTPS and enable HSTS. Remove the direct 8080 publication of the WordPress container so that all traffic must pass through the ModSecurity proxy, or firewall port 8080 so it is not externally reachable.

### 10. Expired and self-signed TLS certificate
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Data Security and Privacy (Encryption)
- **Affected system:** WWW (10.4.0.11), TLS on port 443
- **Observation:** The TLS certificate expired on 4 July 2023 and is self-signed (Subject and Issuer both "localhost").
- **Evidence:** [WWW_10.4.0.11_sslscan_2026-10-22.txt](scans/WWW_10.4.0.11_sslscan_2026-10-22.txt)
- **Risk and impact:** Browsers warn users, the site's authenticity cannot be verified, and it indicates poor maintenance.
- **Recommendation:** Install a valid certificate from a trusted certificate authority.

### 11. Default administrator account ("admin")
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Identity and Access Management; Web Application Security (access controls)
- **Affected system:** WWW (10.4.0.11), WordPress
- **Observation:** User enumeration identified the default account "admin", which has not been renamed.
- **Evidence:** [WWW_10.4.0.11_wpscan_users_2026-10-24.txt](scans/WWW_10.4.0.11_wpscan_users_2026-10-24.txt)
- **Risk and impact:** A known default username gives an attacker half of the credentials; only the password remains to be guessed.
- **Recommendation:** Rename the administrator account to a non-default value.

### 12. Username enumeration possible
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Web Application Security; Identity and Access Management
- **Affected system:** WWW (10.4.0.11), WordPress login
- **Observation:** wpscan confirmed valid usernames through login error messages that differ for valid and invalid users.
- **Evidence:** [WWW_10.4.0.11_wpscan_users_2026-10-24.txt](scans/WWW_10.4.0.11_wpscan_users_2026-10-24.txt)
- **Risk and impact:** An attacker can discover valid accounts, aiding brute-force attacks. Combined with the default "admin" account, the enabled XML-RPC interface and no MFA, authentication is weakly protected.
- **Recommendation:** Return uniform login error messages that do not reveal whether an account exists.

### 13. No multi-factor authentication on the login
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Identity and Access Management
- **Affected system:** WWW (10.4.0.11), WordPress login
- **Observation:** The WordPress login does not use multi-factor authentication.
- **Evidence:** [WWW_10.4.0.11_nikto_2026-10-22.txt](scans/WWW_10.4.0.11_nikto_2026-10-22.txt); [WWW_10.4.0.11_wpscan_2026-10-23.txt](scans/WWW_10.4.0.11_wpscan_2026-10-23.txt)
- **Risk and impact:** Administrative access relies on a single password, which is weaker against credential attacks.
- **Recommendation:** Enable multi-factor authentication for administrative access.

---

## Findings (authenticated host-level review)

The following findings come from the console-based host review on 18 November 2026. A Lynis system audit was also run for supporting evidence; it reported a hardening index of 68/100 and one warning (NETW-2705, only one responsive nameserver — minor). Lynis suggestions were treated as supporting evidence, not as findings in themselves.

### 14. Host significantly behind on security updates
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Endpoint and System Hardening; Policies and Systems (patch management)
- **Affected system:** WWW (10.4.0.11), Rocky Linux 8.5
- **Observation:** `dnf check-update` listed roughly 600 packages with available updates (603 lines of output). The installed OpenSSL is `openssl-1.1.1k-4.el8` while a newer build is available.
- **Evidence:** [WWW_10.4.0.11_dnf_count.png](screenshots/WWW_10.4.0.11_dnf_count.png); [WWW_10.4.0.11_openssl_auditd.png](screenshots/WWW_10.4.0.11_openssl_auditd.png)
- **Risk and impact:** Unpatched packages leave the host exposed to known, already-fixed vulnerabilities, including in internet-facing components. This is in addition to the outdated application-layer software (Apache, PHP, WordPress) noted in the external findings.
- **Recommendation:** Apply pending updates (`dnf update`), update the container images, and establish a regular patching routine.

### 15. Weak OS password policy
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Identity and Access Management (password policies)
- **Affected system:** WWW (10.4.0.11)
- **Observation:** `/etc/login.defs` shows `PASS_MAX_DAYS 99999` (passwords effectively never expire) and `PASS_MIN_LEN 5` (minimum length only 5).
- **Evidence:** [WWW_10.4.0.11_login_defs.png](screenshots/WWW_10.4.0.11_login_defs.png)
- **Risk and impact:** Passwords that never expire and may be as short as 5 characters weaken resistance to credential compromise.
- **Recommendation:** Set a reasonable maximum age (e.g. 90–365 days) and enforce a stronger minimum length/complexity (PAM pwquality, min length 8+).

### 16. Direct root login over SSH permitted
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Identity and Access Management; Endpoint and System Hardening (SSH configuration)
- **Affected system:** WWW (10.4.0.11), OpenSSH
- **Observation:** `sshd_config` has `PermitRootLogin yes`. The risk is reduced because `PasswordAuthentication no` means root can only log in with a key, but direct root login is still enabled.
- **Evidence:** [WWW_10.4.0.11_perms_ssh_firewall.png](screenshots/WWW_10.4.0.11_perms_ssh_firewall.png)
- **Risk and impact:** Allowing direct root login removes individual accountability and widens the impact if a key is compromised.
- **Recommendation:** Set `PermitRootLogin prohibit-password` (or `no`), and administer via a named account with sudo.

### 17. Host firewall bypassed by Docker-published ports
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Network Security (firewalling / segmentation); Endpoint and System Hardening
- **Affected system:** WWW (10.4.0.11), firewalld + Docker
- **Observation:** `firewall-cmd --list-all` shows firewalld active on interface ens192 permitting only the `ssh` and `dhcpv6-client` services — no web or database ports. Yet ports 80, 443, 3306 and 8080 are open and externally reachable, because Docker publishes container ports by inserting its own iptables rules that bypass firewalld's zones. The firewall configuration therefore does not reflect, or control, what is actually exposed.
- **Evidence:** [WWW_10.4.0.11_perms_ssh_firewall.png](screenshots/WWW_10.4.0.11_perms_ssh_firewall.png); [WWW_10.4.0.11_ss_ports.png](screenshots/WWW_10.4.0.11_ss_ports.png); [WWW_10.4.0.11_docker_ps.png](screenshots/WWW_10.4.0.11_docker_ps.png); [WWW_10.4.0.11_nmap_2026-10-22.txt](scans/WWW_10.4.0.11_nmap_2026-10-22.txt)
- **Risk and impact:** Administrators may believe the firewall protects the host while Docker silently exposes services (including the database). Firewall rules give a false sense of security.
- **Recommendation:** Publish container ports only on the interfaces/addresses that need them (e.g. `127.0.0.1:3306`), and control exposure through Docker's own configuration or by managing the `DOCKER-USER` iptables chain rather than firewalld zones alone.

### 18. Unrestricted outbound internet access from a DMZ host
- **Compliance status:** No (non-compliant)
- **Audit criterion:** Network Security (segmentation / egress filtering)
- **Affected system:** WWW (10.4.0.11)
- **Observation:** From the host, `ping 8.8.8.8` succeeded (0% loss) and `curl -I https://www.google.com` returned `HTTP/2 200`, showing that the server has unrestricted outbound access to the internet (both ICMP and HTTPS).
- **Evidence:** [WWW_10.4.0.11_ping_egress.png](screenshots/WWW_10.4.0.11_ping_egress.png); [WWW_10.4.0.11_curl_osrelease.png](screenshots/WWW_10.4.0.11_curl_osrelease.png)
- **Risk and impact:** A DMZ server should generally have tightly restricted outbound access. Unrestricted egress lets a compromised host download additional tooling and exfiltrate data to the internet.
- **Recommendation:** Restrict outbound traffic to only what the server needs (e.g. specific update/repository hosts) via the perimeter firewall.

---

## Items requiring further validation

- **External WP-Cron enabled:** wp-cron.php is reachable; confirm whether this is intended, as it can be abused for denial of service.
- **Possible Slowloris DoS susceptibility (CVE-2007-6750):** nmap's http-slowloris-check reported the web server as "likely vulnerable". Not actively tested, as that would cause a denial of service. Because the front-facing web server is the OWASP ModSecurity (apache-alpine) container, this should be validated by inspecting that container's Apache configuration (e.g. `mod_reqtimeout` / timeout settings) rather than the host. (Evidence: [WWW_10.4.0.11_nmap_vuln.txt](scans/WWW_10.4.0.11_nmap_vuln.txt))

*Resolved by the host-level review:* the earlier "SSH configuration" item is now assessed (see finding 16 and the compliant SSH controls below), and the "extra HTTP port 8080" item is now assessed (see finding 9 — it bypasses the WAF).

---

## Scanner observations reviewed and dismissed (validation)

- **CVE-2010-0738 (JBoss jmx-console) — false positive.** nmap's `--script=vuln` reported "/jmx-console/: Authentication was not required". Validated with curl: the path returns the normal WordPress home page, not a JBoss management console, and the server runs Apache/WordPress (not JBoss). Recorded as a false positive, not a finding. (Evidence: [WWW_10.4.0.11_jmx-console_curl.txt](scans/WWW_10.4.0.11_jmx-console_curl.txt))
- **http-enum path list** — the vuln scan's http-enum script listed hundreds of common guessed paths (admin folders, phpMyAdmin versions, etc.); these are default dictionary guesses, not confirmed resources, and are not treated as findings.
- **http-sql-injection, http-stored-xss, http-dombased-xss, http-csrf** — no SQL injection, stored/DOM XSS or CSRF vulnerabilities reported.
- **Lynis suggestions** — Lynis produced many hardening suggestions (umask, legal banner, separate partitions, external logging, etc.) and one warning (single nameserver). These are supporting hardening advice; only the items independently validated above are recorded as findings.

---

## Controls found to be compliant (positive observations)

- **Compliance status:** Yes (compliant) — **Web application firewall in front of WordPress:** ports 80/443 are served by an OWASP ModSecurity (Core Rule Set) reverse proxy, giving the application a layer of request filtering. (Note: this control is undermined by the direct 8080 path — see finding 9.) (Evidence: [WWW_10.4.0.11_docker_ps.png](screenshots/WWW_10.4.0.11_docker_ps.png))
- **Compliance status:** Yes (compliant) — **SSH password authentication disabled:** `PasswordAuthentication no`, so SSH is not exposed to password brute-forcing (an external SSH login attempt was correctly refused). (Evidence: [WWW_10.4.0.11_perms_ssh_firewall.png](screenshots/WWW_10.4.0.11_perms_ssh_firewall.png))
- **Compliance status:** Yes (compliant) — **Only one UID-0 account:** only `root` has UID 0. (Evidence: [WWW_10.4.0.11_uid0.png](screenshots/WWW_10.4.0.11_uid0.png))
- **Compliance status:** Yes (compliant) — **Correct permissions on credential files:** `/etc/passwd` is 644 and `/etc/shadow` is 000 (root-only). (Evidence: [WWW_10.4.0.11_perms_ssh_firewall.png](screenshots/WWW_10.4.0.11_perms_ssh_firewall.png))
- **Compliance status:** Yes (compliant, with a caveat) — **Audit logging running:** auditd is active. Lynis noted it runs with an empty ruleset (ACCT-9630), so defining audit rules would improve its value. (Evidence: [WWW_10.4.0.11_openssl_auditd.png](screenshots/WWW_10.4.0.11_openssl_auditd.png))
- **Compliance status:** Yes (compliant) — **Modern TLS protocol and cipher configuration:** Obsolete protocols (SSLv2/v3, TLS 1.0/1.1) are disabled; only TLS 1.2 and 1.3 with strong ciphers are enabled, and the server is not vulnerable to Heartbleed. The protocol configuration is well implemented, even though the certificate itself is invalid (see finding 10). (Evidence: [sslscan](scans/WWW_10.4.0.11_sslscan_2026-10-22.txt))
- **Compliance status:** Yes (compliant) — **No plugins or exposed configuration backups:** wpscan found no plugins and no configuration backups. (Evidence: [wpscan](scans/WWW_10.4.0.11_wpscan_2026-10-23.txt))
- **Compliance status:** Yes (compliant) — **User registration disabled:** /wp-login.php?action=register returned "User registration is currently not allowed." (Evidence: [registration screenshot](screenshots/WWW_10.4.0.11_registration_2026-10-24.png))

---

## Summary

The WWW server runs a default WordPress 6.0 installation (in Docker containers, behind an OWASP ModSecurity WAF, with a MySQL 5.7 database) on Rocky Linux 8.5. The external assessment found many weaknesses: an exposed MySQL service, end-of-life and outdated software, no HTTPS enforcement combined with an expired self-signed certificate, missing security headers, information disclosure, and weak authentication (default "admin" account, username enumeration, enabled XML-RPC, no MFA). The authenticated host-level review added several findings: the host is far behind on updates (~600 packages, OpenSSL included), the OS password policy is weak, direct root login over SSH is permitted, the host firewall is bypassed by Docker-published ports (so the firewall gives a false sense of protection), the WordPress container is reachable on port 8080 bypassing the WAF, and the DMZ host has unrestricted outbound internet access. On the positive side, a ModSecurity WAF fronts the application, SSH password login is disabled, the TLS protocol configuration is modern, credential-file permissions and the single root account are correct, audit logging runs, no plugins are installed, and user registration is disabled. A Lynis audit gave a supporting hardening index of 68/100. The two earlier "to validate" items on SSH and port 8080 have now been assessed; WP-Cron and the Slowloris question remain to be validated (the latter by inspecting the ModSecurity container's Apache configuration).

**Non-compliant findings: 18 · Items to validate: 2 · Compliant controls: 8 · False positives dismissed: 1**
