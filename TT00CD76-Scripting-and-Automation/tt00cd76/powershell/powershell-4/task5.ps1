# Task05 - Count files by extension and write summary to summary.txt

param(
    [string]$foldername
)

# Käyttäjän kotihakemisto ja tiedoston nimi
$userHome = $HOME
$outFile = Join-Path -Path $userHome -ChildPath "summary.txt"

# Tarkista, että kansio on annettu
if ([string]::IsNullOrWhiteSpace($foldername)) {
    Write-Output "Please give a directory path as a parameter."
    exit 1
}

# Tarkista, että kansio on olemassa
if (-not (Test-Path -Path $foldername -PathType Container)) {
    Write-Output "Sorry, $foldername does not exist."
    exit 1
}

# Haetaan kaikki tiedostot
$files = Get-ChildItem -Path $foldername -File -ErrorAction SilentlyContinue

if ($files.Count -eq 0) {
    Write-Output "No files found in $foldername."
    exit 0
}

# Lasketaan tiedostot päätteittäin
$summary = $files | Group-Object Extension | Sort-Object Name | ForEach-Object {
    "Extension: {0}, Count: {1}" -f $_.Name, $_.Count
}

# Tulostetaan otsikko ja sisältö terminaaliin
Write-Output ("Summary of files in directory: {0}" -f $foldername)
Write-Output ""
$summary | ForEach-Object { Write-Output $_ }

# Kirjoitetaan sama tieto summary.txt-tiedostoon
"Summary of files in directory: $foldername" | Out-File -FilePath $outFile -Encoding UTF8
"" | Out-File -FilePath $outFile -Append -Encoding UTF8
$summary | Out-File -FilePath $outFile -Append -Encoding UTF8

Write-Output ""
Write-Output ("The result has been written to {0}" -f $outFile)
