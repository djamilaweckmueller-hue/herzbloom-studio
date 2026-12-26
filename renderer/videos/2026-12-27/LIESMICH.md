# 27.12.2026 – Zaubertasse im Schnee

„Diese Tasse verheimlicht dir etwas.“ (Hook von Djamila gewählt, 26.12.2026) 18 s, Hochformat, 30 fps, nahtlose Schleife. Drehbuch ab dem Kaffee: `bilder/2026-12-27/README.md`.

Hook: Der ganze Satz steht ab dem ersten Bild. Auf der schwarzen Tasse wächst ein Fragezeichen aus Eis (`zeichen()` in `szene.js`), der Punkt darunter ist das offene Herz. Am Schluss gibt die Schneewehe den Satz wieder frei.

- `main.js` – Zeitplan `Z`, Kamerafahrten, Untertitel, Piktogramme, Tipp-Szene, Schlusskarte
- `szene.js` – die Winterszene (WebGL2). Die Tasse ist ein echter Zylinder: Glasur und Druck sind getrennt, deshalb kann sie sich drehen, gefrieren, die Farbe wechseln und beschriftet werden
- `audio.py` – Musik und Geräusche, alles selbst erzeugt (braucht numpy und scipy)
- `stimme.py` – Voice-over mit der Stimme „Ela“ (ElevenLabs, `NE7AIW5DoJ7lUosXV2KR`, Modell `eleven_v4`): schneidet die Aufnahmen aus `assets/stimme/` und legt sie auf die Szenen. Beim Rendern wird ElevenLabs nicht aufgerufen. Ohne Stimme: `OHNE_STIMME=1`
- `assets/` – aus Djamilas vier Bildern gewonnen: Hintergründe ohne Tasse, Tasse, Masken, Rosenstrauß, leere Glasur, Eisblumen

Die Stimme nennt keine Namen, sie passt also auch zu anderen Namen auf der Tasse.

Namen und Datum ändern: `NAMEN` und `DATUM` oben in `main.js`. Bei anderer Buchstabenzahl auch die Zahlen in `audio.py` (Schleife „wort“) anpassen, damit jeder Anschlag sitzt.

Rendern: `cd renderer && ./make_video.sh videos/2026-12-27 ausgabe.mp4` (rund 4 Minuten).

Schrift auf der Tasse: STIX Two Text (freie Lizenz, `assets/LICENSE-STIX.txt`).
