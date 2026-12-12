# Removes the Lumen Tab media helper registration from Firefox, and the copy the installer made.
#
#   powershell -ExecutionPolicy Bypass -File native\uninstall.ps1

$here = Split-Path -Parent $MyInvocation.MyCommand.Path
# (frosted_media and Frosted are the names an earlier version used)
foreach ($name in 'lumen_media', 'frosted_media') {
  Remove-Item -Path "HKCU:\Software\Mozilla\NativeMessagingHosts\$name" -ErrorAction SilentlyContinue
  Remove-Item -Path (Join-Path $here "$name.json") -ErrorAction SilentlyContinue
}
# the installed copy and the visualiser's compiled cache
foreach ($dir in 'Lumen Tab', 'Frosted') {
  Remove-Item -Path (Join-Path $env:LOCALAPPDATA $dir) -Recurse -Force -ErrorAction SilentlyContinue
}
Write-Host 'Lumen Tab media helper removed.'
