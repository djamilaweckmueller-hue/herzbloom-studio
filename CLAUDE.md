# Herzbloom Studio – Hinweise für Claude

- Inhaberin: Herzbloom, ein kleiner Shop für personalisierte Geschenke (Herztasse, Zaubertasse, Fotopuzzle).
  Kommunikation auf Deutsch, in Du-Form, warm und kurz.
- Geplanter Nachtlauf: Wenn der Auftrag „Nachtlauf“ lautet, arbeite `automation/NACHTLAUF.md` Schritt für Schritt ab.
- Videos macht Claude selbst als Motion Design (`renderer/`), nach `automation/VIDEO-PROMPT.md`.
  Seit 23.12.2026 folgt jedes Video dem Herzbloom-Schema (`renderer/lib/schema.js`, Muster: `renderer/videos/schema-muster/`).
- Die ersten 3 Sekunden entscheiden: Der Block HOOK UND REICHWEITE in jedem Video-Prompt geht vor.
  Grundlage: `automation/VIRAL-RECHERCHE.md`.
- In jedem Video mit einer Tasse wird die Personalisierung gezeigt (Namen und Datum erscheinen auf der Tasse).
  Der Block PERSONALISIERUNG steht immer im Claude-Code-Prompt, gebaut von `automation/bild_ordner.py`.
- Jedes TikTok und jedes Reel weist auf den Link in der Bio und die E-Mail-Anmeldung hin, im Video und in der Beschreibung.
  Der Block LINK UND E-MAIL-ANMELDUNG steht immer im Claude-Code-Prompt, gebaut von `automation/bild_ordner.py`.
- Das Repository ist öffentlich: nie Schlüssel, Tokens oder persönliche Daten hineinschreiben.
  Die Buffer-Schlüssel setzt der Proxy der Cloud-Umgebung „herzbloom-studio“ selbst ein.
- Keine kostenpflichtigen Dienste nutzen (Regel der Inhaberin: „kostet das Geld? wenn ja, dann nicht“). Kein ElevenLabs.
- In Buffer nur Entwürfe anlegen, nie veröffentlichen.
- Vor Änderungen am Content-Plan (Claude Sheet) fragen.
