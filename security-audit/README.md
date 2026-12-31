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

I audited the two servers independently and worked with a teammate on WS01.
Together, these reports cover 38 findings — 25 on the servers and 13 on the workstation.
The other team members audited the remaining systems.

## How we collected and assessed evidence

**Windows servers (WSUS and SRV01).** I ran credentialed Nessus Essentials scans on both
servers and used Nmap to review network services. I compared the results with local
settings and software versions using PowerShell and built-in Windows tools.

**Windows workstation (WS01).** My teammate and I combined network checks with Nmap
and sslscan, a local CIS-CAT Lite assessment and a manual configuration review.
We used Nessus only on the servers.

For each finding, the reports describe the evidence, the risk and the recommended action.
They also identify what we could not verify.

### PowerShell automation on WS01

I wrote a PowerShell script to collect local evidence across 26 areas, including
Windows updates, disk encryption, firewall settings and event logging. It also generated
a Group Policy report and packaged the files in a ZIP archive for review.

This saved me from running each check by hand and kept the evidence organised by topic.
We reviewed the results ourselves to determine which observations warranted a finding.
The script and raw evidence are kept private. The [WS01 report](reports/ws01.md)
documents the assessment and its limitations.

## Example: CVE-2025-59287 on the WSUS server

- **Scanner result:** Nessus reported that the fix for a remote code execution flaw (CVSS 9.8) was missing.
- **Validation:** the newest `Microsoft.UpdateServices.BaseApi.dll` on the host was 10.0.17763.2931, older than
  the fixed version 10.0.17763.7922. Exploitation was not attempted.
- **Context:** the server had not synchronised since October 2023 and had no registered clients, so it carried
  the risk of an update server without doing the job of one.
- **Recommendation:** install the pending cumulative update first, limit access to TCP 8530/8531 until then, and
  decide whether to restore the service or remove it.
