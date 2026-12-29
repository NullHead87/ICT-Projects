#skripti kertoo annetun polun kansioiden ja tiedostojen lukumäärm
$folder = Read-Host "Enter the folder path" #Kysyy käyttäjältä kansion polun

$folder = $folder.Trim('"')

if (Test-Path $folder) { #testaa onko polku oikein
    $files   = Get-ChildItem -Path $folder -File -ErrorAction SilentlyContinue
    $folders = Get-ChildItem -Path $folder -Directory -ErrorAction SilentlyContinue

    Write-Output "Folder name: $folder"
    Write-Output "Number of files: $($files.Count)"
    Write-Output "Number of folders: $($folders.Count)"
}
else {
    Write-Output "The path '$folder' does not exist."
}
