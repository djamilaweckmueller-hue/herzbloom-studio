# Weihnachtsgruß (24.12.2026)

Herzbloom-Schema, 20 s, Walzer mit 150 BPM (ein Takt = 1,2 s). Text:
„Was passt alles in eine Tasse? Kakao, klar. Aber heute passt mehr hinein: Wärme. Zeit füreinander. Und ganz viel Herz.
Frohe Weihnachten wünscht dir Herzbloom.“

- `main.js`: Zeitplan `T`, Kamera, Lichterbaum, Piktogramme, Gruß und Folgen-Karte.
- `szene.js`: mischt die Lichtbilder (Mondlicht, Licht aus der Tasse, Lichterbaum) in WebGL, dazu Himmel, Dorf, Schnee, Dampf.
- `assets/`: fertige Lichtbilder je Einstellung (`_a` Mond, `_b` Tasse, `_c` Baum, `_m` Maske; `s5_a2/_c2` = Zaubertasse warm).
- `audio.py`: Musik und Geräusche, eigene Melodie, alles selbst erzeugt (braucht numpy und scipy).
- `blender/`: 3D-Szene. Nur nötig, wenn die Bilder neu gerendert werden sollen. Kostenlos: `pip install bpy==5.2.6 scipy opencv-python-headless OpenEXR`,
  dann `tex.py`, `shots.py <Einstellung> 100 16` (s1, far, s2, s3, s4, s5k, s5w) und `bilder.py out`, danach `streif.py` (schwächt den Glanzstreifen vor dem Strauß ab). Pfade am Anfang der Dateien anpassen.

Video rendern: `cd renderer && ./make_video.sh videos/2026-12-24-weihnachtsgruss videos/2026-12-24-weihnachtsgruss/video.mp4`

Nur den Ton neu erzeugen: `VIDEO_DUR=20 python3 audio.py` (ohne `VIDEO_DUR` wird er nur 15 s lang).

Produktregel: Herztasse und Zaubertasse sind zwei verschiedene Tassen. Nur die Zaubertasse wechselt, und nur durch Wärme.
