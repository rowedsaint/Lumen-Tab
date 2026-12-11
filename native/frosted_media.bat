@echo off
rem Firefox starts this; it runs the media helper with Windows' built-in PowerShell.
powershell.exe -NoLogo -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "%~dp0frosted_media.ps1"
