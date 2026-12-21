# Herzbloom Studio

Werkstatt für die Social-Media-Videos von Herzbloom: personalisierte Geschenke mit Herz.

## Was hier liegt

| Ordner | Inhalt |
| --- | --- |
| `renderer/` | Der Video-Renderer: ein Motion-Design-Video in 9:16, 1080 × 1920, 60 fps, mit eigener Musik und Soundeffekten. |
| `logo/` | Das Herzbloom-Logo als SVG und PNG (`logo/export/`) und das Skript, das es erzeugt. |
| `docs/videos/` | Fertige Videos. Über GitHub Pages haben sie eine öffentliche Adresse, von der Buffer sie abholt. |
| `beispiele/` | Storyboards und Vorschaubilder. |

## Ein Video rendern

Voraussetzungen: Node mit Playwright und Chromium, Python 3 mit numpy, scipy und Pillow, ffmpeg.

```bash
cd renderer
./make_video.sh herztasse.mp4
```

Einzelne Standbilder zum Prüfen: `node render.js stills 2.5,7.9,14.9` (landen in `renderer/stills/`).

## Geplant: das nächtliche Video-Studio

Jede Nacht entsteht automatisch ein Video aus dem nächsten offenen Tag im Content-Plan:
Bilder aus dem Bild-Prompt, Sprechertext mit der Stimme Ela, eine von drei Vorlagen
(Apple-Style, Teddy-Serie, KI-Avatar-Serie), dazu Beschreibung und Hashtags.
Make legt daraus einen Entwurf in Buffer an.

## Wichtig

API-Schlüssel und Zugangsdaten kommen nie in dieses Repository. Es ist öffentlich.

## Schriften

Fraunces, Manrope und Open Sans stehen unter der SIL Open Font License 1.1
(siehe `renderer/web/fonts/LICENSE-*.txt`).
