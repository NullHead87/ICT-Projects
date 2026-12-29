# Task03 - Check if a given file exists, and offer to create it if not 

param(
    [string]$foldername = "C:\Users\kape_\Desktop\Jamk Syksy 2025\Skirpaamisen ja automatisoinnin perusteet\tt00cd76\powershell\powershell-3",
    [string]$filename = "newfile1.txt"
)

$filepath = Join-Path -Path $foldername -ChildPath $filename

# Tarkistetaan löytyykö tiedosto
if (Test-Path $filepath -PathType Leaf) {
    Write-Output "The file '$filename' already exists in the folder '$foldername'."
}
else {
    # Jos tiedostoa ei ole, kysytään haluaako käyttäjä luoda sen
    Write-Output "The file '$filename' does not exist in the folder '$foldername'."
    $answer = Read-Host "Create the file $filename? Yes/No"

    if ($answer -match '^[Yy]([Ee][Ss])?$') {
        try {
            # Luodaan tyhjä tiedosto
            New-Item -Path $filepath -ItemType File -Force | Out-Null
            Write-Output "File '$filename' created successfully in '$foldername'."
        }
        catch {
            Write-Output "Error: Could not create file '$filename'."
        }
    }
    else {
        Write-Output "File was not created."
    }
}
