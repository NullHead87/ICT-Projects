$csv = 'C:\Users\kape_\Desktop\Jamk Syksy 2025\Skirpaamisen ja automatisoinnin perusteet\localusers.csv'

# Luo kansio jos puuttuu
$dir = Split-Path -Parent $csv
if (!(Test-Path $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }

# Hakee kaikki paikalliset käyttäjät ja vie CSV:hen
Get-LocalUser |
  Select-Object Name, FullName, @{n='SID';e={$_.SID.Value}}, LastLogon |
  Export-Csv -Path $csv -Delimiter ';' -Encoding Default

Write-Host "Local user information written to $csv" -ForegroundColor Green
