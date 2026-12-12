# Registers the Lumen Tab media helper with Firefox for the current Windows user.
# No admin rights needed. Run it again if you move this folder.
#
#   powershell -ExecutionPolicy Bypass -File native\install.ps1

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path

# The helper only answers one extension: the id in src/manifest.json when this
# runs from the source code, otherwise the official Lumen Tab from Firefox Add-ons.
$extId = 'lumen-tab@rowedsaint'
$srcManifest = Join-Path $here '..\src\manifest.json'
if (Test-Path $srcManifest) {
  $extId = (Get-Content $srcManifest -Raw | ConvertFrom-Json).browser_specific_settings.gecko.id
}

$hostManifest = [ordered]@{
  name               = 'lumen_media'
  description        = 'Lumen Tab media helper: shows and controls what is playing on this PC'
  path               = Join-Path $here 'lumen_media.bat'
  type               = 'stdio'
  allowed_extensions = @($extId)
}
$jsonPath = Join-Path $here 'lumen_media.json'
# UTF-8 without a byte-order mark, which Firefox's JSON reader expects
[IO.File]::WriteAllText($jsonPath, ($hostManifest | ConvertTo-Json), (New-Object Text.UTF8Encoding $false))

$key = 'HKCU:\Software\Mozilla\NativeMessagingHosts\lumen_media'
New-Item -Path $key -Force | Out-Null
Set-Item -Path $key -Value $jsonPath

# the helper used to be called frosted_media: take the old registration away
Remove-Item -Path 'HKCU:\Software\Mozilla\NativeMessagingHosts\frosted_media' -ErrorAction SilentlyContinue
Remove-Item -Path (Join-Path $here 'frosted_media.json') -ErrorAction SilentlyContinue
Remove-Item -Path (Join-Path $env:LOCALAPPDATA 'Frosted') -Recurse -Force -ErrorAction SilentlyContinue

Write-Host "Lumen Tab media helper installed for $extId."
Write-Host "Open a new tab, then turn on Customise > Widgets > Media player."
