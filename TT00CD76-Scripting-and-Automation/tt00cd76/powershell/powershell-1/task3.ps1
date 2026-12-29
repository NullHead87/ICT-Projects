[int]$num1 = Read-Host "Enter first integer"
[int]$num2 = Read-Host "Enter second integer"

$addition       = $num1 + $num2
$subtraction    = $num1 - $num2
$multiplication = $num1 * $num2

if ($num2 -ne 0) {
    $division = [math]::Round(($num1 / $num2), 2)
} else {
    $division = "Division by zero not possible"
}

Write-Output "Addition: $addition"
Write-Output "Subtraction: $subtraction"
Write-Output "Multiplication: $multiplication"
Write-Output "Division: $division"