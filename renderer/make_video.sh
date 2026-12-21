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
# Fertige Datei fürs Netz: 30 fps, Datenrate gedeckelt (ca. 11 MB für 15 s).
# Die erste Fassung mit 60 fps und 29 MB lud in der Buffer-Vorschau zu langsam und ruckelte.
ffmpeg -y -loglevel error -framerate $FPS -i frames/f%05d.jpg -i audio.wav \
  -vf fps=30 -c:v libx264 -preset slow -crf 20 -maxrate 6M -bufsize 12M \
  -profile:v high -level 4.1 -g 60 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ar 48000 -movflags +faststart -shortest "$OUT"
echo "fertig: $OUT"
