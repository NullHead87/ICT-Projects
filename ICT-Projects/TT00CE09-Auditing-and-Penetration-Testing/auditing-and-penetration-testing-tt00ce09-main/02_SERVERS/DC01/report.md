# DC01 Audit Report

**Active Directory domain controller · 10.3.0.10 · Servers-net**

| | |
|---|---|
| **System** | DC01 — Active Directory domain controller and DNS server |
| **Domain** | ad.ttc60z.vle.fi (NetBIOS: AD-TTC60Z) |
| **IP address** | 10.3.0.10 |
| **Auditor** | Yan Shevchenko (AE6030) |
| **Test dates** | 7 November 2026 (unauthenticated) · 10 November 2026 (as a domain user) · 15 November 2026 (configuration review on DC01) |
| **Tested from** | Kali-WS (Admin-net), source IP 10.2.0.136, and the DC01 console |
| **Access used** | None (Phases 1–2) · normal domain user `user1` (Phase 3) · domain administrator on DC01 (Phase 4) |
| **Tools** | CIS-CAT Lite 4.68.0, Policy Analyzer 4.0, PowerShell and built-in Windows commands, nmap, NetExec (nxc), smbclient, dig, ldapsearch, sslscan, openssl, Impacket (rpcdump, GetUserSPNs, GetNPUsers) |

Scanner results were treated as supporting evidence rather than confirmed findings. Each finding below has a **Validation** line that says how the result was confirmed, usually by comparing a network test with the setting read on DC01. All checks on DC01 were read-only.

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
| **14** | **4** | **15** | **6** |

| # | Finding | Risk | Audit area |
|:---:|---|:---:|---|
| 1 | [Security updates not installed since June 2020](#1-security-updates-not-installed-since-june-2020) | **High** | Endpoint and System Hardening |
| 2 | [Weak domain password policy with no account lockout](#2-weak-domain-password-policy-with-no-account-lockout) | **High** | Identity and Access Management |
| 3 | [Print Spooler running on the domain controller](#3-print-spooler-running-on-the-domain-controller) | **High** | Endpoint and System Hardening |
| 4 | [LDAP signing and channel binding not required](#4-ldap-signing-and-channel-binding-not-required) | Medium | Network Security |
| 5 | [LDAPS not available because the domain controller has no certificate](#5-ldaps-not-available-because-the-domain-controller-has-no-certificate) | Medium | Data Security and Privacy |
| 6 | [Limited audit policy, short log retention and no central logging](#6-limited-audit-policy-short-log-retention-and-no-central-logging) | Medium | Incident Response |
| 7 | [Any domain user can add computers to the domain](#7-any-domain-user-can-add-computers-to-the-domain) | Medium | Identity and Access Management |
| 8 | [Old passwords on the krbtgt and Administrator accounts](#8-old-passwords-on-the-krbtgt-and-administrator-accounts) | Medium | Identity and Access Management |
| 9 | [No security baseline applied through Group Policy](#9-no-security-baseline-applied-through-group-policy) | Medium | Policies and Systems |
| 10 | [Outdated TLS versions enabled on RDP](#10-outdated-tls-versions-enabled-on-rdp) | Medium | Data Security and Privacy |
| 11 | [Weak cipher suites accepted on RDP](#11-weak-cipher-suites-accepted-on-rdp) | Low | Data Security and Privacy |
| 12 | [Self-signed RDP certificate](#12-self-signed-rdp-certificate) | Low | Data Security and Privacy |
| 13 | [Unused computer accounts in the domain](#13-unused-computer-accounts-in-the-domain) | Low | Identity and Access Management |
| 14 | [Domain time source is the local clock](#14-domain-time-source-is-the-local-clock) | Low | Incident Response |

*Risk ratings are the auditor's judgement of likelihood and impact in this environment. They are not part of the Custom Auditing Checklist.*

---

## System overview

| | |
|---|---|
| **Operating system** | Windows Server 2019 Standard, build 17763.1217, installed 2022-08-03, last boot 2026-09-02 |
| **Host name and role** | DC01.ad.ttc60z.vle.fi, primary and only domain controller, global catalog, DNS server, file server |
| **Functional levels** | Domain and forest at Windows Server 2016 level |
| **Domain accounts** | 4 user accounts (Administrator, Guest, krbtgt, user1) and 7 computer accounts |
| **Group Policy** | 6 GPOs exist; only Default Domain Policy and Default Domain Controllers Policy apply to DC01 |
| **Open TCP ports from Admin-net (19)** | 53, 88, 135, 139, 389, 445, 464, 593, 636, 3268, 3269, 3389, 9389 and dynamic RPC ports 49666, 49674, 49675, 49677, 49687, 49700. The other 65,516 TCP ports were filtered. |
| **Listening on DC01 but not reachable from Admin-net** | 5985 (WinRM) and 47001, so the network path filters them |
| **UDP** | 53, 88, 123 and 389 open from Admin-net. On DC01, NetBIOS (137, 138) and LLMNR (5355) listen; SNMP (161) and IPsec (500, 4500) do not. |

---

## Baseline assessment

### CIS-CAT Lite

| | |
|---|---|
| **Tool** | CIS-CAT Lite, Assessor 4.68.0, Basic mode (local scan), run as administrator |
| **Benchmarks offered** | Google Chrome Group Policy v1.1.0, Windows 10 Enterprise v5.0.0, Windows 10 Stand-alone v5.0.0, Windows 11 Enterprise v5.1.1, Ubuntu Linux 24.04 LTS v2.0.0 |
| **Benchmarks run** | Windows 10 Enterprise (Level 1), Windows 11 Enterprise (twice), Windows 10 Stand-alone, Google Chrome Group Policy |
| **Result** | **No usable result.** Every run scored 0.0 of a maximum 0.0, with 0 Pass, 0 Fail, 0 Error and 0 Unknown. The tool reported a platform mismatch between the benchmark and DC01. |
| **Reports** | [win10-enterprise](scans/DC01_10.3.0.10_cis-cat-win10-enterprise_2026-11-15.html) · [win11-enterprise-run1](scans/DC01_10.3.0.10_cis-cat-win11-enterprise-run1_2026-11-15.html) · [win11-enterprise-run2](scans/DC01_10.3.0.10_cis-cat-win11-enterprise-run2_2026-11-15.html) · [win10-standalone](scans/DC01_10.3.0.10_cis-cat-win10-standalone_2026-11-15.html) · [chrome](scans/DC01_10.3.0.10_cis-cat-chrome_2026-11-15.html) |

This version of CIS-CAT Lite includes no Windows Server benchmark, so it cannot assess DC01. The course material shows an older version (Assessor 4.21.0) that listed a "CIS Controls Assessment Module – Implementation Group 1 for Windows Server", which version 4.68.0 no longer offers. Policy Analyzer was used as the baseline tool instead.

### Policy Analyzer

| | |
|---|---|
| **Tool** | Policy Analyzer v4.0.2004.13001 (Microsoft Security Compliance Toolkit), run as administrator |
| **Baseline** | `MSFT-Win10-WS-v1809-FINAL`, Microsoft's security baseline for Windows 10 1809 and Windows Server 2019 |
| **Comparison** | Baseline against DC01's effective state (local policy, registry and audit policy), 393 settings |
| **Result** | [policyanalyzer](scans/DC01_10.3.0.10_policyanalyzer_2026-11-15.txt) (full table as text) |

The main differences are below. A baseline difference was only recorded as a finding where it also matters for a domain controller and the audit criteria.

| Area | Setting | Baseline | DC01 | Finding |
|---|---|---|---|:---:|
| Account policy | Minimum password length | 14 | 7 | [2](#2-weak-domain-password-policy-with-no-account-lockout) |
| Account policy | Password history | 24 | 0 | [2](#2-weak-domain-password-policy-with-no-account-lockout) |
| Account policy | Maximum password age | 60 days | Never expires | [2](#2-weak-domain-password-policy-with-no-account-lockout) |
| Account policy | Lockout threshold | 10 | 0 (no lockout) | [2](#2-weak-domain-password-policy-with-no-account-lockout) |
| LDAP | `LDAPServerIntegrity` | 2 (required) | 1 | [4](#4-ldap-signing-and-channel-binding-not-required) |
| LDAP | `LdapEnforceChannelBinding` | 2 (always) | Not set | [4](#4-ldap-signing-and-channel-binding-not-required) |
| Audit policy | 14 subcategories, such as Process Creation and Directory Service Changes | Audited | No Auditing | [6](#6-limited-audit-policy-short-log-retention-and-no-central-logging) |
| Audit policy | Credential Validation, User Account Management, Directory Service Access | Success and Failure | Success only | [6](#6-limited-audit-policy-short-log-retention-and-no-central-logging) |
| Anonymous access | `RestrictAnonymous` | 1 | 0 | [9](#9-no-security-baseline-applied-through-group-policy) |
| NTLM | `LmCompatibilityLevel` | 5 | Not set | [9](#9-no-security-baseline-applied-through-group-policy) |
| NTLM | `NTLMMinClientSec`, `NTLMMinServerSec` | 537395200 | 536870912 | [9](#9-no-security-baseline-applied-through-group-policy) |
| SMB client | `RequireSecuritySignature` (LanmanWorkstation) | 1 | 0 | [9](#9-no-security-baseline-applied-through-group-policy) |
| Network | `EnableICMPRedirect` | 0 | 1 | [9](#9-no-security-baseline-applied-through-group-policy) |

Settings that match the baseline include password complexity, Guest account disabled, `NoLMHash`, SMB server signing, restricted null session access to shares, LDAP client signing and the Netlogon secure channel settings.

---

## Checklist status

The Custom Auditing Checklist itself is not in the repository, so this table follows the seven areas listed in README section 7. The statuses should be checked against the checklist's exact wording before the final report.

| Area | Criterion | Status | Basis |
|---|---|:---:|---|
| 1. Identity and Access Management | User account management | **No** | Findings [7](#7-any-domain-user-can-add-computers-to-the-domain), [8](#8-old-passwords-on-the-krbtgt-and-administrator-accounts), [13](#13-unused-computer-accounts-in-the-domain) |
| | Password policies | **No** | Finding [2](#2-weak-domain-password-policy-with-no-account-lockout) |
| | Multi-Factor Authentication | **No** | No MFA component found on DC01; to be confirmed by interview (see [items to validate](#items-requiring-further-validation)) |
| 2. Network Security and Firewall Auditing | Network architecture and segmentation | N/A | Assessed in the firewall review, not on DC01 |
| | Firewall configuration and rules | **Yes** | Host firewall enabled on all profiles with inbound traffic blocked by default. The network firewall is assessed separately. |
| | Real-time network monitoring | **No** | Finding [6](#6-limited-audit-policy-short-log-retention-and-no-central-logging) |
| | Network services and protocols | **No** | Findings [3](#3-print-spooler-running-on-the-domain-controller), [4](#4-ldap-signing-and-channel-binding-not-required), [5](#5-ldaps-not-available-because-the-domain-controller-has-no-certificate) |
| 3. Policies and Systems Auditing | Approved applications and scheduled tasks | **Yes** | Only expected software and one built-in task found. No application control policy exists (see finding [9](#9-no-security-baseline-applied-through-group-policy)). |
| | System configuration baselines | **No** | Finding [9](#9-no-security-baseline-applied-through-group-policy) |
| 4. Data Security and Privacy | Data Loss Prevention | **No** | No DLP agent or policy found on DC01 |
| | Encryption | **No** | Findings [5](#5-ldaps-not-available-because-the-domain-controller-has-no-certificate), [10](#10-outdated-tls-versions-enabled-on-rdp), [11](#11-weak-cipher-suites-accepted-on-rdp), [12](#12-self-signed-rdp-certificate); BitLocker is not installed |
| | Monitoring and alerts | **No** | Finding [6](#6-limited-audit-policy-short-log-retention-and-no-central-logging) |
| 5. Web Application Security | All criteria | N/A | No web server ports (80 or 443) are open on DC01, and no web server role is installed |
| 6. Incident Response and Breach Management | SIEM integration | **No** | Finding [6](#6-limited-audit-policy-short-log-retention-and-no-central-logging) |
| | Alert configuration | **No** | No alerting found on DC01; to be confirmed by interview |
| 7. Endpoint and System Hardening | Windows server security | **No** | Findings [1](#1-security-updates-not-installed-since-june-2020), [3](#3-print-spooler-running-on-the-domain-controller), [9](#9-no-security-baseline-applied-through-group-policy) |
| | Unix/Linux, web server and database security | N/A | DC01 is a Windows server with no web server or database role |

---

## Findings

Findings are listed with the most serious first.

### 1. Security updates not installed since June 2020

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| **High** | Endpoint and System Hardening (Windows server security) | DC01, operating system |

**Observation.** DC01 runs Windows Server 2019 build 17763.1217, the update level of May 2020. Seven updates are installed, and the newest (KB4551853) was installed on 2 June 2020. No Windows Update policy is configured, so DC01 is not set to use the WSUS server in the same network (10.3.0.11).

**Evidence.** [os](scans/DC01_10.3.0.10_os_2026-11-15.txt) · [systeminfo](scans/DC01_10.3.0.10_systeminfo_2026-11-15.txt) · [hotfix](scans/DC01_10.3.0.10_hotfix_2026-11-15.txt) · [wsus-client](scans/DC01_10.3.0.10_wsus-client_2026-11-15.txt)

**Validation.** The build revision in the registry and the update list from `Get-HotFix` and `systeminfo` agree. `Get-HotFix` alone is not a complete update assessment, so the build revision was used as the main indicator.

**Risk and impact.** More than six years of security fixes are missing on the server that controls every account in the domain. Critical domain controller vulnerabilities fixed after this date include Zerologon (CVE-2020-1472, August 2020), which lets an unauthenticated attacker on the network take over a domain, and PrintNightmare (CVE-2021-34527), which is relevant because the Print Spooler is running (finding 3). Exploitation was not tested; the exposure is concluded from the patch level.

**Recommendation.** Install the current cumulative update for Windows Server 2019, after a backup or snapshot. Configure DC01 to receive updates from the WSUS server and define a regular patch schedule for domain controllers.

### 2. Weak domain password policy with no account lockout

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| **High** | Identity and Access Management (Password policies) | DC01, Default Domain Policy for ad.ttc60z.vle.fi |

**Observation.** The domain password policy has no account lockout threshold, a minimum length of 7 characters, no password history, and no maximum password age. Complexity is enabled. No fine-grained password policies exist, so the same policy applies to administrators.

| Setting | DC01 | Microsoft baseline | Common benchmark (CIS) |
|---|---|---|---|
| Account lockout threshold | **None** | 10 | 5 or fewer failed attempts |
| Minimum password length | **7** | 14 | 14 or more |
| Password history | **None** | 24 | 24 passwords |
| Maximum password age | **Never expires** | 60 days | 365 days or less |
| Password complexity | Enabled | Enabled | Enabled |

**Evidence.** [nxc-passpol](scans/DC01_10.3.0.10_nxc-passpol_2026-11-10.txt) · [passpolicy](scans/DC01_10.3.0.10_passpolicy_2026-11-15.txt) · [fgpp](scans/DC01_10.3.0.10_fgpp_2026-11-15.txt) · [policyanalyzer](scans/DC01_10.3.0.10_policyanalyzer_2026-11-15.txt) · [gporeport](scans/DC01_10.3.0.10_gporeport_2026-11-15.html)

**Validation.** The policy read remotely as `user1` matches the policy read on DC01 with `Get-ADDefaultDomainPasswordPolicy`, the Policy Analyzer comparison, and the settings in the Default Domain Policy GPO.

**Risk and impact.** Without account lockout, an attacker can guess passwords against every account without limit, through SMB, LDAP or Kerberos. Short passwords are faster to guess, and the missing history and expiry let weak or leaked passwords stay in use indefinitely.

**Recommendation.** In the Default Domain Policy, set an account lockout threshold (for example 5–10 failed attempts), raise the minimum length to at least 14 characters, set a password history of 24, and define a maximum password age in line with the organisation's policy. Use a stricter fine-grained password policy for administrator accounts. Use the Custom Auditing Checklist's values where they differ.

### 3. Print Spooler running on the domain controller

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| **High** | Endpoint and System Hardening (Windows server security); Network Security (Network services and protocols) | DC01, Print Spooler service |

**Observation.** The Print Spooler service is running with startup type Automatic. The RPC endpoint mapper lists MS-RPRN and MS-PAR, so the service is reachable over the network, and the host firewall has enabled rules for the Spooler RPC interfaces.

**Evidence.** [rpcdump-spooler](scans/DC01_10.3.0.10_rpcdump-spooler_2026-11-07.txt) · [spooler](scans/DC01_10.3.0.10_spooler_2026-11-15.txt) · [firewall-rules](scans/DC01_10.3.0.10_firewall-rules_2026-11-15.txt)

**Validation.** The network result from Kali was confirmed on DC01 with `Get-Service Spooler`.

**Risk and impact.** Any authenticated domain user can use MS-RPRN to force the domain controller to authenticate to another host (the "PrinterBug"), which can be combined with relay attacks. The Print Spooler has also had critical vulnerabilities such as PrintNightmare, and DC01 is missing the updates that fix them (finding 1). Microsoft recommends disabling the service on domain controllers.

**Recommendation.** Stop the Print Spooler service on DC01 and set its startup type to Disabled.

### 4. LDAP signing and channel binding not required

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Network Security (Network services and protocols) | DC01, LDAP on ports 389 and 3268 |

**Observation.** DC01 does not require LDAP signing. The registry value `LDAPServerIntegrity` is 1, and the Default Domain Controllers Policy sets "Domain controller: LDAP server signing requirements" to None. `LdapEnforceChannelBinding` is not set.

**Evidence.** [nxc-ldap](scans/DC01_10.3.0.10_nxc-ldap_2026-11-07.txt) · [registry](scans/DC01_10.3.0.10_registry_2026-11-15.txt) · [policyanalyzer](scans/DC01_10.3.0.10_policyanalyzer_2026-11-15.txt) · [gporeport](scans/DC01_10.3.0.10_gporeport_2026-11-15.html)

**Validation.** NetExec reported "signing: None" from the network. This was confirmed on DC01 by the registry value, the Policy Analyzer comparison and the GPO setting that causes it.

**Risk and impact.** An attacker who can intercept or relay an authentication can use it against LDAP on DC01 to read or change directory data with the victim's rights. The Print Spooler (finding 3) gives a way to trigger such authentications.

**Recommendation.** Set "Domain controller: LDAP server signing requirements" to Require signing in the Default Domain Controllers Policy. After a certificate is installed (finding 5), set LDAP channel binding to Always.

### 5. LDAPS not available because the domain controller has no certificate

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Data Security and Privacy (Encryption); Network Security (Network services and protocols) | DC01, LDAPS on ports 636 and 3269 |

**Observation.** Ports 636 (LDAPS) and 3269 (Global Catalog over TLS) accept TCP connections but do not complete a TLS handshake. The computer certificate store on DC01 is empty, and the domain has no AD Certificate Services enrollment service.

**Evidence.** [sslscan-ldaps](scans/DC01_10.3.0.10_sslscan-ldaps_2026-11-07.txt) · [openssl-ldaps](scans/DC01_10.3.0.10_openssl-ldaps_2026-11-07.txt) · [nxc-ldap](scans/DC01_10.3.0.10_nxc-ldap_2026-11-07.txt) · [nxc-ldap-auth](scans/DC01_10.3.0.10_nxc-ldap-auth_2026-11-10.txt) · [certstore](scans/DC01_10.3.0.10_certstore_2026-11-15.txt)

**Validation.** sslscan could not negotiate any protocol, and openssl reported "no peer certificate available". This was confirmed on DC01: `Cert:\LocalMachine\My` contains no certificates.

**Risk and impact.** Directory traffic cannot be protected with TLS, so clients and applications must use plain LDAP on port 389. Without a certificate, LDAP channel binding cannot be enforced either.

**Recommendation.** Install a certificate for DC01.ad.ttc60z.vle.fi with the Server Authentication purpose from a trusted CA (for example AD Certificate Services).

### 6. Limited audit policy, short log retention and no central logging

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Incident Response and Breach Management (SIEM integration, Alert configuration); Data Security and Privacy (Monitoring and alerts) | DC01, audit policy and event logs |

**Observation.**

- **Audit policy.** 14 subcategories that Microsoft's baseline audits are set to No Auditing, including Process Creation, Directory Service Changes, Sensitive Privilege Use, File Share and Other Account Management Events. Credential Validation, Kerberos authentication and User Account Management record successes only, so failed attempts are not logged there.
- **Retention.** The Security log is 128 MB and circular. Its oldest event was from 31 October 2026, about 15 days before the review.
- **Forwarding.** No event forwarding subscription exists, and no log agent service (for example Wazuh, Splunk, NXLog, Winlogbeat or Sysmon) was found.
- **Firewall logging.** Logging of blocked connections is off on all three firewall profiles.

**Evidence.** [auditpol](scans/DC01_10.3.0.10_auditpol_2026-11-15.txt) · [policyanalyzer](scans/DC01_10.3.0.10_policyanalyzer_2026-11-15.txt) · [eventlogs](scans/DC01_10.3.0.10_eventlogs_2026-11-15.txt) · [eventlog-oldest](scans/DC01_10.3.0.10_eventlog-oldest_2026-11-15.txt) · [wef-subscriptions](scans/DC01_10.3.0.10_wef-subscriptions_2026-11-15.txt) · [log-agents](scans/DC01_10.3.0.10_log-agents_2026-11-15.txt) · [firewall](scans/DC01_10.3.0.10_firewall_2026-11-15.txt)

**Validation.** The `auditpol` output and the Policy Analyzer comparison agree. Logon events (4624) are recorded, as shown in [logon-events](scans/DC01_10.3.0.10_logon-events_2026-11-15.txt).

**Risk and impact.** Important attacker activity on a domain controller, such as changes to directory objects, new processes and use of sensitive privileges, leaves no record. What is recorded is overwritten after about two weeks and exists only on DC01, where an attacker with administrator rights can clear it. An incident could go unnoticed or be impossible to investigate.

**Recommendation.** Apply the audit policy from Microsoft's Windows Server 2019 Domain Controller baseline through Group Policy. Increase the Security log size, forward the logs to a central log server or SIEM, and define alerts for key events such as failed logons, account lockouts and changes to privileged groups.

### 7. Any domain user can add computers to the domain

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Identity and Access Management (User account management) | DC01, domain setting ms-DS-MachineAccountQuota |

**Observation.** The machine account quota is 10, the Windows default, and the "Add workstations to domain" right is granted to Authenticated Users. Any authenticated user, including the normal account user1, can create up to 10 computer accounts in the domain.

**Evidence.** [nxc-ldap-auth](scans/DC01_10.3.0.10_nxc-ldap-auth_2026-11-10.txt) · [secedit](scans/DC01_10.3.0.10_secedit_2026-11-15.txt) · [gporeport](scans/DC01_10.3.0.10_gporeport_2026-11-15.html)

**Validation.** The quota read over LDAP as `user1` is supported by the user right on DC01 (`SeMachineAccountPrivilege` = Authenticated Users). No computer account was created as a test.

**Risk and impact.** An attacker with any domain account can create computer accounts they control. These are commonly used in Active Directory privilege escalation, such as resource-based constrained delegation and relay attacks.

**Recommendation.** Set ms-DS-MachineAccountQuota to 0, and grant the right to join computers only to a dedicated administrator group.

### 8. Old passwords on the krbtgt and Administrator accounts

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Identity and Access Management (User account management, Password policies) | DC01, domain accounts krbtgt and Administrator |

**Observation.** The passwords below are several years old, which fits the missing maximum password age in finding 2. The built-in Administrator is the only member of Domain Admins, Enterprise Admins and Schema Admins and is used for interactive logons, so administrative work cannot be traced to a named person. The Protected Users group is empty.

| Account | Password last set |
|---|---|
| krbtgt | 2022-08-03 |
| Administrator | 2023-01-05 |
| user1 | 2022-08-03 |

**Evidence.** [nxc-users](scans/DC01_10.3.0.10_nxc-users_2026-11-10.txt) · [adusers](scans/DC01_10.3.0.10_adusers_2026-11-15.txt) · [krbtgt](scans/DC01_10.3.0.10_krbtgt_2026-11-15.txt) · [privgroups](scans/DC01_10.3.0.10_privgroups_2026-11-15.txt)

**Validation.** The dates read remotely as `user1` match the dates read on DC01 with `Get-ADUser`.

**Risk and impact.** The krbtgt key signs every Kerberos ticket in the domain. If it has ever been exposed, an attacker can forge tickets ("golden tickets") that stay valid until the key is changed. An old Administrator password has had years to be reused, shared or leaked, and a shared built-in account gives no accountability.

**Recommendation.** Reset the krbtgt password twice, allowing replication between the resets, and repeat this regularly (for example every 180 days). Change the Administrator password, create named administrator accounts for daily work, and keep the built-in account for emergencies. Add administrator accounts to Protected Users.

### 9. No security baseline applied through Group Policy

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Policies and Systems Auditing (System configuration baselines); Endpoint and System Hardening (Windows server security) | DC01 and the domain's Group Policy |

**Observation.** Only the two Windows default GPOs contain settings. The four custom GPOs (DCs, Servers-all, Test1 and WS-all) were created in August 2022 and have no settings defined. As a result, DC01 runs mostly on default values, and several hardening settings from Microsoft's baseline are missing:

| Setting | DC01 | Microsoft baseline |
|---|---|---|
| `RestrictAnonymous` | 0 | 1 |
| `LmCompatibilityLevel` | Not set (OS default) | 5 (NTLMv2 only, refuse LM and NTLM) |
| `NTLMMinClientSec`, `NTLMMinServerSec` | 536870912 (128-bit only) | 537395200 (NTLMv2 session security and 128-bit) |
| SMB client signing (`RequireSecuritySignature`) | 0 | 1 |
| LSA protection (`RunAsPPL`) | Not set | (not part of this baseline) |
| `EnableICMPRedirect` | 1 | 0 |
| Application control (AppLocker) | Empty policy | (not part of this baseline) |
| LAPS | Schema attributes not present | (not part of this baseline) |
| AD Recycle Bin | Not enabled | (not part of this baseline) |
| BitLocker | Feature not installed | (not part of this baseline) |

**Evidence.** [gporeport](scans/DC01_10.3.0.10_gporeport_2026-11-15.html) · [gpo-list](scans/DC01_10.3.0.10_gpo-list_2026-11-15.txt) · [gpresult](scans/DC01_10.3.0.10_gpresult_2026-11-15.html) · [policyanalyzer](scans/DC01_10.3.0.10_policyanalyzer_2026-11-15.txt) · [registry](scans/DC01_10.3.0.10_registry_2026-11-15.txt) · [secedit](scans/DC01_10.3.0.10_secedit_2026-11-15.txt) · [applocker](scans/DC01_10.3.0.10_applocker_2026-11-15.txt) · [laps-schema](scans/DC01_10.3.0.10_laps-schema_2026-11-15.txt) · [adrecyclebin](scans/DC01_10.3.0.10_adrecyclebin_2026-11-15.txt) · [features](scans/DC01_10.3.0.10_features_2026-11-15.txt)

**Validation.** The Policy Analyzer differences were checked against the registry values and the security policy export read on DC01. `RestrictAnonymous` = 0 also fits the anonymous SMB session that DC01 accepted from Kali ([smb-anon](scans/DC01_10.3.0.10_smb-anon_2026-11-07.txt)), although that session could not list shares, users or the password policy.

**Risk and impact.** Without a managed baseline, the security of DC01 depends on Windows defaults that favour compatibility. Older NTLM variants remain accepted, credentials in LSASS memory are less protected, and there is no control over which programs may run. Each gap is modest alone, but together they make credential theft and lateral movement easier.

**Recommendation.** Import Microsoft's Windows Server 2019 Domain Controller baseline into a GPO linked to the Domain Controllers OU, test it, and apply it. Remove or fill the empty GPOs. Consider LAPS for member servers and workstations, enable the AD Recycle Bin, and decide whether disk encryption is required for the servers.

### 10. Outdated TLS versions enabled on RDP

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Medium | Data Security and Privacy (Encryption); Endpoint and System Hardening (Windows server security) | DC01, RDP on port 3389 |

**Observation.** The RDP service accepts TLS 1.0, TLS 1.1 and TLS 1.2. SSLv2, SSLv3 and TLS 1.3 are disabled. The server does not support TLS Fallback SCSV.

**Evidence.** [sslscan-rdp](scans/DC01_10.3.0.10_sslscan-rdp_2026-11-07.txt) · [schannel](scans/DC01_10.3.0.10_schannel_2026-11-15.txt)

**Validation.** The SCHANNEL registry key on DC01 has no protocol settings defined, so the Windows Server 2019 defaults apply, which leave TLS 1.0 and 1.1 enabled. This matches the sslscan result.

**Risk and impact.** TLS 1.0 and 1.1 are deprecated and have known weaknesses. Without Fallback SCSV, an attacker in the network path may be able to force a client down to the weaker versions.

**Recommendation.** Disable TLS 1.0 and TLS 1.1 in the SCHANNEL settings (registry or Group Policy) and keep TLS 1.2 enabled.

### 11. Weak cipher suites accepted on RDP

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Low | Data Security and Privacy (Encryption) | DC01, RDP on port 3389 |

**Observation.** TLS_RSA_WITH_3DES_EDE_CBC_SHA (112-bit) is accepted on TLS 1.0, 1.1 and 1.2. Cipher suites with static RSA key exchange and no forward secrecy (for example AES256-SHA and AES128-GCM-SHA256) are also accepted. The preferred cipher suite is strong (ECDHE-RSA-AES256-GCM-SHA384).

**Evidence.** [sslscan-rdp](scans/DC01_10.3.0.10_sslscan-rdp_2026-11-07.txt) · [schannel](scans/DC01_10.3.0.10_schannel_2026-11-15.txt)

**Validation.** No cipher or cipher suite restrictions are defined in SCHANNEL on DC01, so the default list applies.

**Risk and impact.** 3DES is vulnerable to the Sweet32 attack. Without forward secrecy, recorded sessions could be decrypted if the server's private key were ever compromised.

**Recommendation.** Remove 3DES and non-forward-secret (static RSA) cipher suites, and allow only ECDHE or DHE suites with AES-GCM.

### 12. Self-signed RDP certificate

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Low | Data Security and Privacy (Encryption) | DC01, RDP on port 3389 |

**Observation.** The RDP certificate is self-signed, with subject and issuer both DC01.ad.ttc60z.vle.fi. It uses RSA 2048 with SHA-256 and is valid from 2026-09-01 to 2027-03-03.

**Evidence.** [sslscan-rdp](scans/DC01_10.3.0.10_sslscan-rdp_2026-11-07.txt) · [nmap](scans/DC01_10.3.0.10_nmap_2026-11-07.txt)

**Validation.** sslscan and nmap report the same subject, issuer and validity dates.

**Risk and impact.** Clients cannot verify the server's identity, and users learn to accept certificate warnings. This makes man-in-the-middle attacks easier to miss.

**Recommendation.** Issue the RDP certificate from a trusted internal CA and deploy it through Group Policy. This depends on the CA recommended in finding 5.

### 13. Unused computer accounts in the domain

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Low | Identity and Access Management (User account management) | DC01, computer accounts WS02, WS03 and WS04 |

**Observation.** Three of the seven computer accounts last logged on in August 2022: WS02, WS03 and WS04. The other four (DC01, WS01, SRV01 and WSUS) logged on in November 2026. No enabled user account has been unused for more than 90 days.

**Evidence.** [adcomputers](scans/DC01_10.3.0.10_adcomputers_2026-11-15.txt) · [adusers-stale](scans/DC01_10.3.0.10_adusers-stale_2026-11-15.txt)

**Validation.** Read directly from Active Directory on DC01. Whether the three workstations still exist was not checked.

**Risk and impact.** Unused accounts are not monitored and widen the attack surface. A stale computer account can be reused by an attacker who obtains or resets its password.

**Recommendation.** Confirm whether WS02, WS03 and WS04 are still in use. Disable and then delete the accounts that are not, and review inactive accounts regularly.

### 14. Domain time source is the local clock

| Risk | Audit criterion | Affected system |
|:---:|---|---|
| Low | Incident Response and Breach Management (SIEM integration); Endpoint and System Hardening (Windows server security) | DC01, Windows Time service |

**Observation.** DC01 holds the PDC emulator role, which makes it the time source for the domain. It synchronises with no external source: the Windows Time service reports "Free-running System Clock". During testing, DC01's clock was about 45 seconds behind the Kali workstation.

**Evidence.** [w32tm](scans/DC01_10.3.0.10_w32tm_2026-11-15.txt) · [addomain](scans/DC01_10.3.0.10_addomain_2026-11-15.txt) · [nmap](scans/DC01_10.3.0.10_nmap_2026-11-07.txt)

**Validation.** The `w32tm` status on DC01 fits the clock skew that nmap reported on 7 November.

**Risk and impact.** Clock drift makes log timestamps unreliable when events from several systems are compared. Kerberos also fails when clocks differ by more than five minutes.

**Recommendation.** Configure the PDC emulator to synchronise with a reliable NTP source approved for the environment.

---

## Items requiring further validation

| Item | Observation | How to confirm |
|---|---|---|
| **DNS recursion available to Admin-net** | Recursion is enabled on DC01, and it answered a query for example.com from Admin-net. This is normal for domain clients but should be limited to networks that need it. | Intended scope, with the firewall review (Petra) |
| **Administrative services reachable from Admin-net** | RDP (3389), SMB (445) and AD Web Services (9389) are reachable from 10.2.0.0/24, while WinRM (5985) is filtered. This may be intended for an admin network. | Firewall review (Petra) |
| **Multi-Factor Authentication** | No MFA component was found on DC01: no AD FS or NPS role, no MFA agent in the installed software, and administrators log on with a password. | Interview on how administrators are expected to authenticate |
| **Alerting on suspicious activity** | No alerting was found on DC01. It is not known whether the port scans and logons from Kali raised an alert anywhere. | Interview with whoever operates monitoring |

---

## Controls found to be compliant

| Control | Observation | Evidence |
|---|---|---|
| **SMB signing required, SMBv1 disabled** | nmap and NetExec reported that signing is required and only SMB 2.0.2 to 3.1.1 are offered. On DC01, `EnableSMB1Protocol` is False and `RequireSecuritySignature` is True. | nmap-smb, nxc-smb, smbconfig |
| **No anonymous access to directory data** | An anonymous LDAP search was refused. The null SMB session could not list shares, users or the password policy. `RestrictAnonymousSAM` is 1 and anonymous SID/name translation is disabled. | ldap-anon, smb-anon, smb-anon-detail, registry |
| **Guest account disabled** | Logging in as guest returned STATUS_ACCOUNT_DISABLED, and the account is disabled in Active Directory. | smb-anon, adusers |
| **DNS zones protected** | Zone transfer was refused from Kali. The AD zones are directory-integrated, accept secure dynamic updates only, and allow no transfers. | dns, dns-zones |
| **RDP uses Network Level Authentication** | nmap found only CredSSP (NLA) and RDSTLS. On DC01, `UserAuthentication` is 1 and `SecurityLayer` is 2. Only Administrators may log on through Remote Desktop. | nmap-rdp, registry, secedit |
| **Current functional levels** | The domain and forest are at the highest level available on Windows Server 2019. | ldap-rootdse, addomain, adforest |
| **No accounts exposed to Kerberos attacks** | No user accounts have service principal names, and none have Kerberos pre-authentication disabled. | kerberos-spn, kerberos-nopreauth, adusers |
| **Only default shares** | Only ADMIN$, C$, IPC$, NETLOGON and SYSVOL exist. A normal domain user cannot access ADMIN$ or C$. | nxc-shares, smbshares |
| **No stored passwords exposed** | No passwords in user descriptions, and no `cpassword` values in SYSVOL or in the GPO report. LM hashes are not stored, and reversible encryption is disabled. | nxc-users, sysvol-cpassword, gporeport, registry |
| **Few privileged accounts** | Administrator is the only member of the administrative groups. The operator groups and DnsAdmins are empty, and only DC01$ is trusted for delegation. | privgroups, nxc-ldap-auth |
| **No unused user accounts** | No enabled user account has been inactive for more than 90 days. | adusers-stale |
| **Malware protection active** | Microsoft Defender Antivirus is running with real-time protection on, and its signatures were updated on the day of the review. | defender |
| **Host firewall enabled** | The Domain, Private and Public profiles are enabled, block inbound traffic by default and allow outbound traffic. | firewall |
| **No unexpected software or tasks** | Installed software is limited to Visual C++ runtimes and VMware Tools. The only task outside the Microsoft folder is a built-in Windows task. Installed roles match the server's purpose. | software, schtasks, features, services |
| **No unneeded UDP services** | SNMP and IPsec are not listening on DC01. | udp-listen |

---

## Limitations and checks not performed

| Limitation | Effect |
|---|---|
| **CIS-CAT Lite gave no result** | The free version (4.68.0) has no Windows Server benchmark, and every available benchmark scored 0 of 0 on DC01. No CIS score exists for DC01. |
| **Policy Analyzer baseline is combined** | The rule set mixes Windows 10, Member Server and Domain Controller GPOs. Rows where the baseline conflicts with itself, and settings that only apply to Windows 10, were not used as findings. User rights differences were reviewed from the security policy export and match the Windows defaults for a domain controller. |
| **Update assessment is based on build level** | `Get-HotFix` does not list every update. The conclusion in finding 1 rests on the build revision (17763.1217) and was not checked against an update catalogue or a vulnerability scanner. |
| **No vulnerability scan** | No vulnerability scanner (for example OpenVAS or Nessus) was available. No exploitation, password guessing or hash cracking was performed. |
| **Checklist wording** | The Custom Auditing Checklist is not in the repository, so the [checklist status](#checklist-status) follows the areas in README section 7. |
| **Organisational controls** | MFA, alert handling, DLP and the intended network access rules cannot be fully established from DC01's configuration. They need an interview or the firewall review. |

---

## Evidence collected

All files are in [scans/](scans/) and [screenshots/](screenshots/), named `DC01_10.3.0.10_[tool]_[date]`.

### Unauthenticated testing on 7 November 2026

| Evidence | What it shows | Files |
|---|---|---|
| ping | Host reachable from Admin-net | [txt](scans/DC01_10.3.0.10_ping_2026-11-07.txt) |
| nmap-allports | All TCP ports | [txt](scans/DC01_10.3.0.10_nmap-allports_2026-11-07.txt) · [xml](scans/DC01_10.3.0.10_nmap-allports_2026-11-07.xml) |
| nmap | Service versions on open ports | [txt](scans/DC01_10.3.0.10_nmap_2026-11-07.txt) · [xml](scans/DC01_10.3.0.10_nmap_2026-11-07.xml) |
| nmap-udp | Selected UDP ports | [txt](scans/DC01_10.3.0.10_nmap-udp_2026-11-07.txt) |
| dns | DNS records, zone transfer and recursion | [txt](scans/DC01_10.3.0.10_dns_2026-11-07.txt) |
| nxc-smb | SMB signing and OS details | [txt](scans/DC01_10.3.0.10_nxc-smb_2026-11-07.txt) |
| nmap-smb | SMB dialects and signing | [txt](scans/DC01_10.3.0.10_nmap-smb_2026-11-07.txt) |
| smb-anon | Null and guest sessions | [txt](scans/DC01_10.3.0.10_smb-anon_2026-11-07.txt) |
| smb-anon-detail | Null session: users and password policy | [txt](scans/DC01_10.3.0.10_smb-anon-detail_2026-11-07.txt) |
| ldap-rootdse | Anonymous RootDSE and functional levels | [txt](scans/DC01_10.3.0.10_ldap-rootdse_2026-11-07.txt) |
| ldap-anon | Anonymous LDAP user search | [txt](scans/DC01_10.3.0.10_ldap-anon_2026-11-07.txt) |
| nxc-ldap | LDAP signing and channel binding | [txt](scans/DC01_10.3.0.10_nxc-ldap_2026-11-07.txt) |
| sslscan-ldaps | TLS on LDAPS (636) | [txt](scans/DC01_10.3.0.10_sslscan-ldaps_2026-11-07.txt) |
| openssl-ldaps | LDAPS certificate check | [txt](scans/DC01_10.3.0.10_openssl-ldaps_2026-11-07.txt) |
| sslscan-rdp | TLS versions, ciphers and certificate on RDP | [txt](scans/DC01_10.3.0.10_sslscan-rdp_2026-11-07.txt) |
| nmap-rdp | RDP security layers (NLA) | [txt](scans/DC01_10.3.0.10_nmap-rdp_2026-11-07.txt) |
| rpcdump-spooler | Print Spooler RPC interfaces | [txt](scans/DC01_10.3.0.10_rpcdump-spooler_2026-11-07.txt) |

### Authenticated testing as user1 on 10 November 2026

| Evidence | What it shows | Files |
|---|---|---|
| nxc-passpol | Domain password policy | [txt](scans/DC01_10.3.0.10_nxc-passpol_2026-11-10.txt) |
| nxc-users | Domain users, password ages and descriptions | [txt](scans/DC01_10.3.0.10_nxc-users_2026-11-10.txt) |
| nxc-shares | Shares and permissions for a normal user | [txt](scans/DC01_10.3.0.10_nxc-shares_2026-11-10.txt) |
| nxc-ldap-auth | Machine account quota, AD CS, adminCount, password-not-required, delegation | [txt](scans/DC01_10.3.0.10_nxc-ldap-auth_2026-11-10.txt) |
| kerberos-spn | User accounts with service principal names | [txt](scans/DC01_10.3.0.10_kerberos-spn_2026-11-10.txt) |
| kerberos-nopreauth | Accounts without Kerberos pre-authentication | [txt](scans/DC01_10.3.0.10_kerberos-nopreauth_2026-11-10.txt) |

### Configuration review on DC01 on 15 November 2026

| Area | Evidence files |
|---|---|
| **Baseline tools** | [policyanalyzer](scans/DC01_10.3.0.10_policyanalyzer_2026-11-15.txt) · CIS-CAT reports: [win10-enterprise](scans/DC01_10.3.0.10_cis-cat-win10-enterprise_2026-11-15.html), [win11-enterprise-run1](scans/DC01_10.3.0.10_cis-cat-win11-enterprise-run1_2026-11-15.html), [win11-enterprise-run2](scans/DC01_10.3.0.10_cis-cat-win11-enterprise-run2_2026-11-15.html), [win10-standalone](scans/DC01_10.3.0.10_cis-cat-win10-standalone_2026-11-15.html), [chrome](scans/DC01_10.3.0.10_cis-cat-chrome_2026-11-15.html) |
| **System and updates** | [os](scans/DC01_10.3.0.10_os_2026-11-15.txt) · [systeminfo](scans/DC01_10.3.0.10_systeminfo_2026-11-15.txt) · [hotfix](scans/DC01_10.3.0.10_hotfix_2026-11-15.txt) · [wsus-client](scans/DC01_10.3.0.10_wsus-client_2026-11-15.txt) |
| **Roles, services, software and tasks** | [features](scans/DC01_10.3.0.10_features_2026-11-15.txt) · [services](scans/DC01_10.3.0.10_services_2026-11-15.txt) · [software](scans/DC01_10.3.0.10_software_2026-11-15.txt) · [schtasks](scans/DC01_10.3.0.10_schtasks_2026-11-15.txt) · [spooler](scans/DC01_10.3.0.10_spooler_2026-11-15.txt) |
| **Listening ports** | [listening](scans/DC01_10.3.0.10_listening_2026-11-15.txt) · [udp-listen](scans/DC01_10.3.0.10_udp-listen_2026-11-15.txt) |
| **Domain and accounts** | [addomain](scans/DC01_10.3.0.10_addomain_2026-11-15.txt) · [adforest](scans/DC01_10.3.0.10_adforest_2026-11-15.txt) · [passpolicy](scans/DC01_10.3.0.10_passpolicy_2026-11-15.txt) · [fgpp](scans/DC01_10.3.0.10_fgpp_2026-11-15.txt) · [privgroups](scans/DC01_10.3.0.10_privgroups_2026-11-15.txt) · [adusers](scans/DC01_10.3.0.10_adusers_2026-11-15.txt) · [adusers-stale](scans/DC01_10.3.0.10_adusers-stale_2026-11-15.txt) · [krbtgt](scans/DC01_10.3.0.10_krbtgt_2026-11-15.txt) · [adcomputers](scans/DC01_10.3.0.10_adcomputers_2026-11-15.txt) · [adrecyclebin](scans/DC01_10.3.0.10_adrecyclebin_2026-11-15.txt) · [laps-schema](scans/DC01_10.3.0.10_laps-schema_2026-11-15.txt) · [whoami](scans/DC01_10.3.0.10_whoami_2026-11-15.txt) |
| **Group Policy** | [gpo-list](scans/DC01_10.3.0.10_gpo-list_2026-11-15.txt) · [gporeport](scans/DC01_10.3.0.10_gporeport_2026-11-15.html) · [gpresult](scans/DC01_10.3.0.10_gpresult_2026-11-15.html) · [secedit](scans/DC01_10.3.0.10_secedit_2026-11-15.txt) · [applocker](scans/DC01_10.3.0.10_applocker_2026-11-15.txt) · [sysvol-cpassword](scans/DC01_10.3.0.10_sysvol-cpassword_2026-11-15.txt) |
| **Protocol hardening** | [registry](scans/DC01_10.3.0.10_registry_2026-11-15.txt) · [smbconfig](scans/DC01_10.3.0.10_smbconfig_2026-11-15.txt) · [smbshares](scans/DC01_10.3.0.10_smbshares_2026-11-15.txt) · [certstore](scans/DC01_10.3.0.10_certstore_2026-11-15.txt) · [schannel](scans/DC01_10.3.0.10_schannel_2026-11-15.txt) |
| **Protection** | [defender](scans/DC01_10.3.0.10_defender_2026-11-15.txt) · [firewall](scans/DC01_10.3.0.10_firewall_2026-11-15.txt) · [firewall-rules](scans/DC01_10.3.0.10_firewall-rules_2026-11-15.txt) |
| **Logging and time** | [auditpol](scans/DC01_10.3.0.10_auditpol_2026-11-15.txt) · [eventlogs](scans/DC01_10.3.0.10_eventlogs_2026-11-15.txt) · [eventlog-oldest](scans/DC01_10.3.0.10_eventlog-oldest_2026-11-15.txt) · [logon-events](scans/DC01_10.3.0.10_logon-events_2026-11-15.txt) · [wef-subscriptions](scans/DC01_10.3.0.10_wef-subscriptions_2026-11-15.txt) · [log-agents](scans/DC01_10.3.0.10_log-agents_2026-11-15.txt) · [w32tm](scans/DC01_10.3.0.10_w32tm_2026-11-15.txt) |
| **DNS** | [dns-zones](scans/DC01_10.3.0.10_dns-zones_2026-11-15.txt) · [dns-recursion](scans/DC01_10.3.0.10_dns-recursion_2026-11-15.txt) |

Eight of these files are empty because the check returned nothing: wsus-client, fgpp, adusers-stale, laps-schema, sysvol-cpassword, certstore, wef-subscriptions and log-agents. An empty file is the result in each case. The CIS-CAT reports were renamed from the tool's own file names to the team's format, with their contents unchanged.

**Screenshots.** Most screenshots from 7 and 10 November share the scan file's name with a .png extension. The exceptions are the RDP sslscan output, which is split into `sslscan-rdp-ciphers` and `sslscan-rdp-cert`; the password policy, users and shares, which share `nxc-passpol-users-shares`; and the two Kerberos results, which share `kerberos`. Screenshots from 15 November cover the baseline tools: four for CIS-CAT (`cis-cat-benchmarks`, `cis-cat-profile`, `cis-cat-score`, `cis-cat-mismatch`) and seven for Policy Analyzer (`policyanalyzer-accountpolicy`, `-auditpolicy1`, `-auditpolicy2`, `-lsa-smb`, `-ldap-netlogon`, `-userrights`, `-deviceguard`).

---

## Summary

DC01 has sound basic protections. SMB signing is required and SMBv1 is disabled, anonymous enumeration of the directory is refused, the Guest account is disabled, RDP requires Network Level Authentication, the host firewall and Microsoft Defender are active, there are few privileged accounts, and no accounts are exposed to Kerberos roasting attacks.

The most serious weakness is that DC01 has not received security updates since June 2020 and is not connected to the WSUS server. Together with a running Print Spooler and a password policy that has no account lockout and allows short passwords that never expire, this leaves the server that controls the whole domain open to well-known attacks.

The review also found that LDAP signing is not required and LDAPS is unavailable, that auditing is limited with about two weeks of log retention and no central logging, that any user can add computers to the domain, and that the krbtgt and Administrator passwords are years old. Behind most of these is one cause: no security baseline is applied, because the only Group Policy objects with settings are the Windows defaults. Applying Microsoft's Windows Server 2019 Domain Controller baseline and bringing the server up to date would resolve the majority of the findings.

CIS-CAT Lite could not assess DC01 because the free version has no Windows Server benchmark, so the baseline comparison was done with Microsoft's Policy Analyzer and confirmed with manual checks on the server.
