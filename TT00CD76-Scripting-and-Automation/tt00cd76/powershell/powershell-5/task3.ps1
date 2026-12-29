# task3.ps1  (run as Administrator)
$csv = 'C:\Users\kape_\Desktop\Jamk Syksy 2025\Skirpaamisen ja automatisoinnin perusteet\users.csv'
if (!(Test-Path $csv)) { Write-Error "CSV not found: $csv"; exit 1 }
try { $rows = Import-Csv $csv -ErrorAction Stop } catch { $rows = Import-Csv $csv -Delimiter ';' }
if (!$rows -or $rows.Count -eq 0) { Write-Error "CSV empty or headers missing (FirstName, LastName)."; exit 1 }

function Clean([string]$s){ if(!$s){return ""}; ($s.Normalize('FormD') -replace '\p{M}','' -replace '[^A-Za-z]','') }
$created = @()

foreach($r in $rows){
  $fn = Clean $r.FirstName; $ln = Clean $r.LastName
  if(!$fn -or !$ln){ Write-Warning "Row skipped (missing first/last name)"; continue }
  $u = ($ln.Substring(0,[Math]::Min(4,$ln.Length)) + $fn.Substring(0,[Math]::Min(2,$fn.Length))).ToLower()

  $ans = Read-Host "Create local account $u for $($r.FirstName) $($r.LastName)? [Y]/n"
  if($ans -match '^(y|yes|j|)$' -or [string]::IsNullOrWhiteSpace($ans)){
    if(Get-LocalUser -Name $u -ErrorAction SilentlyContinue){
      Write-Host "User '$u' already exists - skipped." -ForegroundColor Yellow
    } else {
      New-LocalUser -Name $u -NoPassword -FullName "$($r.FirstName) $($r.LastName)" | Out-Null
      Enable-LocalUser -Name $u -ErrorAction SilentlyContinue
      $created += $u
    }
  }
}

if($created.Count -gt 0){
  "`nName  Enabled Description"
  "----  ------- -----------"
  Get-LocalUser -Name $created | Select-Object Name,Enabled,Description | Format-Table
  Write-Host "`n$($created.Count) new accounts were created successfully" -ForegroundColor Green
} else {
  Write-Host "No new accounts created."
}


#@('russja','bellan','nackni') | ForEach-Object {
 # Remove-LocalUser -Name $_ -Confirm
#}
#Tällä skriptillä saa käyttäjät poistettua