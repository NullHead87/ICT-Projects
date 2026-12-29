$apps = Get-Command -CommandType Application
Write-Output "You got $($apps.Count) applications in powershell"
