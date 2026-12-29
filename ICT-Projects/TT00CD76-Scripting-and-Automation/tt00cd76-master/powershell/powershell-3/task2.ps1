param(
    [string]$foldername = "C:\Users\kape_\Desktop\Jamk Syksy 2025\Skirpaamisen ja automatisoinnin perusteet\tt00cd76\powershell\powershell-3",
    [string]$filename = "task1.ps1"
)

# Tarkistetaan ensin, että kansio on olemassa
if (Test-Path $foldername -PathType Container) {

    $filepath = Join-Path -Path $foldername -ChildPath $filename

    # Tarkistetaan löytyykö tiedosto
    if (Test-Path $filepath -PathType Leaf) {
        Write-Output "The file '$filename' exists in the folder '$foldername'."
    }
    else {
        Write-Output "Sorry, $filename in the $foldername does not exist."
    }
}
else {
    Write-Output "Sorry, the folder $foldername does not exist."
}