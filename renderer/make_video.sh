#!/usr/bin/env bash
# Rendert ein komplettes Video: Bilder (4 parallel), Ton, MP4.
# Aufruf: ./make_video.sh [ordner] [ausgabe.mp4]
#   ordner  Unterordner von renderer/ mit index.html, z. B. videos/2026-12-22 (Standard: web = Herztasse 21.12.)
set -euo pipefail
cd "$(dirname "$0")"
VIDEO="${1:-web}"; VIDEO="${VIDEO%/}"
OUT="${2:-video.mp4}"
case "$OUT" in /*) ;; *) OUT="$PWD/$OUT" ;; esac
N=4
if [ "$VIDEO" = web ]; then FR=frames; else FR="frames/$(basename "$VIDEO")"; fi
rm -rf "$FR" && mkdir -p "$FR"
pids=()
for k in $(seq 0 $((N - 1))); do
  VIDEO="$VIDEO" node render.js part $k $N & pids+=($!)
done
for p in "${pids[@]}"; do wait "$p"; done
FPS=$(cat "$FR/fps.txt")
# Länge aus der Seite (window.VIDEO_DUR), damit der Ton immer genau so lang ist wie das Bild
export VIDEO_DUR="$(cat "$FR/dur.txt")"
# Datenrate so, dass die Datei höchstens etwa 14 MB groß wird (15 s: 6 Mbit/s, 20 s: 5,4 Mbit/s)
MAXR=$(python3 -c "print(round(min(6.0, 108 / float('$VIDEO_DUR')), 1))")
# Ton: eigenes audio.py im Videoordner, sonst das des Herztassen-Videos
if [ -f "$VIDEO/audio.py" ]; then (cd "$VIDEO" && python3 audio.py); AUDIO="$VIDEO/audio.wav"
else python3 audio.py; AUDIO=audio.wav; fi
# Fertige Datei fürs Netz: 30 fps, Datenrate gedeckelt (ca. 11–14 MB).
# Die erste Fassung mit 60 fps und 29 MB lud in der Buffer-Vorschau zu langsam und ruckelte.
ffmpeg -y -loglevel error -framerate "$FPS" -i "$FR/f%05d.jpg" -i "$AUDIO" \
  -vf fps=30 -c:v libx264 -preset slow -crf 20 -maxrate "${MAXR}M" -bufsize 12M \
  -profile:v high -level 4.1 -g 60 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ar 48000 -movflags +faststart -shortest "$OUT"
echo "fertig: $OUT"
