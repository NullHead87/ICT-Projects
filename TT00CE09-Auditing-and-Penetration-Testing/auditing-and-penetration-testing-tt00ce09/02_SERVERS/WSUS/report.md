# WSUS Audit Report

**Windows Server Update Services · 10.3.0.11 · Servers-net**

| | |
|---|---|
| **System** | WSUS — Windows Server 2019 Standard member server with the WSUS, IIS and Windows Internal Database roles |
| **Domain** | ad.ttc60z.vle.fi (computer object in OU=Servers) |
| **IP address** | 10.3.0.11 |
| **Auditor** | Kari Jänkälä (AG3021) |
| **Test dates** | 21 and 26 October 2026 (local review) · 4 November 2026 (network tests and WSUS review) · 11 and 20 November 2026 (version checks, Nessus) · 1 December 2026 (logging, Group Policy, shares) |
| **Tested from** | Kali-WS, Admin-net (10.2.0.118) and the WSUS console (VMRC) |
| **Access used** | None (network scans) · local Administrator in the Nessus credentialed scan and on the console (read-only review) |
| **Tools** | nmap 7.99, sslscan, OpenSSL, Nessus Essentials (credentialed scan), PowerShell, WSUS administration API, netsh, secedit, auditpol, gpresult, nltest |

Scanner results were treated as supporting evidence. Each finding has a **Validation** line that says how the result was confirmed on the host. All checks on WSUS were read-only. The finding IDs in the last column of the table below are the consolidated risk IDs used in the final team report (section 4.2, risks WIN-R01–WIN-R19).

---

## Contents

- [Results at a glance](#results-at-a-glance)
- [System overview](#system-overview)
- [Checklist status](#checklist-status)
- [Findings](#findings)
- [Items requiring further validation](#items-requiring-further-validation)
- [Controls found to be compliant](#controls-found-to-be-compliant)
- [Limitations and checks not performed](#limitations-and-checks-not-performed)
- [Evidence collected](#evidence-collected)
- [Summary](#summary)

---

## Results at a glance

| Findings | Items to validate | Compliant controls |
|:---:|:---:|:---:|
| **11** | **4** | **9** |

| # | Finding | Risk | Audit area | Final report |
|:---:|---|:---:|---|:---:|
| 1 | [Windows security updates missing since October 2023](#1-windows-security-updates-missing-since-october-2023) | **High** | Endpoint and System Hardening | WIN-R01 |
| 2 | [WSUS remote code execution vulnerability CVE-2025-59287 not patched](#2-wsus-remote-code-execution-vulnerability-cve-2025-59287-not-patched) | **High** | Endpoint and System Hardening | WIN-R04 |
| 3 | [WSUS update service not operational](#3-wsus-update-service-not-operational) | Medium | Endpoint and System Hardening | WIN-R05 |
| 4 | [Outdated VMware Tools](#4-outdated-vmware-tools) | Medium | Endpoint and System Hardening | WIN-R02 |
| 5 | [SMB signing not required](#5-smb-signing-not-required) | Medium | Network Security | WIN-R06 |
| 6 | [Deprecated TLS versions and 3DES on RDP](#6-deprecated-tls-versions-and-3des-on-rdp) | Medium | Data Security and Privacy | WIN-R08 |
| 7 | [Incomplete audit policy and no central log collection](#7-incomplete-audit-policy-and-no-central-log-collection) | Medium | Incident Response | WIN-R10 |
| 8 | [No security baseline applied through Group Policy](#8-no-security-baseline-applied-through-group-policy) | Medium | Policies and Systems | WIN-R11 |
| 9 | [WinVerifyTrust signature padding check not enabled](#9-winverifytrust-signature-padding-check-not-enabled) | Medium | Endpoint and System Hardening | WIN-R12 |
| 10 | [RDP firewall rules allow any source address](#10-rdp-firewall-rules-allow-any-source-address) | Low | Network Security | WIN-R16 |
| 11 | [Self-signed RDP certificate](#11-self-signed-rdp-certificate) | Low | Data Security and Privacy | WIN-R17 |

*Risk ratings are the auditor's judgement of likelihood and impact in this environment.*

---

## System overview

| | |
|---|---|
| **Operating system** | Windows Server 2019 Standard, version 1809, build 17763.4974 (UBR 4974) |
| **Newest installed updates** | KB5031361 (2023-10 cumulative update) and KB5031222 (.NET), both installed 13.10.2023 |
| **Windows Update** | Policy `AUOptions = 3` (download and notify); `WUServer` not set, so WSUS takes its own updates from Microsoft. The 2026-09 cumulative update KB5122876 was downloaded but not installed. |
| **Roles** | WSUS (UpdateServices, WID database), Web Server (IIS), File and Storage Services |
| **WSUS** | Synchronises from Microsoft Update; automatic synchronisation off; last successful (manual) synchronisation 13.10.2023; 0 registered clients; 277 update records (254 approved, 23 not approved) |
| **Group Policy** | Default Domain Policy and Local Group Policy only |
| **Windows Firewall** | All profiles enabled, inbound blocked by default |
| **TCP ports open from Admin-net** | 80 (IIS), 135 (RPC), 139 (NetBIOS), 445 (SMB), 3389 (RDP), 8530 (WSUS HTTP), 8531 (WSUS HTTPS, no certificate), 49669 (RPC). WinRM 5985/5986 filtered. |
| **Domain connectivity** | DC01 found through DNS SRV and nltest, LDAP 389 reachable, secure channel in good condition |

---

## Checklist status

The Custom Auditing Checklist is not in the repository, so this table follows the seven areas in README section 7, as in the DC01 and WS01 reports.

| Area | Criterion | Status | Basis |
|---|---|:---:|---|
| 1. Identity and Access Management | User account management | Partly | RDP logon limited to Administrators and Remote Desktop Users; local account settings not reviewed on WSUS |
| | Password policies | **No** | Default Domain Policy applies (gpresult); its values are the weak domain policy (WIN-R03, DC01-R02) |
| | Multi-Factor Authentication | **No** | Password logon only |
| 2. Network Security and Firewall Auditing | Firewall configuration and rules | Partly | Host firewall on; RDP rules allow any source (finding [10](#10-rdp-firewall-rules-allow-any-source-address)) |
| | Network services and protocols | **No** | Findings [2](#2-wsus-remote-code-execution-vulnerability-cve-2025-59287-not-patched), [5](#5-smb-signing-not-required) |
| | Real-time network monitoring | **No** | Finding [7](#7-incomplete-audit-policy-and-no-central-log-collection) |
| 3. Policies and Systems Auditing | System configuration baselines | **No** | Finding [8](#8-no-security-baseline-applied-through-group-policy) |
| 4. Data Security and Privacy | Encryption | **No** | Findings [3](#3-wsus-update-service-not-operational) (HTTPS), [6](#6-deprecated-tls-versions-and-3des-on-rdp), [11](#11-self-signed-rdp-certificate) |
| | Monitoring and alerts | **No** | Finding [7](#7-incomplete-audit-policy-and-no-central-log-collection) |
| 5. Web Application Security | All criteria | N/A | IIS hosts only the WSUS web services; no web application in scope |
| 6. Incident Response and Breach Management | SIEM integration | **No** | Finding [7](#7-incomplete-audit-policy-and-no-central-log-collection) |
| 7. Endpoint and System Hardening | Windows server security | **No** | Findings [1](#1-windows-security-updates-missing-since-october-2023), [2](#2-wsus-remote-code-execution-vulnerability-cve-2025-59287-not-patched), [4](#4-outdated-vmware-tools), [9](#9-winverifytrust-signature-padding-check-not-enabled) |

---

## Findings

### 1. Windows security updates missing since October 2023

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| **High** | Endpoint and System Hardening (patch management) | WSUS | WIN-R01 |

**Observation.** WSUS runs build 17763.4974. The newest installed cumulative update is KB5031361 from 13 October 2023, and the installed hotfix list jumps from June 2020 straight to October 2023. Windows Update has since downloaded the 2026-09 cumulative update (KB5122876) and the 2026-10 .NET update, but neither is installed. The policy `AUOptions = 3` downloads updates and waits for someone to install them, which explains why they stay pending. Defender intelligence updates still install daily, so the update channel itself works.

Nessus reported missing cumulative updates from November 2023 (KB5032196) to September 2026 (KB5122876). In every plugin `ntoskrnl.exe` is 10.0.17763.4974, while the fixed version is 10.0.17763.9245. Nessus also reported missing .NET Framework 4.7.2 updates (July 2026, KB5100989) and an outdated `curl.exe` 8.0.1 in `System32` and `SysWOW64`. The curl files are the copies shipped with Windows and are updated by the cumulative updates.

**Evidence.** Screenshots [powershell-hotfix](screenshots/WSUS_10.3.0.11_powershell-hotfix_2026-10-26.png) · [powershell-exact-build](screenshots/WSUS_10.3.0.11_powershell-exact-build_2026-10-26.png) · [powershell-cumulative-update-history](screenshots/WSUS_10.3.0.11_powershell-cumulative-update-history_2026-11-04.png) · [powershell-pending-updates](screenshots/WSUS_10.3.0.11_powershell-pending-updates_2026-11-04.png) · [powershell-update-history](screenshots/WSUS_10.3.0.11_powershell-update-history_2026-11-04.png) · [powershell-update-policy](screenshots/WSUS_10.3.0.11_powershell-update-policy_2026-12-01.png) · Nessus [kb5032196](screenshots/WSUS_10.3.0.11_nessus-kb5032196_2026-11-20.png), [kb5040430](screenshots/WSUS_10.3.0.11_nessus-kb5040430_2026-11-20.png), [kb5041578](screenshots/WSUS_10.3.0.11_nessus-kb5041578_2026-11-20.png), [kb5046615](screenshots/WSUS_10.3.0.11_nessus-kb5046615_2026-11-20.png), [kb5099538](screenshots/WSUS_10.3.0.11_nessus-kb5099538_2026-11-20.png), [kb5122876](screenshots/WSUS_10.3.0.11_nessus-kb5122876_2026-11-20.png), [dotnet-july2026](screenshots/WSUS_10.3.0.11_nessus-dotnet-july2026_2026-11-20.png), [dotnet-kb5100989](screenshots/WSUS_10.3.0.11_nessus-dotnet-kb5100989_2026-11-20.png), [curl](screenshots/WSUS_10.3.0.11_nessus-curl_2026-11-20.png) · [powershell-curl-version](screenshots/WSUS_10.3.0.11_powershell-curl-version_2026-11-11.png) · [powershell-dotnet-version](screenshots/WSUS_10.3.0.11_powershell-dotnet-version_2026-11-11.png)

**Validation.** The build number (registry UBR) and `Get-HotFix` agree with the Nessus kernel version. The Windows Update history and the list of downloaded but uninstalled updates come from the Windows Update COM API on the host. The Nessus scan authenticated successfully over SMB ([credential status](screenshots/WSUS_10.3.0.11_nessus-credential-status_2026-11-20.png)).

**Risk and impact.** Three years of missing cumulative updates leave publicly known Windows vulnerabilities open, including several remote code execution flaws listed by Nessus. Exploitation was not tested.

**Recommendation.** Install the pending cumulative update and the .NET update after a backup, and change the update policy so that updates are installed automatically in a maintenance window instead of only downloaded.

### 2. WSUS remote code execution vulnerability CVE-2025-59287 not patched

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| **High** | Endpoint and System Hardening (patch management) | WSUS service, TCP 8530/8531 | WIN-R04 |

**Observation.** Nessus reported the WSUS-specific update KB5070883 as missing (CVE-2025-59287, remote code execution in the WSUS service). The newest `Microsoft.UpdateServices.BaseApi.dll` on the host is 10.0.17763.2931, while the fixed version is 10.0.17763.7922. The WSUS web service (IIS on TCP 8530) answered from Admin-net.

**Evidence.** [nessus-kb5070883-wsus-rce](screenshots/WSUS_10.3.0.11_nessus-kb5070883-wsus-rce_2026-11-20.png) · [powershell-wsus-baseapi-version](screenshots/WSUS_10.3.0.11_powershell-wsus-baseapi-version_2026-11-20.png) · [nmap-initial](screenshots/WSUS_10.3.0.11_nmap-initial_2026-11-04.png) · [nmap-fulltcp](screenshots/WSUS_10.3.0.11_nmap-fulltcp_2026-11-04.png)

**Validation.** The DLL versions under `C:\Windows\WinSxS` were listed locally and are all older than the fixed version, which confirms the Nessus result. Exploitation was not attempted.

**Risk and impact.** CVE-2025-59287 lets an unauthenticated attacker run code on the WSUS server by sending crafted requests to the WSUS web service. It has a CVSS score of 9.8, CISA added it to its Known Exploited Vulnerabilities catalogue on 24 October 2025, and public exploit code exists. A compromised WSUS server could also be used to distribute malicious updates to its clients. Port 8530 is reachable from Admin-net and, because of the broad inter-VLAN rules (FW-R01), possibly from other segments. This is the most serious technical weakness found on WSUS.

**Recommendation.** Install the current cumulative update, which includes the fix, as the first action. Until then, block TCP 8530/8531 at the host firewall or stop the WSUS role if the server is not needed (see finding 3).

### 3. WSUS update service not operational

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Endpoint and System Hardening (patch management); Data Security (encryption) | WSUS service | WIN-R05 |

**Observation.** The last successful synchronisation was started manually on 13 October 2023. Automatic synchronisation is off. The server has no registered client computers, although the target groups Servers and Workstations exist. It holds 277 update records, of which 254 are approved. IIS has an HTTPS binding on TCP 8531, but no SSL certificate is bound to it, and TLS negotiation fails.

**Evidence.** [powershell-wsus-last-sync](screenshots/WSUS_10.3.0.11_powershell-wsus-last-sync_2026-11-04.png) · [powershell-wsus-sync-schedule](screenshots/WSUS_10.3.0.11_powershell-wsus-sync-schedule_2026-11-04.png) · [powershell-wsus-clients](screenshots/WSUS_10.3.0.11_powershell-wsus-clients_2026-11-04.png) · [powershell-wsus-update-approvals](screenshots/WSUS_10.3.0.11_powershell-wsus-update-approvals_2026-11-04.png) · [powershell-wsus-target-groups](screenshots/WSUS_10.3.0.11_powershell-wsus-target-groups_2026-11-04.png) · [powershell-wsus-configuration](screenshots/WSUS_10.3.0.11_powershell-wsus-configuration_2026-11-04.png) · [powershell-iis-bindings](screenshots/WSUS_10.3.0.11_powershell-iis-bindings_2026-11-04.png) · [netsh-sslcert](screenshots/WSUS_10.3.0.11_netsh-sslcert_2026-11-04.png) · [sslscan](screenshots/WSUS_10.3.0.11_sslscan_2026-11-04.png) · [openssl-tls12](screenshots/WSUS_10.3.0.11_openssl-tls12_2026-11-04.png)

**Validation.** Read through the WSUS administration API (`Microsoft.UpdateServices.Administration`) on the host. The HTTPS failure was seen from Kali with both sslscan and OpenSSL and explained locally by the empty `netsh http show sslcert` output.

**Risk and impact.** The server does not do its job: no host in the domain takes updates from it. DC01 and SRV01 are years behind on updates, and WS01 bypasses WSUS through its local policy. Clients configured to use the HTTPS endpoint would likely be unable to connect at all, and clients configured for HTTP would communicate with the server without transport encryption.

**Recommendation.** Decide whether WSUS is needed. If it is, enable scheduled synchronisation, bind a trusted certificate to TCP 8531 and point the domain hosts to WSUS through Group Policy. If it is not, remove the role and the server, which also removes finding 2.

### 4. Outdated VMware Tools

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Endpoint and System Hardening (third-party software) | WSUS, VMware Tools | WIN-R02 |

**Observation.** VMware Tools 11.0.5 is installed (installer version 11.0.5.15389592, installed 27 May 2020; file version 11.0.5.17716 in Nessus). Nessus associated it with VMSA-2021-0013, VMSA-2022-0024, VMSA-2025-0005 (CVE-2025-22230) and VMSA-2025-0015.

**Evidence.** [powershell-vmware-tools-version](screenshots/WSUS_10.3.0.11_powershell-vmware-tools-version_2026-11-11.png) · Nessus [vmware-tools](screenshots/WSUS_10.3.0.11_nessus-vmware-tools_2026-11-20.png), [vmsa-2021-0013](screenshots/WSUS_10.3.0.11_nessus-vmware-vmsa-2021-0013_2026-11-20.png), [vmsa-2022-0024](screenshots/WSUS_10.3.0.11_nessus-vmware-vmsa-2022-0024_2026-11-20.png), [cve-2025-22230](screenshots/WSUS_10.3.0.11_nessus-vmware-cve-2025-22230_2026-11-20.png)

**Validation.** Installed version read from the uninstall registry key. The advisories are local privilege escalation and authentication bypass flaws inside the guest; their conditions were not tested.

**Risk and impact.** A user or malware with normal rights on the server could gain administrator rights through the vulnerable guest tools.

**Recommendation.** Upgrade VMware Tools to a supported version (12.5.4 or later) together with SRV01 and WS01.

### 5. SMB signing not required

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Network Security (network services and protocols) | WSUS, TCP 445 | WIN-R06 |

**Observation.** SMB signing is not required (`RequireSecuritySignature = False`). `EnableSecuritySignature` is also False, but that value has no effect on SMB 2 and 3, which is why nmap reports signing as "enabled but not required". SMBv1 is disabled; SMB 2.0.2–3.1.1 are offered. TCP 445 is reachable from Admin-net. Besides the default shares, WSUS publishes `WsusContent` and `UpdateServicesPackages` (Everyone: Read) and `WSUSTemp`; read access for clients is normal for WSUS.

**Evidence.** [nmap-smb](screenshots/WSUS_10.3.0.11_nmap-smb_2026-11-04.png) · [powershell-smb-config](screenshots/WSUS_10.3.0.11_powershell-smb-config_2026-11-04.png) · [powershell-smb-shares](screenshots/WSUS_10.3.0.11_powershell-smb-shares_2026-12-01.png) · [powershell-smb-share-permissions](screenshots/WSUS_10.3.0.11_powershell-smb-share-permissions_2026-12-01.png)

**Validation.** nmap `smb2-security-mode` from Kali and `Get-SmbServerConfiguration` on the host agree.

**Risk and impact.** Without mandatory signing, SMB sessions can be relayed or tampered with by an attacker who can intercept or redirect traffic.

**Recommendation.** Require SMB signing for server and client on all member hosts through Group Policy.

### 6. Deprecated TLS versions and 3DES on RDP

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Data Security and Privacy (encryption) | WSUS, RDP (3389) | WIN-R08 |

**Observation.** Nessus reported that RDP accepts TLS 1.0 and TLS 1.1 and the 3DES suite `DES-CBC3-SHA` (SWEET32). Network Level Authentication is required.

**Evidence.** Nessus [tls10](screenshots/WSUS_10.3.0.11_nessus-tls10_2026-11-20.png), [rdp-tls11](screenshots/WSUS_10.3.0.11_nessus-rdp-tls11_2026-11-20.png), [sweet32](screenshots/WSUS_10.3.0.11_nessus-sweet32_2026-11-20.png)

**Validation.** Nessus only; no SCHANNEL settings are delivered by Group Policy (finding 8), which fits the Windows defaults. A separate sslscan of 3389 was not run.

**Risk and impact.** Deprecated protocols and a 64-bit block cipher weaken the protection of administrative RDP sessions. NLA limits the exposure.

**Recommendation.** Disable TLS 1.0, TLS 1.1 and 3DES in SCHANNEL through Group Policy, together with DC01, SRV01 and WS01.

### 7. Incomplete audit policy and no central log collection

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Incident Response (SIEM integration); Data Security (monitoring and alerts) | WSUS, audit policy and event logs | WIN-R10 |

**Observation.** The audit policy is at the Windows default level: logon, account management and policy change are audited, but Process Creation, Sensitive Privilege Use, File Share and Removable Storage are not. The Security log is 20 MB and circular; because the server is quiet it still holds events back to 13 October 2023 (1,145 days). No Windows Event Forwarding policy exists and the Windows Event Collector service is stopped.

**Evidence.** [auditpol-part1](screenshots/WSUS_10.3.0.11_auditpol-part1_2026-12-01.png) · [auditpol-part2](screenshots/WSUS_10.3.0.11_auditpol-part2_2026-12-01.png) · [powershell-security-log-config](screenshots/WSUS_10.3.0.11_powershell-security-log-config_2026-12-01.png) · [powershell-security-log-retention](screenshots/WSUS_10.3.0.11_powershell-security-log-retention_2026-12-01.png) · [powershell-event-forwarding-policy](screenshots/WSUS_10.3.0.11_powershell-event-forwarding-policy_2026-12-01.png) · [powershell-event-forwarding-services](screenshots/WSUS_10.3.0.11_powershell-event-forwarding-services_2026-12-01.png)

**Validation.** `auditpol /get /category:*`, `Get-WinEvent` and the policy registry key on the host. Other central collection methods, such as an agent installed outside the checked services, were not completely ruled out.

**Risk and impact.** Execution of malicious programs and use of privileges would leave little evidence, and the evidence that exists stays on the server. Automated alerting could not be confirmed.

**Recommendation.** Apply an advanced audit policy through Group Policy and forward the logs to a central collector with alerts.

### 8. No security baseline applied through Group Policy

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Policies and Systems (system configuration baselines) | WSUS, Group Policy | WIN-R11 |

**Observation.** WSUS is in OU=Servers. gpresult lists only the Default Domain Policy and the Local Group Policy; no server GPO applies. The DC01 review found the Servers-all GPO empty. The settings in findings 5, 6, 7 and 9 are Windows defaults.

**Evidence.** [gpresult-computer](screenshots/WSUS_10.3.0.11_gpresult-computer_2026-12-01.png)

**Validation.** `gpresult /scope computer /r` on the host.

**Risk and impact.** Without a managed baseline, the server's security depends on how it was installed. One cause explains most of the medium-risk findings.

**Recommendation.** Apply Microsoft's Windows Server 2019 member server baseline through a GPO linked to OU=Servers.

### 9. WinVerifyTrust signature padding check not enabled

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Endpoint and System Hardening | WSUS | WIN-R12 |

**Observation.** `EnableCertPaddingCheck` is missing from both `HKLM\SOFTWARE\Microsoft\Cryptography\Wintrust\Config` and the Wow6432Node equivalent.

**Evidence.** [nessus-winverifytrust](screenshots/WSUS_10.3.0.11_nessus-winverifytrust_2026-11-20.png) · [powershell-winverifytrust](screenshots/WSUS_10.3.0.11_powershell-winverifytrust_2026-11-20.png)

**Validation.** Both registry paths read locally ("Not set").

**Risk and impact.** Microsoft ships the stricter signature check for CVE-2013-3900 as an opt-in setting. Without it, a signed file with extra data added to the signature can still pass verification. Exploitation was not tested.

**Recommendation.** Set `EnableCertPaddingCheck = 1` in both locations through Group Policy and test signed software afterwards.

### 10. RDP firewall rules allow any source address

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Low | Network Security (firewall configuration and rules) | WSUS, RDP (3389) | WIN-R16 |

**Observation.** The three enabled Remote Desktop rules (TCP, UDP and Shadow) apply to all profiles with `RemoteAddress = Any`. RDP listens on all IPv4 and IPv6 addresses and was reachable from Admin-net. The right to log on through RDP is limited to Administrators and Remote Desktop Users, and NLA is required.

**Evidence.** [powershell-rdp-firewall-rules](screenshots/WSUS_10.3.0.11_powershell-rdp-firewall-rules_2026-10-26.png) · [powershell-rdp-firewall-addresses](screenshots/WSUS_10.3.0.11_powershell-rdp-firewall-addresses_2026-10-26.png) · [powershell-rdp-listener](screenshots/WSUS_10.3.0.11_powershell-rdp-listener_2026-10-26.png) · [secedit-rdp-logon-rights](screenshots/WSUS_10.3.0.11_secedit-rdp-logon-rights_2026-10-26.png) · [nmap-initial](screenshots/WSUS_10.3.0.11_nmap-initial_2026-11-04.png)

**Validation.** Firewall address filters read from the ActiveStore; reachability tested only from Admin-net.

**Risk and impact.** The host does not restrict RDP sources, so access control depends on OPNsense, whose inter-VLAN rules are broad (FW-R01).

**Recommendation.** Limit the RDP rules to the Admin-net management addresses through Group Policy.

### 11. Self-signed RDP certificate

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Low | Data Security and Privacy (encryption) | WSUS, RDP (3389) | WIN-R17 |

**Observation.** The RDP certificate `CN=WSUS.ad.ttc60z.vle.fi` is issued by the server to itself.

**Evidence.** [nessus-rdp-certificate-trust](screenshots/WSUS_10.3.0.11_nessus-rdp-certificate-trust_2026-11-20.png)

**Validation.** Nessus only.

**Risk and impact.** Clients cannot verify the server, and administrators get used to accepting certificate warnings.

**Recommendation.** Issue RDP certificates from an internal CA (AD CS), as recommended for DC01.

---

## Items requiring further validation

| Item | Observation | Needs |
|---|---|---|
| **Network profile** | On 21 October `Get-NetConnectionProfile` showed the network category **Public**, although the server is domain-joined. If the domain profile is not detected, the firewall applies its Public profile. | Repeat the check; if still Public, investigate Network Location Awareness |
| **Account policy on WSUS** | gpresult shows the Default Domain Policy, but `net accounts` was not captured on WSUS. | Run `net accounts` to confirm the same values as on SRV01 and WS01 |
| **Raw scan output** | The nmap scans were run with `-oA` and sslscan/openssl with `tee`, but the `.nmap`/`.xml`/`.gnmap`/`.txt` files are not yet in `scans/`. | Copy the files from Kali-WS |
| **RDP cipher check** | Finding 6 rests on Nessus only. | sslscan of 10.3.0.11:3389 |

## Controls found to be compliant

| Control | Observation | Evidence |
|---|---|---|
| **Host firewall enabled** | All profiles on, inbound blocked by default | powershell-firewall-profiles, powershell-firewall-profiles-activestore |
| **WinRM not reachable** | 5985 and 5986 filtered from Admin-net | nmap-initial |
| **SMBv1 disabled** | Only SMB 2 and 3 dialects | nmap-smb, powershell-smb-config |
| **RDP requires NLA, logon right limited** | NLA recorded in the 4 November review; RDP logon only for Administrators and Remote Desktop Users | secedit-rdp-logon-rights (NLA: no screenshot, see limitations) |
| **Domain trust** | DC01 found through DNS and nltest; LDAP reachable; secure channel good | powershell-dc-srv-lookup, nltest-dc-discovery, powershell-ldap-connectivity, powershell-secure-channel, powershell-domain-membership |
| **Defender updates** | Defender intelligence updates install daily | powershell-update-history |
| **No reboot pending** | Component-based servicing shows no pending reboot | powershell-reboot-pending |
| **Local log retention** | Security log holds over three years of events | powershell-security-log-retention |
| **Credentialed scan** | Nessus authenticated over SMB, so results include local checks | nessus-credential-status |

## Limitations and checks not performed

| Limitation | Effect |
|---|---|
| **Admin-net only** | Reachability from WS-net, DMZ or WAN was not tested |
| **No exploitation** | Findings 1, 2 and 4 are based on version numbers |
| **Local accounts** | Local users, LAPS and the Administrator password age were not reviewed on WSUS (they were on SRV01) |
| **NLA and SMB console output** | NLA was read on 4 November but no screenshot was saved. The text outputs saved with `tee` on Kali (sslscan, openssl) are not yet in `scans/`. |
| **Version checks on 11 November** | The curl, .NET and VMware Tools version screenshots show no host name in the prompt; they were taken on the WSUS console and match the Nessus results for 10.3.0.11 |

## Evidence collected

All files are in [screenshots/](screenshots/) and follow `WSUS_10.3.0.11_[tool]_[date]`. The original file names and the reason for each rename are listed in [notes/evidence_rename_log.md](notes/evidence_rename_log.md).

| Date | Area | Files |
|---|---|---|
| 21.10.2026 | First look, domain and DNS | server-manager-roles, powershell-network-profile, powershell-domain-membership, nltest-dc-discovery, powershell-dns-client |
| 26.10.2026 | Domain, firewall, RDP, updates | powershell-dc-srv-lookup, powershell-ldap-connectivity, powershell-secure-channel, powershell-firewall-*, powershell-rdp-*, secedit-rdp-logon-rights, powershell-hotfix, powershell-computer-info, powershell-exact-build, powershell-update-policy-au |
| 04.11.2026 | Network tests from Kali | Kali-WS ip-network, nmap-initial, nmap-fulltcp, nmap-rpc, nmap-smb, sslscan, openssl-tls12, Kali-WS nessusd-status |
| 04.11.2026 | Windows Update and WSUS | powershell-wu-*, powershell-update-history, powershell-cumulative-update-history, powershell-pending-updates, powershell-reboot-pending, powershell-wsus-*, powershell-iis-bindings, netsh-sslcert, powershell-smb-config |
| 11.11.2026 | Versions | powershell-curl-version, powershell-dotnet-version, powershell-vmware-tools-version |
| 20.11.2026 | Nessus credentialed scan | nessus-* (20 plugin screenshots), powershell-winverifytrust, powershell-wsus-baseapi-version |
| 01.12.2026 | Logging, policy, shares | auditpol-part1/2, gpresult-computer, powershell-security-log-*, powershell-event-forwarding-*, powershell-installed-roles, powershell-smb-shares, powershell-smb-share-permissions, powershell-update-policy |

## Summary

WSUS has a reasonable network-level configuration: the host firewall blocks inbound traffic by default, SMBv1 is off, RDP requires NLA and WinRM is not reachable. Its main problem is that it does not do its job. The server has not synchronised since October 2023, has no clients and its HTTPS endpoint does not work, so no Windows host in the domain receives updates through it. The server itself is three years behind on cumulative updates and is vulnerable to CVE-2025-59287, a known exploited remote code execution flaw in the WSUS service that is reachable from Admin-net. Installing the pending cumulative update should be the first action; after that, the team should decide whether WSUS is restored or removed. The remaining findings follow from Windows defaults that no Group Policy changes.
