# Task02 - Open URLs from file in default browser

param(
    [Parameter(Mandatory)]
    [string]$filename
)

# Tarkista, että tiedosto on olemassa
if (-not (Test-Path -Path $filename -PathType Leaf)) {
    Write-Host "Error: File '$filename' does not exist." -ForegroundColor Red
    exit 1
}

# Lue URL-osoitteet tiedostosta
$urls = Get-Content -Path $filename | Where-Object { -not [string]::IsNullOrWhiteSpace($_) }

if ($urls.Count -eq 0) {
    Write-Host "Error: No URLs found in file '$filename'." -ForegroundColor Red
    exit 1
}

# Avaa jokainen URL oletusselaimessa
foreach ($url in $urls) {
    Write-Host "Opening $url ..."
    Start-Process $url
}

Write-Host ""
Write-Host ("{0} URLs opened successfully." -f $urls.Count) -ForegroundColor Green
