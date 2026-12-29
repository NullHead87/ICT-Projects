param(
    [string]$foldername = "C:\Users\kape_\Desktop\Jamk Syksy 2025\Skirpaamisen ja automatisoinnin perusteet\tt00cd76"
)

if (Test-Path $foldername -PathType Container) {
    # Haetaan sekä tiedostot että kansiot
    $items = Get-ChildItem -Path $foldername -ErrorAction SilentlyContinue

    Write-Output ("{0} items in the folder {1}" -f $items.Count, $foldername)
    Write-Output ""
    $items | Select-Object Name
}
else {
    Write-Output "Sorry, $foldername does not exist."
}