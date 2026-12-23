# Bilder für So, 27.12.2026 · Apple-Style

**Produkt:** Zaubertasse „Rosenstrauß“  
**Szene:** Eine schwarze Tasse steht im Schnee. Warmer Dampf steigt auf, der Schnee schmilzt, der Rosenstrauß erscheint.  
**Text im Video:** „Draußen Schnee. Drinnen Wärme. Und dann zeigt sich, was in ihr steckt. Die Zaubertasse von Herzbloom.“

## So geht's

1. Mach in ChatGPT die 4 Bilder nacheinander, Bild 1 bis Bild 4 (Kopier-Knopf oben rechts im grauen Kasten). Aus den 4 Bildern baut Claude mit dem Prompt ganz unten ein 15- bis 20-Sekunden-Motion-Design-Video.
2. Über jedem Prompt steht mit 📎, welches Produktfoto du in ChatGPT **zusammen mit dem Prompt** hochlädst. Nimm dafür dein eigenes Produktfoto, damit das Design genau stimmt.
3. Neues Schema seit 23.12.: Im Video steht das Bild meist in einem breiten Rahmen. Achte darauf, dass Produkt und Figuren in der Bildmitte sind und nicht am oberen oder unteren Rand.
4. Lade die 4 Bilder hier in diesen Ordner hoch: oben rechts **Add file → Upload files**, dann unten **Commit changes**. Am besten heißen sie `1`, `2`, `3`, `4`; sonst ordne ich sie nach Inhalt zu.

## Bild 1

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Zaubertasse kalt** (ganz schwarz, Motiv noch unsichtbar)

```text
Photorealistic product photo, vertical 9:16, premium minimal commercial look. A matte black mug standing in fresh white snow, snowflakes falling, cool blue twilight with a soft blush-pink glow. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Bild 2

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Zaubertasse kalt** (ganz schwarz, Motiv noch unsichtbar)

```text
Photorealistic product photo, vertical 9:16, premium minimal commercial look. Close-up of a matte black mug in fresh snow, warm steam rising from it, the snow around its base starting to melt into sparkling droplets, cool blue twilight with a soft blush-pink glow. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Bild 3

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Zaubertasse warm** (Rosenstrauß sichtbar)

```text
Photorealistic product photo, vertical 9:16, premium minimal commercial look. A mug standing in melting snow, its black surface fading away to reveal a watercolor bouquet of blush-pink and cream roses, warm golden light mixing with blue twilight, sparkling droplets. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Bild 4

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Zaubertasse warm** (Rosenstrauß sichtbar)

```text
Photorealistic product photo, vertical 9:16, premium minimal commercial look. Hero shot of a mug with a watercolor bouquet of blush-pink and cream roses on a small snowy pedestal, warm glow, softly blurred snowflakes, calm empty space in the upper third of the image. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Prompt für Claude Code: das Video aus den 4 Bildern

Erst wenn alle 4 Bilder in diesem Ordner liegen: Prompt kopieren und in Claude Code im Repository `herzbloom-studio` einfügen. Der Nachtlauf benutzt ihn auch von selbst.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am So, 27.12.2026 auf TikTok und als Instagram-Reel.
Produkt: Zaubertasse „Rosenstrauß“
Content-Idee: Eine schwarze Tasse steht im Schnee. Warmer Dampf steigt auf, der Schnee schmilzt, der Rosenstrauß erscheint.
Ziel: Der Kontrast kalt gegen warm in einem einzigen edlen Bild. Die Zaubertasse soll wie ein Luxusprodukt wirken.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild: Bild 1 füllt den Bildschirm, darüber große weiße Untertitel. Eine Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Die Auflösung kommt erst spät.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2026-12-27/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: ruhig und edel, das Produkt ist der Star. Ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, Bild 1, etwa 0–3 s): Eine *schwarze* Tasse. / Im *Schnee*. / Warum?
   Das offene Herz öffnet sich bei „Warum“.
ERKLÄREN (Rahmen, Bild 1 → 2): Draußen / *Schnee*. / Drinnen / *Wärme*.
   Piktogramm: Schneeflocke links, Tasse mit Dampf rechts, Beschriftung DRAUSSEN und DRINNEN
WENDUNG (Rahmen, Bild 2 → 3): Der Schnee / *schmilzt* … / und die Tasse / *verändert* sich.
   Piktogramm: Tropfen fallen, die Tasse füllt sich von unten mit Rot
ANTWORT (Rahmen, Bild 3 → 4): Und dann / zeigt sich, / was in ihr / *steckt*.
   Piktogramm: Tasse mit rotem Herz und Funkeln, Beschriftung ROSENSTRAUSS; das Herz schließt sich bei „steckt“
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Die *Zaubertasse* / von *Herzbloom*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, Zeile „Shop-Eröffnung · 01.01.2027“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

IM BILD (was im Rahmen passiert)
- Bild 1 (schwarze Tasse im Schnee): Hook. Kaltes Blau, Stille, Schneeflocken in mehreren Tiefen, extrem langsame Kamerafahrt. Die Tasse ist zuerst nur eine Silhouette.
- Bild 2 (Dampf steigt auf, der Schnee schmilzt): Wandel. Dampf zieht durchs Bild, Tropfen glitzern, von der Tasse aus breitet sich warmes Licht aus.
- Bild 3 (die Rosen erscheinen): Verwandlung. Das Blau kippt zu Gold, der Rosenstrauß erscheint mit einer wandernden Lichtkante, Schneeflocken werden zu Funken.
- Bild 4 (Tasse auf dem Schneepodest): Hero-Shot. Ruhige Umkreisung, Lichtschweif über die Glasur, viel freier Raum oben für große Schrift.
In den ersten 2 Sekunden muss etwas passieren, das zum Weiterschauen zwingt.

TON
Minimalistisch und kühl mit Glas- und Windklängen, beim Farbwechsel setzt ein warmer, tiefer Akkord ein. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```
