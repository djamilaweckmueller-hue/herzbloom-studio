# 26.12.2026 · „Blöde schwarze Tasse“ (Zaubertasse, Lina und Ben, Folge 1)

18,2 s, 1080 × 1920, 30 B/s, Musik mit 109 BPM (ein Schlag = 0,55 s).

**Hook (Satz der Inhaberin vom 26.12.2026):** „Sie denkt auch, das ist einfach eine blöde schwarze Tasse.“
Lina denkt: In ihrer Gedankenblase sitzt eine beleidigte schwarze Tasse. Bei „blöde“ taucht die Kamera durch die Blase
auf die echte Tasse, das offene Herz zeichnet sich darauf.
**Antwort:** Heißer Kakao, Rosen, ihre Namen, der Tag, an dem alles begann. In der Umarmung: „Blöde Tasse? Von wegen!“
Die Tasse in der Blase strahlt und bekommt Rosen, das Herz schließt sich.
Das letzte Bild kühlt wieder schwarz ab und schwenkt in das erste zurück (Schleife, mit Blase und Schrift).
Die ersten Hooks („Er schenkt ihr eine schwarze Tasse … Ist das dein Ernst, Ben?“) hat die Inhaberin abgelehnt.

**Stimme:** Ela aus ElevenLabs (voice_id `NE7AIW5DoJ7lUosXV2KR`, Modell `eleven_v4`), auf Wunsch der Inhaberin vom 26.12.2026,
als Voice-over. Die Münder der Figuren bleiben unverändert. Gesprochen wird genau der Text der Untertitel.

Namen und Datum („Lina & Ben“, 14.02.2025) sind Beispiele.

## Dateien
- `main.js`: Zeitplan `Z`, Untertitel, Kamera, Szenen 1 bis 4, Teilchen, Piktogramme, Eingabekarte, Schluss
- `gl.js`: WebGL2-Szene (Tiefenwirkung aus Tiefenkarten, Schnee, Lichter, Kakaostrahl, Dampf, Farbwechsel, Drehung, Namen auf der Tasse)
- `audio.py`: Musik und Geräusche, selbst erzeugt, dazu die Stimme (Tabelle `SAETZE`: Schnitt, Einsatz, Tempo, Pegel)
- `stimme/`: die Aufnahmen von Ela
- `assets/`: die vier Bilder (doppelt so groß gerechnet), Tiefenkarten, Masken, Tasse kalt/warm getrennt, Strauß, 3D-Henkel in 60 Winkeln
- `vorbereitung/`: Skripte, mit denen `assets/` entstanden ist (Arbeitsordner `/tmp/w`): `up.py` (RealESRGAN x2plus),
  `depth.py` (Depth-Anything-V2 Small, Apache-2.0), `geo.py`, `prep.py`, `mask.py`, `exp.py`, `henkel.py` (Blender als Python-Modul), `atlas.py`

## Rendern
```bash
cd renderer && ./make_video.sh videos/2026-12-26 videos/2026-12-26/video.mp4   # der Ton braucht numpy und scipy
```
