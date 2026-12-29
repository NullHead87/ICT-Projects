# Adapted from PowerShell 5, task 1. Preview only.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$Path)
$ErrorActionPreference = 'Stop'
function Get-NamePart([string]$Text, [int]$Length) {
    $s = $Text.ToLowerInvariant() -replace '[^a-z]', ''
    if (!$s) { throw 'Both names must include ASCII letters.' }
    $s.Substring(0, [Math]::Min($Length, $s.Length))
}
$seen = @{}
Import-Csv -LiteralPath $Path -Encoding UTF8 | ForEach-Object {
    $name = (Get-NamePart $_.LastName 4) + (Get-NamePart $_.FirstName 2)
    [pscustomobject]@{ Candidate=$name; DuplicateInFile=$seen.ContainsKey($name) }
    $seen[$name] = $true
}
