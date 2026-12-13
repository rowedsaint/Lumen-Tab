# One-step setup for the Lumen Tab media helper. Lumen Tab offers this command to copy; paste it in
# the Run box (Windows key + R) or in PowerShell:
#
#   powershell -ExecutionPolicy Bypass -c "irm https://raw.githubusercontent.com/rowedsaint/Lumen-Tab/main/native/get-helper.ps1|iex"
#
# It downloads the helper's files from this folder on GitHub (no release needed), puts them in
# %LOCALAPPDATA%\Lumen Tab\helper and registers the helper with Firefox for this Windows user.
# No admin rights needed; nothing else changes.

& {
  $ErrorActionPreference = 'Stop'
  $ProgressPreference = 'SilentlyContinue'   # (Windows PowerShell's progress bar makes downloads very slow)
  [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
  $base = 'https://raw.githubusercontent.com/rowedsaint/Lumen-Tab/main/native/'
  $dir = Join-Path $env:LOCALAPPDATA 'Lumen Tab\helper'
  try {
    Write-Host 'Downloading the Lumen Tab media helper...'
    New-Item -ItemType Directory -Force $dir | Out-Null
    foreach ($f in 'lumen_media.ps1', 'lumen_media.bat', 'LumenAudio.cs', 'install.ps1', 'uninstall.ps1') {
      $text = (Invoke-WebRequest ($base + $f) -UseBasicParsing).Content
      if ($text -is [byte[]]) { $text = [Text.Encoding]::UTF8.GetString($text) }
      # Windows line endings (GitHub serves them with Unix ones), plain ASCII as in the repository
      [IO.File]::WriteAllText((Join-Path $dir $f), ($text -replace "`r?`n", "`r`n"), [Text.Encoding]::ASCII)
    }
    & (Join-Path $dir 'install.ps1')
  } catch {
    Write-Host ''
    Write-Host "  The media helper could not be set up: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host '  Check your internet connection and try again, or use the zip from the releases page:'
    Write-Host '  https://github.com/rowedsaint/Lumen-Tab/releases'
    Write-Host ''
  }
  Read-Host 'Press Enter to close this window' | Out-Null
}
