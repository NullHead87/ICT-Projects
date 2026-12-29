# Tulostaa nykyisen käyttäjänimen ja tämänhetkisen päivämäärän

Write-Output "Current logged username: $env:USERNAME"
Write-Output "Current date: $(Get-Date -Format 'dd.MM.yyyy HH:mm')"
