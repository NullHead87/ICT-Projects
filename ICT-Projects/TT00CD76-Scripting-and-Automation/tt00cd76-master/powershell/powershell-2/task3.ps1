param(
    [string]$first,
    [string]$second,
    [string]$third
)

# Näytetään annetut parametrit
Write-Output "Parameters are: $first $second $third"

# Järjestetään sanat pituuden mukaan (lyhyimmästä pisimpään)
$ordered = @($first, $second, $third) | Sort-Object { $_.Length }

# Tulostetaan lopputulos yhdellä rivillä
Write-Output "Your ordered words are: $($ordered -join ' ')"