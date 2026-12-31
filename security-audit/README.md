# Security audit of a virtual lab environment

**Course:** Auditing and Penetration Testing, JAMK, autumn 2026 · **Group work**, five members · **Result:** full points

The group audited a virtual learning environment of Windows and Linux systems and a firewall
against a custom checklist. The audit was authorised, read-only and did not include exploitation.

**[Explore the results in the browser](https://kjankala.fi/projects/audit/)**: filter the findings by machine, risk and area.

## My part

| System | Role | Findings | High / Medium / Low | Report |
|---|---|:---:|:---:|---|
| WSUS, Windows Server 2019 | Auditor | 11 | 2 / 7 / 2 | [wsus.md](reports/wsus.md) |
| SRV01, Windows Server 2019 | Auditor | 14 | 3 / 8 / 3 | [srv01.md](reports/srv01.md) |
| WS01, Windows 11 | Auditor together with a teammate | 13 | 2 / 8 / 3 | [ws01.md](reports/ws01.md) |

The other systems were audited by the other group members and are not included here.

## Method

1. Scan from the network (Nmap, sslscan) and with credentials (Nessus Essentials).
2. Check every scanner result on the host with PowerShell and built-in Windows tools.
3. Separate confirmed findings from items that need more information.
4. Rate the risk, recommend a fix and record what was not tested.

## Example: CVE-2025-59287 on the WSUS server

- **Scanner result:** Nessus reported that the fix for a remote code execution flaw (CVSS 9.8) was missing.
- **Validation:** the newest `Microsoft.UpdateServices.BaseApi.dll` on the host was 10.0.17763.2931, older than
  the fixed version 10.0.17763.7922. Exploitation was not attempted.
- **Context:** the server had not synchronised since October 2023 and had no registered clients, so it carried
  the risk of an update server without doing the job of one.
- **Recommendation:** install the pending cumulative update first, limit access to TCP 8530/8531 until then, and
  decide whether to restore the service or remove it.
