# Aja PowerShell järjestelmänvalvojana

function Add-MyEvent {
    param(
        [ValidateSet('Error','Warning','Information')] [string]$Type,
        [Parameter(Mandatory)] [string]$Message
    )

    $source = 'MyPowerShell'

    # Luo lähde jos ei vielä ole olemassa
    if (-not [System.Diagnostics.EventLog]::SourceExists($source)) {
        try {
            New-EventLog -LogName Application -Source $source
            Write-Host "Tapahtumalähde 'MyPowerShell' luotu." -ForegroundColor Yellow
        } catch {
            Write-Warning "Tapahtumalähteen luonti epäonnistui: $($_.Exception.Message)"
        }
    }

    # Kirjoita tapahtuma
    $etype = [System.Diagnostics.EventLogEntryType]::$Type
    Write-EventLog -LogName Application -Source $source -EntryType $etype -EventId 1000 -Message $Message
}

# --- CSV-tiedoston polku ---
$csv = 'C:\Users\kape_\Desktop\Jamk Syksy 2025\Skirpaamisen ja automatisoinnin perusteet\localusers.csv'
$dir = Split-Path -Parent $csv
if ($dir -and -not (Test-Path $dir)) {
    New-Item -ItemType Directory -Path $dir | Out-Null
}

# --- Tarkistus: onko tiedosto jo olemassa ---
if (Test-Path $csv) {
    $msg = "CSV-tiedostoa ei luotu, koska se on jo olemassa: $csv"
    Add-MyEvent -Type Error -Message $msg
    Write-Host $msg -ForegroundColor Red
}
else {
    try {
        Get-LocalUser |
            Select-Object Name, FullName, @{n='SID';e={$_.SID.Value}}, LastLogon |
            Export-Csv -Path $csv -Delimiter ';' -Encoding Default

        $msg = "CSV-tiedosto $csv luotiin onnistuneesti."
        Add-MyEvent -Type Information -Message $msg
        Write-Host $msg -ForegroundColor Green
    }
    catch {
        $msg = "CSV-tiedoston luonti epäonnistui: $($_.Exception.Message)"
        Add-MyEvent -Type Error -Message $msg
        Write-Error $msg
    }
}
