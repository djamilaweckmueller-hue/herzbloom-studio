# Bilder für Di, 29.12.2026 · KI-Avatar-Serie

**Produkt:** Herztasse „Rosenstrauß“  
**Szene:** Folge 2: Lina scrollt auf dem Sofa durch Geschenkideen, Ben schaut über ihre Schulter und zeigt auf eine Herztasse.  
**Text im Video:** „Lina sucht schon das nächste Geschenk. Ben weiß genau, welche Tasse es sein soll – mit ihren beiden Namen drauf.“

## So geht's

1. Mach in ChatGPT die 4 Bilder nacheinander, Bild 1 bis Bild 4 (Kopier-Knopf oben rechts im grauen Kasten). Aus den 4 Bildern baut Claude mit dem Prompt ganz unten ein 15- bis 20-Sekunden-Motion-Design-Video.
2. Über jedem Prompt steht mit 📎, welches Produktfoto du in ChatGPT **zusammen mit dem Prompt** hochlädst. Nimm dafür dein eigenes Produktfoto, damit das Design genau stimmt.
3. Neues Schema seit 23.12.: Im Video steht das Bild meist in einem breiten Rahmen. Achte darauf, dass Produkt und Figuren in der Bildmitte sind und nicht am oberen oder unteren Rand.
4. Damit Lina und Ben gleich aussehen: Mach die Bilder im selben ChatGPT-Chat wie die ersten Bilder von Lina und Ben ([2026-12-26](../2026-12-26/)) und schreib unter jeden Prompt mit Lina und Ben: `Keep Lina and Ben exactly as in the earlier image of them.` Ist das ein neuer Chat, lade ein Bild aus dem Ordner 2026-12-26 dazu hoch.
5. Lade die 4 Bilder hier in diesen Ordner hoch: oben rechts **Add file → Upload files**, dann unten **Commit changes**. Am besten heißen sie `1`, `2`, `3`, `4`; sonst ordne ich sie nach Inhalt zu.

## Bild 1

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Warm 3D animated style, vertical 9:16. Over-the-shoulder view: Lina (early 20s, long wavy brown hair, cream knit sweater) sits on a sofa scrolling on her phone with a thoughtful face; the phone screen clearly shows a product photo of a glossy white mug with a heart-shaped handle and a watercolor rose bouquet. Cozy living room, fairy lights, blush-pink accents. No readable text. Keep the mug design exactly as in the uploaded reference image.
```

## Bild 2

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Warm 3D animated style, vertical 9:16. Lina (early 20s, long wavy brown hair, cream knit sweater) sits on a sofa holding her phone, Ben (early 20s, short dark-blond hair, navy hoodie) leans over her shoulder and points at the screen, which shows a product photo of a glossy white mug with a heart-shaped handle and a watercolor rose bouquet. Cozy living room, fairy lights, blush-pink accents, no readable text. Keep the mug design exactly as in the uploaded reference image.
```

## Bild 3

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Warm 3D animated style, vertical 9:16. Close-up of a phone screen held in Lina's hand, showing a product photo of a glossy white mug with a heart-shaped handle and a watercolor rose bouquet, Ben's finger pointing at it. Cozy blurred living room behind, blush-pink accents, no readable text. Keep the mug design exactly as in the uploaded reference image.
```

## Bild 4

📎 **Mit diesem Prompt in ChatGPT hochladen:** Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)

```text
Warm 3D animated style, vertical 9:16. Lina (early 20s, long wavy brown hair, cream knit sweater) and Ben (early 20s, short dark-blond hair, navy hoodie) sit close together on the sofa and smile at each other; Lina holds up her phone, its screen showing a product photo of a glossy white mug with a heart-shaped handle and a watercolor rose bouquet. Warm cozy light, fairy lights, blush-pink accents. No readable text. Keep the mug design exactly as in the uploaded reference image.
```

## Prompt für Claude Code: das Video aus den 4 Bildern

Erst wenn alle 4 Bilder in diesem Ordner liegen: Prompt kopieren und in Claude Code im Repository `herzbloom-studio` einfügen. Der Nachtlauf benutzt ihn auch von selbst.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Di, 29.12.2026 auf TikTok und als Instagram-Reel.
Produkt: Herztasse „Rosenstrauß“
Content-Idee: Folge 2: Lina scrollt auf dem Sofa durch Geschenkideen, Ben schaut über ihre Schulter und zeigt auf eine Herztasse.
Ziel: Ein Wiedererkennungsmoment für Paare: Einer sucht noch, der andere weiß es längst. Am Ende will man die eigenen Namen auf der Tasse sehen.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild: Bild 1 füllt den Bildschirm, darüber große weiße Untertitel. Eine Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Die Auflösung kommt erst spät.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2026-12-29/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
KI-Avatar-Serie: ein Mini-Film mit Anfang, Wendung und Gefühl. Lina und Ben als Strichfiguren wie im Referenzvideo, mit Sprechblasen, Fragezeichen und Herzen, etwa 110 BPM.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, Bild 1, etwa 0–3 s): Lina scrollt / und scrollt / und *scrollt* …
   Das offene Herz öffnet sich beim dritten „scrollt“.
ERKLÄREN (Rahmen, Bild 1 → 2): Sie sucht / schon das / nächste *Geschenk*. / Aber *welches*?
   Piktogramm: Handy wie im Referenzvideo mit laufenden Zeilen, Figur Lina mit rotem „?“
WENDUNG (Rahmen, Bild 2 → 3): Da kommt *Ben* / und zeigt / auf *eins*.
   Piktogramm: zweite Figur, gezeichneter Pfeil aufs Handy, auf dem Handy eine Tasse
ANTWORT (Rahmen, Bild 3 → 4): Ben weiß genau, / welche *Tasse* / es sein soll – / mit ihren / *beiden Namen* / drauf.
   Piktogramm: Tasse mit „LINA + BEN“, Herz zwischen den Figuren; das Herz schließt sich bei „beiden Namen“
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Eure *Namen*. / Eure *Tasse*. / Bei *Herzbloom*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, Zeile „Shop-Eröffnung · 01.01.2027“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, am besten direkt nach der ANTWORT und vor dem SCHLUSS. Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu, zusätzlich zum Drehbuch: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“ Kommen die Namen schon im Drehbuch vor, zeig die Szene genau dort und ergänze nur das Datum.
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

IM BILD (was im Rahmen passiert)
- Bild 1 (Lina scrollt am Handy): Hook. Geschenkideen fliegen als stilisierte Karten schnell am Bild vorbei, das Tempo passt zum Scrollen, Lina bleibt ratlos.
- Bild 2 (Ben zeigt auf das Display): Wendung. Abrupter Stopp der Musik, alles friert ein, nur Bens Finger bewegt sich.
- Bild 3 (Nahaufnahme Display mit Herztasse): Enthüllung. Die Kamera taucht ins Display ein, die Herztasse kommt groß aus dem Handy heraus. Nutze hier die 3D-Tasse und lass die Namen „Lina“ und „Ben“ Buchstabe für Buchstabe darauf entstehen.
- Bild 4 (beide lächeln sich an): Gefühl. Warmes Licht, die beiden Namen schweben als Schriftzug mit Herz dazwischen über den beiden.
In den ersten 2 Sekunden muss etwas passieren, das zum Weiterschauen zwingt.

TON
Moderner, lockerer Beat mit Wisch- und Klickgeräuschen, bei der Wendung kurze Stille, danach warm und fröhlich. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```
