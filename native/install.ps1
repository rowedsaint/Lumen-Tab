# Registers the Lumen Tab media helper with Firefox for the current Windows user.
# No admin rights needed. Easiest: double-click Install.cmd next to this folder, or run
#
#   powershell -ExecutionPolicy Bypass -File native\install.ps1
#
# From the helper zip, the helper is copied to %LOCALAPPDATA%\Lumen Tab\helper and registered
# there, so the downloaded folder can be moved or deleted afterwards. From the source code, it is
# registered where it is (so edits to lumen_media.ps1 take effect straight away).

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$files = 'lumen_media.ps1', 'lumen_media.bat', 'LumenAudio.cs', 'install.ps1', 'uninstall.ps1'

try {
  # The helper only answers one extension: the id in src/manifest.json when this
  # runs from the source code, otherwise the official Lumen Tab from Firefox Add-ons.
  $extId = 'lumen-tab@rowedsaint'
  $srcManifest = Join-Path $here '..\src\manifest.json'
  $fromSource = Test-Path $srcManifest
  if ($fromSource) {
    $extId = (Get-Content $srcManifest -Raw | ConvertFrom-Json).browser_specific_settings.gecko.id
    $dir = $here
  } else {
    $dir = Join-Path $env:LOCALAPPDATA 'Lumen Tab\helper'
    New-Item -ItemType Directory -Force $dir | Out-Null
    # already running from there? (the same folder can be spelled two ways, such as GEBRUI~1, so ask the disk)
    $mark = '.lumen-here-' + [guid]::NewGuid()
    New-Item -ItemType File (Join-Path $here $mark) | Out-Null
    $same = Test-Path (Join-Path $dir $mark)
    Remove-Item (Join-Path $here $mark) -Force
    if (-not $same) {
      foreach ($f in $files) { Copy-Item (Join-Path $here $f) (Join-Path $dir $f) -Force }
    }
  }
  # downloaded files carry a "came from the internet" mark that can stop PowerShell running them
  foreach ($f in $files) { Unblock-File (Join-Path $dir $f) -ErrorAction SilentlyContinue }

  $hostManifest = [ordered]@{
    name               = 'lumen_media'
    description        = 'Lumen Tab media helper: shows and controls what is playing on this PC'
    path               = Join-Path $dir 'lumen_media.bat'
    type               = 'stdio'
    allowed_extensions = @($extId)
  }
  $jsonPath = Join-Path $dir 'lumen_media.json'
  # UTF-8 without a byte-order mark, which Firefox's JSON reader expects
  [IO.File]::WriteAllText($jsonPath, ($hostManifest | ConvertTo-Json), (New-Object Text.UTF8Encoding $false))

  $key = 'HKCU:\Software\Mozilla\NativeMessagingHosts\lumen_media'
  New-Item -Path $key -Force | Out-Null
  Set-Item -Path $key -Value $jsonPath

  # the helper used to be called frosted_media: take the old registration away
  Remove-Item -Path 'HKCU:\Software\Mozilla\NativeMessagingHosts\frosted_media' -ErrorAction SilentlyContinue
  Remove-Item -Path (Join-Path $here 'frosted_media.json') -ErrorAction SilentlyContinue
  Remove-Item -Path (Join-Path $env:LOCALAPPDATA 'Frosted') -Recurse -Force -ErrorAction SilentlyContinue

  # check that the helper can actually start here (PowerShell allowed, Windows' media controls present)
  $probe = & powershell.exe -NoLogo -NoProfile -NonInteractive -ExecutionPolicy Bypass -Command @'
try {
  Add-Type -AssemblyName System.Runtime.WindowsRuntime
  $null = [Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager, Windows.Media.Control, ContentType = WindowsRuntime]
  'ok'
} catch { $_.Exception.Message }
'@
  Write-Host ''
  Write-Host "  Lumen Tab media helper installed in $dir" -ForegroundColor Green
  if ("$probe" -notmatch 'ok') {
    Write-Host '  But Windows media controls could not be loaded on this PC:' -ForegroundColor Yellow
    Write-Host "  $probe" -ForegroundColor Yellow
    Write-Host '  The player needs Windows 10 (version 1809 or later) or Windows 11.' -ForegroundColor Yellow
  }
  Write-Host '  Go back to Firefox: the player connects by itself (or press "Try again" in Customise > Media).'
  Write-Host ''
} catch {
  Write-Host ''
  Write-Host "  The media helper could not be installed: $($_.Exception.Message)" -ForegroundColor Red
  Write-Host ''
  exit 1
}
