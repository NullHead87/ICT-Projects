# Task04 - Rename all files in a folder to a new base name (with numbering)

param(
    # Oletuskansio ja oletusnimi
    [string]$foldername = "C:\Users\kape_\Desktop\Jamk Syksy 2025\Skirpaamisen ja automatisoinnin perusteet\Uusi kansio",
    [string]$newname = "NewName"
)

# Tarkista, että kansio on olemassa
if (-not (Test-Path $foldername -PathType Container)) {
    Write-Output "Sorry, the folder '$foldername' does not exist."
    exit 1
}

# Nouda vain tiedostot (ei kansioita)
$files = Get-ChildItem -Path $foldername -File -ErrorAction SilentlyContinue | Sort-Object Name
$cnt = $files.Count

if ($cnt -eq 0) {
    Write-Output "No files found in '$foldername'. Nothing to rename."
    exit 0
}

# Puhdista newname mahdollisista kielletyistä merkeistä
$invalid = [IO.Path]::GetInvalidFileNameChars()
$cleanNew = ($newname.ToCharArray() | ForEach-Object { if ($invalid -contains $_) { '_' } else { $_ } }) -join ''

# Kysy lupa ennen nimeämistä
Write-Output "All $cnt files will be renamed with name '$cleanNew'. Yes/No"
$answer = Read-Host

if ($answer -notmatch '^(?i)yes$') {
    Write-Output "Rename cancelled by user."
    exit 0
}

$index = 1
foreach ($f in $files) {
    $ext = $f.Extension
    $targetName = "{0}_{1}{2}" -f $cleanNew, $index, $ext

    try {
        Rename-Item -Path $f.FullName -NewName $targetName -ErrorAction Stop
        Write-Output ("Renamed: {0} -> {1}" -f $f.Name, $targetName)
    }
    catch {
        Write-Output ("ERROR renaming {0}: {1}" -f $f.Name, $_.Exception.Message)
    }

    $index++
}

Write-Output "Done. Renamed $cnt files in '$foldername'."
