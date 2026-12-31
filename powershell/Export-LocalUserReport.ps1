#Requires -Version 5.1
<#
.SYNOPSIS
    Exports local user accounts to a CSV file.
.DESCRIPTION
    Lists the fields that matter in an account review: whether the account is enabled,
    when its password was last set and when it was last used. An existing file is not
    overwritten unless -Force is given. With -WriteEvent the result is also written to
    the Application event log (needs administrator rights the first time).
.EXAMPLE
    .\Export-LocalUserReport.ps1 -Path .\localusers.csv
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [string]$Path,
    [switch]$Force,
    [switch]$WriteEvent
)

$source = 'LocalUserReport'

function Write-Result([string]$Type, [string]$Message) {
    if ($WriteEvent) {
        if (-not [System.Diagnostics.EventLog]::SourceExists($source)) {
            New-EventLog -LogName Application -Source $source
        }
        Write-EventLog -LogName Application -Source $source -EntryType $Type -EventId 1000 -Message $Message
    }
    if ($Type -eq 'Error') { Write-Error $Message } else { Write-Output $Message }
}

if ((Test-Path -LiteralPath $Path) -and -not $Force) {
    Write-Result Error "File already exists: $Path. Use -Force to overwrite it."
    exit 1
}

try {
    Get-LocalUser |
        Select-Object Name, FullName, Enabled, PasswordRequired, PasswordLastSet, PasswordExpires, LastLogon,
            @{ Name = 'SID'; Expression = { $_.SID.Value } } |
        Export-Csv -LiteralPath $Path -Delimiter ';' -Encoding UTF8 -NoTypeInformation -ErrorAction Stop
    Write-Result Information "Local user report written to $Path"
}
catch {
    Write-Result Error "Export failed: $($_.Exception.Message)"
    exit 1
}
