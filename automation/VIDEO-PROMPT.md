# Video-Auftrag für jedes Herzbloom-Video

Jedes Video macht Claude selbst, als Motion Design mit dem Renderer in `renderer/`.
Kein ElevenLabs, keine KI-Videoclips.

## Der Prompt der Inhaberin (Original, 21.12.2026)

> Erstelle Werbevideo für Herzbloom für die personalisierbare Herztasse die der mann in der box hält, ich lade dir noch ein foto nur von der Tasse hoch. Promt:Erstelle ein dynamisches 15-Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

**Seit dem 22.12.2026 gilt diese Fassung, sie steht immer wörtlich im Prompt:**

> Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

Den vollständigen Prompt für jeden Tag baut `automation/bild_ordner.py`. Er steht ganz unten in `bilder/<datum>/README.md`.

Sie hat ausdrücklich erlaubt, den Prompt für manche Videos anzupassen. Der Kern bleibt immer gleich:
**ein dynamisches Motion-Graphics-Video mit 15 bis 20 Sekunden auf Showreel-Niveau. Gib alles.**

Das Maß für die Qualität ist das erste Video `docs/videos/2026-12-21-herztasse-showreel.mp4` (Code: `renderer/web/main.js`, Ton: `renderer/audio.py`). Die Inhaberin fand es „top“. Der Aufbau folgt seit dem 23.12.2026 dem Schema unten.

## Das Herzbloom-Schema (verbindlich ab 23.12.2026)

Am 23.12.2026 hat die Inhaberin ein Referenzvideo geschickt: „Ich möchte das du alle Videos für Herzbloom mit diesem
Schema erstellst.“ Das Referenzvideo war ein Erklärvideo von einem Podcast-Kanal zum Thema „offene Schleifen“: oben das
Video im Rahmen, darunter große Untertitel und schwarze Piktogramme. Daraus ist das Herzbloom-Schema entstanden.
Jedes Video folgt ihm, egal welches Format. Der Prompt oben („Gib alles!“) gilt weiter: Innerhalb des Schemas soll
jedes Video Showreel-Niveau haben.

**Werkzeug:** `renderer/lib/schema.js`. **Muster:** `renderer/videos/schema-muster/` (der Bloomy-Prolog im Schema,
fertig: `docs/videos/2026-12-23-schema-muster-bloomy.mp4`).

### Ablauf

1. **Hook im Vollbild (etwa 0–2,5 s).** Das stärkste Bild (meist Bild 1 oder 2) füllt den Bildschirm. Darüber große weiße Untertitel mit einer Frage oder
   Behauptung, die neugierig macht („Diese Box wackelt … Keiner weiß, warum.“). Mit der Frage zeichnet sich ein rotes,
   **offenes Herz**: Die Frage ist offen.
2. **Erklär-Layout.** Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in dessen Ecke.
   Darunter große Untertitel auf Creme, darunter **schwarze Piktogramme** auf einer gezeichneten Bodenlinie, mit kleiner
   grauer Beschriftung in Großbuchstaben. Im Rahmen wechseln die 4 Bilder mit der Geschichte (Kamerafahrt, harte Schnitte,
   kleine Effekte im Bild).
3. **Offene Fragen.** Jeder Satz macht neugierig auf den nächsten („Aber Tassen wackeln nicht.“, „und da war … jemand.“).
   Ein rotes „?“ oder „!“ und ein Pulsieren des Herzens in der Ecke markieren die Wendepunkte.
4. **Antwort.** Nach etwa der Hälfte bis zwei Dritteln kommt die Auflösung. Dann fliegt das offene Herz herbei und **schließt sich**, mit
   Herzchen-Explosion und Klang. Danach darf eine neue kleine Frage öffnen (z. B. „und hat ganz viel vor. Was genau?“).
5. **Schluss im Vollbild (die letzten 3–4 s).** Bild 4 groß, Aufruf in Untertiteln („Folge Bloomy, dann verpasst du
   nichts.“). Die **Folgen-Karte** mit dem Herzbloom-Profilbild fällt herein, der Knopf „Folgen“ wird angetippt und zeigt
   „Gefolgt ✓“. Darunter klein „SHOP-ERÖFFNUNG · 01.01.2027“ (bis Silvester) und bei Tassen „Ab 2 Tassen 10 % sparen“.

### Untertitel

- 1 bis 3 Wörter pro Einblendung, harte Wechsel ohne Überblendung, jede neue Einblendung auf einem Schlag der Musik.
- Ein Schlüsselwort pro Einblendung in Weinrot (`*Wort*` im Code). Im Vollbild weiß mit Schatten, Schlüsselwort Blushrosa.
- Manrope ExtraBold, sehr groß (etwa 100 px). Längere Einblendungen werden automatisch kleiner.
- Der Text der Inhaberin aus dem Content-Plan steckt wörtlich im Drehbuch. Das Drehbuch steht in
  `bilder/<datum>/README.md` (Abschnitt DREHBUCH). Fehlt es, schreibt Claude es selbst nach diesem Schema.

### Piktogramme

- Schwarze Silhouetten mit Rot als einziger Akzentfarbe, einfach und sofort lesbar, auf der Bodenlinie stehend.
- Sie tauchen federnd auf, wenn ihr Wort kommt, und verschwinden, wenn das Thema wechselt. Höchstens 3 gleichzeitig.
- Fertig in `schema.js`: Geschenkbox (`picGift`, auch mit Deckel und Augen), Tasse mit Herz-Henkel (`picMug`), Teddy
  (`picTeddy`, winkt), Strichfigur (`picFigure`), Sprechblase (`picBubble`), „?“ und „!“ (`picMark`), Zitterlinien
  (`picShake`), Haus (`picHouse`), Kalender (`picCalendar`), Weihnachtsbaum (`picTree`), Schneeflocke, Dampf, Wellen,
  Tropfen, Puzzleteil, Handy (`picPhone`), Feuerwerk, Kreis, Bodenlinie (`ground`) und Beschriftung (`label`).
  Fehlt eins, im `main.js` des Tages selbst zeichnen, im selben Stil.

### Ton

Keine Stimme. Die Untertitel „sprechen“: Jede Einblendung klickt leise. Dazu eigene Musik im Takt (Apple-Style etwa
100 BPM, Teddy-Serie etwa 120 BPM), Geräusche zu jedem Piktogramm, ein Klang, wenn sich das Herz schließt, und ein
Schlussakkord. Beim Hook und an Wendepunkten darf die Musik kurz aussetzen.

### Bildschirm (1080 × 1920)

Rahmen x 64–1016, y 172–940 · Untertitel-Grundlinie y 1062 (Mitte x 505) · Bodenlinie y 1468 · Beschriftung y 1518.
Darunter bleibt frei: Dort liegen Text und Knöpfe von TikTok und Instagram.

## Hook und Reichweite: Pflicht in jedem Video (seit 25.12.2026)

Die Inhaberin will Videos mit der höchsten Chance auf Reichweite. Grundlage ist `automation/VIRAL-RECHERCHE.md`.
Die Regeln stehen als Block HOOK UND REICHWEITE in jedem Tages-Prompt, der Inhalt pro Tag unter `"viral"` im Plan
(`hook_typ`, `erstes_bild`, `weiterschicken`, `loop`). **Bei Widersprüchen zum Schema oder zum Muster-Video gilt dieser Block.**
Neue Tage bekommen immer ein eigenes `"viral"` und ein `"skript"` mit einem Hook, der sich in den letzten 5 Videos nicht wiederholt.

- Bild 0 ist scharf und in Bewegung. Das Muster beginnt mit Weißblitz und Unschärfe: beides in neuen Videos weglassen
  (`flashes` ohne Eintrag bei 0, `blur` am Anfang 0).
- Der Hook ist konkret und in höchstens 2,5 s gelesen. Danach folgt alle 1 bis 2 s etwas Neues.
- Der Schluss führt nahtlos zurück zum Anfang.

## Personalisierung: Pflicht in jedem Tassen-Video (seit 25.12.2026)

Wunsch der Inhaberin: Sobald eine Herztasse oder Zaubertasse vorkommt, zeigt das Video, dass man sie personalisieren kann.
Eine eigene Szene von etwa 2 bis 3 s an der Stelle PERSONALISIEREN im Drehbuch: Namen und Datum tippen sich ein und erscheinen auf der Tasse.
Der genaue Auftrag steht als Block PERSONALISIERUNG im Prompt jedes Tages (`PERSONALISIERUNG` in `automation/bild_ordner.py`).
Fehlt er in einem älteren Prompt, gilt er trotzdem. Reine Fotopuzzle-Videos sind ausgenommen.

## Link und E-Mail-Anmeldung: Pflicht in jedem Video (seit 26.12.2026)

Wunsch der Inhaberin: Jedes TikTok und jedes Reel weist auf den Link in der Bio und die E-Mail-Anmeldung hin, egal welches Format.
- **Im Video:** im Schluss als Untertitel „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“, der Hinweis auf die Bio mindestens 1 s lesbar.
- **In der Beschreibung:** ein eigener kurzer Satz (siehe `automation/NACHTLAUF.md`, Schritt 5).
- Nichts versprechen (kein Rabatt für die Anmeldung) und keine Adresse ins Bild schreiben.

Der genaue Auftrag steht als Block LINK UND E-MAIL-ANMELDUNG im Prompt jedes Tages (`ANMELDUNG` in `automation/bild_ordner.py`).
Fehlt er in einem älteren Prompt, gilt er trotzdem.

## Für jeden Tag angepasst

- **Material:** die 4 Bilder aus `bilder/<datum>/` (von der Inhaberin in ChatGPT gemacht, meist 2:3 Hochformat; auf 1080×1920 zuschneiden). Dazu Produktfotos aus `renderer/web/assets/` und das Logo aus `logo/export/`.
- **Inhalt:** die Zeile des Tages aus dem Content-Plan. „Idee (Hook + Szene)“ gibt die Geschichte vor. „Sprechertext / Folientexte“ steckt wörtlich im Drehbuch des Schemas und wird als Untertitel gezeigt. Es gibt keine Sprecherstimme.
- **Ton:** eigene, synthetisierte Musik mit Sound-Effekten, genau auf die Bewegungen geschnitten, wie in `renderer/audio.py`. Keine fremde Musik.
- **Format:** 1080×1920, 15 bis 20 s. Fertige Datei mit 30 fps und höchstens etwa 15 MB (siehe `renderer/make_video.sh`).
- **Marke:** Creme, Blushrosa und Weinrot. Am Ende die Folgen-Karte mit dem Herzbloom-Profilbild und ein kurzer Aufruf (siehe Schema).

### Je Format (Tonfall innerhalb des Schemas)

- **Apple-Style:** edel, Produkt im Mittelpunkt. Nach einem starken, bewegten Hook ruhiger Takt, viel Luft, wenige perfekte Piktogramme, im Rahmen gezieltes Licht.
- **Teddy-Serie (Bloomy):** verspielt, warm, Figur im Mittelpunkt. Bewegungen mit Federung, Herzchen, kleine Überraschungen.
- **KI-Avatar-Serie (Lina und Ben, später Mara):** kleine Geschichte in 4 Bildern, wie ein Mini-Film. Die Figuren als Strichfiguren mit Sprechblasen, wie im Referenzvideo.

## Bild-Prompts für Apple-Style (seit 24.12.2026)

Die Inhaberin will für jedes Apple-Style-Bild einen ausführlichen ChatGPT-Prompt mit den Abschnitten PRODUCT, SCENE,
LIGHT, BACKGROUND, CAMERA, STYLE und AVOID. Kurze Prompts gibt es für dieses Format nicht mehr. Das Schema steht in
`automation/apple_style.py`; im Plan steht pro Bild nur, was sich ändert (`"apple": {...}`). Jedes Video
hat 4 Bild-Prompts. Für alle Apple-Tage ab 2027 sind sie schon geschrieben: `automation/apple-2027.json`, lesbar in `bilder/apple-style-2027.md`.
Die fertigen Video-Prompts dazu stehen in `bilder/apple-style-2027-video-prompts.md`.

## Regeln

- Nichts erfinden: keine Preise, Lieferzeiten oder Bewertungen. Keine Rabattcodes im Video. Bei Tassen steht auf der Schlusskarte klein „Ab 2 Tassen 10 % sparen“.
- Höchstens zwei kurze Textzeilen gleichzeitig im Bild. Alles muss auf dem Handy lesbar sein.
- Wichtiges nicht in den unteren 20 % und nicht ganz rechts platzieren, dort liegen die Knöpfe von TikTok und Instagram.
- Vor dem Rendern Standbilder prüfen (`node render.js stills ...`) und ansehen.
