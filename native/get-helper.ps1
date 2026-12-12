# One-step setup for the Lumen Tab media helper. Lumen Tab offers this command to copy; paste it in
# the Run box (Windows key + R) or in PowerShell:
#
#   powershell -ExecutionPolicy Bypass -c "irm https://github.com/rowedsaint/Lumen-Tab/releases/latest/download/get-helper.ps1|iex"
#
# It downloads the helper from the latest GitHub release, puts it in %LOCALAPPDATA%\Lumen Tab\helper
# and registers it with Firefox for this Windows user. No admin rights needed; nothing else changes.
# Released next to lumen-tab-helper.zip (npm run build:helper makes both).

& {
  $ErrorActionPreference = 'Stop'
  $ProgressPreference = 'SilentlyContinue'   # (Windows PowerShell's progress bar makes downloads very slow)
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
  $tmp = Join-Path ([IO.Path]::GetTempPath()) ('lumen-tab-helper-' + [guid]::NewGuid())
  $dir = Join-Path $env:LOCALAPPDATA 'Lumen Tab\helper'
  try {
    Write-Host 'Downloading the Lumen Tab media helper...'
    New-Item -ItemType Directory -Force $tmp | Out-Null
    $zip = Join-Path $tmp 'helper.zip'
    Invoke-WebRequest 'https://github.com/rowedsaint/Lumen-Tab/releases/latest/download/lumen-tab-helper.zip' -OutFile $zip -UseBasicParsing
    Expand-Archive $zip $tmp -Force
    New-Item -ItemType Directory -Force $dir | Out-Null
    Copy-Item (Join-Path $tmp 'lumen-tab-helper\native\*') $dir -Force
    & (Join-Path $dir 'install.ps1')
  } catch {
    Write-Host "The media helper could not be set up: $($_.Exception.Message)" -ForegroundColor Red
  } finally {
    Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
  }
  Read-Host 'Press Enter to close this window' | Out-Null
}
