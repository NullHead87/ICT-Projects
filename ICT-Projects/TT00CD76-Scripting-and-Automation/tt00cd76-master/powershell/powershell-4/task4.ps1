# Task04 - Write all filenames from a given folder to files.txt in user's home folder

param(
    [string]$foldername
)

# Käyttäjän kotihakemisto ja files.txt -tiedoston polku
$userHome = $HOME
$outFile = Join-Path -Path $userHome -ChildPath "files.txt"

# Tarkista, että parametri annettu
if ([string]::IsNullOrWhiteSpace($foldername)) {
    Write-Output "Please give a folder name as a parameter."
    exit 1
}

# Tarkista, että kansio on olemassa
if (-not (Test-Path -Path $foldername -PathType Container)) {
    Write-Output "Sorry, $foldername does not exist."
    exit 1
}

# Hae kaikki tiedostot (vain tiedostot, ei kansioita)
$files = Get-ChildItem -Path $foldername -File -ErrorAction SilentlyContinue

# Jos kansiossa ei ole tiedostoja
if ($files.Count -eq 0) {
    Write-Output "No files found in $foldername."
    exit 0
}

# Kirjoita tiedostonimet files.txt-tiedostoon käyttäjän kotihakemistoon
$files | Select-Object Name | Out-File -FilePath $outFile -Encoding UTF8

# Tulosta raportti
Write-Output ("{0} filenames were written to file {1}" -f $files.Count, $outFile)
