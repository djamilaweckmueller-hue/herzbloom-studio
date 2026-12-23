# Bilder für Do, 24.12.2026 · Apple-Style

**Produkt:** Herztasse → Zaubertasse  
**Szene:** Die Herztasse fällt ins Wasser, wird unter Wasser zur Zaubertasse, der Rosenstrauß erscheint, dann schießt sie heraus.  
**Text im Video:** „Manche Geschenke zeigen erst, was in ihnen steckt, wenn es warm wird. Herzbloom. Ab dem ersten Januar.“

## So geht's

1. Mach in ChatGPT die 4 Bilder nacheinander, Bild 1 bis Bild 4 (Kopier-Knopf oben rechts im grauen Kasten). Aus den 4 Bildern baut Claude mit dem Prompt ganz unten ein 15- bis 20-Sekunden-Motion-Design-Video.
2. Über jedem Prompt steht mit 📎, welches Produktfoto du in ChatGPT **zusammen mit dem Prompt** hochlädst. Nimm dafür dein eigenes Produktfoto, damit das Design genau stimmt.
3. Neues Schema seit 23.12.: Im Video steht das Bild meist in einem breiten Rahmen. Achte darauf, dass Produkt und Figuren in der Bildmitte sind und nicht am oberen oder unteren Rand.
4. Lade die 4 Bilder hier in diesen Ordner hoch: oben rechts **Add file → Upload files**, dann unten **Commit changes**. Am besten heißen sie `1`, `2`, `3`, `4`; sonst ordne ich sie nach Inhalt zu.

## Bild 1

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Photorealistic product photo, vertical 9:16, premium minimal commercial look. A glossy white ceramic mug with a heart-shaped handle, printed with a watercolor bouquet of blush-pink and cream roses, floating just above a calm, crystal-clear water surface. Soft blush-pink gradient background, gentle studio light, tiny droplets in the air. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Bild 2

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Photorealistic underwater product photo, vertical 9:16, premium minimal commercial look. A glossy white ceramic mug with a heart-shaped handle and a watercolor rose bouquet sinks slowly through crystal-clear water, surrounded by rising bubbles and soft light rays, gentle blush-pink tint. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Bild 3

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Zaubertasse kalt** (ganz schwarz, Motiv noch unsichtbar)

```text
Photorealistic underwater product photo, vertical 9:16, premium minimal commercial look. A matte black mug floats in crystal-clear water among rising bubbles and light rays, a warm golden glow starting to spread across its surface. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Bild 4

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Zaubertasse warm** (Rosenstrauß sichtbar)

```text
Photorealistic product photo, vertical 9:16, premium minimal commercial look. A mug showing a watercolor bouquet of blush-pink and cream roses bursts up out of crystal-clear water in a splash of sparkling droplets, frozen in mid-air above a reflective surface, soft blush-pink gradient background. No text, no logos, no people. Keep the product design exactly as in the uploaded reference image.
```

## Prompt für Claude Code: das Video aus den 4 Bildern

Erst wenn alle 4 Bilder in diesem Ordner liegen: Prompt kopieren und in Claude Code im Repository `herzbloom-studio` einfügen. Der Nachtlauf benutzt ihn auch von selbst.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Do, 24.12.2026 auf TikTok und als Instagram-Reel.
Produkt: Herztasse → Zaubertasse
Content-Idee: Die Herztasse fällt ins Wasser, wird unter Wasser zur Zaubertasse, der Rosenstrauß erscheint, dann schießt sie heraus.
Ziel: Neugier auf die Verwandlung wecken: außen eine Tasse, unter Wasser ein kleines Wunder. Der Zuschauer soll denken: „Wie haben die das gemacht?“

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild: Bild 1 füllt den Bildschirm, darüber große weiße Untertitel. Eine Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Die Auflösung kommt erst spät.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2026-12-24/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: ruhig und edel, das Produkt ist der Star. Ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, Bild 1, etwa 0–3 s): Was passiert, / wenn diese *Tasse* / ins *Wasser* fällt?
   Das offene Herz öffnet sich bei „Wasser“.
ERKLÄREN (Rahmen, Bild 1 → 2): Weiß. / Mit *Herz*-Henkel. / Ein Tropfen … / und *platsch*.
   Piktogramm: Tasse mit Herz-Henkel (Henkel rot), ein Tropfen fällt, Wellenlinien
WENDUNG (Rahmen, Bild 2 → 3): Sie sinkt. / *Tiefer*. / Und dann / wird sie *schwarz*.
   Piktogramm: Tasse sinkt unter die Wellenlinie, Blasen steigen; rotes „?“
ANTWORT (Rahmen, Bild 3 → 4): Manche *Geschenke* / zeigen erst, / was in ihnen *steckt*, / wenn es *warm* wird.
   Piktogramm: Tasse mit Dampf, rotes Herz erscheint auf ihr, Beschriftung ZAUBERTASSE; das Herz schließt sich bei „warm“
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): *Herzbloom*. / Ab dem / *ersten Januar*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, Zeile „Shop-Eröffnung · 01.01.2027“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

IM BILD (was im Rahmen passiert)
- Bild 1 (Herztasse schwebt über dem Wasser): Hook. Absolute Ruhe, ein Tropfen fällt, die Kamera fährt langsam heran. Dann kippt die Tasse, ein kurzer Moment Stille, und sie stürzt ins Wasser. Der Aufprall ist der erste große Schnitt.
- Bild 2 (Herztasse sinkt unter Wasser): Zeitlupe. Blasen steigen in mehreren Ebenen auf, Lichtstrahlen wandern, die Tasse sinkt und dreht sich leicht. Alles klingt gedämpft.
- Bild 3 (schwarze Zaubertasse unter Wasser): Verwandlung. Ein goldenes Glühen läuft über die Tasse, aus Weiß wird Schwarz, Funken und Blasen wirbeln, die Spannung steigt.
- Bild 4 (Zaubertasse mit Rosen schießt aus dem Wasser): Höhepunkt. Explosion aus Tropfen, Blitz, kurzer Freeze in der Luft, die Kamera umkreist das Motiv, dann läuft die Zeit weiter.
In den ersten 2 Sekunden muss etwas passieren, das zum Weiterschauen zwingt.

TON
Tiefe, ruhige Fläche, beim Eintauchen dumpf gefiltert, dann Aufbau bis zum Auftauchen mit einem kräftigen Drop. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```
