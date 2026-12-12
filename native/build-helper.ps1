# Packs the media helper into web-ext-artifacts\lumen-tab-helper.zip,
# ready to attach to a GitHub release.
#
#   npm run build:helper

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = Split-Path -Parent $here
$out = Join-Path $root 'web-ext-artifacts'
$stage = Join-Path ([IO.Path]::GetTempPath()) ('lumen-tab-helper-' + [guid]::NewGuid())
$top = Join-Path $stage 'lumen-tab-helper'

New-Item -ItemType Directory -Force (Join-Path $top 'native') | Out-Null
New-Item -ItemType Directory -Force $out | Out-Null

foreach ($f in 'lumen_media.ps1', 'lumen_media.bat', 'LumenAudio.cs', 'install.ps1', 'uninstall.ps1') {
  Copy-Item (Join-Path $here $f) (Join-Path $top 'native')
}

$readme = @'
Lumen Tab media helper
======================

Lets the Lumen Tab new tab show and control what's playing on this PC.
Windows only. It sends nothing over the network.

1. Keep this folder somewhere it can stay (moving it later means installing again).
2. Open PowerShell in this folder (Shift + right-click > Open PowerShell window here) and run:

   powershell -ExecutionPolicy Bypass -File native\install.ps1

3. In Lumen Tab, open Customise > Media and press "Try again".

To remove it, run native\uninstall.ps1 the same way.
More: https://github.com/rowedsaint/Lumen-Tab#-media-player
'@
[IO.File]::WriteAllText((Join-Path $top 'README.txt'), $readme.Replace("`n", "`r`n"))

$zip = Join-Path $out 'lumen-tab-helper.zip'
Remove-Item $zip -ErrorAction SilentlyContinue
# zip entries need forward slashes, which Compress-Archive in Windows PowerShell 5 doesn't write
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::Open($zip, 'Create')
try {
  foreach ($file in Get-ChildItem $stage -Recurse -File) {
    $name = $file.FullName.Substring($stage.Length + 1).Replace('\', '/')
    [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $file.FullName, $name)
  }
} finally { $archive.Dispose() }
Remove-Item $stage -Recurse -Force

Write-Host "Made $zip"
