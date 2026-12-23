# Bilder für Mi, 30.12.2026 · Apple-Style

**Produkt:** Herztasse „Rosenstrauß“  
**Szene:** Ein blushrosa Seidentuch gleitet in Zeitlupe von der Herztasse und gibt sie frei.  
**Text im Video:** „Manche Dinge muss man langsam enthüllen. Die Herztasse von Herzbloom. Übermorgen.“

## So geht's

1. Mach in ChatGPT die 4 Bilder nacheinander, Bild 1 bis Bild 4 (Kopier-Knopf oben rechts im grauen Kasten). Aus den 4 Bildern baut Claude mit dem Prompt ganz unten ein 15- bis 20-Sekunden-Motion-Design-Video.
2. Über jedem Prompt steht mit 📎, welches Produktfoto du in ChatGPT **zusammen mit dem Prompt** hochlädst. Nimm dafür dein eigenes Produktfoto, damit das Design genau stimmt.
3. Neues Schema seit 23.12.: Im Video steht das Bild meist in einem breiten Rahmen. Achte darauf, dass Produkt und Figuren in der Bildmitte sind und nicht am oberen oder unteren Rand.
4. Lade die 4 Bilder hier in diesen Ordner hoch: oben rechts **Add file → Upload files**, dann unten **Commit changes**. Am besten heißen sie `1`, `2`, `3`, `4`; sonst ordne ich sie nach Inhalt zu.

## Bild 1

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Photorealistic product photo, vertical 9:16, premium minimal commercial look. A cream pedestal with a mug almost completely hidden under flowing blush-pink silk fabric, only the heart-shaped handle peeking out from under the silk, soft studio light, mysterious calm mood, cream background. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Bild 2

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Photorealistic product photo, vertical 9:16, premium minimal commercial look. A glossy white mug with a heart-shaped handle and a watercolor rose bouquet on a cream pedestal, partly covered by flowing blush-pink silk fabric, soft studio light. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Bild 3

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Photorealistic product photo, vertical 9:16, premium minimal commercial look. Blush-pink silk fabric slides off and falls in mid-air, almost fully revealing a glossy white mug with a heart-shaped handle and a watercolor rose bouquet on a cream pedestal, soft studio light. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Bild 4

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Photorealistic product photo, vertical 9:16, premium minimal commercial look. Hero shot of a glossy white mug with a heart-shaped handle and a watercolor rose bouquet on a cream pedestal, blush-pink silk pooled softly at its base, a soft light sweep across the glaze, calm empty space in the upper third of the image. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Prompt für Claude Code: das Video aus den 4 Bildern

Erst wenn alle 4 Bilder in diesem Ordner liegen: Prompt kopieren und in Claude Code im Repository `herzbloom-studio` einfügen. Der Nachtlauf benutzt ihn auch von selbst.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Mi, 30.12.2026 auf TikTok und als Instagram-Reel.
Produkt: Herztasse „Rosenstrauß“
Content-Idee: Ein blushrosa Seidentuch gleitet in Zeitlupe von der Herztasse und gibt sie frei.
Ziel: Maximale Spannung vor der Eröffnung. Die Tasse wird enthüllt wie ein neues Spitzenprodukt.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild: Bild 1 füllt den Bildschirm, darüber große weiße Untertitel. Eine Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Die Auflösung kommt erst spät.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2026-12-30/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: ruhig und edel, das Produkt ist der Star. Ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, Bild 1, etwa 0–3 s): Was liegt / unter der / *Seide*?
   Das offene Herz öffnet sich bei „Seide“.
ERKLÄREN (Rahmen, Bild 1 → 2): Man sieht / nur einen / *Henkel*. / In *Herzform*.
   Piktogramm: Tuch als weicher Hügel, ein roter Herz-Henkel schaut heraus
WENDUNG (Rahmen, Bild 2 → 3): Manche Dinge / muss man / *langsam* / enthüllen.
   Piktogramm: das Tuch rutscht Stück für Stück herunter
ANTWORT (Rahmen, Bild 3 → 4): Die *Herztasse* / von *Herzbloom*.
   Piktogramm: Tasse ganz zu sehen, Funkeln; das Herz schließt sich bei „Herztasse“
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): *Übermorgen*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, Zeile „Shop-Eröffnung · 01.01.2027“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

IM BILD (was im Rahmen passiert)
- Bild 1 (nur der Herzhenkel schaut unter der Seide hervor): Hook. Fast nichts passiert, die Seide atmet leicht, ein Lichtpunkt wandert über den Henkel. Ein Herzschlag gibt den Takt.
- Bild 2 (Tasse halb verdeckt): Spannung. Stoff gleitet in Zeitlupe, kurze Nahaufnahmen von Falten, Glanz und Rosen in präzisen Schnitten.
- Bild 3 (die Seide fällt): Enthüllung. Die Seide wischt als Übergang durch das ganze Bild und gibt die Tasse frei, der Beat setzt voll ein.
- Bild 4 (Hero-Shot auf dem Sockel): Ruhe nach dem Höhepunkt. Langsame Drehung, Lichtschweif über die Glasur, großes Wort „Übermorgen.“
In den ersten 2 Sekunden muss etwas passieren, das zum Weiterschauen zwingt.

TON
Herzschlag und Stille am Anfang, langsamer Aufbau, eleganter, kräftiger Einsatz bei der Enthüllung. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```
