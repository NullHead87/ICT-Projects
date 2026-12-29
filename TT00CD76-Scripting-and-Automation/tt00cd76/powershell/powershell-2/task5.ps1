param(
    [string]$ip = "192.168.1.1",
    [ValidateRange(1,1000)]
    [int]$count = 1
)

# Kysytään lupa
$permission = Read-Host "Do you want to ping $ip ? (Yes/No)"

# Hyväksytään Yes/Y/y sekä myös Kyllä/K/k
if ($permission -match '^(?i)(y(es)?|k(yllä)?)$') {
    Write-Output "Pinging ${ip} with 32 bytes of data:"

    for ($i = 1; $i -le $count; $i++) {
        Start-Sleep -Milliseconds 500
        $time = Get-Random -Minimum 1 -Maximum 100
        Write-Output "Reply from ${ip}: bytes=32 time=${time}ms TTL=64"
    }

    Write-Output ""
    Write-Output "Ping statistics for ${ip}:"
    Write-Output "    Packets: Sent = $count, Received = $count, Lost = 0 (0% loss)"
}
else {
    Write-Output "Ping cancelled by user."
}