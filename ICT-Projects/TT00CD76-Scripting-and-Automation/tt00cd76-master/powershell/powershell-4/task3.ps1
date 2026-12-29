# Task03 - Create files with current date and time in user's home folder

# Haetaan käyttäjän kotihakemisto
$userHome = $HOME

# Haetaan päivämäärä ja kellonaika halutussa muodossa
$datetime = Get-Date -Format "d.M.yyyy HH.mm"

# Tulostetaan se heti alkuun
Write-Output ("Today is {0} and time is {1}" -f (Get-Date -Format "d.M.yyyy"), (Get-Date -Format "HH.mm"))

# Luodaan tyhjä lista tiedostonimiä varten
$files = @()

# Kysytään tiedostonimiä kunnes käyttäjä painaa Enter ilman syötettä
while ($true) {
    $name = Read-Host "Give a file name, press Enter to quit"
    if ([string]::IsNullOrWhiteSpace($name)) {
        break
    }
    $files += $name
}

# Jos käyttäjä antoi vähintään yhden nimen
if ($files.Count -gt 0) {
    foreach ($f in $files) {
        $path = Join-Path -Path $userHome -ChildPath $f
        # Kirjoitetaan päivämäärä ja aika tiedostoon
        $datetime | Out-File -FilePath $path -Encoding UTF8 -Force
    }

    Write-Output ("{0} files were created successfully." -f $files.Count)
}
else {
    Write-Output "No files were created."
}
