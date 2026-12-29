$names = @("Jack", "Emma", "Bruce", "Clark", "Natasha", "Peter", "Diana")

Write-Output "Number of items in array: $($names.Count)"
Write-Output "All names: $($names -join ', ')"
Write-Output "First name: $($names[0])"
Write-Output "Last name: $($names[-1])"