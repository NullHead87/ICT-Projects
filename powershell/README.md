# PowerShell: local account management

Two scripts developed from the exercises of a scripting and automation course at JAMK.

| Script | What it does |
|---|---|
| `New-LocalUsersFromCsv.ps1` | Creates local users from a CSV file. Supports `-WhatIf`, skips existing users, sets an initial password and forces a change at first logon. |
| `Export-LocalUserReport.ps1` | Exports local accounts for an account review: enabled state, password age and last logon. Can also write to the event log. |

```powershell
.\New-LocalUsersFromCsv.ps1 -Path .\users.example.csv -WhatIf
.\Export-LocalUserReport.ps1 -Path .\localusers.csv
```

The original exercise created accounts without a password. This version prompts separately for each account after confirmation. Use unique passwords. Duplicate generated names are skipped, including in the dry run.
Creating users and registering an event source need an elevated session.
