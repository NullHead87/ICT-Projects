# WS01 Audit Report

**Windows 11 domain workstation · 10.1.0.10 · WS-net**

| | |
|---|---|
| **System** | WS01 — Windows workstation, member of the AD domain |
| **Domain** | ad.ttc60z.vle.fi (NetBIOS: AD-TTC60Z) |
| **IP address** | 10.1.0.10 |
| **Auditors** | Yan Shevchenko (AE6030), Kari Jänkälä (AG3021) |
| **Test dates** | 11 December 2026 (unauthenticated network scan) · 12 December 2026 (RDP checks and configuration review on WS01) |
| **Tested from** | Kali-WS (Admin-net) and the WS01 console |
| **Access used** | None (network scan) · local administrator account `WS01\User` on the console (configuration review) |
| **Tools** | CIS-CAT Lite Assessor 4.67.0, nmap 7.99, sslscan 2.1.5, openssl, traceroute, PowerShell and built-in Windows commands (net accounts, auditpol, manage-bde, w32tm, nltest, gpresult) |

Scanner results were treated as supporting evidence rather than confirmed findings. Each finding below has a **Validation** line that says how the result was confirmed, usually by comparing a network test with the setting read on WS01. All checks on WS01 were read-only.

---

## Contents

- [Results at a glance](#results-at-a-glance)
- [System overview](#system-overview)
- [Baseline assessment](#baseline-assessment)
- [Checklist status](#checklist-status)
- [Findings](#findings)
- [Items requiring further validation](#items-requiring-further-validation)
- [Controls found to be compliant](#controls-found-to-be-compliant)
- [Limitations and checks not performed](#limitations-and-checks-not-performed)
- [Evidence collected](#evidence-collected)
- [Summary](#summary)

---

## Results at a glance

| Non-compliant findings | Items to validate | Compliant controls | Limitations |
|:---:|:---:|:---:|:---:|
| **13** | **5** | **13** | **6** |

| # | Finding | Risk | Audit area | Final report |
|:---:|---|:---:|---|:---:|
| 1 | [Outdated third-party software with known vulnerabilities](#1-outdated-third-party-software-with-known-vulnerabilities) | **High** | Endpoint and System Hardening | WIN-R02 |
| 2 | [Weak password policy with no account lockout](#2-weak-password-policy-with-no-account-lockout) | **High** | Identity and Access Management | WIN-R03 |
| 3 | [Shared local administrator account with an old password and no LAPS](#3-shared-local-administrator-account-with-an-old-password-and-no-laps) | Medium | Identity and Access Management | WIN-R09 |
| 4 | [Disk not encrypted although TPM and Secure Boot are available](#4-disk-not-encrypted-although-tpm-and-secure-boot-are-available) | Medium | Data Security and Privacy | WIN-R13 |
| 5 | [SMB signing not required](#5-smb-signing-not-required) | Medium | Network Security | WIN-R06 |
| 6 | [LLMNR and NetBIOS name resolution enabled](#6-llmnr-and-netbios-name-resolution-enabled) | Medium | Network Security | WIN-R07 |
| 7 | [Limited audit policy and no central logging](#7-limited-audit-policy-and-no-central-logging) | Medium | Incident Response | WIN-R10 |
| 8 | [No application control or removable media restrictions](#8-no-application-control-or-removable-media-restrictions) | Medium | Policies and Systems | WIN-R14 |
| 9 | [No security baseline applied through Group Policy](#9-no-security-baseline-applied-through-group-policy) | Medium | Policies and Systems | WIN-R11 |
| 10 | [Outdated TLS versions enabled on RDP](#10-outdated-tls-versions-enabled-on-rdp) | Medium | Data Security and Privacy | WIN-R08 |
| 11 | [Weak cipher suites accepted on RDP](#11-weak-cipher-suites-accepted-on-rdp) | Low | Data Security and Privacy | WIN-R08 |
| 12 | [Self-signed RDP certificate](#12-self-signed-rdp-certificate) | Low | Data Security and Privacy | WIN-R17 |
| 13 | [Print Spooler running](#13-print-spooler-running) | Low | Endpoint and System Hardening | WIN-R18 |

*Risk ratings are the auditors' judgement of likelihood and impact in this environment. They are not part of the Custom Auditing Checklist.*

*The last column maps each finding to the consolidated risk IDs in the final team report (section 4.2, WIN-R01–WIN-R19), where WS01 is reported together with WSUS and SRV01.*

---

## System overview

| | |
|---|---|
| **Operating system** | Windows 11 Education, version 26H2, build 26300.10251; last boot 2026-12-12 |
| **Host name and role** | WS01.ad.ttc60z.vle.fi, domain-joined workstation; secure channel to DC01 in good condition |
| **Updates** | Newest security update KB5143579 installed 2026-12-10; Windows Update last installed updates on 2026-12-12, directly from Microsoft (WSUS not used) |
| **Group Policy** | Only the Default Domain Policy and the local policy apply; no user policy settings |
| **Local accounts** | One enabled local account (`User`, local administrator). Administrator, Guest, DefaultAccount and WDAGUtilityAccount are disabled. |
| **Open TCP ports from Admin-net (4)** | 135 (RPC), 3389 (RDP), 5040 (Connected Devices Platform), 7680 (Delivery Optimization). The other 65,531 TCP ports were filtered. |
| **Listening on WS01 but not reachable from Admin-net** | 139 and 445 (SMB), so the host firewall filters them |
| **UDP** | No UDP port answered from Admin-net (top 50 ports open\|filtered). On WS01, NTP (123), NetBIOS (137, 138), SSDP (1900), mDNS (5353) and LLMNR (5355) listen. |
| **ICMP** | No reply to ping or traceroute probes from Admin-net; traffic passes OPNsense (10.2.0.1) and is dropped by WS01 |

---

## Baseline assessment

### CIS-CAT Lite

| | |
|---|---|
| **Tool** | CIS-CAT Lite, Assessor 4.67.0 (copy provided by the teacher), local scan run as administrator on the WS01 console |
| **Benchmark** | CIS Microsoft Windows 11 Enterprise Benchmark v5.1.0, Level 1 (L1) |
| **Run** | 12 December 2026 at 18:36, duration 2 minutes 12 seconds, exit code 0 |
| **Result** | **87 of 371 recommendations passed (23%)**: 87 Pass, 284 Fail, 0 Error, 0 Unknown, 2 Manual |
| **Report** | [cis-cat-win11-enterprise](scans/WS01_10.1.0.10_cis-cat-win11-enterprise_2026-12-12.html) |

Unlike on DC01, the benchmark ran without a platform mismatch, although WS01 runs the Education edition. Education uses the same policy settings as Enterprise, so the result is usable.

| Section | Pass | Fail | Score |
|---|:---:|:---:|:---:|
| 1 Account Policies (password and lockout) | 4 | 6 | 40% |
| 2.2 User Rights Assignment | 26 | 10 | 72% |
| 2.3 Security Options | 30 | 27 | 53% |
| 5 System Services | 10 | 9 | 53% |
| 9 Windows Defender Firewall | 0 | 23 | 0% |
| 17 Advanced Audit Policy | 9 | 18 | 33% |
| 18 Administrative Templates (Computer) | 1 | 191 | 1% |
| 19 Administrative Templates (User) | 7 | 0 | 100% |

**How to read the score.** CIS-CAT checks whether each setting is *configured* to the recommended value, mostly through policy. A secure Windows default that is not set by policy still fails. For example, the firewall blocks inbound traffic and Credential Guard is running, yet all 23 firewall rules and the Virtualization Based Security rules fail because no policy sets them. The low score therefore mostly measures finding 9: nothing is managed through Group Policy beyond the Default Domain Policy. It also confirms the specific findings in this report:

| CIS recommendation (failed) | Finding |
|---|---|
| 1.1.1, 1.1.2, 1.1.4 password history, maximum age, minimum length 14; 1.2.2 account lockout threshold | [2](#2-weak-password-policy-with-no-account-lockout) |
| 2.3.8.1, 2.3.9.2 SMB client and server signing (always) | [5](#5-smb-signing-not-required) |
| 18.6.4.4 Turn off multicast name resolution; 18.4.6 NetBT node type; 18.6.4.1 mDNS | [6](#6-llmnr-and-netbios-name-resolution-enabled) |
| 17.1.1 Credential Validation, 17.3.2 Process Creation, 17.6.4 Removable Storage; 18.9.3.1 command line in process events | [7](#7-limited-audit-policy-and-no-central-logging) |
| 18.10.8.1, 18.10.8.3 AutoPlay | [8](#8-no-application-control-or-removable-media-restrictions) |
| 18.10.77.2.1 SmartScreen; 18.9.5.x Virtualization Based Security not set by policy; 2.3.11.6 LAN Manager authentication level | [9](#9-no-security-baseline-applied-through-group-policy) |
| 18.7.1 Print Spooler client connections | [13](#13-print-spooler-running) |
| 18.10.57.3.3.3 RDP drive redirection; 18.10.57.3.10.1 RDP idle time limit; 2.2.19 deny RDP logon for local accounts | [3](#3-shared-local-administrator-account-with-an-old-password-and-no-laps), [9](#9-no-security-baseline-applied-through-group-policy) |

BitLocker is not part of the Level 1 profile, so finding 4 is not reflected in the score.

---

## Checklist status

The Custom Auditing Checklist itself is not in the repository, so this table follows the seven areas listed in README section 7, as in the DC01 report.

| Area | Criterion | Status | Basis |
|---|---|:---:|---|
| 1. Identity and Access Management | User account management | **No** | Finding [3](#3-shared-local-administrator-account-with-an-old-password-and-no-laps) |
| | Password policies | **No** | Finding [2](#2-weak-password-policy-with-no-account-lockout) |
| | Multi-Factor Authentication | **No** | Logon with a password only; no MFA component found (see [items to validate](#items-requiring-further-validation)) |
| 2. Network Security and Firewall Auditing | Network architecture and segmentation | N/A | Assessed in the firewall review, not on WS01 |
| | Firewall configuration and rules | **Yes** | Host firewall enabled on all profiles; only 4 TCP ports reachable from Admin-net. Firewall logging is off (finding [7](#7-limited-audit-policy-and-no-central-logging)). |
| | Real-time network monitoring | **No** | Finding [7](#7-limited-audit-policy-and-no-central-logging) |
| | Network services and protocols | **No** | Findings [5](#5-smb-signing-not-required), [6](#6-llmnr-and-netbios-name-resolution-enabled), [13](#13-print-spooler-running) |
| 3. Policies and Systems Auditing | Approved applications and scheduled tasks | **No** | Finding [1](#1-outdated-third-party-software-with-known-vulnerabilities) and [8](#8-no-application-control-or-removable-media-restrictions). Scheduled tasks are vendor updaters only. |
| | System configuration baselines | **No** | Finding [9](#9-no-security-baseline-applied-through-group-policy); CIS Windows 11 Level 1 score 23% ([baseline assessment](#baseline-assessment)) |
| 4. Data Security and Privacy | Data Loss Prevention | **No** | Finding [8](#8-no-application-control-or-removable-media-restrictions); no DLP agent or policy |
| | Encryption | **No** | Findings [4](#4-disk-not-encrypted-although-tpm-and-secure-boot-are-available), [10](#10-outdated-tls-versions-enabled-on-rdp), [11](#11-weak-cipher-suites-accepted-on-rdp), [12](#12-self-signed-rdp-certificate) |
| | Monitoring and alerts | **No** | Finding [7](#7-limited-audit-policy-and-no-central-logging) |
| 5. Web Application Security | All criteria | N/A | No web server ports or roles on WS01 |
| 6. Incident Response and Breach Management | SIEM integration | **No** | Finding [7](#7-limited-audit-policy-and-no-central-logging) |
| | Alert configuration | **No** | No alerting found; to be confirmed by interview |
| 7. Endpoint and System Hardening | Windows workstation security | **No** | Findings [1](#1-outdated-third-party-software-with-known-vulnerabilities), [9](#9-no-security-baseline-applied-through-group-policy), [13](#13-print-spooler-running). The operating system itself is up to date. |
| | Unix/Linux, web server and database security | N/A | WS01 is a Windows workstation |

---

## Findings

Findings are listed with the most serious first.

### 1. Outdated third-party software with known vulnerabilities

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| **High** | Endpoint and System Hardening (Windows workstation security); Policies and Systems (Approved applications) | WS01, installed applications |

**Observation.** Windows itself is up to date, but most desktop applications were installed in May and July 2022 and have not been updated since. Microsoft Edge and Copilot are current, because Windows updates them.

| Application | Installed version | Status |
|---|---|---|
| Mozilla Firefox | 127.0 (Mozilla Maintenance Service 102.0.1) | June 2024 release; the background update task exists but the browser has not been updated |
| 7-Zip | 22.00 | Affected by CVE-2024-11477 (code execution when opening a crafted archive, fixed in 24.07) and CVE-2025-0411 (Mark-of-the-Web bypass, fixed in 24.09) |
| PuTTY / WinSCP | 0.77 / 5.21.1 | Affected by CVE-2024-31497 (recovery of NIST P-521 private keys from signatures, fixed in PuTTY 0.81 and WinSCP 6.3.3) |
| LibreOffice | 7.3.4.2 | Version 7.3 is end of life (support ended in 2022) |
| Python | 3.10.5 | Python 3.10 reached end of life in October 2026 |
| Notepad++ | 8.4.3 | 2022 release |
| Visual Studio Code | 1.69.1 | 2022 release |
| VMware Tools | 11.3.5 | 2021 release |

**Evidence.** [software](scans/WS01_10.1.0.10_software_2026-12-12.txt) · [schtasks](scans/WS01_10.1.0.10_schtasks_2026-12-12.txt)

**Validation.** The versions were read from the installed software list in the registry on WS01. The CVE applicability is based on the version numbers only; no vulnerability scanner was run and no exploitation was attempted.

**Risk and impact.** A workstation is where users open web pages, archives and documents, so vulnerable browsers, archivers and office software are a likely way in for an attacker. A compromised workstation in the domain gives a foothold towards the servers, especially with the insufficient internal segmentation found in the firewall review.

**Recommendation.** Update or remove each application. Remove software that is not needed (for example the development tools, if WS01 is a normal user workstation). Manage third-party updates centrally, for example with winget, Intune or a software deployment tool, and include them in the patch schedule.

### 2. Weak password policy with no account lockout

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| **High** | Identity and Access Management (Password policies) | WS01, Default Domain Policy as applied to WS01 |

**Observation.** WS01 receives its password policy from the Default Domain Policy. It has no account lockout threshold, a minimum length of 7 characters, no password history, and no maximum password age. Complexity is enabled. The same policy applies to the local `User` account.

**Evidence.** [net-accounts](scans/WS01_10.1.0.10_net-accounts_2026-12-12.txt) · [gpresult](scans/WS01_10.1.0.10_gpresult_2026-12-12.html) · screenshot [bitlocker-passwordpolicy](screenshots/WS01_10.1.0.10_bitlocker-passwordpolicy_2026-12-12.png)

**Validation.** `net accounts` and the gpresult report agree, and gpresult names the Default Domain Policy as the winning GPO. The values match the domain policy reviewed on DC01 (DC01 finding 2).

**Risk and impact.** Without lockout, passwords of local and domain accounts can be guessed without limit, for example over RDP, which is reachable from Admin-net. Short passwords that never expire increase the chance that a guessed or leaked password stays valid.

**Recommendation.** Fix the Default Domain Policy as recommended in the DC01 report: lockout after 5–10 failed attempts, minimum length 14, history 24, and a defined maximum age. WS01 will receive the change automatically.

### 3. Shared local administrator account with an old password and no LAPS

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Identity and Access Management (User account management) | WS01, local account `User` |

**Observation.** The only enabled local account, `User`, is a member of the local Administrators group. Its password was last set on 19 May 2022, and the account has the `PasswordRequired` flag set to False. No LAPS policy is configured, so the local administrator password is not rotated or stored in Active Directory. The built-in Administrator account is disabled, which is good.

**Evidence.** [local-users](scans/WS01_10.1.0.10_local-users_2026-12-12.txt) · screenshot [localadmins-smb](screenshots/WS01_10.1.0.10_localadmins-smb_2026-12-12.png) · [laps](scans/WS01_10.1.0.10_laps_2026-12-12.txt) · [gpresult](scans/WS01_10.1.0.10_gpresult_2026-12-12.html)

**Validation.** Read with `Get-LocalUser` and `Get-LocalGroupMember` on WS01, and confirmed by the gpresult report, which shows the configuration review session running as `WS01\User` with administrator rights. `PasswordRequired` = False means the account is allowed to have an empty password; it does not show that the password is empty, and this was not tested. `LimitBlankPasswordUse` = 1, so an account with an empty password could only log on at the console, not over the network or RDP ([reg-limitblankpassworduse](screenshots/WS01_10.1.0.10_reg-limitblankpassworduse_2026-12-12.png)).

**Risk and impact.** A shared local administrator password that has not changed for four and a half years is likely known to many people. If the same password is used on other machines built from the same image, one leaked password gives administrator access to all of them.

**Recommendation.** Use named domain accounts for administration. Deploy Windows LAPS to manage the local administrator password, and remove the `User` account from Administrators or disable it. Clear the `PasswordRequired` flag (`net user User /passwordreq:yes`).

### 4. Disk not encrypted although TPM and Secure Boot are available

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Data Security and Privacy (Encryption) | WS01, system volume C: |

**Observation.** BitLocker is off: volume C: is fully decrypted with no key protectors. A TPM is present and ready, and Secure Boot is enabled, so the hardware requirements for BitLocker are met.

**Evidence.** [bitlocker](scans/WS01_10.1.0.10_bitlocker_2026-12-12.txt) · screenshot [bitlocker-passwordpolicy](screenshots/WS01_10.1.0.10_bitlocker-passwordpolicy_2026-12-12.png)

**Validation.** `manage-bde -status`, `Get-Tpm` and `Confirm-SecureBootUEFI` on WS01.

**Risk and impact.** Anyone who gets a copy of the disk, for example a stolen laptop or a copied virtual disk file, can read all data on it, including cached credentials and user files.

**Recommendation.** Enable BitLocker with a TPM protector through Group Policy, and back up the recovery keys to Active Directory.

### 5. SMB signing not required

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Network Security (Network services and protocols) | WS01, SMB server and client |

**Observation.** The SMB server neither requires nor enables signing (`RequireSecuritySignature` and `EnableSecuritySignature` are False). The SMB client enables signing but does not require it. SMBv1 is disabled. The SMB ports (139, 445) listen on WS01 but are filtered from Admin-net.

**Evidence.** [smb](scans/WS01_10.1.0.10_smb_2026-12-12.txt) · screenshot [localadmins-smb](screenshots/WS01_10.1.0.10_localadmins-smb_2026-12-12.png) · [listening](scans/WS01_10.1.0.10_listening_2026-12-12.txt) · [nmap-allports](scans/WS01_10.1.0.10_nmap-allports_2026-12-11.nmap)

**Validation.** Read on WS01 with `Get-SmbServerConfiguration` and `Get-SmbClientConfiguration`. It could not be tested from the network, because 445 is filtered from Admin-net. Whether 445 is reachable from WS-net was not tested.

**Risk and impact.** Without signing, an attacker in a position to intercept traffic can relay or tamper with SMB sessions, for example to reuse an administrator's authentication against another host. The same weakness was found on WSUS and SRV01.

**Recommendation.** Require SMB signing for the server and client through Group Policy, together with the servers.

### 6. LLMNR and NetBIOS name resolution enabled

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Network Security (Network services and protocols) | WS01, name resolution |

**Observation.** LLMNR (UDP 5355) and NetBIOS name service (UDP 137, 138) are listening. No policy disables multicast name resolution, and NetBIOS over TCP/IP is at its default setting, which keeps it enabled on an adapter with a static address. mDNS (5353) and SSDP (1900) also listen.

**Evidence.** [listening](scans/WS01_10.1.0.10_listening_2026-12-12.txt) · [llmnr-nbns](scans/WS01_10.1.0.10_llmnr-nbns_2026-12-12.txt) · [services](scans/WS01_10.1.0.10_services_2026-12-12.txt)

**Validation.** The listening ports were read with `Get-NetUDPEndpoint`, and the adapter setting (`TcpipNetbiosOptions` = 0) with `Win32_NetworkAdapterConfiguration`. The LLMNR policy key does not exist. These ports did not answer from Admin-net, so the exposure is within WS-net.

**Risk and impact.** When DNS cannot resolve a name, Windows asks the local network with LLMNR and NetBIOS. Another host in WS-net can answer and capture the user's NTLM authentication, which can then be cracked or relayed.

**Recommendation.** Disable LLMNR ("Turn off multicast name resolution") and NetBIOS over TCP/IP through Group Policy or DHCP options, on all Windows hosts.

### 7. Limited audit policy and no central logging

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Incident Response (SIEM integration); Data Security (Monitoring and alerts); Network Security (Real-time monitoring) | WS01, audit policy and event logs |

**Observation.** The audit policy is at the Windows default level. Logon, account management and policy change events are audited, but Credential Validation, Process Creation, Kerberos, File Share and Removable Storage are not. The Security, System and Application logs are 20 MB and overwrite the oldest events. No PowerShell script block logging is configured, firewall logging is off, and no event forwarding subscription or log agent was found.

**Evidence.** [auditpol](scans/WS01_10.1.0.10_auditpol_2026-12-12.txt) · [eventlogs](scans/WS01_10.1.0.10_eventlogs_2026-12-12.txt) · [ps-logging](scans/WS01_10.1.0.10_ps-logging_2026-12-12.txt) · [firewall](scans/WS01_10.1.0.10_firewall_2026-12-12.txt) · [software](scans/WS01_10.1.0.10_software_2026-12-12.txt)

**Validation.** `auditpol /get /category:*`, `Get-WinEvent -ListLog` and the policy registry keys on WS01. The age of the oldest Security event was not captured (see [limitations](#limitations-and-checks-not-performed)).

**Risk and impact.** Malware execution, credential use and USB copying would leave few or no traces, and the evidence that exists stays on the workstation, where an attacker with administrator rights can delete it.

**Recommendation.** Apply an advanced audit policy through Group Policy (at least Credential Validation, Process Creation with command line, Removable Storage), enable PowerShell script block logging, increase the log sizes, enable firewall logging of dropped packets, and forward logs to a central collector.

### 8. No application control or removable media restrictions

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Policies and Systems (Approved applications); Data Security (Data Loss Prevention) | WS01 |

**Observation.** The effective AppLocker policy is empty and the Application Identity service is stopped, so any user can run any program. USB mass storage is allowed (`USBSTOR` start type 3), and no removable storage policy exists. No DLP agent was found in the installed software.

**Evidence.** [applocker](scans/WS01_10.1.0.10_applocker_2026-12-12.txt) · [usb-dlp](scans/WS01_10.1.0.10_usb-dlp_2026-12-12.txt) · [software](scans/WS01_10.1.0.10_software_2026-12-12.txt)

**Validation.** `Get-AppLockerPolicy -Effective`, the service state and the registry keys on WS01.

**Risk and impact.** Users can run unapproved or malicious programs and copy data to USB drives without control or record.

**Recommendation.** Define the approved applications and enforce them with AppLocker or App Control for Business. Restrict removable storage through Group Policy, at least to read-only, and audit its use.

### 9. No security baseline applied through Group Policy

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Policies and Systems (System configuration baselines) | WS01, Group Policy |

**Observation.** Only the Default Domain Policy and the local policy apply to WS01. The WS-all GPO in the domain is empty (see the DC01 report), and no user policy settings apply. As a result WS01 runs mostly with Windows defaults: Defender tamper protection, potentially unwanted application protection and network protection are off, and the settings in findings 3–8 are not managed. The local policy also disables the intranet update service location, so WS01 takes updates directly from Microsoft instead of WSUS.

**Evidence.** [gpresult](scans/WS01_10.1.0.10_gpresult_2026-12-12.html) · [defender](scans/WS01_10.1.0.10_defender_2026-12-12.txt) · [wu-policy](scans/WS01_10.1.0.10_wu-policy_2026-12-12.txt)

**Validation.** The gpresult report lists the applied GPOs and the winning GPO for each setting. The Defender values were read with `Get-MpComputerStatus` and `Get-MpPreference`.

**Risk and impact.** Without a managed baseline, the workstation's security depends on how it was installed, and settings drift between machines. Defender protections that are off by default reduce resistance to malware and tampering.

**Recommendation.** Apply Microsoft's Windows 11 security baseline through a GPO linked to the workstation OU (for example the existing WS-all GPO), including Defender tamper, PUA and network protection, and decide whether workstations should use WSUS or Windows Update.

### 10. Outdated TLS versions enabled on RDP

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Data Security and Privacy (Encryption) | WS01, Remote Desktop (3389) |

**Observation.** RDP accepts TLS 1.0 and TLS 1.1 as well as 1.2 and 1.3. TLS Fallback SCSV is not supported, so a forced downgrade to an older version is not blocked. SSLv2 and SSLv3 are disabled.

**Evidence.** [sslscan-rdp](scans/WS01_10.1.0.10_sslscan-rdp_2026-12-12.txt) · screenshot [sslscan-rdp-ciphers](screenshots/WS01_10.1.0.10_sslscan-rdp-ciphers_2026-12-12.png)

**Validation.** sslscan from Kali. The gpresult report shows no SCHANNEL settings applied by Group Policy, which fits the Windows defaults. The SCHANNEL registry key itself was not read on WS01.

**Risk and impact.** TLS 1.0 and 1.1 are deprecated and have known weaknesses. The impact is limited because NLA is required, but the protocols should not be offered.

**Recommendation.** Disable TLS 1.0 and 1.1 in SCHANNEL through Group Policy, together with DC01 and SRV01.

### 11. Weak cipher suites accepted on RDP

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Low | Data Security and Privacy (Encryption) | WS01, Remote Desktop (3389) |

**Observation.** The TLS 1.2 cipher suites include suites with static RSA key exchange, which give no forward secrecy (AES256-GCM-SHA384 is even the preferred TLS 1.2 suite), and CBC suites with SHA-1. No 3DES or RC4 suites are accepted, unlike on DC01 and SRV01.

**Evidence.** [sslscan-rdp](scans/WS01_10.1.0.10_sslscan-rdp_2026-12-12.txt)

**Validation.** sslscan from Kali.

**Risk and impact.** Recorded RDP traffic could be decrypted later if the server's private key is ever obtained. The practical risk is low.

**Recommendation.** Restrict the cipher suite order to ECDHE suites with AES-GCM through Group Policy.

### 12. Self-signed RDP certificate

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Low | Data Security and Privacy (Encryption) | WS01, Remote Desktop (3389) |

**Observation.** The RDP certificate is issued by WS01 to itself (`CN=WS01.ad.ttc60z.vle.fi`, RSA 2048, SHA-256), valid from 1 September 2026 to 3 March 2027.

**Evidence.** [rdp-cert](scans/WS01_10.1.0.10_rdp-cert_2026-12-12.txt) · [nmap-3389](scans/WS01_10.1.0.10_nmap-3389_2026-12-11.xml) · screenshot [rdp-cert](screenshots/WS01_10.1.0.10_rdp-cert_2026-12-12.png)

**Validation.** openssl, sslscan and nmap report the same subject, issuer and validity dates.

**Risk and impact.** Clients cannot verify the certificate, so users get used to accepting certificate warnings, which makes interception easier to hide.

**Recommendation.** Issue RDP certificates from an internal certificate authority (AD CS), as recommended for DC01.

### 13. Print Spooler running

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Low | Endpoint and System Hardening (Windows workstation security) | WS01, Print Spooler service |

**Observation.** The Print Spooler is running with startup type Automatic, and its RPC endpoint listens on TCP 49673. The port is not reachable from Admin-net.

**Evidence.** [services](scans/WS01_10.1.0.10_services_2026-12-12.txt) · [listening](scans/WS01_10.1.0.10_listening_2026-12-12.txt)

**Validation.** `Get-Service` and `Get-NetTCPConnection` on WS01; the port did not appear in the full TCP scan from Kali.

**Risk and impact.** The Print Spooler has a history of serious vulnerabilities, such as PrintNightmare. WS01 is up to date and the service is not reachable from Admin-net, so the risk is low, but it is unnecessary if the workstation does not print.

**Recommendation.** Disable the Print Spooler if printing is not needed; otherwise restrict Point and Print through Group Policy.

---

## Items requiring further validation

| Item | Observation | Needs |
|---|---|---|
| **Update source for workstations** | WS01 takes updates directly from Microsoft, because the local policy disables the WSUS location. The operating system is current, but this differs from the planned WSUS setup. | Decision on whether workstations should use WSUS (with the WSUS review, Kari) |
| **Management services reachable from Admin-net** | RDP (3389) and RPC (135) are reachable from 10.2.0.0/24. This may be intended for an admin network. The remote address filter of the RDP firewall rules was not captured, so the final report's WIN-R16 (RDP rules allow any source) is confirmed only for WSUS and SRV01. A targeted nmap scan on 12 December confirmed that SMB (139, 445) and WinRM (5985, 5986) are filtered and RDP requires NLA ([nmap-management](screenshots/WS01_10.1.0.10_nmap-management_2026-12-12.png)). | Firewall review (Petra) and `Get-NetFirewallRule -DisplayGroup 'Remote Desktop' \| Get-NetFirewallAddressFilter` on WS01 |
| **Unknown account with OneDrive tasks** | OneDrive tasks exist for an account with the SID `S-1-5-21-913888919-734266397-3567599469-1103`, which does not belong to the AD-TTC60Z domain and cannot be resolved. It is probably a leftover profile from an earlier domain. | Check the user profiles on WS01 and remove stale ones |
| **Build number reported over RDP** | RDP reported product version 10.0.26100, while the registry shows build 26300.10251. The local value was used in this report. | No action; noted for consistency |
| **Multi-Factor Authentication and alerting** | Logon on WS01 uses a password only, and no alerting was found. | Interview on how users and administrators are expected to authenticate, and who handles alerts |

---

## Controls found to be compliant

| Control | Observation | Evidence |
|---|---|---|
| **Operating system up to date** | Windows 11 26H2 build 26300.10251; latest security update installed 2026-12-10, Windows Update ran on 2026-12-12. | os-build, hotfix, wu-policy, build-updates (screenshot) |
| **Host firewall filters inbound traffic** | All profiles are enabled. From Admin-net only 4 TCP ports answer, and ping, traceroute and UDP probes are dropped. | firewall, nmap-allports, nmap-udp, ping, traceroute |
| **RDP requires Network Level Authentication** | nmap found only CredSSP (NLA) and RDSTLS security layers. The Remote Desktop Users group is empty. | nmap-rdp, local-users |
| **Malware protection active** | Microsoft Defender Antivirus is running with real-time protection on, signatures updated on the day of the review, and no exclusions. | defender, defender-firewall (screenshot) |
| **Credential Guard and LSA protection** | Virtualization-based security and Credential Guard are running, and LSA protection is enabled (`RunAsPPL` = 2). | lsa-ntlm |
| **LM hashes not stored, anonymous SAM access restricted** | `NoLMHash` = 1, `RestrictAnonymousSAM` = 1. | lsa-ntlm |
| **User Account Control enabled** | UAC is on, administrators are prompted for consent, and prompts use the secure desktop. | uac |
| **Built-in Administrator and Guest disabled** | Both accounts are disabled; no local account other than `User` is enabled. | local-users |
| **SMBv1 disabled, only default shares** | `EnableSMB1Protocol` is False, and only ADMIN$, C$ and IPC$ exist. | smb |
| **TPM and Secure Boot** | A TPM is present and ready, and Secure Boot is enabled. | bitlocker |
| **Remote management services off** | Remote Registry is disabled, and WinRM and UPnP are stopped; WinRM 5985/5986 filtered from Admin-net. | services, nmap-management (screenshot) |
| **Domain trust and time** | The secure channel to DC01 is in good condition, and time is synchronised from DC01. | secure-channel, w32time |
| **No unexpected scheduled tasks** | Tasks outside the Microsoft folder are Edge, Google, Firefox and OneDrive updaters only. | schtasks |

---

## Limitations and checks not performed

| Limitation | Effect |
|---|---|
| **No authenticated network checks** | SMB (445) is filtered from Admin-net, so the planned checks as `user1` (shares, password policy over SMB) could not be run. The same settings were read locally instead. |
| **Some local values not captured** | Because of PowerShell table formatting, the RDP-Tcp registry values, the time of the oldest Security event, the remote addresses of the RDP firewall rules and the PowerShell v2 state are missing from the output. NLA was confirmed by nmap instead. |
| **CIS-CAT measures configured policy** | The CIS score counts secure defaults that are not set by policy as failures, and the benchmark targets the Enterprise edition while WS01 runs Education. The score is used as a measure of baseline coverage, and individual failures were used as findings only where the setting on WS01 was also checked. |
| **No vulnerability scan** | No vulnerability scanner was run on WS01. The software assessment in finding 1 is based on version numbers, and no exploitation, password guessing or hash cracking was performed. |
| **Update assessment** | `Get-HotFix` does not list every update. The conclusion that Windows is current rests on the build revision and the Windows Update history. |
| **Organisational controls and checklist wording** | MFA, alert handling and the intended access rules cannot be established from the configuration alone, and the Custom Auditing Checklist is not in the repository. |

---

## Evidence collected

All files are in [scans/](scans/) and [screenshots/](screenshots/), named `WS01_10.1.0.10_[tool]_[date]`. On Kali and on WS01 the files were first named with 2026-12-10 because the date variable was not updated; they were renamed to the date each test actually ran. The nmap command lines inside the files still show the original names.

### Unauthenticated testing on 11–12 December 2026

| Evidence | What it shows | Files |
|---|---|---|
| ping | No ICMP echo reply from Admin-net | [txt](scans/WS01_10.1.0.10_ping_2026-12-11.txt) · [png](screenshots/WS01_10.1.0.10_ping_2026-12-11.png) |
| traceroute | Path through OPNsense, no reply from WS01 | [txt](scans/WS01_10.1.0.10_traceroute_2026-12-11.txt) · [png](screenshots/WS01_10.1.0.10_traceroute_2026-12-11.png) |
| nmap-allports | All TCP ports | [nmap](scans/WS01_10.1.0.10_nmap-allports_2026-12-11.nmap) · [xml](scans/WS01_10.1.0.10_nmap-allports_2026-12-11.xml) · [gnmap](scans/WS01_10.1.0.10_nmap-allports_2026-12-11.gnmap) · [png](screenshots/WS01_10.1.0.10_nmap-allports_2026-12-11.png) |
| nmap-udp | Top 50 UDP ports | [txt](scans/WS01_10.1.0.10_nmap-udp_2026-12-11.txt) · [png](screenshots/WS01_10.1.0.10_nmap-udp_2026-12-11.png) |
| nmap-3389 | RDP version, host and domain names, certificate | [nmap](scans/WS01_10.1.0.10_nmap-3389_2026-12-11.nmap) · [xml](scans/WS01_10.1.0.10_nmap-3389_2026-12-11.xml) · [gnmap](scans/WS01_10.1.0.10_nmap-3389_2026-12-11.gnmap) · [png](screenshots/WS01_10.1.0.10_nmap-3389_2026-12-11.png) |
| nmap-other | Versions on 135, 5040 and 7680 | [nmap](scans/WS01_10.1.0.10_nmap-other_2026-12-12.nmap) · [xml](scans/WS01_10.1.0.10_nmap-other_2026-12-12.xml) · [gnmap](scans/WS01_10.1.0.10_nmap-other_2026-12-12.gnmap) · [png](screenshots/WS01_10.1.0.10_nmap-other_2026-12-12.png) |
| nmap-rdp | RDP security layers (NLA) | [txt](scans/WS01_10.1.0.10_nmap-rdp_2026-12-12.txt) · [png](screenshots/WS01_10.1.0.10_nmap-rdp_2026-12-12.png) |
| sslscan-rdp | TLS versions, ciphers and certificate on RDP | [txt](scans/WS01_10.1.0.10_sslscan-rdp_2026-12-12.txt) · [ciphers](screenshots/WS01_10.1.0.10_sslscan-rdp-ciphers_2026-12-12.png) · [cert](screenshots/WS01_10.1.0.10_sslscan-rdp-cert_2026-12-12.png) |
| rdp-cert | RDP certificate subject, issuer and dates | [txt](scans/WS01_10.1.0.10_rdp-cert_2026-12-12.txt) · [png](screenshots/WS01_10.1.0.10_rdp-cert_2026-12-12.png) |

### Configuration review on WS01 on 12 December 2026

| Area | Evidence files |
|---|---|
| **Baseline tool** | [cis-cat-win11-enterprise](scans/WS01_10.1.0.10_cis-cat-win11-enterprise_2026-12-12.html) · screenshots [cis-cat-start](screenshots/WS01_10.1.0.10_cis-cat-start_2026-12-12.png), [cis-cat-complete](screenshots/WS01_10.1.0.10_cis-cat-complete_2026-12-12.png) |
| **System and updates** | [os-build](scans/WS01_10.1.0.10_os-build_2026-12-12.txt) · [hotfix](scans/WS01_10.1.0.10_hotfix_2026-12-12.txt) · [wu-policy](scans/WS01_10.1.0.10_wu-policy_2026-12-12.txt) |
| **Accounts and passwords** | [local-users](scans/WS01_10.1.0.10_local-users_2026-12-12.txt) · [net-accounts](scans/WS01_10.1.0.10_net-accounts_2026-12-12.txt) · [laps](scans/WS01_10.1.0.10_laps_2026-12-12.txt) · [uac](scans/WS01_10.1.0.10_uac_2026-12-12.txt) |
| **Group Policy** | [gpresult](scans/WS01_10.1.0.10_gpresult_2026-12-12.html) · [applocker](scans/WS01_10.1.0.10_applocker_2026-12-12.txt) |
| **Protection** | [defender](scans/WS01_10.1.0.10_defender_2026-12-12.txt) · [firewall](scans/WS01_10.1.0.10_firewall_2026-12-12.txt) · [rdp-fwrules](scans/WS01_10.1.0.10_rdp-fwrules_2026-12-12.txt) · [bitlocker](scans/WS01_10.1.0.10_bitlocker_2026-12-12.txt) · [lsa-ntlm](scans/WS01_10.1.0.10_lsa-ntlm_2026-12-12.txt) |
| **Protocols and services** | [smb](scans/WS01_10.1.0.10_smb_2026-12-12.txt) · [rdp](scans/WS01_10.1.0.10_rdp_2026-12-12.txt) · [llmnr-nbns](scans/WS01_10.1.0.10_llmnr-nbns_2026-12-12.txt) · [services](scans/WS01_10.1.0.10_services_2026-12-12.txt) · [listening](scans/WS01_10.1.0.10_listening_2026-12-12.txt) |
| **Software and tasks** | [software](scans/WS01_10.1.0.10_software_2026-12-12.txt) · [schtasks](scans/WS01_10.1.0.10_schtasks_2026-12-12.txt) · [usb-dlp](scans/WS01_10.1.0.10_usb-dlp_2026-12-12.txt) |
| **Logging and time** | [auditpol](scans/WS01_10.1.0.10_auditpol_2026-12-12.txt) · [eventlogs](scans/WS01_10.1.0.10_eventlogs_2026-12-12.txt) · [ps-logging](scans/WS01_10.1.0.10_ps-logging_2026-12-12.txt) · [w32time](scans/WS01_10.1.0.10_w32time_2026-12-12.txt) · [secure-channel](scans/WS01_10.1.0.10_secure-channel_2026-12-12.txt) |

Two of these files are empty or nearly empty because the check returned nothing: ps-logging (no PowerShell logging policy) and laps (no LAPS policy). An empty result is the finding in each case. The CIS-CAT report was renamed from the tool's own file name to the team's format, with its contents unchanged.

**Screenshots.** Four screenshots from the WS01 console support the text files: [build-updates](screenshots/WS01_10.1.0.10_build-updates_2026-12-12.png) (build and newest updates), [defender-firewall](screenshots/WS01_10.1.0.10_defender-firewall_2026-12-12.png) (real-time protection, signatures, firewall profiles), [bitlocker-passwordpolicy](screenshots/WS01_10.1.0.10_bitlocker-passwordpolicy_2026-12-12.png) (BitLocker status and `net accounts`) and [localadmins-smb](screenshots/WS01_10.1.0.10_localadmins-smb_2026-12-12.png) (local Administrators and SMB settings). `Format-Table` was added to the commands so both results show on one screen.

**Additional screenshots (Kari, 12 December 2026).** [nmap-management](screenshots/WS01_10.1.0.10_nmap-management_2026-12-12.png) (management ports 135, 139, 445, 3389, 5985, 5986 and RDP security layers) and [reg-limitblankpassworduse](screenshots/WS01_10.1.0.10_reg-limitblankpassworduse_2026-12-12.png) (blank-password logon limited to the console). The nmap text output `WS01_10.1.0.10_Nmap_Management_2026-12-12.txt` is on Kali and should be added to `scans/` as `WS01_10.1.0.10_nmap-management_2026-12-12.txt`.

---

## Summary

WS01 is in better condition than the servers. Windows 11 is fully up to date, the host firewall leaves only four TCP ports reachable from Admin-net and drops everything else, RDP requires Network Level Authentication, Microsoft Defender is active, and modern Windows protections such as Credential Guard, LSA protection and UAC are running. The built-in Administrator and Guest accounts are disabled, and SMBv1 is off.

The weaknesses are in what the operating system's own updates do not cover and what Group Policy does not set. Most desktop applications have not been updated since 2022, including a browser, an archiver and SSH tools with known vulnerabilities. The domain password policy has no lockout, administration relies on one shared local account with a 2022 password and no LAPS, and the disk is not encrypted although the hardware supports it.

As on DC01, most of the remaining findings — SMB signing, LLMNR and NetBIOS, the audit policy, application control, removable media and the RDP TLS settings — share one cause: no security baseline is applied, because only the Default Domain Policy reaches the workstation. CIS-CAT confirms this: WS01 passes only 87 of 371 Level 1 recommendations (23%), mainly because almost no settings are configured by policy. Applying Microsoft's Windows 11 baseline through the existing WS-all GPO, adding LAPS and BitLocker, and bringing the third-party software under update management would resolve most of the findings.
