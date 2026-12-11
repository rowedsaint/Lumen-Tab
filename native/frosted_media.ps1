# Frosted media helper
#
# Tells the Frosted new tab what is playing on this PC (Spotify, Apple Music,
# YouTube in a browser tab... anything that shows up in Windows' own media
# controls) and passes play/pause/skip back.
#
# Firefox starts this script through native messaging. Every message, both
# ways, is a 4-byte little-endian length followed by that many bytes of UTF-8
# JSON. Nothing else may be written to stdout.
#
#   to Frosted:   {type:"state", current, at, sessions:[{id, app, title, artist,
#                  album, status, position, duration, canPrev, canNext, canToggle}]}
#                 {type:"art", id, key, data}      data = data: URL or null
#                 {type:"viz", b:[48 levels 0-100] | null}   ~25 times a second, only while asked
#                 {type:"error", message}
#   from Frosted: {cmd:"toggle"|"next"|"prev", id}
#                 {cmd:"viz", on:true|false}     start/stop the visualiser levels
#
# The visualiser listens to the PC's sound output (see FrostedAudio.cs). It only
# runs while a visible new tab has it switched on, and only levels are sent.

$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager, Windows.Media.Control, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.IRandomAccessStreamWithContentType, Windows.Storage.Streams, ContentType = WindowsRuntime]

# WinRT async operations -> .NET tasks we can wait on
$asTask = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
  $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and
  $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
} | Select-Object -First 1

function Wait-Op($op, [Type]$type) {
  $task = $asTask.MakeGenericMethod($type).Invoke($null, @($op))
  if (-not $task.Wait(4000)) { return $null }
  $task.Result
}

$stdin = [Console]::OpenStandardInput()
$stdout = [Console]::OpenStandardOutput()

function Send-Message($obj) {
  $bytes = [Text.Encoding]::UTF8.GetBytes((ConvertTo-Json $obj -Compress -Depth 5))
  try {
    $stdout.Write([BitConverter]::GetBytes([int]$bytes.Length), 0, 4)
    $stdout.Write($bytes, 0, $bytes.Length)
    $stdout.Flush()
  } catch { exit 0 }   # Firefox closed the connection
}

# A message that's already JSON text (the visualiser sends many, so skip ConvertTo-Json)
function Send-Raw([string]$json) {
  $bytes = [Text.Encoding]::UTF8.GetBytes($json)
  try {
    $stdout.Write([BitConverter]::GetBytes([int]$bytes.Length), 0, 4)
    $stdout.Write($bytes, 0, $bytes.Length)
    $stdout.Flush()
  } catch { exit 0 }
}

$vizOn = $false
$vizLoaded = $false
$vizWasNull = $false
function Set-Viz([bool]$on) {
  if ($on -and -not $script:vizLoaded) {
    try {
      Add-Type -Path (Join-Path $PSScriptRoot 'FrostedAudio.cs')
      $script:vizLoaded = $true
    } catch {
      Send-Message @{ type = 'error'; message = 'Visualiser: ' + $_.Exception.Message }
      return
    }
  }
  $script:vizOn = $on
  if ($script:vizLoaded) { if ($on) { [Frosted.Audio]::Start() } else { [Frosted.Audio]::Stop() } }
}

function Read-Exact([int]$count) {
  $buf = New-Object byte[] $count
  $offset = 0
  while ($offset -lt $count) {
    $read = $stdin.Read($buf, $offset, $count - $offset)
    if ($read -le 0) { exit 0 }
    $offset += $read
  }
  $buf
}

$mgrType = [Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager]
$propsType = [Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties]
$mgr = Wait-Op ($mgrType::RequestAsync()) $mgrType
if (-not $mgr) { Send-Message @{ type = 'error'; message = 'Windows media controls are not available' }; exit 1 }

# "SpotifyAB.SpotifyMusic_zpdnekdrzrea0!Spotify" -> "Spotify", "firefox.exe" -> "Firefox"
function Get-AppName([string]$id) {
  $name = ($id -split '!')[-1] -replace '\.exe$', ''
  if ($name -match '^(firefox|chrome|msedge|brave|opera|vivaldi)$') {
    return @{ firefox = 'Firefox'; chrome = 'Chrome'; msedge = 'Edge'; brave = 'Brave'; opera = 'Opera'; vivaldi = 'Vivaldi' }[$name.ToLower()]
  }
  if ($name.Length -gt 0) { $name.Substring(0, 1).ToUpper() + $name.Substring(1) } else { 'Media' }
}

$asStreamForRead = [System.IO.WindowsRuntimeStreamExtensions].GetMethod('AsStreamForRead', [Type[]]@([Windows.Storage.Streams.IInputStream]))
$contentTypeProp = [Windows.Storage.Streams.IContentTypeProvider].GetProperty('ContentType')

function Get-Art($props) {
  if (-not $props.Thumbnail) { return $null }
  $stream = Wait-Op ($props.Thumbnail.OpenReadAsync()) ([Windows.Storage.Streams.IRandomAccessStreamWithContentType])
  if (-not $stream) { return $null }
  # PowerShell can't see the stream's WinRT interfaces directly, so go through reflection
  $net = $asStreamForRead.Invoke($null, @($stream))
  $ms = New-Object IO.MemoryStream
  $net.CopyTo($ms)
  $net.Dispose()
  if ($ms.Length -eq 0 -or $ms.Length -gt 700KB) { return $null }   # native messages are capped at 1 MB
  $type = $contentTypeProp.GetValue($stream)
  if (-not $type) { $type = 'image/png' }
  "data:$type;base64," + [Convert]::ToBase64String($ms.ToArray())
}

$artKeys = @{}   # session id -> track the artwork was last sent for

function Get-State {
  $current = $mgr.GetCurrentSession()
  $list = New-Object System.Collections.ArrayList
  foreach ($s in $mgr.GetSessions()) {
    $props = Wait-Op ($s.TryGetMediaPropertiesAsync()) $propsType
    if (-not $props) { continue }
    $info = $s.GetPlaybackInfo()
    $tl = $s.GetTimelineProperties()
    $status = "$($info.PlaybackStatus)".ToLower()
    $pos = $tl.Position.TotalSeconds
    # apps report the position at their last update; move it on to "now"
    if ($status -eq 'playing' -and $tl.LastUpdatedTime.Year -gt 2000) {
      $pos += ([DateTimeOffset]::Now - $tl.LastUpdatedTime).TotalSeconds
    }
    $id = $s.SourceAppUserModelId
    [void]$list.Add([ordered]@{
      id        = $id
      app       = Get-AppName $id
      title     = $props.Title
      artist    = $props.Artist
      album     = $props.AlbumTitle
      status    = $status
      position  = [math]::Round([math]::Max(0, $pos), 1)
      duration  = [math]::Round(($tl.EndTime - $tl.StartTime).TotalSeconds, 1)
      canPrev   = $info.Controls.IsPreviousEnabled
      canNext   = $info.Controls.IsNextEnabled
      canToggle = $info.Controls.IsPlayPauseToggleEnabled
    })
    $track = "$($props.Title)|$($props.Artist)|$($props.AlbumTitle)"
    if ($artKeys[$id] -ne $track) {
      $artKeys[$id] = $track
      $art = $null
      try { $art = Get-Art $props } catch {}
      Send-Message @{ type = 'art'; id = $id; key = $track; data = $art }
    }
  }
  [ordered]@{
    type     = 'state'
    current  = if ($current) { $current.SourceAppUserModelId } else { $null }
    sessions = [object[]]$list.ToArray()
    at       = [DateTimeOffset]::Now.ToUnixTimeMilliseconds()
  }
}

function Invoke-MediaCommand($msg) {
  $target = $null
  foreach ($s in $mgr.GetSessions()) { if ($s.SourceAppUserModelId -eq $msg.id) { $target = $s } }
  if (-not $target) { $target = $mgr.GetCurrentSession() }
  if (-not $target) { return }
  $op = switch ($msg.cmd) {
    'toggle' { $target.TryTogglePlayPauseAsync() }
    'next'   { $target.TrySkipNextAsync() }
    'prev'   { $target.TrySkipPreviousAsync() }
  }
  if ($op) { $null = Wait-Op $op ([bool]) }
}

# Main loop: answer commands as they arrive, report the state whenever it
# changes (and every 5 s, so the progress bar stays in step), and while the
# visualiser is on, send its levels about 25 times a second.
$header = New-Object byte[] 4
$pending = $stdin.ReadAsync($header, 0, 4)
$lastKey = ''
$lastSent = [DateTime]::MinValue
$lastPoll = [DateTime]::MinValue

while ($true) {
  if ($pending.IsCompleted) {
    $got = $pending.Result
    if ($got -le 0) { break }   # Firefox closed the connection
    if ($got -lt 4) { [Array]::Copy((Read-Exact (4 - $got)), 0, $header, $got, 4 - $got) }
    $length = [BitConverter]::ToInt32($header, 0)
    $msg = $null
    try { $msg = [Text.Encoding]::UTF8.GetString((Read-Exact $length)) | ConvertFrom-Json } catch {}
    if ($msg.cmd -eq 'viz') {
      Set-Viz ([bool]$msg.on)
    } elseif ($msg) {
      try { Invoke-MediaCommand $msg } catch {}
      Start-Sleep -Milliseconds 200      # give the app a moment to react
      $lastSent = [DateTime]::MinValue   # then report straight away
      $lastPoll = [DateTime]::MinValue
    }
    $header = New-Object byte[] 4
    $pending = $stdin.ReadAsync($header, 0, 4)
  }

  if ($vizOn) {
    $bands = [Frosted.Audio]::Bands()
    if ($bands) { Send-Raw ('{"type":"viz","b":[' + ($bands -join ',') + ']}'); $vizWasNull = $false }
    elseif (-not $vizWasNull) { Send-Raw '{"type":"viz","b":null}'; $vizWasNull = $true }
  }

  $wait = 500 - ([DateTime]::Now - $lastPoll).TotalMilliseconds
  if ($wait -gt 0) {
    if ($vizOn) { $wait = 40 }   # otherwise sleep until the next poll; a command waits at most that long
    Start-Sleep -Milliseconds ([int][math]::Min($wait, 500))
    continue
  }
  $lastPoll = [DateTime]::Now
  try {
    $state = Get-State
    $key = ($state.sessions | ForEach-Object { "$($_.id)|$($_.title)|$($_.status)|$($_.duration)" }) -join ';'
    $key += "|$($state.current)"
    if ($key -ne $lastKey -or ([DateTime]::Now - $lastSent).TotalSeconds -ge 5) {
      Send-Message $state
      $lastKey = $key
      $lastSent = [DateTime]::Now
    }
  } catch {
    Send-Message @{ type = 'error'; message = $_.Exception.Message }
    Start-Sleep -Seconds 2
  }
  Start-Sleep -Milliseconds 40
}
