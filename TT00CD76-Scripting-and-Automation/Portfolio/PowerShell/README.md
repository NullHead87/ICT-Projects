# Local account inventory

## More exercises

- [Count files by extension](Get-ExtensionSummary.ps1) · Run `./Get-ExtensionSummary.ps1 -Path .` to group files in one directory.
- [Preview account names](Preview-AccountNames.ps1) · Run `./Preview-AccountNames.ps1 -Path ./sample.csv` with a comma-separated FirstName,LastName header and synthetic rows. The script keeps ASCII letters and flags repeated suggestions. It does not create accounts.

## Windows export


[Export-LocalAccounts.ps1](Export-LocalAccounts.ps1) reads local Windows accounts and exports names, enabled status, SIDs and last logon times. The portfolio version replaces a machine-specific path with a parameter and refuses to overwrite an existing report.

Run from this directory in 64-bit Windows PowerShell with the LocalAccounts module.

```powershell
.\Export-LocalAccounts.ps1 -Path .\localusers.csv
```

Open the file using a semicolon delimiter. A missing logon date requires review before any account decision. The script makes no changes to accounts. Keep the output private.

[Back to portfolio](../../../README.md)
