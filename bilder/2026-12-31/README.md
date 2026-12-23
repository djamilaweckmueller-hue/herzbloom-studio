# Bilder für Do, 31.12.2026 · Teddy-Serie

**Produkt:** Alle 3  
**Szene:** Folge 3: Silvester. Bloomy streicht den letzten Tag im Kalender durch und hüpft vor Freude, draußen Feuerwerk.  
**Text im Video:** „Bloomy zählt die Tage. Morgen öffnet Herzbloom – mit Herztasse, Zaubertasse und Fotopuzzle.“

## So geht's

1. Mach in ChatGPT die 4 Bilder nacheinander, Bild 1 bis Bild 4 (Kopier-Knopf oben rechts im grauen Kasten). Aus den 4 Bildern baut Claude mit dem Prompt ganz unten ein 15- bis 20-Sekunden-Motion-Design-Video.
2. Über jedem Prompt steht mit 📎, welches Produktfoto du in ChatGPT **zusammen mit dem Prompt** hochlädst. Nimm dafür dein eigenes Produktfoto, damit das Design genau stimmt.
3. Neues Schema seit 23.12.: Im Video steht das Bild meist in einem breiten Rahmen. Achte darauf, dass Produkt und Figuren in der Bildmitte sind und nicht am oberen oder unteren Rand.
4. Damit Bloomy gleich aussieht: Mach die Bilder im selben ChatGPT-Chat wie die ersten Bilder von Bloomy ([2026-12-22](../2026-12-22/)) und schreib unter jeden Prompt mit Bloomy: `Keep Bloomy exactly as in the earlier image of him.` Ist das ein neuer Chat, lade ein Bild aus dem Ordner 2026-12-22 dazu hoch.
5. Lade die 4 Bilder hier in diesen Ordner hoch: oben rechts **Add file → Upload files**, dann unten **Commit changes**. Am besten heißen sie `1`, `2`, `3`, `4`; sonst ordne ich sie nach Inhalt zu.

## Bild 1

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Cozy soft 3D animated scene, vertical 9:16. Bloomy, a small fluffy light-brown teddy bear with round black button eyes and a tiny blush-pink bow, stands on a stool in front of a big wall calendar holding a pink crayon, next to him a white heart-handle mug with a watercolor rose bouquet. Warm light, sweet mood, no readable text except numbers. Keep the mug design exactly as in the uploaded reference image.
```

## Bild 2

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Cozy soft 3D animated scene, vertical 9:16. Close-up: the fluffy paw of Bloomy, a small light-brown teddy bear with a tiny blush-pink bow, crosses out a day on a big wall calendar with a pink crayon; in the foreground a glossy white mug with a heart-shaped handle and a watercolor rose bouquet is used as a holder for more pink crayons. Warm light, playful mood, no readable text except numbers. Keep the mug design exactly as in the uploaded reference image.
```

## Bild 3

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß) + Produktfoto der **Zaubertasse kalt** (ganz schwarz, Motiv noch unsichtbar)

```text
Cozy soft 3D animated scene, vertical 9:16. Bloomy, a small fluffy light-brown teddy bear with round black button eyes and a tiny blush-pink bow, jumps happily off a stool with both arms raised; on the table beside him stand a glossy white mug with a heart-shaped handle and a watercolor rose bouquet and a matte black mug, colorful New Year's Eve fireworks visible through the window behind at night. Warm indoor light, joyful mood, no text. Keep the product designs exactly as in the uploaded reference images.
```

## Bild 4

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß) + Produktfoto der **Zaubertasse kalt** (ganz schwarz, Motiv noch unsichtbar) + Produktfoto vom **Fotopuzzle**

```text
Cozy soft 3D animated scene, vertical 9:16. Bloomy, a small fluffy light-brown teddy bear with round black button eyes and a tiny blush-pink bow, sits proudly on a table between a glossy white mug with a heart-shaped handle and a watercolor rose bouquet, a matte black mug and a small photo puzzle box, New Year's Eve fireworks through the window behind, warm light. No text. Keep the product designs exactly as in the uploaded reference images.
```

## Prompt für Claude Code: das Video aus den 4 Bildern

Erst wenn alle 4 Bilder in diesem Ordner liegen: Prompt kopieren und in Claude Code im Repository `herzbloom-studio` einfügen. Der Nachtlauf benutzt ihn auch von selbst.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Do, 31.12.2026 auf TikTok und als Instagram-Reel.
Produkt: Alle 3
Content-Idee: Folge 3: Silvester. Bloomy streicht den letzten Tag im Kalender durch und hüpft vor Freude, draußen Feuerwerk.
Ziel: Silvesterstimmung und Countdown: Morgen geht es los. Zum ersten Mal sieht man alle drei Produkte zusammen.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild: Bild 1 füllt den Bildschirm, darüber große weiße Untertitel. Eine Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Die Auflösung kommt erst spät.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2026-12-31/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Teddy-Serie mit Bloomy: verspielt, warm, kuschelig. Bloomy als Teddy-Piktogramm, federnde Bewegungen, Herzchen, kleine Überraschungen, etwa 120 BPM.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, Bild 1, etwa 0–3 s): Bloomy *zählt*. / Seit *Tagen*.
   Das offene Herz öffnet sich bei „Tagen“.
ERKLÄREN (Rahmen, Bild 1 → 2): Bloomy zählt / die *Tage*. / Strich … / für *Strich*.
   Piktogramm: Kalender, Striche werden gezogen
WENDUNG (Rahmen, Bild 2 → 3): Heute ist / der *letzte*. / Und *morgen* …?
   Piktogramm: Kalender 31.12. wird durchgestrichen, Feuerwerk, rotes „?“
ANTWORT (Rahmen, Bild 3 → 4): Morgen öffnet / *Herzbloom* – / mit *Herztasse*, / *Zaubertasse* / und *Fotopuzzle*.
   Piktogramm: drei Silhouetten nacheinander mit Beschriftung: Tasse mit Herz-Henkel, schwarze Tasse mit Dampf, Puzzleteil; das Herz schließt sich bei „Herzbloom“
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Guten *Rutsch*! / Bis *morgen*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, Zeile „Shop-Eröffnung · 01.01.2027“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

IM BILD (was im Rahmen passiert)
- Bild 1 (Bloomy vor dem Kalender): Hook. Kalenderblätter fliegen im Takt weg, Zahlen zählen herunter, Bloomy wippt ungeduldig.
- Bild 2 (Pfote streicht den Tag durch): Der Strich mit dem rosa Stift läuft groß durchs ganze Bild und wird zum Übergang.
- Bild 3 (Bloomy springt, Feuerwerk): Höhepunkt. Sprung mit Federung, Feuerwerk aus Herzen im Takt der Musik, Konfetti.
- Bild 4 (Bloomy zwischen allen drei Produkten): Vorstellung. Herztasse, Zaubertasse und Fotopuzzle bekommen nacheinander je einen Schlag, einen Lichtkegel und ihren Namen.
In den ersten 2 Sekunden muss etwas passieren, das zum Weiterschauen zwingt.

TON
Fröhlicher Countdown-Beat, der sich steigert, Feuerwerksknalle auf den Schlag, großer Schlussakkord. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```
