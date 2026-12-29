# Network segmentation and monitoring

In virtual labs I worked with VLANs, OSPF, OPNsense, Suricata and event logs. I used separate checks for reachability, policy and visibility.

| Question | Evidence to review | Limit |
| --- | --- | --- |
| Is the intended route present? | Routing table and interface state | A route alone does not grant access |
| Did the firewall apply the intended policy? | Firewall decision for a controlled lab connection | One result only covers that flow |
| Could the team reconstruct the event? | Correlated timestamps and source information from logs | An absent alert alone does not establish that no traffic passed |

This is a review framework drawn from several exercises. No lab addresses or captures are included.

[Back to portfolio](../../README.md)
