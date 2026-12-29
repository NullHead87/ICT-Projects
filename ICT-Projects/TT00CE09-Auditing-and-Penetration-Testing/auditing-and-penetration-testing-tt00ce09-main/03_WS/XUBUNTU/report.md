# XUBUNTU (10.1.0.100) Security Audit Report

**Audit Metadata & System Overview**
- **Auditor:** Hamza Alshaheen
- **Date:** 03-11-2026 
- **Target Endpoint:** Xubuntu Linux Workstation 
- **IP Address & Network Zone:** `10.1.0.100` (`WS-net` / `10.1.0.0/24`)
- **Operating System:** Ubuntu 24.04.4 LTS (Kernel 6.8.x)

---
## 1. Identity and Access Management (IAM)

### 1.1 User Account Management
* **Windows Servers (Active Directory):**
  * **Compliance Status:** N/A
  * **Finding:** The target is a standalone Linux workstation; Active Directory domain account management does not apply.
* **Unix/Linux Systems:**
  * **Compliance Status:** Yes (with one privilege observation)
  * **Finding:** Unique UIDs, shadowed passwords with strong SHA-512 hashes, file permissions, and invalid shells on service accounts meet baseline standards, though the primary user has unrestricted administrative access.
  * **Evidence:** [xubuntu_10.1.0.100_cat_users_2026-10-22.txt](./scans/xubuntu_10.1.0.100_cat_users_2026-10-22.txt) and [xubuntu_10.1.0.100_sudo-l_2026-10-22.txt](./scans/xubuntu_10.1.0.100_sudo-l_2026-10-22.txt)
  * **Details:** 
    * Only the `root` and `user` accounts have valid, interactive login shells (`/bin/bash`). 
    * All system and service accounts (e.g., `daemon`, `www-data`, `nobody`) are properly secured with invalid shells like `/usr/sbin/nologin` or `/bin/false`. 
    * Password hashes are configured to use the strong SHA-512 algorithm (`ENCRYPT_METHOD SHA512` found in `login.defs`).

### 1.2 Password Policies
* **Compliance Status:** No (Non-compliant)
* **Finding:** Password aging, lifecycle, complexity, and account lockout policies are not strictly enforced.
* **Evidence:** [xubuntu_10.1.0.100_cat_login.defs_2026-10-22.txt](./scans/xubuntu_10.1.0.100_cat_login.defs_2026-10-22.txt) and [xubuntu_10.1.0.100_cat_pam.d_2026-10-22.txt](./scans/xubuntu_10.1.0.100_cat_pam.d_2026-10-22.txt)
* **Details:** 
  * **Aging:** In `/etc/login.defs`, `PASS_MAX_DAYS` is set to `99999` (passwords never expire) and `PASS_MIN_DAYS` is set to `0` (allowing immediate password cycling to bypass history).
  * **Complexity & Lockout:** Review of PAM configuration (`/etc/pam.d/`) shows default Ubuntu settings without strict custom `pam_pwquality` complexity rules or `pam_faillock` account lockout thresholds configured against brute-force attempts.
* **Recommended Corrective Action:** Update `/etc/login.defs` to enforce a standard expiration cycle (`PASS_MAX_DAYS 90`, `PASS_MIN_DAYS 1`) and configure `pam_pwquality` and `pam_faillock` in `/etc/pam.d/common-password` and `/etc/pam.d/common-auth`.

### 1.3 Multi-Factor Authentication (MFA)
* **Compliance Status:** No (Non-compliant)
* **Finding:** No MFA mechanisms are currently enforced for local logins or high-risk actions.
* **Evidence:** [xubuntu_10.1.0.100_cat_pam.d_2026-10-22.txt](./scans/xubuntu_10.1.0.100_cat_pam.d_2026-10-22.txt)
* **Details:** Standard password authentication is used without secondary PAM MFA modules (like `libpam-google-authenticator` or Duo).
* **Recommended Corrective Action:** Install and configure `libpam-google-authenticator` and enforce MFA in `/etc/pam.d/sshd` and `/etc/pam.d/common-auth`.

---

## 2. Network Security and Firewall Auditing

### 2.1 Network Architecture and Segmentation
- **Compliance Status:** Yes (Compliant at network level)
- **Finding:** The workstation is logically segmented within a dedicated workstation subnet.
- **Evidence:** [xubuntu_10.1.0.100_ss_2026-10-22.txt](./scans/xubuntu_10.1.0.100_ss_2026-10-22.txt)
- **Details:** The endpoint (`10.1.0.100`) is placed inside the `WS-net` (`10.1.0.0/24`) zone, separated from the administration subnet (`10.2.0.0/24`) and external networks via perimeter routing.

### 2.2 Firewall Configuration and Rules
- **Host Firewall (Deny-by-Default Policy):**
  - **Compliance Status:** No (Non-compliant)
  - **Finding:** The local host-based firewall (UFW) is currently inactive.
  - **Evidence:** [xubuntu_10.1.0.100_ufw_2026-10-22.txt](./scans/xubuntu_10.1.0.100_ufw_2026-10-22.txt)
  - **Risk:** The host lacks a local deny-by-default policy. This violates the principle of defense-in-depth and exposes the workstation to lateral network attacks from other machines within the `WS-net` (`10.1.0.0/24`) subnet.
  - **Recommended Corrective Action:** Enable UFW (`sudo ufw enable`), configure a default deny policy for incoming traffic, and explicitly allow SSH access only from the administration subnet (`10.2.0.0/24`).
- **Application-Layer Protections (Layer 7):**
  - **Compliance Status:** N/A
  - **Finding:** This endpoint is a client workstation and does not host HTTP/S or FTP services requiring Layer 7 deep packet inspection on the host level.

### 2.3 Real-Time Network Monitoring
- **Compliance Status:** No (Non-compliant)
- **Finding:** No real-time network monitoring, host-based intrusion detection (HIDS), or alerting agents (e.g., Wazuh, Auditd, Fail2ban) are installed or running on the endpoint.
- **Evidence:** [xubuntu_10.1.0.100_ss_2026-10-22.txt](./scans/xubuntu_10.1.0.100_ss_2026-10-22.txt) (no monitoring agents bound to interfaces).
- **Recommended Corrective Action:** Deploy a centralized logging agent (like Wazuh or Filebeat) to forward authentication logs and network traffic patterns to the SIEM.

### 2.4 Network Services and Protocols
- **Compliance Status:** No (Non-compliant)
- **Finding:** Unnecessary network discovery services are bound to all interfaces (`0.0.0.0` and `[::]`).
- **Evidence:** [xubuntu_10.1.0.100_ss_2026-10-22.txt](./scans/xubuntu_10.1.0.100_ss_2026-10-22.txt)
- **Details:** 
  - **Avahi / mDNS (UDP 5353, 33782, 47469):** Listening globally. This service broadcasts host and service information to the local subnet, enabling network reconnaissance.
  - **OpenSSH (TCP 22):** Listening globally. While required for administration, it is currently completely exposed due to the inactive UFW firewall.
  - **CUPS Print Server (TCP 631):** Listening safely on loopback (`127.0.0.1`), but represents an unnecessary attack surface if printing is not required.
- **Recommended Corrective Action:** Disable and mask the `avahi-daemon` and `cups` services using `systemctl` to reduce the host's attack surface.

#### Secure SSH Access
- **Compliance Status:** No (Non-compliant)
- **Finding:** SSH access is not strictly limited to cryptographic keys; password authentication is allowed.
- **Evidence:** [xubuntu_10.1.0.100_sshd_config_2026-10-22.txt](./scans/xubuntu_10.1.0.100_sshd_config_2026-10-22.txt) and manual verification (successful password-based login). 
- **Recommended Corrective Action:** Edit `/etc/ssh/sshd_config` to enforce `PasswordAuthentication no` and require SSH key pairs for all remote access.

---

## 3. Policies and Systems Auditing

### 3.1 Approved Applications and Scheduled Tasks
* **Compliance Status:** Yes (Compliant)
* **Finding:** No unauthorized scheduled tasks, anomalies, or persistence mechanisms were found on the system.
* **Evidence:** [xubuntu_10.1.0.100_cat_crontab_2026-10-22.txt](./scans/xubuntu_10.1.0.100_cat_crontab_2026-10-22.txt) and [xubuntu_10.1.0.100_ls_cron_2026-10-22.txt](./scans/xubuntu_10.1.0.100_ls_cron_2026-10-22.txt)
* **Details:** 
  * Individual user crontabs for both `root` and the primary `user` are empty ("no crontab").
  * The system-wide `/etc/crontab` contains only default Ubuntu scheduling configurations.
  * The system scheduling directories (`/etc/cron.d`, `/etc/cron.daily`, `/etc/cron.weekly`, `/etc/cron.monthly`) contain only standard, approved OS maintenance jobs (e.g., `logrotate`, `apt-compat`, `dpkg`, `sysstat`, `anacron`). No unrecognized scripts or unapproved applications are scheduled to run.

### 3.2 System Configuration Baseline
* **Compliance Status:** Yes (Compliant)
* **Finding:** The system is running a supported, baseline operating system release.
* **Evidence:** [xubuntu_10.1.0.100_cat_os_2026-10-22.txt](./scans/xubuntu_10.1.0.100_cat_os_2026-10-22.txt)
* **Details:** The endpoint is deployed with Ubuntu 24.04.4 LTS, which is currently supported and receives active security patches.

## 4. Data Security and Privacy 

### 4.1 Data Loss Prevention (DLP)
* **Compliance Status:** No (Non-compliant)
* **Finding:** No DLP agents or USB blocking mechanisms are currently enforced on the endpoint.
* **Evidence:** Manual system check ([View Terminal Output](./screenshots/xubuntu_10.1.0.100_modprobe_2026-10-27.png)).
* **Details:** Checked for standard Linux DLP controls, specifically USB mass storage restriction. Querying the kernel module configuration (`modprobe -c | grep usb-storage`) returned no rules mapping the `usb-storage` module to `/bin/true` or `/bin/false`. This indicates that USB storage devices can be freely mounted, presenting a risk for unauthorized data exfiltration.
* **Recommended Corrective Action:** Create a custom modprobe rule (e.g., `echo "install usb-storage /bin/true" | sudo tee /etc/modprobe.d/disable-usb-storage.conf`) to block unauthorized removable media.

### 4.2 Encryption
* **Compliance Status:** No (Non-compliant)
* **Finding:** Data at rest is completely unencrypted, and data in transit allows deprecated and broken cryptographic algorithms.
* **Evidence:** Manual disk check and `ssh-audit` results [xubuntu_10.1.0.100_ssh-audit_2026-10-27.txt](./scans/xubuntu_10.1.0.100_ssh-audit_2026-10-27.txt)
* **Details:** 
  * **Data at Rest:** Output from `lsblk -o NAME,FSTYPE,MOUNTPOINT` confirms the primary drive (`sda3`) uses standard `ext4` on LVM without `crypto_LUKS` encryption. If the physical drive is stolen, the data is completely accessible.
  * **Data in Transit:** While the SSH daemon supports AES-256 (`aes256-ctr`, `aes256-gcm@openssh.com`), it fails compliance by allowing broken MAC algorithms (`hmac-sha1`, `hmac-sha1-etm@openssh.com`) and NIST elliptic curves suspected of being backdoored (`ecdh-sha2-nistp256/384/521`).
* **Recommended Corrective Action:** Implement full disk encryption (LUKS) on the host. Hardened the SSH configuration by removing SHA-1 MACs and NIST curves from `/etc/ssh/sshd_config`.

### 4.3 Monitoring and Alerts
* **Compliance Status:** No (Non-compliant)
* **Finding:** No continuous monitoring or alerting services are active on the host to detect suspicious activity.
* **Evidence:** [View Screenshot](./screenshots/xubuntu_10.1.0.100_systemctl_2026-10-27.png)
* **Details:** The command returned `Unit auditd.service could not be found`, indicating that the Linux Audit Daemon is not installed. Without a logging daemon or SIEM forwarder, there is no mechanism to alert administrators of unauthorized file modifications or suspicious access.
* **Recommended Corrective Action:** Install and enable the audit daemon (`sudo apt install auditd && sudo systemctl enable --now auditd`) and configure rules to monitor critical files (e.g., `/etc/passwd`, `/etc/shadow`).

## 5. Web Application Security

### 5.1 OWASP Top 10
* **Compliance Status:** N/A
* **Finding:** The target endpoint is a standard Xubuntu Linux workstation, not a web server. No web applications are hosted on this machine.

### 5.2 Web Application Firewall (WAF)
* **Compliance Status:** N/A
* **Finding:** No web services are hosted; therefore, a WAF is not applicable.

### 5.3 Access Control for Web Servers
* **Compliance Status:** N/A
* **Finding:** No web server software (e.g., Apache, Nginx) is installed or running on this endpoint.

### 5.4 Input Validation
* **Compliance Status:** N/A
* **Finding:** No web-based inputs or applications exist on this workstation to validate.


## 6. Incident Response and Breach Management

### 6.1 SIEM Integration
* **Compliance Status:** No (Non-compliant)
* **Finding:** No SIEM forwarders or centralized log collection agents are installed on the endpoint.
* **Evidence:** Manual service check ([View Terminal Output](./screenshots/xubuntu_10.1.0.100_systemctl_2_2026-10-27.png)).
* **Details:** Checked for common log forwarding agents (`wazuh-agent`, `filebeat`, `splunkforwarder`). The system returned `Unit could not be found` for all services, confirming no active agents are present to centralize log collection from this host. 
* **Recommended Corrective Action:** Install a log forwarding agent (e.g., Wazuh agent) and configure it to send authentication logs (`/var/log/auth.log`) and system logs to a centralized SIEM server.

### 6.2 Alert Configuration
* **Compliance Status:** No (Non-compliant)
* **Finding:** No automated alerts are configured for high-risk events.
* **Evidence:** Manual configuration review.
* **Details:** Because the host does not forward logs to a SIEM and lacks local monitoring agents (like `auditd`), there is no mechanism in place to evaluate telemetry or trigger automated alerts for unauthorized access attempts, failed logins, or potential data exports.
* **Recommended Corrective Action:** Once SIEM integration is established, create correlation rules on the SIEM dashboard to alert administrators of repeated failed SSH logins, privilege escalation anomalies, and unauthorized data transfers.



## 7. Endpoint and System Hardening

### 7.1 Windows Servers
* **Compliance Status:** N/A
* **Finding:** The target endpoint is a Xubuntu Linux machine; Windows-specific controls do not apply.

### 7.2 Unix/Linux Hosts

**1. Principle of Least Privilege (PoLP) and Monitoring**
- **Compliance Status:** No (Non-compliant)
- **Finding:** Privileged access is not strictly monitored.
- **Evidence:** Manual IAM audit and service check:
  - [xubuntu_10.1.0.100_sudo-l_2026-10-22.txt](./scans/xubuntu_10.1.0.100_sudo-l_2026-10-22.txt)
  - [xubuntu_10.1.0.100_systemctl_2026-10-27.png](./screenshots/xubuntu_10.1.0.100_systemctl_2026-10-27.png)
- **Details:** While standard user accounts exist, the `sudo-l` output confirms the primary user has unrestricted administrative access. Furthermore, the absence of `auditd` means that privileged execution (`sudo`) and sensitive file access are not actively monitored or logged centrally.

**2. Secure SSH Configurations**
* **Compliance Status:** No (Non-compliant)
* **Finding:** SSH is overly permissive, allowing password authentication and severely outdated cryptographic algorithms.
* **Evidence:** Manual `/etc/ssh/sshd_config` review and `ssh-audit` results.
- [xubuntu_10.1.0.100_sshd_config_2026-10-22.txt](./scans/xubuntu_10.1.0.100_sshd_config_2026-10-22.txt)
- [xubuntu_10.1.0.100_ssh-audit_2026-10-27.txt](./scans/xubuntu_10.1.0.100_ssh-audit_2026-10-27.txt).
* **Details:** The SSH daemon permits standard password authentication instead of enforcing public key authentication. Additionally, the cryptographic baseline contains critical failures, specifically the inclusion of the broken `hmac-sha1` algorithm and weak 2048-bit moduli (`diffie-hellman-group14-sha256`), which fail to provide adequate symmetric strength.
* **Recommended Corrective Action:** Edit `/etc/ssh/sshd_config` to set `PasswordAuthentication no`. Apply a strict cryptographic baseline to exclude SHA-1 and weak Diffie-Hellman groups.

**3. Patch Management and Updates**
* **Compliance Status:** No (Non-compliant)
* **Finding:** The system is missing critical OS and software package security updates.
* **Evidence:** Nessus Authenticated Scan results:
  * [Mbed TLS Critical Vulnerabilities](./screenshots/xubuntu_10.1.0.100_BasicNetworkScan_2026-10-27_1.png)
  * [FFmpeg Critical Vulnerabilities](./screenshots/xubuntu_10.1.0.100_BasicNetworkScan_2026-10-27_2.png)
  * [Filtered Vulnerability Overview](./screenshots/xubuntu_10.1.0.100_BasicNetworkScan_2026-10-27_filtered.png)
* **Details:** The local package manager contains highly exploitable outdated software. 
  * **Mbed TLS (USN-8123-1):** Contains multiple CVEs (including CVE-2025-27810) that fail to handle memory allocations and TLS handshakes correctly, leading to potential denial of service or broken security guarantees.
  * **FFmpeg (USN-8716-1):** Contains multiple CVEs (including CVE-2026-64830) allowing remote attackers to execute arbitrary code or cause a denial of service via crafted media files and audio streams.
* **Recommended Corrective Action:** Execute `sudo apt update && sudo apt upgrade -y` to apply the latest upstream security patches from Canonical, followed by a system reboot.

### 7.3 Web Servers
* **Compliance Status:** N/A
* **Finding:** No web server software (e.g., Apache, Nginx) is installed or running on this endpoint.

### 7.4 Databases
* **Compliance Status:** N/A
* **Finding:** No relational or NoSQL database services (e.g., MySQL, PostgreSQL) are hosted on this endpoint.

## Summary 
**Overall Security Posture:** **Non-Compliant (High Risk)** — While basic OS baseline and network zone segmentation are in place, the endpoint lacks fundamental defense-in-depth controls, including host firewall activation, full-disk encryption, centralized SIEM logging, strong SSH cryptography, and critical software patches.