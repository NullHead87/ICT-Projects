# WSUS working notes

## Timeline

- 2026-10-21: first look on the console (Server Manager roles, network profile, domain membership, DNS client, nltest)
- 2026-10-26: domain connectivity, firewall profiles and rules, RDP rules and listener, RDP logon rights (secedit), hotfixes, build, update policy
- 2026-11-04: Kali-WS (10.2.0.118) network tests: nmap initial, full TCP, RPC, SMB; sslscan and OpenSSL on 8531. Console: Windows Update history and pending updates, WSUS role, services, IIS bindings, WSUS API (configuration, last sync, schedule, clients, approvals, target groups), SMB configuration
- 2026-11-11: curl, .NET and VMware Tools versions
- 2026-11-20: Nessus credentialed scan reviewed; WinVerifyTrust registry and WSUS BaseApi.dll versions checked
- 2026-12-01: auditpol, gpresult, Security log size and retention, WEF policy and services, installed roles, SMB shares and permissions, update policy

## Observations worth remembering

- `AUOptions = 3` (download and notify): updates are downloaded but nobody installs them. KB5122876 (2026-09 CU) is waiting.
- WSUS has 277 update records (254 approved, 23 not approved). The interim report said "about 2,277"; the screenshot shows 277.
- BaseApi.dll 10.0.17763.2931 < 10.0.17763.7922 → CVE-2025-59287 (WSUS RCE, CISA KEV 24.10.2025) not patched; 8530 reachable from Admin-net.
- `EnableSecuritySignature` False has no effect on SMB 2/3; the relevant value is `RequireSecuritySignature` False.
- Network category was Public on 2026-10-21 although the server is domain-joined → check again.

