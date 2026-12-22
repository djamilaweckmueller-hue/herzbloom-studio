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

Das Maß ist das erste Video `docs/videos/2026-12-21-herztasse-showreel.mp4` (Code: `renderer/web/main.js`, Ton: `renderer/audio.py`). Die Inhaberin fand es „top“.

## Für jeden Tag angepasst

- **Material:** die 4 Bilder aus `bilder/<datum>/` (von der Inhaberin in ChatGPT gemacht, meist 2:3 Hochformat; auf 1080×1920 zuschneiden). Dazu Produktfotos aus `renderer/web/assets/` und das Logo aus `logo/export/`.
- **Inhalt:** die Zeile des Tages aus dem Content-Plan. „Idee (Hook + Szene)“ gibt die Geschichte vor. „Sprechertext / Folientexte“ wird als animierter Text im Bild gezeigt, in kurze Stücke geteilt. Es gibt keine Sprecherstimme.
- **Ton:** eigene, synthetisierte Musik mit Sound-Effekten, genau auf die Bewegungen geschnitten, wie in `renderer/audio.py`. Keine fremde Musik.
- **Format:** 1080×1920, 15 bis 20 s. Fertige Datei mit 30 fps und höchstens etwa 15 MB (siehe `renderer/make_video.sh`).
- **Marke:** Farben, Schriften und Herzen wie im ersten Video. Am Ende eine Schlusskarte mit dem Herzbloom-Logo und einem kurzen Aufruf.

### Je Format

- **Apple-Style:** ruhig, edel, Produkt im Mittelpunkt. Viel Dunkelheit und Licht, große Schrift, präzise Schnitte.
- **Teddy-Serie (Bloomy):** verspielt, warm, Figur im Mittelpunkt. Bewegungen mit Federung, Herzchen, kleine Überraschungen.
- **KI-Avatar-Serie (Lina und Ben, später Mara):** kleine Geschichte in 4 Bildern, wie ein Mini-Film, mit Untertitel-Text.

## Regeln

- Nichts erfinden: keine Preise, Lieferzeiten oder Bewertungen. Keine Rabattcodes im Video. Bei Tassen steht auf der Schlusskarte klein „Ab 2 Tassen 10 % sparen“.
- Höchstens zwei kurze Textzeilen gleichzeitig im Bild. Alles muss auf dem Handy lesbar sein.
- Wichtiges nicht in den unteren 20 % und nicht ganz rechts platzieren, dort liegen die Knöpfe von TikTok und Instagram.
- Vor dem Rendern Standbilder prüfen (`node render.js stills ...`) und ansehen.
