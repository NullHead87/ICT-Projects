param(
    [Parameter(Mandatory)]
    [string]$filename
)

# Pieni apufunktio: pienaakkoset ja vain a–z
function Normalize-ToAsciiLower([string]$s) {
    if ([string]::IsNullOrWhiteSpace($s)) { return "" }
    ($s.ToLowerInvariant() -replace '[^a-z]', '')
}

if (-not (Test-Path -Path $filename -PathType Leaf)) {
    Write-Host "Error: file '$filename' does not exist." -ForegroundColor Red
    exit 1
}

# CSV: FirstName,LastName (otsikkorivi vaaditaan)
$rows = Import-Csv -Path $filename
if (-not $rows -or $rows.Count -eq 0) {
    Write-Host "Error: the CSV file is empty." -ForegroundColor Red
    exit 1
}

$created = 0
foreach ($r in $rows) {
    $first = $r.FirstName
    $last  = $r.LastName

    $firstClean = Normalize-ToAsciiLower $first
    $lastClean  = Normalize-ToAsciiLower $last

    $acc = $lastClean.Substring(0, [Math]::Min(4, $lastClean.Length)) +
           $firstClean.Substring(0, [Math]::Min(2, $firstClean.Length))

    Write-Host "Hello my colleague $first $last, this is your new account:"
    Write-Host $acc -ForegroundColor Green
    $created++
}

Write-Host ("{0} new accounts created succesfully" -f $created) -ForegroundColor Yellow
