param()
$ErrorActionPreference = 'SilentlyContinue'

# Move to script directory
Set-Location -Path $PSScriptRoot

# Ensure venv and deps
if (!(Test-Path .\.venv\Scripts\python.exe)) { py -m venv .venv }
.\.venv\Scripts\python.exe -m pip install --upgrade pip | Out-Null
.\.venv\Scripts\pip.exe install -r requirements.txt | Out-Null

# Start Flask server (if not already)
$existing = Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*app.py*' -and $_.CommandLine -like '*diet-planner*' }
if (-not $existing) {
  Start-Process -FilePath .\.venv\Scripts\python.exe -ArgumentList 'app.py' -WorkingDirectory $PSScriptRoot -WindowStyle Minimized | Out-Null
  Start-Sleep -Seconds 3
}

# Download cloudflared if missing
$cf = Join-Path $PSScriptRoot 'cloudflared.exe'
if (!(Test-Path $cf)) {
  $url = 'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe'
  Invoke-WebRequest -Uri $url -OutFile $cf -UseBasicParsing
}

# Start a quick tunnel and capture URL
$log = Join-Path $PSScriptRoot 'tunnel.log'
if (Test-Path $log) { Remove-Item $log -Force }
$cfArgs = @('tunnel','--url','http://localhost:5000','--no-autoupdate','--logfile',$log,'--loglevel','info')
$proc = Start-Process -FilePath $cf -ArgumentList $cfArgs -PassThru -WindowStyle Minimized

$public = $null
$regex = 'https://[a-z0-9\-]+\.trycloudflare\.com'
for ($i=0; $i -lt 60 -and -not $public; $i++) {
  if (Test-Path $log) {
    $text = Get-Content $log -Raw
    $m = [regex]::Match($text, $regex)
    if ($m.Success) { $public = $m.Value }
  }
  Start-Sleep -Milliseconds 500
}

if ($public) {
  # Write an Internet Shortcut on Desktop for sharing
  $desktop = [Environment]::GetFolderPath('Desktop')
  $shortcutPath = Join-Path $desktop 'Health Diet Chart Public.url'
  @"
[InternetShortcut]
URL=$public
"@ | Set-Content -Path $shortcutPath -Encoding ASCII
  # Open the public URL
  Start-Process $public
  Write-Host "Public URL: $public" -ForegroundColor Green
} else {
  Write-Host 'Could not fetch public URL from cloudflared logs.' -ForegroundColor Yellow
}
