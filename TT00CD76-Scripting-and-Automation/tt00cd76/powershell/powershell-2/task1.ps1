$userHome = $env:USERPROFILE
$files = Get-ChildItem -Path $userHome -File -Recurse -ErrorAction SilentlyContinue

Write-Output "Home folder: $userHome"
Write-Output "Number of files: $($files.Count)"