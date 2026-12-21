#!/usr/bin/env bash
# Rendert das komplette Video: Bilder (4 parallel), Ton, MP4.
# Aufruf: ./make_video.sh [ausgabe.mp4]
set -euo pipefail
cd "$(dirname "$0")"
OUT="${1:-video.mp4}"
FPS=60; DUR=15; FRAMES=$((FPS * DUR)); N=4
STEP=$(( (FRAMES + N - 1) / N ))
rm -rf frames && mkdir -p frames
for k in $(seq 0 $((N - 1))); do
  a=$((k * STEP)); b=$(( (k + 1) * STEP )); [ $b -gt $FRAMES ] && b=$FRAMES
  node render.js range $a $b &
done
wait
python3 audio.py
ffmpeg -y -loglevel error -framerate $FPS -i frames/f%05d.jpg -i audio.wav \
  -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 256k -movflags +faststart -shortest "$OUT"
echo "fertig: $OUT"
