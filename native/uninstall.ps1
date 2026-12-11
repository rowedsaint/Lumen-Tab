# Removes the Frosted media helper registration from Firefox.
#
#   powershell -ExecutionPolicy Bypass -File native\uninstall.ps1

$here = Split-Path -Parent $MyInvocation.MyCommand.Path
Remove-Item -Path 'HKCU:\Software\Mozilla\NativeMessagingHosts\frosted_media' -ErrorAction SilentlyContinue
Remove-Item -Path (Join-Path $here 'frosted_media.json') -ErrorAction SilentlyContinue
Write-Host 'Frosted media helper removed.'
