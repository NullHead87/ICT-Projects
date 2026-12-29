# SRV01 Audit Report

**Windows Server 2019 member server · 10.3.0.12 · Servers-net**

| | |
|---|---|
| **System** | SRV01 — Windows Server 2019 Standard member server with the IIS, DHCP Server and AD LDS roles |
| **Domain** | ad.ttc60z.vle.fi (computer object in OU=Testing,OU=Servers) |
| **IP address** | 10.3.0.12 |
| **Auditor** | Kari Jänkälä (AG3021) |
| **Test dates** | 9 November 2026 (Nessus credentialed scan) · 11 November 2026 (first version checks) · 1–2 December 2026 (configuration review) · 7 December 2026 (network tests, accounts, WinRM, IIS) |
| **Tested from** | Kali-WS, Admin-net (10.2.0.118) and the SRV01 console (VMRC) |
| **Access used** | None (network scans) · local Administrator in the Nessus credentialed scan and on the console (read-only review) |
| **Tools** | Nessus Essentials (credentialed Basic Network Scan), nmap 7.99, curl, PowerShell, net, nltest, auditpol, gpresult, winrm |

Scanner results were treated as supporting evidence. Each finding has a **Validation** line that says how the result was confirmed on the host. All checks on SRV01 were read-only. The finding IDs in the last column are the consolidated risk IDs used in the final team report (section 4.2, risks WIN-R01–WIN-R19). The provisional "Critical" ratings of the interim report were replaced with the team's High/Medium/Low scale.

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
| **14** | **4** | **9** |

| # | Finding | Risk | Audit area | Final report |
|:---:|---|:---:|---|:---:|
| 1 | [Windows security updates missing since May 2020](#1-windows-security-updates-missing-since-may-2020) | **High** | Endpoint and System Hardening | WIN-R01 |
| 2 | [Unsupported Adobe Flash Player component](#2-unsupported-adobe-flash-player-component) | **High** | Endpoint and System Hardening | WIN-R02 |
| 3 | [Weak password policy with no account lockout](#3-weak-password-policy-with-no-account-lockout) | **High** | Identity and Access Management | WIN-R03 |
| 4 | [Outdated VMware Tools](#4-outdated-vmware-tools) | Medium | Endpoint and System Hardening | WIN-R02 |
| 5 | [Local Administrator password not managed](#5-local-administrator-password-not-managed) | Medium | Identity and Access Management | WIN-R09 |
| 6 | [SMB signing not required](#6-smb-signing-not-required) | Medium | Network Security | WIN-R06 |
| 7 | [Deprecated TLS versions and 3DES on RDP](#7-deprecated-tls-versions-and-3des-on-rdp) | Medium | Data Security and Privacy | WIN-R08 |
| 8 | [Incomplete audit policy and no central log collection](#8-incomplete-audit-policy-and-no-central-log-collection) | Medium | Incident Response | WIN-R10 |
| 9 | [No security baseline applied through Group Policy](#9-no-security-baseline-applied-through-group-policy) | Medium | Policies and Systems | WIN-R11 |
| 10 | [WinVerifyTrust signature padding check not enabled](#10-winverifytrust-signature-padding-check-not-enabled) | Medium | Endpoint and System Hardening | WIN-R12 |
| 11 | [Unnecessary IIS default website and roles](#11-unnecessary-iis-default-website-and-roles) | Medium | Endpoint and System Hardening | WIN-R15 |
| 12 | [RDP firewall rules allow any source address](#12-rdp-firewall-rules-allow-any-source-address) | Low | Network Security | WIN-R16 |
| 13 | [Self-signed RDP certificate](#13-self-signed-rdp-certificate) | Low | Data Security and Privacy | WIN-R17 |
| 14 | [DHCP Server authorization errors](#14-dhcp-server-authorization-errors) | Low | Endpoint and System Hardening | WIN-R19 |

*Risk ratings are the auditor's judgement of likelihood and impact in this environment.*

---

## System overview

| | |
|---|---|
| **Operating system** | Windows Server 2019 Standard, build 17763.1217 (`ntoskrnl.exe` 10.0.17763.1217, dated 2 June 2020) |
| **Newest installed update** | KB4551853, installed 2 June 2020 (May 2020 update level) |
| **Roles and features** | Web Server (IIS), DHCP Server, AD LDS, File and Storage Services; features include SMTP Server (service stopped), Telnet Client and Windows Subsystem for Linux |
| **Group Policy** | Default Domain Policy and Local Group Policy only |
| **Local accounts** | Administrator (enabled); DefaultAccount, Guest and WDAGUtilityAccount disabled |
| **Windows Firewall** | All profiles enabled, inbound blocked by default |
| **TCP ports open from Admin-net** | 80 (IIS 10.0), 135 (RPC), 445 (SMB), 3389 (RDP). Filtered: 21, 25, 53, 139, 389, 5985, 5986, 8080. |
| **Nessus** | Credentialed scan 9 November 2026 09:21–09:32, authentication passed over SMB, 234 vulnerability entries |
| **Domain connectivity** | DC01 found with nltest, LDAP 389 reachable, RootDSE readable from DC01, secure channel in good condition |

---

## Checklist status

| Area | Criterion | Status | Basis |
|---|---|:---:|---|
| 1. Identity and Access Management | User account management | **No** | Finding [5](#5-local-administrator-password-not-managed) |
| | Password policies | **No** | Finding [3](#3-weak-password-policy-with-no-account-lockout) |
| | Multi-Factor Authentication | **No** | Password logon only |
| 2. Network Security and Firewall Auditing | Firewall configuration and rules | Partly | Host firewall on; RDP and HTTP rules allow any source (findings [11](#11-unnecessary-iis-default-website-and-roles), [12](#12-rdp-firewall-rules-allow-any-source-address)) |
| | Network services and protocols | **No** | Findings [6](#6-smb-signing-not-required), [11](#11-unnecessary-iis-default-website-and-roles) |
| | Real-time network monitoring | **No** | Finding [8](#8-incomplete-audit-policy-and-no-central-log-collection) |
| 3. Policies and Systems Auditing | Approved applications | **No** | Findings [2](#2-unsupported-adobe-flash-player-component), [11](#11-unnecessary-iis-default-website-and-roles) |
| | System configuration baselines | **No** | Finding [9](#9-no-security-baseline-applied-through-group-policy) |
| 4. Data Security and Privacy | Encryption | **No** | Findings [7](#7-deprecated-tls-versions-and-3des-on-rdp), [13](#13-self-signed-rdp-certificate) |
| | Monitoring and alerts | **No** | Finding [8](#8-incomplete-audit-policy-and-no-central-log-collection) |
| 5. Web Application Security | Web server access controls | **No** | Finding [11](#11-unnecessary-iis-default-website-and-roles): default site open to any source; no application content |
| 6. Incident Response and Breach Management | SIEM integration | **No** | Finding [8](#8-incomplete-audit-policy-and-no-central-log-collection) |
| 7. Endpoint and System Hardening | Windows server security | **No** | Findings [1](#1-windows-security-updates-missing-since-may-2020), [2](#2-unsupported-adobe-flash-player-component), [4](#4-outdated-vmware-tools), [10](#10-winverifytrust-signature-padding-check-not-enabled) |

---

## Findings

### 1. Windows security updates missing since May 2020

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| **High** | Endpoint and System Hardening (patch management) | SRV01 | WIN-R01 |

**Observation.** SRV01 runs build 17763.1217. The newest installed update is KB4551853 from 2 June 2020; no later update is listed. Nessus reported the September 2026 cumulative update KB5122876 as missing (kernel 10.0.17763.1217, fixed 10.0.17763.9245) and grouped 336 Windows-related vulnerability instances under one cumulative-update remediation. .NET Framework is 4.7.2 (release 461814), and Nessus reported the July 2026 .NET updates as missing; `Get-HotFix -Id KB5100989` found no such update.

**Evidence.** [powershell-installed-hotfixes](screenshots/SRV01_10.3.0.12_powershell-installed-hotfixes_2026-12-01.png) · [powershell-kernel-version](screenshots/SRV01_10.3.0.12_powershell-kernel-version_2026-12-01.png) · [powershell-exact-build](screenshots/SRV01_10.3.0.12_powershell-exact-build_2026-11-11.png) · [powershell-patch-level](screenshots/SRV01_10.3.0.12_powershell-patch-level_2026-11-11.png) · [nessus-windows-patch](screenshots/SRV01_10.3.0.12_nessus-windows-patch_2026-12-01.png) · [nessus-remediations](screenshots/SRV01_10.3.0.12_nessus-remediations_2026-11-11.png) · .NET: [powershell-dotnet-version](screenshots/SRV01_10.3.0.12_powershell-dotnet-version_2026-12-01.png), [powershell-dotnet-kb5100989](screenshots/SRV01_10.3.0.12_powershell-dotnet-kb5100989_2026-12-01.png), [nessus-dotnet-july2026-part1](screenshots/SRV01_10.3.0.12_nessus-dotnet-july2026-part1_2026-12-01.png), [part2](screenshots/SRV01_10.3.0.12_nessus-dotnet-july2026-part2_2026-12-01.png) · Nessus exports in [scans/](scans/)

**Validation.** Kernel file version, registry build and `Get-HotFix` agree with Nessus. The applicability of each .NET update could not be fully confirmed: `Get-WindowsPackage` failed because the session's temporary folder did not exist ([powershell-dotnet-windowspackage](screenshots/SRV01_10.3.0.12_powershell-dotnet-windowspackage_2026-12-01.png), [powershell-temp-check](screenshots/SRV01_10.3.0.12_powershell-temp-check_2026-12-01.png)), and a second attempt with `C:\Windows\Temp` returned no matching package ([powershell-dotnet-package-check](screenshots/SRV01_10.3.0.12_powershell-dotnet-package-check_2026-12-01.png)). The Nessus scan authenticated successfully ([credential status](screenshots/SRV01_10.3.0.12_nessus-credential-status_2026-12-01.png), [no credential issues](screenshots/SRV01_10.3.0.12_nessus-credential-issues_2026-12-01.png)).

**Risk and impact.** Six and a half years of missing updates leave a large number of publicly known Windows vulnerabilities open, many of them rated Critical by Nessus. Exploitation was not tested.

**Recommendation.** Back up the server and install the current cumulative update and .NET update; confirm the new build and repeat the credentialed scan.

### 2. Unsupported Adobe Flash Player component

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| **High** | Endpoint and System Hardening (unsupported software) | SRV01 | WIN-R02 |

**Observation.** `C:\Windows\SysWOW64\Macromed\Flash\Flash.ocx`, version 32.0.0.330 (file dated 3 February 2020), is present. Adobe ended security support for Flash on 31 December 2020. Nessus rated the finding Critical.

**Evidence.** [nessus-flash-unsupported](screenshots/SRV01_10.3.0.12_nessus-flash-unsupported_2026-12-01.png) · [nessus-flash](screenshots/SRV01_10.3.0.12_nessus-flash_2026-11-11.png) · [powershell-flash-version](screenshots/SRV01_10.3.0.12_powershell-flash-version_2026-12-01.png)

**Validation.** File and version read locally. Whether any application loads the component was not established.

**Risk and impact.** An unsupported component receives no security fixes; any process that loads it inherits its known vulnerabilities.

**Recommendation.** Remove Flash (Microsoft's removal update KB4577586 or deletion of the component) after confirming that nothing depends on it.

### 3. Weak password policy with no account lockout

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| **High** | Identity and Access Management (password policies) | SRV01, local and domain accounts | WIN-R03 |

**Observation.** `net accounts` shows a minimum length of 7, no password history, no maximum age (unlimited) and no lockout threshold. Only the Default Domain Policy applies, so these are the domain values reported for DC01 (DC01-R02).

**Evidence.** [net-accounts](screenshots/SRV01_10.3.0.12_net-accounts_2026-12-07.png) · [gpresult-computer](screenshots/SRV01_10.3.0.12_gpresult-computer_2026-12-07.png)

**Validation.** `net accounts` and gpresult on the host.

**Risk and impact.** Passwords can be guessed without limit over any reachable logon service, for example SMB (445) or RDP (3389), both open from Admin-net.

**Recommendation.** Fix the Default Domain Policy as recommended for DC01; SRV01 receives the change automatically.

### 4. Outdated VMware Tools

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Endpoint and System Hardening (third-party software) | SRV01, VMware Tools | WIN-R02 |

**Observation.** VMware Tools 11.0.5 is installed (installer version 11.0.5.15389592, installed 27 May 2020; `VMwareToolboxCmd.exe` file version 11.0.5.17716). Nessus reported VMSA-2025-0015 (CVE-2025-41244, CVE-2025-41246) and other advisories.

**Evidence.** [powershell-vmware-tools-version (file)](screenshots/SRV01_10.3.0.12_powershell-vmware-tools-version_2026-12-01.png) · [powershell-vmware-tools-version (installed)](screenshots/SRV01_10.3.0.12_powershell-vmware-tools-version_2026-11-11.png) · [nessus-vmware-tools](screenshots/SRV01_10.3.0.12_nessus-vmware-tools_2026-12-01.png)

**Validation.** Versions read locally; advisory conditions were not tested.

**Risk and impact.** Local privilege escalation inside the guest is possible under the advisory conditions.

**Recommendation.** Upgrade VMware Tools to 12.5.4 or later together with WSUS and WS01.

### 5. Local Administrator password not managed

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Identity and Access Management (user account management) | SRV01, local Administrator | WIN-R09 |

**Observation.** The built-in Administrator is enabled, its password was last set on 27 July 2022 and never expires, and it was used to log on on 7 December 2026. The local Administrators group contains only this account and AD-TTC60Z\Domain Admins. Neither the Windows LAPS nor the legacy LAPS (AdmPwd) policy key exists.

**Evidence.** [net-user-administrator](screenshots/SRV01_10.3.0.12_net-user-administrator_2026-12-07.png) · [powershell-local-users](screenshots/SRV01_10.3.0.12_powershell-local-users_2026-12-07.png) · [powershell-local-administrators](screenshots/SRV01_10.3.0.12_powershell-local-administrators_2026-12-07.png) · [powershell-laps-policy](screenshots/SRV01_10.3.0.12_powershell-laps-policy_2026-12-07.png) · [powershell-admin-password-expiration](screenshots/SRV01_10.3.0.12_powershell-admin-password-expiration_2026-12-07.png)

**Validation.** `net user Administrator`, `Get-LocalUser`, `Get-LocalGroupMember` and the LAPS registry keys. The password itself was not tested.

**Risk and impact.** A local administrator password that has not changed in over four years and is not rotated may be known to many people and may be the same on other servers built from the same image.

**Recommendation.** Deploy Windows LAPS, use named administrator accounts for daily work and change the Administrator password.

### 6. SMB signing not required

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Network Security (network services and protocols) | SRV01, TCP 445 | WIN-R06 |

**Observation.** `RequireSecuritySignature` is False (`EnableSecuritySignature` is also False, which has no effect on SMB 2 and 3). SMBv1 is disabled. TCP 445 is reachable from Admin-net. Only the default administrative shares exist.

**Evidence.** [powershell-smb-configuration](screenshots/SRV01_10.3.0.12_powershell-smb-configuration_2026-12-01.png) · [nessus-smb-signing](screenshots/SRV01_10.3.0.12_nessus-smb-signing_2026-12-01.png) · [nmap-service-scan](screenshots/SRV01_10.3.0.12_nmap-service-scan_2026-12-07.png) · [powershell-smb-shares](screenshots/SRV01_10.3.0.12_powershell-smb-shares_2026-12-07.png)

**Validation.** Nessus result confirmed with `Get-SmbServerConfiguration`.

**Risk and impact.** SMB sessions can be relayed or tampered with by an attacker who can intercept traffic.

**Recommendation.** Require SMB signing for server and client through Group Policy.

### 7. Deprecated TLS versions and 3DES on RDP

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Data Security and Privacy (encryption) | SRV01, RDP (3389) | WIN-R08 |

**Observation.** RDP accepts TLS 1.0 and 1.1 and the 3DES suite `DES-CBC3-SHA` (SWEET32). NLA is required (`UserAuthentication = 1`, `SecurityLayer = 2`).

**Evidence.** Nessus [tls10](screenshots/SRV01_10.3.0.12_nessus-tls10_2026-12-01.png), [tls11](screenshots/SRV01_10.3.0.12_nessus-tls11_2026-12-01.png), [sweet32](screenshots/SRV01_10.3.0.12_nessus-sweet32_2026-12-01.png) · [powershell-rdp-nla](screenshots/SRV01_10.3.0.12_powershell-rdp-nla_2026-12-01.png)

**Validation.** Nessus; NLA read from the RDP-Tcp registry key.

**Risk and impact.** Deprecated protocols weaken administrative RDP sessions; NLA limits the exposure.

**Recommendation.** Disable TLS 1.0, TLS 1.1 and 3DES in SCHANNEL through Group Policy.

### 8. Incomplete audit policy and no central log collection

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Incident Response (SIEM integration); Data Security (monitoring and alerts) | SRV01 | WIN-R10 |

**Observation.** The audit policy is at the Windows default level; Process Creation, Sensitive Privilege Use, File Share and Removable Storage are not audited. The Security log is 20 MB and circular and holds events back to 27 July 2022. No Windows Event Forwarding policy exists and the Windows Event Collector service is stopped.

**Evidence.** [auditpol-security-policy](screenshots/SRV01_10.3.0.12_auditpol-security-policy_2026-12-02.png) · [powershell-security-log-config](screenshots/SRV01_10.3.0.12_powershell-security-log-config_2026-12-02.png) · [powershell-security-log-retention](screenshots/SRV01_10.3.0.12_powershell-security-log-retention_2026-12-02.png) · [powershell-wef-subscriptionmanager](screenshots/SRV01_10.3.0.12_powershell-wef-subscriptionmanager_2026-12-02.png) · [powershell-wec-winrm-services](screenshots/SRV01_10.3.0.12_powershell-wec-winrm-services_2026-12-02.png)

**Validation.** `auditpol`, `Get-WinEvent` and the policy registry key on the host. Other collection agents were not completely ruled out.

**Risk and impact.** Attacks would leave limited evidence in the local logs, and automated alerting could not be confirmed.

**Recommendation.** Apply an advanced audit policy and forward logs to a central collector with alerts.

### 9. No security baseline applied through Group Policy

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Policies and Systems (system configuration baselines) | SRV01 | WIN-R11 |

**Observation.** SRV01 is in OU=Testing,OU=Servers. gpresult lists only the Default Domain Policy and the Local Group Policy. The settings in findings 6, 7, 8 and 10 are Windows defaults.

**Evidence.** [gpresult-computer](screenshots/SRV01_10.3.0.12_gpresult-computer_2026-12-07.png)

**Validation.** `gpresult /scope computer /r`.

**Risk and impact.** The server's security depends on how it was installed; settings are not managed.

**Recommendation.** Apply the Windows Server 2019 member server baseline through a GPO that also reaches the Testing OU.

### 10. WinVerifyTrust signature padding check not enabled

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Endpoint and System Hardening | SRV01 | WIN-R12 |

**Observation.** `EnableCertPaddingCheck` is not set in either Wintrust\Config location.

**Evidence.** [nessus-winverifytrust](screenshots/SRV01_10.3.0.12_nessus-winverifytrust_2026-12-01.png) · [powershell-winverifytrust](screenshots/SRV01_10.3.0.12_powershell-winverifytrust_2026-12-01.png)

**Validation.** Both registry paths read locally.

**Risk and impact.** Signed files with extra data in the signature can still pass verification (CVE-2013-3900). Exploitation was not tested.

**Recommendation.** Set `EnableCertPaddingCheck = 1` in both locations through Group Policy.

### 11. Unnecessary IIS default website and roles

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Medium | Endpoint and System Hardening; Web server access controls | SRV01, TCP 80 and installed roles | WIN-R15 |

**Observation.** The IIS Default Web Site is started, bound to `*:80`, and returned HTTP 200 OK (`Server: Microsoft-IIS/10.0`) to Kali. The web root contains only `iisstart.htm` and `iisstart.png` from 27 July 2022. The "World Wide Web Services (HTTP Traffic-In)" rule is enabled with local and remote address Any. The server also has the AD LDS role and the SMTP Server, Telnet Client and Windows Subsystem for Linux features installed; their purpose was not documented.

**Evidence.** [curl-http-headers](screenshots/SRV01_10.3.0.12_curl-http-headers_2026-12-07.png) · [nmap-http-connectivity](screenshots/SRV01_10.3.0.12_nmap-http-connectivity_2026-12-07.png) · [powershell-iis-websites](screenshots/SRV01_10.3.0.12_powershell-iis-websites_2026-12-02.png) · [powershell-iis-bindings](screenshots/SRV01_10.3.0.12_powershell-iis-bindings_2026-12-02.png) · [powershell-iis-webroot-contents](screenshots/SRV01_10.3.0.12_powershell-iis-webroot-contents_2026-12-02.png) · [powershell-iis-firewall-port80](screenshots/SRV01_10.3.0.12_powershell-iis-firewall-port80_2026-12-02.png) · [powershell-iis-firewall-addresses](screenshots/SRV01_10.3.0.12_powershell-iis-firewall-addresses_2026-12-02.png) · [powershell-installed-roles](screenshots/SRV01_10.3.0.12_powershell-installed-roles_2026-12-01.png) · [powershell-role-services](screenshots/SRV01_10.3.0.12_powershell-role-services_2026-12-01.png)

**Validation.** Network response from Kali confirmed with the IIS configuration and firewall rule on the host. No sensitive content was found.

**Risk and impact.** An unused web service and extra roles add attack surface on a server that has not been patched since 2020 (finding 1).

**Recommendation.** Confirm what SRV01 is for. Remove IIS (or stop the Default Web Site), AD LDS, SMTP Server, Telnet Client and WSL if they are not needed; otherwise restrict the HTTP rule to the required sources.

### 12. RDP firewall rules allow any source address

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Low | Network Security (firewall configuration and rules) | SRV01, RDP (3389) | WIN-R16 |

**Observation.** The three enabled Remote Desktop rules apply to all profiles with `RemoteAddress = Any`. RDP was reachable from Admin-net. NLA is required.

**Evidence.** [powershell-rdp-firewall-rules](screenshots/SRV01_10.3.0.12_powershell-rdp-firewall-rules_2026-12-01.png) · [powershell-rdp-address-restrictions](screenshots/SRV01_10.3.0.12_powershell-rdp-address-restrictions_2026-12-07.png) · [nmap-service-scan](screenshots/SRV01_10.3.0.12_nmap-service-scan_2026-12-07.png)

**Validation.** Address filters read from the firewall ActiveStore; reachability tested only from Admin-net.

**Risk and impact.** RDP source restriction depends on OPNsense alone, whose inter-VLAN rules are broad (FW-R01).

**Recommendation.** Limit the RDP rules to the Admin-net management addresses through Group Policy.

### 13. Self-signed RDP certificate

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Low | Data Security and Privacy (encryption) | SRV01, RDP (3389) | WIN-R17 |

**Observation.** The RDP certificate `CN=SRV01.ad.ttc60z.vle.fi` is issued by the server to itself.

**Evidence.** [nessus-certificate-trust](screenshots/SRV01_10.3.0.12_nessus-certificate-trust_2026-12-01.png)

**Validation.** Nessus only.

**Risk and impact.** Clients cannot verify the server, and administrators get used to accepting certificate warnings.

**Recommendation.** Issue RDP certificates from an internal CA (AD CS).

### 14. DHCP Server authorization errors

| Risk | Audit criterion | Affected system | Final report |
|:---:|---|---|:---:|
| Low | Endpoint and System Hardening | SRV01, DHCP Server role | WIN-R19 |

**Observation.** The DHCP Server service runs and logs Event ID 1059 ("failed to see a directory server for authorization") every hour. `Get-DhcpServerInDC` fails with error 20070. No IPv4 scopes are configured, so the server hands out no addresses. Domain controller discovery, the secure channel, LDAP 389 and a direct RootDSE query to DC01 work. Reading the `CN=DhcpRoot,CN=NetServices` object in the AD configuration partition returned "There is no such object on the server".

**Evidence.** [powershell-dhcp-event1059](screenshots/SRV01_10.3.0.12_powershell-dhcp-event1059_2026-12-01.png) · [powershell-dhcp-ad-authorization](screenshots/SRV01_10.3.0.12_powershell-dhcp-ad-authorization_2026-12-01.png) · [powershell-dhcp-scopes](screenshots/SRV01_10.3.0.12_powershell-dhcp-scopes_2026-12-01.png) · [powershell-dhcp-authorization-root](screenshots/SRV01_10.3.0.12_powershell-dhcp-authorization-root_2026-12-02.png) · [nltest-dc-discovery](screenshots/SRV01_10.3.0.12_nltest-dc-discovery_2026-12-01.png) · [powershell-ldap-connectivity](screenshots/SRV01_10.3.0.12_powershell-ldap-connectivity_2026-12-01.png) · [powershell-ldap-rootdse](screenshots/SRV01_10.3.0.12_powershell-ldap-rootdse_2026-12-02.png) · [powershell-ldap-rootdse-direct](screenshots/SRV01_10.3.0.12_powershell-ldap-rootdse-direct_2026-12-02.png) · [powershell-secure-channel](screenshots/SRV01_10.3.0.12_powershell-secure-channel_2026-12-01.png)

**Validation.** The missing DhcpRoot object is the likely reason that no DHCP server has ever been authorised in the domain, but the cause was not confirmed on DC01.

**Risk and impact.** Mainly operational: the role runs without a purpose and fills the System log. The security impact is limited because no scopes exist.

**Recommendation.** Decide whether SRV01 should be a DHCP server. If not, remove the role; if it should, authorise it in Active Directory and configure the scopes.

---

## Items requiring further validation

| Item | Observation | Needs |
|---|---|---|
| **Speculative execution mitigations** | Nessus reported missing mitigation settings; `FeatureSettingsOverride` and `FeatureSettingsOverrideMask` are not set. The SpeculationControl module was not available. | Effective processor mitigation state ([nessus](screenshots/SRV01_10.3.0.12_nessus-speculative-execution_2026-12-01.png), [registry](screenshots/SRV01_10.3.0.12_powershell-speculative-execution_2026-12-07.png)) |
| **Defender signatures at scan time** | Nessus (scan 9 November) reported signatures older than one day (8 November). On 1 December the signatures were current. | No action if signature updates stay automatic |
| **Purpose of the server** | IIS, AD LDS, DHCP and SMTP roles without documented purpose; the computer object is in a Testing OU. | Ask the environment owner whether SRV01 is still in use |
| **Raw scan output** | nmap and curl outputs exist only as screenshots. | Save the text output to `scans/` if the tests are repeated |

## Controls found to be compliant

| Control | Observation | Evidence |
|---|---|---|
| **Host firewall enabled** | All profiles on, inbound blocked by default | powershell-firewall-profiles, powershell-firewall-activestore |
| **SMBv1 disabled, default shares only** | No extra shares | powershell-smb-configuration, powershell-smb-shares, powershell-smb-share-permissions |
| **RDP requires NLA** | `UserAuthentication = 1` | powershell-rdp-nla |
| **Malware protection active** | Defender antivirus and real-time protection on, signatures updated 1 December | powershell-defender-status |
| **Limited local administrators** | Only Administrator and Domain Admins; Guest disabled | powershell-local-administrators, powershell-local-users |
| **WinRM hardened** | HTTP listener only, Basic auth off, unencrypted traffic not allowed; firewall rule limited to LocalSubnet on the Public profile; 5985/5986 filtered from Admin-net | winrm-service-config, powershell-winrm-listeners, powershell-winrm-firewall, powershell-winrm-source-addresses, nmap-winrm-connectivity |
| **Domain trust** | Secure channel good; DC and LDAP reachable | powershell-secure-channel, nltest-dc-discovery, powershell-ldap-connectivity |
| **Local log retention** | Security log holds events back to July 2022 | powershell-security-log-retention |
| **Credentialed scan** | Nessus authenticated over SMB without privilege issues | nessus-credential-status, nessus-credential-issues |

## Limitations and checks not performed

| Limitation | Effect |
|---|---|
| **Admin-net only** | Reachability from other segments was not tested |
| **No exploitation** | Findings 1, 2 and 4 are based on versions |
| **.NET applicability** | Package inventory could not be read (temporary folder error) |
| **Flash usage** | Whether any application loads Flash.ocx was not established |

## Evidence collected

Screenshots are in [screenshots/](screenshots/) and Nessus exports in [scans/](scans/), named `SRV01_10.3.0.12_[tool]_[date]`. The original names and the reason for each rename are in [notes/evidence_rename_log.md](notes/evidence_rename_log.md).

| Date | Area | Files |
|---|---|---|
| 09.11.2026 (printed 11.11. and 1.12.) | Nessus credentialed scan | scans/nessus-results, nessus-windows-findings-part1/2, nessus-vulnerability-list |
| 11.11.2026 | First local version checks | powershell-patch-level, powershell-exact-build, powershell-dotnet-version, powershell-flash-version, powershell-vmware-tools-version, nessus-flash, nessus-remediations |
| 01.12.2026 | Nessus plugin details | nessus-* (15 screenshots) |
| 01.12.2026 | Updates, versions, firewall, SMB, RDP, DHCP, domain | powershell-installed-hotfixes, powershell-kernel-version, powershell-dotnet-*, powershell-temp-check, powershell-flash-version, powershell-vmware-tools-version, powershell-firewall-*, powershell-smb-configuration, powershell-rdp-*, powershell-dhcp-*, powershell-installed-roles, powershell-role-services, powershell-defender-status, powershell-secure-channel, powershell-ldap-connectivity, nltest-dc-discovery, powershell-winverifytrust |
| 02.12.2026 | Logging, IIS, LDAP | auditpol-security-policy, powershell-security-log-*, powershell-wef-subscriptionmanager, powershell-wec-winrm-services, powershell-iis-*, powershell-ldap-rootdse*, powershell-dhcp-authorization-root |
| 07.12.2026 | Network tests, accounts, WinRM | nmap-service-scan, nmap-http-connectivity, nmap-winrm-connectivity, curl-http-headers, net-accounts, net-user-administrator, gpresult-computer, powershell-local-*, powershell-admin-password-*, powershell-laps-policy, powershell-rdp-address-restrictions, powershell-smb-shares, powershell-smb-share-permissions, powershell-speculative-execution, powershell-winrm-*, winrm-service-config |

## Summary

Together with DC01, SRV01 is the least updated Windows system in the environment. It runs the May 2020 update level, still contains the unsupported Adobe Flash component and VMware Tools from 2020, and its local Administrator password has not changed since July 2022 and never expires. RDP accepts TLS 1.0 and 1.1 with 3DES, SMB signing is not required, and an IIS default website, AD LDS, a DHCP Server role without scopes and an SMTP Server feature are installed without a documented purpose. The server also has working controls: the host firewall blocks inbound traffic by default, Defender is active, the Guest account is disabled, local administrator membership is limited, and WinRM is hardened and filtered. These reduce exposure but do not compensate for more than six years of missing updates. Installing the cumulative updates, removing Flash and unneeded roles, and deploying LAPS and a member server baseline should be the first priorities.
