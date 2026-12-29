# Task02 - Ask workstation names from the user and save them to a file

param(
    [string]$filename = "testi.txt"
)

# Käyttäjän kotihakemisto
$userHome = $HOME
$filePath = Join-Path -Path $userHome -ChildPath $filename

# Luodaan tyhjä lista työaseman nimiä varten
$workstations = @()

# Kysytään nimiä niin kauan, kunnes käyttäjä painaa Enter ilman syötettä
while ($true) {
    $name = Read-Host "Give a workstation name, press Enter to quit"
    if ([string]::IsNullOrWhiteSpace($name)) {
        break
    }
    $workstations += $name
}

# Jos käyttäjä antoi vähintään yhden nimen, kirjoitetaan tiedostoon
if ($workstations.Count -gt 0) {
    $workstations | Out-File -FilePath $filePath -Encoding UTF8
    Write-Output "$filePath created successfully"
}
else {
    Write-Output "No workstation names were entered. Nothing to save."
}
