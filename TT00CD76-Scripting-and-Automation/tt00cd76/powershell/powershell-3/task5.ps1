# Task05 - Backup all files from one folder to another (ASCII-safe)

param(
    [string]$fromfolder = "C:\Users\kape_\Desktop\Jamk Syksy 2025\Skirpaamisen ja automatisoinnin perusteet\Uusi kansio",
    [string]$tofolder   = "C:\Users\kape_\Desktop\Jamk Syksy 2025\Skirpaamisen ja automatisoinnin perusteet\Backup"
)

# Lähdekansion tarkistus
if (-not (Test-Path -Path $fromfolder -PathType Container)) {
    Write-Output ("Error: The source folder '{0}' does not exist." -f $fromfolder)
    exit 1
}

# Kohdekansion luonti tarvittaessa
if (-not (Test-Path -Path $tofolder -PathType Container)) {
    Write-Output ("Destination folder '{0}' does not exist - creating it..." -f $tofolder)
    New-Item -ItemType Directory -Path $tofolder -Force | Out-Null
}

# Haetaan vain tiedostot (ei alikansioita)
$files = Get-ChildItem -Path $fromfolder -File -ErrorAction SilentlyContinue

if (-not $files -or $files.Count -eq 0) {
    Write-Output ("No files found in '{0}'. Nothing to backup." -f $fromfolder)
    exit 0
}

# Kopioidaan
$copiedCount = 0
$copiedNames = @()

foreach ($f in $files) {
    $destination = Join-Path -Path $tofolder -ChildPath $f.Name
    try {
        Copy-Item -Path $f.FullName -Destination $destination -Force -ErrorAction Stop
        $copiedCount++
        $copiedNames += $f.Name
    }
    catch {
        Write-Output ("Error copying file '{0}': {1}" -f $f.Name, $_.Exception.Message)
    }
}

# Raportti
Write-Output ""
Write-Output "Backup completed."
Write-Output "-----------------------------------"
Write-Output ("Source folder:      {0}" -f $fromfolder)
Write-Output ("Destination folder: {0}" -f $tofolder)
Write-Output ("Files copied:       {0}" -f $copiedCount)
Write-Output ""
Write-Output "Copied files:"
foreach ($name in $copiedNames) {
    Write-Output (" - {0}" -f $name)
}
