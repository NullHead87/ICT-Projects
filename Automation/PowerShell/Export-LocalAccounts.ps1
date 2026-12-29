#Requires -Modules Microsoft.PowerShell.LocalAccounts
[CmdletBinding()]
param([string]$Path = (Join-Path $PWD 'localusers.csv'))

$ErrorActionPreference = 'Stop'
Get-LocalUser |
    Select-Object Name, FullName, Enabled, @{Name='SID';Expression={$_.SID.Value}}, LastLogon |
    Export-Csv -LiteralPath $Path -Delimiter ';' -Encoding UTF8 -NoTypeInformation -NoClobber
Write-Output "Local account inventory written to $Path"
