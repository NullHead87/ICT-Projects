# Task01 - Function Get-FiluInfo
# Shows Name, Length, and LastWriteTime for all files with the given extension in the user's home folder

function Get-FiluInfo {
    param(
        [string]$extension = ".txt"
    )

    $userHome = $HOME

    # Hae kaikki tiedostot annetulla päätteellä
    $files = Get-ChildItem -Path $userHome -Filter "*$extension" -File -ErrorAction SilentlyContinue

    if ($files.Count -eq 0) {
        Write-Output "No files with extension '$extension' found in ${userHome}."
    }
    else {
        Write-Output ""
        Write-Output "Files with extension '$extension' in ${userHome}:"
        Write-Output ""
        $files | Select-Object Name, Length, LastWriteTime
    }
}

# Suoritetaan funktio testiksi ilman tiedostoa ja sen jälkeen luodaan tiedosto ja testataan uudestaan
Get-FiluInfo ".txt"
