@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "$siteUrl = 'http://127.0.0.1:4173'; try { $response = Invoke-WebRequest -Uri $siteUrl -UseBasicParsing -TimeoutSec 2; if ($response.StatusCode -eq 200) { Start-Process $siteUrl; exit 0 } } catch {}; Start-Process -FilePath 'node' -ArgumentList 'server.cjs' -WorkingDirectory '%~dp0' -WindowStyle Hidden; Start-Sleep -Seconds 1; Start-Process $siteUrl"
