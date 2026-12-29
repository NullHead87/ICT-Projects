# Information security management for a SaaS provider

**JAMK · Pair assignment · Fictional organization**

We designed an ISO/IEC 27001-aligned management system for Pilvikeskus Oy, a SaaS provider with about 90 employees. The scope covered production, development pipelines, staff endpoints, identities and customer data. Customers managed their own infrastructure.

## From asset to responsibility

| Asset | Classification | Proposed owner | Review question |
| --- | --- | --- | --- |
| Customer database | Restricted | CTO | Who can access customer records and on what basis? |
| Source repository | Confidential | CTO | Does repository access reflect current responsibilities? |
| Secrets manager | Restricted | Head of Security | Who approves and reviews privileged access? |

We proposed full MFA and role-based access coverage for staff accounts. A useful review would reconcile the staff roster with the identity inventory, then record exceptions and owners. Measuring enrolled users alone would miss unregistered accounts.

The final assignment received 30 points. Feedback highlighted consistency, logic and professionalism. This was a design exercise, with no certification or implementation claim.

[Back to portfolio](../../README.md)
