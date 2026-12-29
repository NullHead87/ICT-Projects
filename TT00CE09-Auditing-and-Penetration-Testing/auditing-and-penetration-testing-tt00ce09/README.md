# Windows security audit

[WSUS report](WSUS-Audit.pdf) · [SRV01 report](SRV01-Audit.pdf)

These two reports cover my own server reviews. The portfolio editions omit evidence files, internal references and network addresses. The group assessment below applies to the combined submission.


**JAMK · Team assignment · Full marks for the group deliverable**

Our team reviewed a virtual training environment. I audited an update server and a second Windows member server. I shared responsibility for one workstation review. I compared local configuration, policy settings and scanner observations, and documented the limits of each check.

## Case study · Which service owns patch delivery?

The update role was installed, but the service was not operating as a reliable update source. Both server reviews also found missing security updates. These observations justified checking the entire delivery path. They did not establish a single cause for every missing patch.

| Evidence in the review | Decision for the service owner | Proposed verification |
| --- | --- | --- |
| Missing updates on both servers | Prioritize remediation and assign a patch owner | Compare installed updates with the approved baseline after maintenance |
| Inactive update distribution | Restore synchronization and configure client policy, or retire the unused service | Check one client from policy application through successful installation |
| Incomplete auditing and no centralized collection | Agree on event coverage and forwarding | Confirm that a controlled test event reaches the collector with its source and timestamp |

## Reporting approach

I separated confirmed findings, checks needing more evidence, compliant controls and tests outside scope. The team report linked findings to supporting material. The instructor highlighted the structure, traceability and practical recommendations.

The table describes proposed follow-up checks. Remediation was outside the reported assessment. Original evidence and infrastructure identifiers are withheld.

[Back to portfolio](../../README.md)

## Edited report sources

[WSUS-Audit](02_SERVERS/WSUS/report.md) · [SRV01-Audit](02_SERVERS/SRV01/report.md)
