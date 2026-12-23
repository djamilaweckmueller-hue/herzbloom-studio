# Herzbloom Studio

Werkstatt für die Social-Media-Videos von Herzbloom: personalisierte Geschenke mit Herz.

## Was hier liegt

| Ordner | Inhalt |
| --- | --- |
| `renderer/` | Der Video-Renderer: Motion-Design in 9:16, 1080 × 1920, mit eigener Musik und Soundeffekten. `lib/` enthält die gemeinsamen Bausteine (`schema.js`: das Herzbloom-Schema, verbindlich seit 23.12.2026), `videos/schema-muster/` das Muster dafür, `videos/<datum>/` je ein Tagesvideo, `web/` das erste Video (Herztasse, 21.12.2026). |
| `bilder/<datum>/` | Pro Tag 4 Bild-Prompts für ChatGPT. Die Inhaberin lädt die fertigen Bilder hier hoch. |
| `automation/` | Nachtlauf (`NACHTLAUF.md`, `tagesvideo.py`), Video-Auftrag (`VIDEO-PROMPT.md`), Buffer-Entwürfe (`buffer_draft.py`), Beschreibungen (`captions/`). |
| `logo/` | Das Herzbloom-Logo als SVG und PNG (`logo/export/`) und das Skript, das es erzeugt. |
| `docs/videos/` | Fertige Videos mit öffentlicher Adresse über GitHub Pages. |
| `beispiele/` | Storyboards und Vorschaubilder. |

## Ein Video rendern

Voraussetzungen: Node mit Playwright und Chromium, Python 3 mit numpy, scipy und Pillow, ffmpeg.

```bash
cd renderer
./make_video.sh videos/schema-muster muster.mp4  # das Muster im Herzbloom-Schema
./make_video.sh videos/2026-12-22 bloomy.mp4     # ein Tagesvideo
./make_video.sh web herztasse.mp4                # das erste Video
```

Einzelne Standbilder zum Prüfen: `VIDEO=videos/2026-12-22 node render.js stills 2.5,7.9,14.9`
(landen in `renderer/stills/2026-12-22/`).

## Das nächtliche Video-Studio

Jede Nacht gegen 02:40 Uhr startet eine geplante Claude-Sitzung und arbeitet `automation/NACHTLAUF.md` ab.
Sie nimmt den nächsten Tag, für den alle 4 Bilder in `bilder/<datum>/` liegen, baut daraus ein
eigenes Video mit 15 bis 20 s im Herzbloom-Schema, schreibt Beschreibung und Hashtags und legt Entwürfe in Buffer an
(TikTok und Instagram-Reel). Veröffentlicht wird nichts automatisch.

## Wichtig

API-Schlüssel und Zugangsdaten kommen nie in dieses Repository. Es ist öffentlich.

## Schriften

Fraunces, Manrope und Open Sans stehen unter der SIL Open Font License 1.1
(siehe `renderer/web/fonts/LICENSE-*.txt`).
