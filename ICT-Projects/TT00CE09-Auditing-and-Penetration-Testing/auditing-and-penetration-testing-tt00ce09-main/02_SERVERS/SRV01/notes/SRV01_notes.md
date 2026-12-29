# SRV01 working notes

## Timeline

- 2026-11-09: Nessus credentialed Basic Network Scan 09:21–09:32 (auth passed, 234 vulnerability entries)
- 2026-11-11: first local version checks (build, hotfixes, .NET, Flash, VMware Tools); Nessus pages printed to PDF
- 2026-12-01: Nessus plugin details; hotfixes, kernel, .NET package checks, Flash, VMware Tools, firewall, SMB, RDP, DHCP, roles, Defender, domain connectivity, WinVerifyTrust
- 2026-12-02: auditpol, Security log, WEF/WEC, IIS sites/bindings/web root/firewall, LDAP RootDSE, DHCP authorisation object
- 2026-12-07: Kali-WS nmap (services, HTTP, WinRM) and curl; net accounts, net user Administrator, local users and administrators, LAPS keys, RDP address filters, SMB shares, speculative execution keys, WinRM configuration, gpresult

## Observations worth remembering

- Computer object is in OU=Testing,OU=Servers; only the Default Domain Policy applies.
- `Get-WindowsPackage` failed on 1.12. because `%TEMP%` pointed to a non-existent folder; second attempt with `C:\Windows\Temp` returned nothing for KB5100989.
- `CN=DhcpRoot` does not exist in the configuration partition → likely why DHCP authorisation fails (Event 1059 hourly).
- Extra features without known purpose: AD LDS, SMTP Server (stopped), Telnet Client, WSL.
- WinRM: HTTP listener, Basic off, AllowUnencrypted false; firewall rule Any on Domain/Private, LocalSubnet on Public; filtered from Kali.

