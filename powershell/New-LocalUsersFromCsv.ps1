#Requires -Version 5.1
<#
.SYNOPSIS
    Creates local Windows user accounts from a CSV file.
.DESCRIPTION
    The CSV file needs the columns FirstName and LastName. The user name is built
    from the first four letters of the last name and the first two of the first name.
    Enter a separate initial password for each account. Users must change it at first
    logon. Use -WhatIf to see what would happen without creating anything.
.EXAMPLE
    .\New-LocalUsersFromCsv.ps1 -Path .\users.example.csv -WhatIf
#>
[CmdletBinding(SupportsShouldProcess, ConfirmImpact = 'High')]
param(
    [Parameter(Mandatory)]
    [ValidateScript({ Test-Path -LiteralPath $_ -PathType Leaf })]
    [string]$Path,

    [char]$Delimiter = ','
)

function ConvertTo-AsciiName([string]$Text) {
    # "Jänkälä" -> "jankala"
    ($Text.Normalize('FormD') -replace '\p{M}', '' -replace '[^A-Za-z]', '').ToLowerInvariant()
}

$rows = @(Import-Csv -LiteralPath $Path -Delimiter $Delimiter -Encoding UTF8)
if ($rows.Count -eq 0 -or -not ($rows[0].PSObject.Properties.Name -contains 'FirstName') -or
    -not ($rows[0].PSObject.Properties.Name -contains 'LastName')) {
    throw 'The CSV file is empty or the columns FirstName and LastName are missing.'
}

$seen = @{}
foreach ($row in $rows) {
    $first = ConvertTo-AsciiName $row.FirstName
    $last = ConvertTo-AsciiName $row.LastName
    if (-not $first -or -not $last) {
        Write-Warning "Row skipped, name missing: '$($row.FirstName)' '$($row.LastName)'"
        continue
    }

    $name = $last.Substring(0, [Math]::Min(4, $last.Length)) + $first.Substring(0, [Math]::Min(2, $first.Length))
    if ($seen.ContainsKey($name)) {
        Write-Warning "Duplicate generated name '$name' in CSV, skipped."
        continue
    }
    $seen[$name] = $true
    if (Get-LocalUser -Name $name -ErrorAction SilentlyContinue) {
        Write-Warning "User '$name' already exists, skipped."
        continue
    }

    $fullName = "$($row.FirstName) $($row.LastName)"
    if ($PSCmdlet.ShouldProcess("$name ($fullName)", 'Create local user')) {
        $InitialPassword = Read-Host "Initial password for $name" -AsSecureString
        if ($InitialPassword.Length -eq 0) { throw 'Password must not be empty.' }
        New-LocalUser -Name $name -FullName $fullName -Password $InitialPassword -ErrorAction Stop
        # Force a password change at first logon
        $account = [ADSI]"WinNT://$env:COMPUTERNAME/$name,user"
        $account.PasswordExpired = 1
        $account.SetInfo()
    }
}
