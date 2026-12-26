# Nachtlauf: ein Herzbloom-Video pro Nacht

Diese Anleitung führt eine geplante Claude-Sitzung aus, jede Nacht gegen 02:40 Uhr (Europe/Berlin).
Eingerichtet am 21.12.2026 auf Wunsch der Inhaberin („Automatik einrichten“).

Ergebnis einer Nacht: **ein** fertiges Video mit 15 bis 20 s, eine Beschreibung mit Hashtags und je ein
**Entwurf** in Buffer für TikTok und Instagram (Reel). Veröffentlicht wird nie etwas: die Inhaberin
prüft und plant die Entwürfe selbst in Buffer.

**Seit dem 23.12.2026 folgt jedes Video dem Herzbloom-Schema** (Wunsch der Inhaberin, nach ihrem Referenzvideo):
Hook im Vollbild → Bild oben im Rahmen, Untertitel, Piktogramme auf einer Bodenlinie → Antwort, bei der sich das
offene Herz schließt → Schluss im Vollbild mit Folgen-Karte. Beschreibung: `automation/VIDEO-PROMPT.md`, Abschnitt
„Das Herzbloom-Schema“. Werkzeug: `renderer/lib/schema.js`. Muster für Aufbau, Code und Ton: `renderer/videos/schema-muster/`.

## 0. Vorbereitung

**Zuerst das Repository mit Schreibrecht holen.** Am 24. und 25.12.2026 lag es in der geplanten Sitzung nicht
bereit: Video und Entwürfe entstanden, aber der Push wurde abgelehnt („not in this session's authorized repository set“),
und die Inhaberin musste die Tage später ein zweites Mal bauen lassen. Deshalb:

1. Liegt `/home/user/herzbloom-studio` nicht da, ruf das Werkzeug `add_repo` auf (aus dem Server claude-code-remote,
   bei Bedarf mit ToolSearch laden): owner `djamilaweckmueller-hue`, repo `herzbloom-studio`, access `push`.
   Dann so klonen, wie die Antwort von `add_repo` es angibt.
2. Prüfen, ob der Push geht: `git push --dry-run origin HEAD:main`.
3. Geht er trotzdem nicht, trotzdem bauen und die Entwürfe anlegen, aber in der Abschlussnachricht deutlich sagen,
   dass das Video nicht auf GitHub ist (sonst baut ein späterer Lauf denselben Tag noch einmal).
   Nie auf ein anderes Repository oder einen anderen Weg ausweichen.

```bash
cd herzbloom-studio            # das Repository
git pull --ff-only origin main
git config user.name "Claude"; git config user.email "noreply@anthropic.com"
python3 -c "import scipy" || pip install -q scipy
```

Commits auf `main`, Nachricht auf Deutsch. Ans Ende jeder Commit-Nachricht gehören die
Zuordnungszeilen, die die Sitzung vorgibt (Co-Authored-By und Claude-Session).

## 1. Welcher Tag ist dran?

```bash
python3 automation/tagesvideo.py status
```

Das Skript sieht sich heute und die nächsten 2 Tage an und nennt unter `ziel` den ersten Tag, der Arbeit braucht:

- `ziel` ist leer: kein Video bauen. Schreib als Abschluss eine kurze Nachricht, welche Bilder fehlen
  (z. B. „Für den 24.12. fehlen noch die 4 Bilder in bilder/2026-12-24“), und beende die Sitzung.
  Keine Commits.
- `zustand` „nur Entwürfe fehlen“: das Video ist schon in `docs/videos`. Weiter bei Schritt 5.
- `zustand` „Video bauen“: alle Schritte ab 2.

Steht ein `hinweis`, dass der Plan bald zu Ende geht, sag das in der Abschlussnachricht.
Neue Bild-Ordner macht `automation/bild_ordner.py` aus Plan-Daten. Das macht die Inhaberin mit Claude
in einer normalen Sitzung, nicht nachts.

## 2. Material sichten

1. Lies `automation/VIDEO-PROMPT.md` (der Video-Auftrag der Inhaberin, verbindlich) und
   `bilder/<datum>/README.md` (Szene, Text im Video und die 4 Bild-Prompts, Bild 1–4).
   Ganz unten steht dort der **Prompt für Claude Code**: Er ist der Auftrag für dieses Video (Schema, Drehbuch, Stil,
   Musik, Schlusskarte). Das **DREHBUCH** darin enthält die Untertitel wörtlich, nach Phasen (HOOK, ERKLÄREN, WENDUNG,
   ANTWORT, SCHLUSS), mit Ideen für die Piktogramme. Fehlt das Drehbuch, schreib es selbst nach dem Schema;
   der Sprechertext der Inhaberin steckt dann wörtlich darin.
   Der Block **HOOK UND REICHWEITE** ist der wichtigste Teil (Hintergrund: `automation/VIRAL-RECHERCHE.md`). Widerspricht ihm
   das Muster-Video oder diese Anleitung, gilt der Block.
   Bei Tassen ist der Block **PERSONALISIERUNG** Pflicht: Namen und Datum tippen sich ein und erscheinen auf der Tasse.
   In **jedem** Video ist der Block **LINK UND E-MAIL-ANMELDUNG** Pflicht: Hinweis auf Link in der Bio und E-Mail-Anmeldung im Schluss.
2. Sieh dir **jedes** Bild im Ordner an (Read-Tool). Die Dateinamen sind frei gewählt, meist von ChatGPT.
   Ordne die Bilder nach Inhalt den Prompts Bild 1–4 zu. Weitere Dateien im Ordner sind Produktfotos
   oder iPhone-Screenshots. Die darfst du als Material nutzen, aber nie mit Bildschirm-Oberfläche zeigen.
3. Bilder kopieren und vorbereiten:
   ```bash
   python3 automation/tagesvideo.py assets <datum> "<Bild 1>" "<Bild 2>" "<Bild 3>" "<Bild 4>"
   python3 automation/tagesvideo.py raster <datum>
   ```
   Sieh dir `/tmp/raster-<datum>.jpg` an und notiere die wichtigen Punkte in Bild-Koordinaten:
   Produkt (Mitte, Henkel, Motiv), Gesichter, freie Flächen für Text.
   **Prüfe die Schätzungen**, bevor du sie benutzt. Das Raster-Bild ist verkleinert, und eine
   Fehlschätzung um 150 px ist schnell passiert:
   ```bash
   python3 automation/tagesvideo.py raster <datum> --punkte "1:290,750 3:640,690"
   ```

Fehlt eines der 4 Bilder oder passt ein Bild gar nicht zum Prompt, bau das Video trotzdem mit dem,
was da ist, und erwähne das in der Abschlussnachricht.

## 3. Video bauen

Lege in `renderer/videos/<datum>/` zwei Dateien an. `index.html` legt `assets` schon an
(lädt `../../lib/herzbloom.js` und `../../lib/schema.js`; dort `window.VIDEO_DUR` auf die Länge setzen, 15–20 s).

- `main.js`: Starte mit einer Kopie von `renderer/videos/schema-muster/main.js` und ersetze alles Inhaltliche.
- `audio.py`: Starte mit einer Kopie von `renderer/videos/schema-muster/audio.py` und baue die Musik neu.

**Aufbau immer nach dem Schema, Inhalt jeden Tag neu.** Neue Piktogramm-Animationen, eigene Effekte im Bild,
eigene Musik passend zu Format und Idee des Tages. „Gib alles!“ gilt jeden Tag, innerhalb des Schemas.

So ist ein Schema-Video gebaut (alles in `renderer/lib/schema.js`):
- `schema({ in, out, shots, caps, loop })`:
  - `in`/`out`: Wechsel Vollbild → Rahmen und zurück, in Sekunden.
  - `shots`: welches Bild ab wann im Rahmen steht, mit Brennpunkt `f0 → f1` in Bildpunkten und Zoom `z0 → z1`.
    Im Rahmen ist nur ein breiter Streifen zu sehen (etwa 760 Bildpunkte hoch bei Zoom 1): Brennpunkt aufs Produkt.
  - `caps`: Untertitel `[zeit, 'Text mit *Schlüsselwort*']`. Jeder Wechsel auf einem Schlag; Text wörtlich aus dem Drehbuch,
    jedes „/“ ist eine neue Einblendung.
  - `loop`: das offene Herz, `{ open, at, size, close, to, toSize, pulses }`. `open` beim Hook-Wort,
    `close` bei der Antwort, `to` = wo es sich schließt (frei im Piktogramm-Bereich).
- In `compose(c, t)` in dieser Reihenfolge: `stage(c, t, imgFX)`, `ground(c, t, in, out - 0.2)`, die Piktogramme,
  `captions(c, t)`, `loopHeart(c, t)`, `followCard(c, t, t0, tTap, { sub })`, `endLine(...)`.
- Piktogramme mit `picAt(c, t, von, bis, x, y, c => picTasse…)`: Fußpunkt (x, y) auf der Bodenlinie `S.ground`.
  Höhe bis etwa 340 px, sonst stoßen sie an den Untertitel. Breite zwischen x 100 und 900. Beschriftung mit `label`.
  „?“ und „!“ (`picMark`) neben das Objekt setzen, nicht darüber, sonst überdecken sie den Untertitel.
- Im Vollbild-Schluss: `followCard` (Unterzeile z. B. „Personalisierte Geschenke“), dann `endLine` mit
  „SHOP-ERÖFFNUNG · 01.01.2027“ (bis Silvester) und bei Tassen `endLine(..., 'Ab 2 Tassen 10 % sparen', 1425, { pill: S.red, ls: 1 })`.
- Ton: jede Einblendung ein leises `key_click`, jedes Piktogramm ein Geräusch, beim Schließen des Herzens Glocken.
  Die Zeiten der Untertitel stehen oben in `audio.py` als Liste, genau wie in `main.js`.

Weitere Werkzeuge in `renderer/lib/herzbloom.js`:
- Kamera und Bild: `photo(c, img, {fx, fy, s, px, py})` legt Bildpunkt (fx, fy) auf Bildschirmpunkt (px, py).
  `s = 1` heißt bildschirmbreit. Rückgabe `m`, dazu `i2c(m, x, y)` für Bild- zu Bildschirmkoordinaten,
  und `mixCam`. Die Bilder haben nur etwa 940 px Breite: Zoom über 1,3 nur in schnellen Bewegungen.
- Text: `kin(c, text, x, y, {font, color, t, t0, st, dur, dy, rot, sc, ease, mask, shadow, stroke, out})`
  für animierte Buchstaben. Dazu `lay` (Breite messen) und `txt`.
  Schriften: Fraunces (auch kursiv), Manrope, OpenSans.
- Effekte: `hearts`, `glow`, `sparkle`, `scribble`, `bubble`, `heartPath`, `heartStroke`, `sticker`,
  `confettiAt`, `topShade`, `wipeAt`, `snow` …
- Herztasse in 3D: `drawMug(c, x, y, scale, rot)` und `updateTex(zeile1, zeile2)`. Dafür `bouquet` laden
  (`../../web/assets/bouquet.png`). Für Zaubertasse und Fotopuzzle gibt es kein 3D-Modell: dort mit den Bildern arbeiten.
- Bildaufbau: `startVideo({images, fonts, init, compose, fx})`. In `fx` stehen Kamera-Wackler, Zoom-Unschärfe und Blitze.
  Achtung: Unschärfe-Rampen in `fx.blur` nach dem Schnitt wieder auf 0 setzen.
  Am 22.12. lief deswegen zuerst das halbe Video verschwommen.
- Farben in `C`, Zeitfunktionen `P` und `E`. Der Takt ist frei; am 22.12. waren es 120 BPM (ein Schlag = 0,5 s).
  Schnitte auf den Schlag.
- Neue Werkzeuge in die Bibliotheken (`herzbloom.js`, `schema.js`) nur **hinzufügen**, nichts Bestehendes ändern:
  Die Videos vom 22.12. und das Schema-Muster müssen weiter gleich rendern.

Regeln aus dem Video-Auftrag, kurz:
- Inhalt: „Idee“ gibt die Geschichte vor. Der Sprechertext wird animierter Text, in kurze Stücke geteilt.
  Keine Stimme.
- Höchstens 2 kurze Textzeilen gleichzeitig. Nichts Wichtiges in den unteren 20 % (y > 1536) oder
  ganz rechts (x > 920 ab y 900).
- Keine Preise, Lieferzeiten, Bewertungen, Rabattcodes. Einzige Ausnahme: Bei Tassen steht auf der Schlusskarte klein
  „Ab 2 Tassen 10 % sparen“ (Pärchen-Vorteil, von der Inhaberin bestätigt).
- Länge 15 bis 20 s. Dafür nur in `index.html` `window.VIDEO_DUR` setzen; `make_video.sh` gibt die Länge selbst an den Ton weiter.
  Für `python3 audio.py` allein: `VIDEO_DUR=<sekunden> python3 audio.py`.
- Ein Herzbloom-Produkt muss klar zu sehen sein.
- Schluss immer im Vollbild mit Folgen-Karte (Herzbloom-Profilbild und Name) und kurzem Aufruf.
  Vor dem 01.01.2027 gehört auch „Shop-Eröffnung · 01.01.2027“ dazu.

## 4. Prüfen und rendern

```bash
cd renderer
VIDEO=videos/<datum> node render.js stills 0.3,1.5,2.6,3.2,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18.5
python3 ../automation/tagesvideo.py bogen <datum>     # Übersicht nach /tmp/bogen-<datum>-*.jpg
```

Sieh dir die Übersicht an. Prüfe außerdem Standbilder mitten in jedem Übergang. Erst weiter, wenn alles stimmt:
- Hook: Standbilder bei 0, 0.5, 1 und 2.5 s zusätzlich rendern. Bild 0 ist scharf, in Bewegung und macht neugierig,
  ohne Weißblitz oder Unschärfe. Der Hook-Satz ist nach 2,5 s gelesen. Das letzte Bild geht ohne Bruch ins erste über.
- Text gut lesbar und nirgends abgeschnitten. Kein Piktogramm, „?“ oder Deckel ragt in den Untertitel.
- Keine schwarzen Ränder.
- Nichts verschwommen außerhalb der Übergänge.
- Das Produkt ist gut zu sehen.
- Bei Tassen: Die Personalisierung (Namen und Datum) kommt vor, ist gut lesbar und steht mindestens 1 s fertig da.
- Der Hinweis auf den Link in der Bio und die E-Mail-Anmeldung steht im Schluss und ist mindestens 1 s gut lesbar.
- Die Sicherheitszonen sind frei.

Dann das ganze Video rendern, etwa 1 Minute:
```bash
./make_video.sh videos/<datum> videos/<datum>/video.mp4
ffprobe -v error -show_entries format=duration,size -of compact videos/<datum>/video.mp4   # 15–20 s, höchstens ~15 MB
ffmpeg -loglevel error -y -i videos/<datum>/video.mp4 -vf "fps=1,scale=270:480,tile=7x3" -frames:v 1 /tmp/kontrolle.jpg
```
Sieh dir `/tmp/kontrolle.jpg` an. Der Ton wird mit `audio.py` erzeugt.
Er beginnt sofort mit einem auffälligen Geräusch, hat an den Schnitten Akzente und zum Schluss einen klaren Schlussakkord
mit kurzem Auftakt zurück zum Anfang.

Dann ablegen und hochladen. Der Kurzname ist klein und ohne Umlaute, z. B. `bloomy-wunschzettel`:
```bash
cd ..
python3 automation/tagesvideo.py publish <datum> <kurzname> --titel "<Format>: <kurzer Titel>"
git add -A docs renderer/videos/<datum> renderer/lib && git commit -m "Video <TT.MM.>: …" && git push origin HEAD:main
```
Bei einem Netzwerkfehler den Push bis zu 4-mal wiederholen und dazwischen warten (2, 4, 8, 16 s).

## 5. Beschreibung und Buffer-Entwürfe

Schreib `automation/captions/<datum>.txt` nach diesen Regeln der Inhaberin:
- Warm, liebevoll und verspielt, Du-Form, Deutsch, 2 bis 4 kurze Sätze.
- Erster Satz als Haken, passend zum Hook im Video, mit dem Wort, nach dem man suchen würde (z. B. „personalisierte Tasse“).
  Am Ende eine leichte, echte Frage an die Zuschauer. Kein Betteln um Likes, Kommentare oder Markierungen.
- Höchstens 2 Emojis.
- Nichts erfinden: keine Preise, Lieferzeiten, Bewertungen. Andere Rabatte als die zwei hier nie erwähnen.
- **Pärchen-Vorteil** (von der Inhaberin am 22.12.2026 bestätigt): Kommt eine Herztasse oder Zaubertasse vor,
  gehört er immer in die Beschreibung, z. B. „Ab zwei Tassen sparst du automatisch 10 %.“
  Er gilt nur für die Tassen, nicht fürs Fotopuzzle. Vor dem 01.01.2027 dazuschreiben, dass der Shop erst dann öffnet.
- **Code ERSTE5**: nur in den Beschreibungen für den 30.12., 31.12., 01.01. und 02.01., danach nie mehr.
  Immer mit Code und Bedingung, z. B. „Die ersten 5 Bestellungen ab dem 01.01. mit dem Code ERSTE5 bekommen
  kostenlosen Versand.“ Nie „kostenloser Versand“ ohne diese Bedingung schreiben: sonst kostet der Versand 4,95 €.
- **Fotopuzzle:** nie die Zahl der Werktage nennen. Wenn es um die Lieferung geht: „Unser Fotopuzzle braucht etwas
  länger, bestell es am besten so früh wie möglich.“
- **Link und E-Mail-Anmeldung** (Wunsch der Inhaberin vom 26.12.2026): in jede Beschreibung, für TikTok und Reel, z. B.
  „Trag dich über den Link in der Bio mit deiner E-Mail ein.“ Keinen Rabatt dafür versprechen.
- Mit Pärchen-Vorteil, Code und Anmeldung dürfen es bis zu 6 kurze Sätze sein.
- Leerzeile, dann genau 5 Hashtags, `#herzbloom` immer zuerst. Dazu passende zum Produkt und Anlass,
  z. B. `#geschenkidee #personalisiertegeschenke #pärchengeschenk #lieblingsmensch #bloomy`.

Dann:
```bash
python3 automation/tagesvideo.py drafts <datum> --titel "<kurzer TikTok-Titel>" --thumb-ms <ms> --ki
git add automation/captions && git commit -m "Beschreibung und Buffer-Entwürfe <TT.MM.>" && git push origin HEAD:main
```
- `--ki` ist immer gesetzt, weil die Bilder aus ChatGPT stammen.
- `--thumb-ms` ist der Moment fürs Vorschaubild, in Millisekunden.
  Nimm einen, in dem Produkt und Text klar zu sehen sind.
- Das Skript legt nie doppelt an. Bricht es mit einem Buffer-Fehler ab, versuch es höchstens einmal
  erneut und melde den Fehler.

## 6. Abschlussnachricht

Diese Nachricht bekommt die Inhaberin als Benachrichtigung aufs Handy. Schreib kurz, auf Deutsch, in Du-Form:
- Welcher Tag und welches Video, mit Link `https://djamilaweckmueller-hue.github.io/herzbloom-studio/videos/<datei>`.
- Ob die Buffer-Entwürfe für TikTok und Instagram angelegt sind.
- Welche Bilder als Nächstes fehlen (nächster Tag ohne 4 Bilder).
- Probleme, falls es welche gab.

## Nie

- Nichts veröffentlichen oder einplanen: nur Buffer-Entwürfe.
- Kein ElevenLabs, keine kostenpflichtigen Dienste oder APIs.
- Den Claude-Sheet-Content-Plan und Make nicht anfassen.
- Keine Schlüssel oder Tokens in Dateien, Commits oder Nachrichten. Die Buffer-Schlüssel setzt der Proxy selbst ein.
- Bilder der Inhaberin in `bilder/` nicht ändern oder löschen.
- Keine persönlichen Daten der Inhaberin in Commits oder Dateien.
- Nicht mehr als ein Video pro Nacht.
