# 26.12.2026 · „Ist das dein Ernst, Ben?“ (Zaubertasse, Lina und Ben, Folge 1)

18,4 s, 1080 × 1920, 30 B/s, Musik mit 109 BPM (ein Schlag = 0,55 s).

**Stimme:** Ela aus ElevenLabs (voice_id `NE7AIW5DoJ7lUosXV2KR`, Modell `eleven_v4`), auf Wunsch der Inhaberin vom 26.12.2026,
als Voice-over. Die Münder der Figuren bleiben unverändert. Gesprochen wird genau der Text der Untertitel.
Damit die Stimme passt, dauert der Hook länger, alles danach läuft 25 Bilder später (`VO` und `zeit()` in `main.js`, `VO` in `audio.py`).

**Hook:** „Er schenkt ihr eine schwarze Tasse. Zu Weihnachten. Ist das dein Ernst, Ben?“
**Antwort:** Heißer Kakao, Rosen, ihre Namen, der Tag, an dem alles begann. „Sein voller Ernst.“
Das letzte Bild kühlt wieder schwarz ab und schwenkt in das erste zurück (Schleife).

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
