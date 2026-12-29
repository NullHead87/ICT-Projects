# Adapted from PowerShell 4, task 5.
[CmdletBinding()]
param([string]$Path = '.')
$ErrorActionPreference = 'Stop'
if (!(Test-Path -LiteralPath $Path -PathType Container)) { throw 'Directory required.' }
Get-ChildItem -LiteralPath $Path -File |
    Group-Object Extension | Sort-Object Name |
    Select-Object @{Name='Extension'; Expression={$_.Name}}, Count
