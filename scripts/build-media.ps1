# Builds web-ready media from the gitignored originals in /_source.
# Requires: ffmpeg on PATH.  Run from the repo root:  powershell -File scripts/build-media.ps1

$ErrorActionPreference = 'Stop'

$photos = Join-Path $PSScriptRoot '..\_source\photos'
$images = Join-Path $PSScriptRoot '..\public\images'
$audioOut = Join-Path $PSScriptRoot '..\public\media\audio'

New-Item -ItemType Directory -Force -Path $images, $audioOut | Out-Null

# Two grades only. Keeps the whole site looking like one set of photographs.
$fog   = "eq=saturation=0.32:contrast=1.12:brightness=0.0,colorbalance=bs=0.03"
$ember = "eq=saturation=0.72:contrast=1.12:brightness=-0.02,colorbalance=rs=0.06:rm=0.02:bm=-0.03"
$neutral = "eq=saturation=0.9:contrast=1.05"
$mono  = "format=gray,eq=contrast=1.12"

# output name, source file, width, grade
$jobs = @(
  @{ out = 'hero';        src = '01b78cb6-4c5c-4e20-8752-a9def0f7be5d.jpg'; w = 1600; grade = $fog },
  @{ out = 'ridge';       src = 'IMG_20231025_193223.jpg';                    w = 2560; grade = $fog },
  @{ out = 'portrait';    src = 'IMG20240306143136.jpg';                      w = 1800; grade = $neutral },
  @{ out = 'song-cover';  src = 'IMG_6451 Copy.JPG';                          w = 1400; grade = $mono },
  @{ out = 'fog-road';    src = 'IMG_4685.HEIC';                              w = 1600; grade = $fog },
  @{ out = 'fog-lake';    src = 'IMG_4698.HEIC';                              w = 1600; grade = $fog },
  @{ out = 'ridge-road';  src = 'IMG20240901143947.jpg';                      w = 1600; grade = $fog },
  @{ out = 'dusk-street'; src = 'IMG_0840.HEIC';                              w = 1600; grade = $ember },
  @{ out = 'patan';       src = 'IMG_1498.HEIC';                              w = 1600; grade = $ember },
  @{ out = 'sea';         src = 'IMG_8630.HEIC';                              w = 1600; grade = $neutral }
)

$tmp = Join-Path ([System.IO.Path]::GetTempPath()) 'dhiru-media'
New-Item -ItemType Directory -Force -Path $tmp | Out-Null

foreach ($job in $jobs) {
  $source = Join-Path $photos $job.src
  if (-not (Test-Path $source)) { Write-Warning "missing $($job.src)"; continue }

  # HEIC stores the frame as a 512px tile grid; ffmpeg assembles it only when it
  # picks the stream itself, so no -map here. Two-step extract, then grade.
  $intermediate = Join-Path $tmp ($job.out + '-src.png')
  & ffmpeg -v error -y -i $source -frames:v 1 -update 1 $intermediate
  if (-not (Test-Path $intermediate)) { Write-Warning "could not decode $($job.src)"; continue }

  $dest = Join-Path $images ($job.out + '.jpg')
  $filter = "scale=$($job.w):-2:flags=lanczos,$($job.grade)"
  & ffmpeg -v error -y -i $intermediate -vf $filter -q:v 3 $dest
  Remove-Item $intermediate -Force

  $kb = [math]::Round((Get-Item $dest).Length / 1KB)
  Write-Host ("{0,-12} {1,6} KB" -f $job.out, $kb)
}

# Song: 3:47 stereo master -> 192kbps mp3
$wav = Join-Path $PSScriptRoot '..\_source\audio\My_song.wav'
if (Test-Path $wav) {
  & ffmpeg -v error -y -i $wav -c:a libmp3lame -b:a 192k -ac 2 (Join-Path $audioOut 'sakdina-ma.mp3')
  Write-Host ("audio          {0,6} KB" -f [math]::Round((Get-Item (Join-Path $audioOut 'sakdina-ma.mp3')).Length / 1KB))
}
