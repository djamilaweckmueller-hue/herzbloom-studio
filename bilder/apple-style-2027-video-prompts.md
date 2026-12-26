# Video-Prompts für Claude Code

Ein fertiger Prompt pro Tag, zum Kopieren. Zuerst müssen die 4 Bilder des Tages in `bilder/<datum>/` liegen. Die Bild-Prompts dazu stehen in [apple-style-2027.md](apple-style-2027.md).

## Sa, 02.01.2027 · Alle 3 + Pärchen-Vorteil

**Szene:** Launch: dunkle Bühne, drei Sockel, nacheinander erfasst ein Lichtstrahl Herztasse, Zaubertasse und Fotopuzzle.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Sa, 02.01.2027 auf TikTok und als Instagram-Reel.
Produkt: Alle 3 + Pärchen-Vorteil
Content-Idee: Launch: dunkle Bühne, drei Sockel, nacheinander erfasst ein Lichtstrahl Herztasse, Zaubertasse und Fotopuzzle.
Ziel: Eröffnung mit Mitmach-Frage: Jeder soll im Kopf sofort sein Lieblingsprodukt wählen.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Entscheidungsfrage
- START, das allererste Bild: Bild 4 für 0,4 s hell erleuchtet, dann knallt das Licht aus und nur Bild 1 bleibt. Lauter Schalter-Klack.
- Warum man es weiterschickt: Mitentscheiden: Man schreibt seine Zahl in die Kommentare.
- Schleife: Am Ende geht das Licht aus, das nächste Einschalten ist das erste Bild.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-01-02/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): *Drei* Geschenke. / Du darfst nur / *eins* behalten.
   Das offene Herz öffnet sich bei „eins“.
ERKLÄREN (Rahmen, Bild 1 → 2): Nummer *1*: / Die *Herztasse*.
   Piktogramm: große rote „1“, Tasse mit Herz-Henkel
WENDUNG (Rahmen, Bild 2 → 3): Nummer *2*: / Die *Zaubertasse*. / Nummer *3*: / Das *Fotopuzzle*.
   Piktogramm: „2“ mit schwarzer Tasse und Dampf, „3“ mit Puzzleteil
ANTWORT (Rahmen, Bild 3 → 4): Oder *alle*: / Herzbloom / ist *offen*.
   Piktogramm: alle drei zusammen; das Herz schließt sich bei „offen“
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): Tassen mit / *euren Namen* / und *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein, auf der Herztasse
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Und ab zwei Tassen / *zehn Prozent* – / unser *Pärchen-Vorteil*. / *1*, *2* oder *3*?
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (Licht auf der Herztasse): Hook und Nummer 1. Lichtkegel springt mit einem Klack an, schneller Zoom auf den Herz-Henkel.
- Bild 2 (Licht auf der Zaubertasse): Der Kegel wischt weiter, die schwarze Silhouette bekommt eine Lichtkante.
- Bild 3 (Licht auf dem Fotopuzzle): Der Kegel wischt weiter, ein Puzzleteil rastet mit Klick ein.
- Bild 4 (alle drei): Volles Licht auf den Schlag, kurze Fahrt nach hinten, alle drei zu sehen.

TON
Großer, trockener Beat mit Schalter-Klacks, vor „offen“ ein Takt Spannung, dann voller Einsatz. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Di, 05.01.2027 · Zaubertasse „Rosenstrauß“

**Szene:** Dunkelheit, schwarze Tasse. Heißer Kaffee in Zeitlupe, Dampf, der Rosenstrauß erscheint im Lichtschweif.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Di, 05.01.2027 auf TikTok und als Instagram-Reel.
Produkt: Zaubertasse „Rosenstrauß“
Content-Idee: Dunkelheit, schwarze Tasse. Heißer Kaffee in Zeitlupe, Dampf, der Rosenstrauß erscheint im Lichtschweif.
Ziel: Die Verwandlung der Zaubertasse so zeigen, dass man sie sofort jemandem vorführen will.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Warnung mit Pointe
- START, das allererste Bild: Bild 2, der Kaffeestrahl trifft schon die Tasse, Dampf schießt hoch. Zischen.
- Warum man es weiterschickt: Staunen: Das zeigt man dem Kaffeemenschen, den man kennt.
- Schleife: Die Rosen verblassen am Ende wieder zu Schwarz, der nächste Kaffeestrahl startet.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-01-05/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Gieß hier / *niemals* / Kaffee rein …
   Das offene Herz öffnet sich bei „niemals“.
ERKLÄREN (Rahmen, Bild 1 → 2): … wenn du / *Überraschungen* / nicht magst. / Kalt: *schwarz*.
   Piktogramm: schwarze Tasse, Kaffeekanne mit rotem Verbotskreis, der wackelt
WENDUNG (Rahmen, Bild 2 → 3): Zu *spät*. / Es *passiert* schon.
   Piktogramm: Kanne kippt, Dampf, Tasse füllt sich von unten rot, Musik hält kurz an
ANTWORT (Rahmen, Bild 3 → 4): Warm: / voller *Rosen*. / Die *Zaubertasse* / von Herzbloom –
   Piktogramm: Rosen blühen auf der Tasse auf; das Herz schließt sich bei „Rosen“
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): auf Wunsch / mit *euren Namen*. / Und eurem *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Wem würdest *du* / Kaffee eingießen?
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (schwarze Tasse im Dunkeln): Kurz nach dem Hook, Lichtkante läuft um die Silhouette.
- Bild 2 (Kaffee wird eingegossen): Hook. Strahl, Dampf und Spritzer ab dem ersten Bild, Kamera nah dran.
- Bild 3 (Verwandlung): Lichtkante läuft von unten nach oben über die Tasse, Zeit hält kurz an.
- Bild 4 (Tasse voller Rosen): Hero-Shot, Lichtschweif über die Glasur.

TON
Dunkler, reduzierter Beat, Zischen und Tropfen im Takt, bei den Rosen öffnet sich ein warmer Akkord. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Fr, 08.01.2027 · Fotopuzzle

**Szene:** Puzzleteile schweben in Zeitlupe durch die Luft und setzen sich zu einem Pärchenfoto zusammen.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Fr, 08.01.2027 auf TikTok und als Instagram-Reel.
Produkt: Fotopuzzle
Content-Idee: Puzzleteile schweben in Zeitlupe durch die Luft und setzen sich zu einem Pärchenfoto zusammen.
Ziel: Kurz erschrecken, dann berühren: Das Zusammensetzen ist das Geschenk.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Schockierende Behauptung
- START, das allererste Bild: Bild 4 für 0,3 s, dann zerspringt das Foto in seine Teile (Bild 1). Glasklarer Knacks.
- Warum man es weiterschickt: Gefühl und Erinnerung: Man denkt an das eigene Lieblingsfoto.
- Schleife: Das fertige Puzzle zerspringt am Ende wieder: das erste Bild.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-01-08/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Dieses *Foto* / ist in *Teile* / zerbrochen.
   Das offene Herz öffnet sich bei „Teile“.
ERKLÄREN (Rahmen, Bild 1 → 2): *Absichtlich*. / Euer *schönster* / Moment.
   Piktogramm: Foto mit zwei Figuren zerfällt in Puzzleteile, rotes „?“
WENDUNG (Rahmen, Bild 2 → 3): In vielen / *kleinen* Teilen. / Eins *fehlt* noch …
   Piktogramm: Teile setzen sich im Takt zusammen, eine Lücke blinkt rot
ANTWORT (Rahmen, Bild 3 → 4): *Klick*. / Und am Ende / wieder *ganz*.
   Piktogramm: letztes Teil fällt in die Lücke, Musikstopp vor dem Klick; das Herz schließt sich bei „ganz“
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Das *Fotopuzzle* / von Herzbloom. / *Welches* Foto / wäre eures?
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (schwebende Teile): Hook. Das Foto zerspringt, die Teile fliegen auf die Kamera zu und bleiben in der Luft stehen.
- Bild 2 (zwei Teile vor dem Einrasten): Nahaufnahme, Klick auf den Schlag.
- Bild 3 (ein Teil fehlt): Spannung, die Lücke pulsiert, Kamera kriecht heran.
- Bild 4 (fertiges Puzzle): Licht läuft über das ganze Bild, warmer Schein.

TON
Zart und rhythmisch aus Klick-Geräuschen, vor dem letzten Teil Stille, dann ein warmer Akkord. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Mo, 11.01.2027 · Herztasse „Rosenstrauß“

**Szene:** Die Herztasse dreht sich auf einem Drehteller, zwei Namen schreiben sich wie von Geisterhand in Schreibschrift auf die Tasse.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Mo, 11.01.2027 auf TikTok und als Instagram-Reel.
Produkt: Herztasse „Rosenstrauß“
Content-Idee: Die Herztasse dreht sich auf einem Drehteller, zwei Namen schreiben sich wie von Geisterhand in Schreibschrift auf die Tasse.
Ziel: Die Personalisierung selbst ist der Star: Man will die eigenen Namen dort sehen.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Unmögliches, das man sieht
- START, das allererste Bild: Bild 2, ein Lichtpunkt schreibt schon den ersten Buchstaben auf die Tasse. Kratzen eines Füllers.
- Warum man es weiterschickt: Staunen und der Gedanke an die eigenen zwei Namen
- Schleife: Die Schrift löst sich am Ende in Lichtpunkte auf und beginnt von vorn.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-01-11/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Diese *Tasse* / schreibt sich / *selbst*.
   Das offene Herz öffnet sich bei „selbst“.
ERKLÄREN (Rahmen, Bild 1 → 2): Kein *Stift*. / Keine *Hand*. / Nur ein Name …
   Piktogramm: Stift und Hand werden rot durchgestrichen, Tasse mit leerer Fläche
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): *Zwei* Namen. / Ein *Herz*. / Und ein *Datum*.
   Piktogramm: Namen und Datum schreiben sich vor den Augen auf die Tasse, das ist die Hauptszene
ANTWORT (Rahmen, Bild 3 → 4): Bei *Herzbloom* / trägst du sie / einfach *ein* – / und wir *drucken* / sie für dich.
   Piktogramm: Handy mit Eingabefeld, Pfeil zur Tasse; das Herz schließt sich bei „einfach ein“
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Welche *zwei* / Namen / wären *deine*?
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (Tasse auf dem Drehteller): Zweite Einstellung, Tasse dreht sich zügig ins Licht.
- Bild 2 (leere Druckfläche nah): Hook. Der Lichtpunkt schreibt sofort, Funken folgen der Linie.
- Bild 3 (Vorderansicht mit Platz für Namen): Namen und Datum stehen vollständig, kurzer Halt zum Lesen.
- Bild 4 (Hero-Shot): Eine ruhige Umdrehung, Lichtschweif.

TON
Klavier und feiner Beat, jeder Buchstabe ein leiser Ton einer Melodie. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Do, 14.01.2027 · Herztasse „Rosenstrauß“

**Szene:** Milch spritzt in Zeitlupe als Krone um die Herztasse und formt kurz ein Herz.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Do, 14.01.2027 auf TikTok und als Instagram-Reel.
Produkt: Herztasse „Rosenstrauß“
Content-Idee: Milch spritzt in Zeitlupe als Krone um die Herztasse und formt kurz ein Herz.
Ziel: Ein Suchspiel, das man bis zum Ende und gern ein zweites Mal ansieht.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Suchauftrag, der zum zweiten Ansehen führt
- START, das allererste Bild: Bild 2, die Milchkrone explodiert schon um die Tasse. Satter Platsch in Zeitlupe.
- Warum man es weiterschickt: Man schickt es weiter mit „Hast du es gesehen?“
- Schleife: Die Tropfen fallen am Ende zurück in die glatte Milch, der nächste Spritzer startet.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-01-14/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): In dieser *Milch* / ist ein *Herz*. / Siehst du es?
   Das offene Herz öffnet sich bei „Herz“.
ERKLÄREN (Rahmen, Bild 1 → 2): Hier *nicht*. / Hier auch *nicht*.
   Piktogramm: Lupe wandert über Tropfen, zweimal rotes Kreuz
WENDUNG (Rahmen, Bild 2 → 3): Es ist nur / *einen* Moment da. / *Jetzt*.
   Piktogramm: Zeitlupe, Musik hält an
ANTWORT (Rahmen, Bild 3 → 4): *Weich* / wie dein / *Lieblingsmoment*.
   Piktogramm: Milch formt etwa 1 s lang ein deutliches Herz hinter der Tasse; das Herz schließt sich bei „Weich“
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): Die *Herztasse* / von Herzbloom – / mit *euren Namen*. / Und eurem *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Hast du's / *gesehen*?
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (glatte Milch): Nur kurz nach dem Hook, als Atempause vor dem nächsten Spritzer.
- Bild 2 (Milchkrone): Hook. Explosion ab dem ersten Bild, Zeitlupe auf den Schlag.
- Bild 3 (Milch formt ein Herz): Der Fund. Etwa 1 s klar zu sehen, Funkeln auf der Kante.
- Bild 4 (Hero-Shot danach): Letzte Tropfen, ruhige Tasse.

TON
Verspielt und spannend mit Tropfen im Takt, Stille vor „Jetzt“, dann weicher Einsatz. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## So, 17.01.2027 · Herztasse + Pärchen-Vorteil

**Szene:** Zwei Herztassen schweben aufeinander zu, die Henkel berühren sich und bilden ein Herz.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am So, 17.01.2027 auf TikTok und als Instagram-Reel.
Produkt: Herztasse + Pärchen-Vorteil
Content-Idee: Zwei Herztassen schweben aufeinander zu, die Henkel berühren sich und bilden ein Herz.
Ziel: Eine Mini-Liebesgeschichte zwischen zwei Tassen, die man verschickt, weil sie süß und lustig ist.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Humor mit Vermenschlichung
- START, das allererste Bild: Bild 1, die einzelne Tasse schwebt ins Bild und seufzt sichtbar (sinkt kurz ab). Trauriger Trompetenton.
- Warum man es weiterschickt: Lachen: Man schickt es dem Partner oder der Single-Freundin.
- Schleife: Die zwei Tassen drehen sich am Ende auseinander, eine bleibt allein im Bild.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-01-17/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Diese *Tasse* / ist *Single*.
   Das offene Herz öffnet sich bei „Single“.
ERKLÄREN (Rahmen, Bild 1 → 2): *Noch*. / Eine Tasse / ist *schön*. / Aber dann …
   Piktogramm: eine Tasse mit hängendem Herz, daneben leerer Platz, rotes „?“
WENDUNG (Rahmen, Bild 2 → 3): kommt *sie*. / Näher … / *näher* …
   Piktogramm: zweite Tasse rollt ins Bild, beide wackeln nervös
ANTWORT (Rahmen, Bild 3 → 4): *Zwei* / sind ein *Herz*.
   Piktogramm: die Henkel berühren sich und bilden ein Herz, Herzchen-Explosion; das Herz schließt sich bei „Herz“
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): Mit *Namen*. / Und eurem *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein, je eine Tasse pro Name
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Und ab zwei Tassen / sparst du automatisch / *zehn Prozent*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (eine Tasse allein): Hook. Sie schwebt herein, sinkt mit einem Seufzer ab, blickt sich um (leichte Drehung).
- Bild 2 (zwei Tassen schweben aufeinander zu): Beide zögern, dann immer schneller im Takt.
- Bild 3 (Henkel kurz vor der Berührung): Extreme Nähe, Musik hält an.
- Bild 4 (Henkel bilden ein Herz): Blitz, Herzchen, beide drehen sich gemeinsam.

TON
Komisch-trauriger Anfang, dann verliebter Beat, vor der Berührung Stille, danach voller Einsatz. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Mi, 20.01.2027 · Zaubertasse „Rosenstrauß“

**Szene:** Eine schwarze Tasse vor einer beschlagenen Glasscheibe. Ein Finger malt ein Herz, im selben Moment erscheint der Rosenstrauß.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Mi, 20.01.2027 auf TikTok und als Instagram-Reel.
Produkt: Zaubertasse „Rosenstrauß“
Content-Idee: Eine schwarze Tasse vor einer beschlagenen Glasscheibe. Ein Finger malt ein Herz, im selben Moment erscheint der Rosenstrauß.
Ziel: Eine heimliche Liebesbotschaft, die zweimal erscheint: auf dem Glas und auf der Tasse.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Rätselhafte Nachricht
- START, das allererste Bild: Bild 2, ein Finger malt schon quietschend auf die beschlagene Scheibe.
- Warum man es weiterschickt: Romantisches Staunen
- Schleife: Die Scheibe beschlägt am Ende neu, der Finger setzt wieder an.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-01-20/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Diese *Nachricht* / verschwindet / *gleich*.
   Das offene Herz öffnet sich bei „Nachricht“.
ERKLÄREN (Rahmen, Bild 1 → 2): Ein *Finger*. / Eine kalte *Scheibe*. / Ein *Herz*.
   Piktogramm: Fensterscheibe, Linie zeichnet ein Herz, Tropfen laufen herunter
WENDUNG (Rahmen, Bild 2 → 3): Aber schau / auf die *Tasse* / davor.
   Piktogramm: Pfeil auf die schwarze Tasse, rotes „!“
ANTWORT (Rahmen, Bild 3 → 4): Manche *Botschaften* / sieht man erst, / wenn es *warm* wird.
   Piktogramm: Tasse mit Dampf, Rosen blühen auf; das Herz schließt sich bei „warm“
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): Mit *euren* / *Namen*. / Und eurem / *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Die *Zaubertasse* / von *Herzbloom*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (Tasse vor beschlagener Scheibe): Kurzer Überblick nach dem Hook, Atem lässt das Glas beschlagen.
- Bild 2 (Finger malt ein Herz): Hook. Bewegung und Quietschen ab dem ersten Bild.
- Bild 3 (Verwandlung): Rosen erscheinen im selben Bogen, in dem das Herz gemalt wurde.
- Bild 4 (Hero-Shot): Licht bricht durch das Herz auf dem Glas und trifft die Tasse.

TON
Intim und leise mit Regen und Klavier, bei der Verwandlung ein warmer Streicher-Einsatz. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Sa, 23.01.2027 · Fotopuzzle

**Szene:** Eine Puzzleschachtel öffnet sich mit einem Lichtblitz, die Teile fließen heraus wie ein Wasserfall.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Sa, 23.01.2027 auf TikTok und als Instagram-Reel.
Produkt: Fotopuzzle
Content-Idee: Eine Puzzleschachtel öffnet sich mit einem Lichtblitz, die Teile fließen heraus wie ein Wasserfall.
Ziel: Neugier, die man kaum aushält, und eine Explosion als Belohnung.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Verbot, das sofort gebrochen wird
- START, das allererste Bild: Bild 1, die Box rüttelt schon heftig, Licht blitzt aus den Ritzen. Rumpeln.
- Warum man es weiterschickt: Überraschung und Freude
- Schleife: Der Deckel klappt am Ende zu, die Box beginnt wieder zu rütteln.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-01-23/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Diese *Box* / auf keinen Fall / *öffnen*.
   Das offene Herz öffnet sich bei „öffnen“.
ERKLÄREN (Rahmen, Bild 1 → 2): Sie *wackelt*. / Sie *leuchtet*. / Was ist da *drin*?
   Piktogramm: Box zittert, Lichtstrahlen, rotes „?“
WENDUNG (Rahmen, Bild 2 → 3): Okay. / *Einmal* gucken. / *Ups*.
   Piktogramm: Deckel hebt sich, Augen im Spalt, dann explodiert die Box, vorher ein Schlag Stille
ANTWORT (Rahmen, Bild 3 → 4): In *jedem* Teil / steckt ein Stück / von *euch*.
   Piktogramm: Puzzleteile regnen und fügen sich zum Foto; das Herz schließt sich bei „euch“
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Das *Fotopuzzle* / von Herzbloom – / mit deinem / *Lieblingsfoto*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (geschlossene Box mit Licht): Hook. Sie rüttelt und springt fast vom Tisch.
- Bild 2 (Box platzt auf): Lichtblitz auf den Schlag, erste Teile fliegen in die Kamera.
- Bild 3 (Teile strömen heraus): Wasserfall aus Teilen, Kamera fliegt hindurch.
- Bild 4 (fertiges Puzzle): Teile rasten nacheinander ein, warmer Schein.

TON
Schelmisch mit Pizzicato und Rumpeln, Stille vor „Ups“, dann ein Schwall aus Klicks und Glocken. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Di, 26.01.2027 · Herztasse „Rosenstrauß“

**Szene:** Die Herztasse sinkt langsam durch rosa Wolken und landet sanft auf einer Wolke.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Di, 26.01.2027 auf TikTok und als Instagram-Reel.
Produkt: Herztasse „Rosenstrauß“
Content-Idee: Die Herztasse sinkt langsam durch rosa Wolken und landet sanft auf einer Wolke.
Ziel: Kurzer Nervenkitzel, dann das weichste Ende der Welt.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Gefahr, die sich auflöst
- START, das allererste Bild: Bild 2, die Tasse stürzt schon durch die Wolken, starker Fahrtwind.
- Warum man es weiterschickt: Erst Schreck, dann Wärme
- Schleife: Die Wolke gibt am Ende nach, die Tasse fällt wieder.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-01-26/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Gleich / *zerbricht* sie. / Oder?
   Das offene Herz öffnet sich bei „Oder“.
ERKLÄREN (Rahmen, Bild 1 → 2): Sie *fällt*. / Und fällt. / Und *fällt*.
   Piktogramm: Tasse stürzt an gezeichneten Wolken vorbei, Höhenmesser läuft herunter
WENDUNG (Rahmen, Bild 2 → 3): *Drei*. / *Zwei*. / *Eins*. / …
   Piktogramm: große Zahlen, Boden kommt näher, komplette Stille
ANTWORT (Rahmen, Bild 3 → 4): *Puff*. / Ein Geschenk / wie ein Tag / auf *Wolke sieben*.
   Piktogramm: Tasse landet weich auf einer Wolke und federt; das Herz schließt sich bei „Wolke sieben“
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): Mit *euren* / *Namen*. / Und eurem / *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Die *Herztasse* / von *Herzbloom*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (Tasse hoch über den Wolken): Nur ein Wimpernschlag, um die Höhe zu zeigen.
- Bild 2 (Tasse sinkt durch Wolken): Hook. Schneller Sturz mit Windstreifen, die Kamera fällt mit.
- Bild 3 (Landung): Zeitlupe, die Wolke drückt sich ein und federt zurück.
- Bild 4 (Tasse ruht auf Wolken): Ruhe, warmes Licht, kleine Herzen steigen auf.

TON
Windrauschen und schneller Puls, völlige Stille vor der Landung, dann ein wattig weicher Akkord. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Fr, 29.01.2027 · Herztasse + Zaubertasse

**Szene:** Goldener Staub wirbelt durch die Dunkelheit und formt die beiden Tassen nebeneinander.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Fr, 29.01.2027 auf TikTok und als Instagram-Reel.
Produkt: Herztasse + Zaubertasse
Content-Idee: Goldener Staub wirbelt durch die Dunkelheit und formt die beiden Tassen nebeneinander.
Ziel: Ein edler Zaubertrick, der zeigt: Die beiden gehören zusammen.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Verwandlung aus dem Nichts
- START, das allererste Bild: Bild 1, ein Schwall Goldstaub explodiert auf die Kamera zu. Tiefer Windstoß.
- Warum man es weiterschickt: Staunen, für Paare gemacht
- Schleife: Die Tassen zerfallen am Ende wieder zu Goldstaub.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-01-29/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Das ist / nur *Staub*. / *Noch*.
   Das offene Herz öffnet sich bei „Noch“.
ERKLÄREN (Rahmen, Bild 1 → 2): Er *wirbelt*. / Er sucht / eine *Form*.
   Piktogramm: Goldpunkte bilden kurz ein „?“
WENDUNG (Rahmen, Bild 2 → 3): Da: / ein *Henkel*. / Und *noch* einer.
   Piktogramm: Punkte zeichnen erst den Herz-Henkel, dann den zweiten Henkel
ANTWORT (Rahmen, Bild 3 → 4): *Zwei* Tassen, / ein *Paar*.
   Piktogramm: Herztasse und schwarze Tasse nebeneinander, Blitz; das Herz schließt sich bei „Paar“
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): Mit *euren* / *Namen*. / Und eurem / *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein, auf der Herztasse
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Nur noch bis zum / *achten Februar* / bestellen – / und ab zwei Tassen / *zehn Prozent* sparen.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (Goldstaub im Dunkeln): Hook. Explosion auf die Kamera zu, dann Wirbel.
- Bild 2 (Herztasse formt sich): Der Staub zeichnet zuerst den Herz-Henkel.
- Bild 3 (beide fast fertig): Letzte Körner fliegen an ihren Platz, Musik hält an.
- Bild 4 (beide Tassen im Goldstaub): Blitz, klare Tassen, langsame Drehung.

TON
Orchestral und kurz, Wirbel aus feinen Glöckchen, Stille vor der Form, dann großer Einsatz. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Mo, 01.02.2027 · Zaubertasse „Rosenstrauß“

**Szene:** Kerzenflammen leuchten rund um die schwarze Tasse auf, ihre Wärme lässt den Rosenstrauß erscheinen.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Mo, 01.02.2027 auf TikTok und als Instagram-Reel.
Produkt: Zaubertasse „Rosenstrauß“
Content-Idee: Kerzenflammen leuchten rund um die schwarze Tasse auf, ihre Wärme lässt den Rosenstrauß erscheinen.
Ziel: Eine Regel, deren Ende man sehen will: Was erscheint bei der letzten Kerze?

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Spielregel, die man verfolgt
- START, das allererste Bild: Bild 1, ein Streichholz flammt groß auf und zündet die nächste Kerze an. Zischen.
- Warum man es weiterschickt: Romantik und Staunen
- Schleife: Alle Kerzen gehen am Ende mit einem Hauch aus, das Streichholz flammt neu auf.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-02-01/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Mit jeder *Kerze* / verschwindet / etwas *Schwarz*.
   Das offene Herz öffnet sich bei „Schwarz“.
ERKLÄREN (Rahmen, Bild 1 → 2): *Eine*. / *Noch* eine. / Und *noch* eine.
   Piktogramm: Kerzen gehen im Takt an, die schwarze Tasse füllt sich stückweise rot
WENDUNG (Rahmen, Bild 2 → 3): Jetzt die / *letzte* …
   Piktogramm: letzter Docht, Musik hält an
ANTWORT (Rahmen, Bild 3 → 4): Ein bisschen / *Wärme* – / und alles / wird *sichtbar*.
   Piktogramm: Rosen blühen auf der Tasse auf; das Herz schließt sich bei „sichtbar“
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): Mit *euren* / *Namen*. / Und eurem / *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Die *Zaubertasse* / von Herzbloom. / Bestell bis zum / *achten Februar*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (nur die erste Kerze brennt): Hook. Streichholz flammt nah an der Kamera auf.
- Bild 2 (Kerzenring): Die Kerzen springen im Takt an, die Kamera kreist.
- Bild 3 (Verwandlung): Warmes Licht wandert über die Tasse, die Rosen erscheinen.
- Bild 4 (Tasse im Kerzenschein): Hero-Shot, Flammen flackern im Bokeh.

TON
Jede Kerze ein höherer Ton, Stille vor der letzten, dann ein voller warmer Akkord. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Do, 04.02.2027 · Herztasse „Rosenstrauß“

**Szene:** Rosenblätter regnen in Zeitlupe herab, aus ihnen steigt die Herztasse auf und dreht sich im Licht.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Do, 04.02.2027 auf TikTok und als Instagram-Reel.
Produkt: Herztasse „Rosenstrauß“
Content-Idee: Rosenblätter regnen in Zeitlupe herab, aus ihnen steigt die Herztasse auf und dreht sich im Licht.
Ziel: Kleines Rätsel mit großer romantischer Auflösung vor Valentinstag.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Verborgenes, das sich bewegt
- START, das allererste Bild: Bild 2, die Rosenblätter beben schon, etwas drückt von unten. Dumpfes Pochen.
- Warum man es weiterschickt: Romantik: „So eins will ich.“
- Schleife: Neue Rosenblätter decken die Tasse am Ende zu, der Haufen bebt wieder.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-02-04/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Unter diesen *Rosen* / bewegt sich / *etwas*.
   Das offene Herz öffnet sich bei „etwas“.
ERKLÄREN (Rahmen, Bild 1 → 2): Da! / Schon *wieder*. / Was *ist* das?
   Piktogramm: Blätterhaufen hüpft im Takt, rotes „?“
WENDUNG (Rahmen, Bild 2 → 3): Ein *Herzhenkel*, / ein *Rosenstrauß*,
   Piktogramm: erst taucht der rote Henkel auf, dann der Strauß, Musik steigt
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): *eure Namen*. / Und euer *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein
ANTWORT (Rahmen, Bild 3 → 4): Die *Herztasse* / von *Herzbloom*.
   Piktogramm: Tasse schießt aus den Blättern, Blätterregen; das Herz schließt sich bei „Herztasse“
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Bestell bis zum / *achten Februar*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (fallende Rosenblätter): Kurze Zwischenschnitte, Blätter fliegen nah an der Kamera vorbei.
- Bild 2 (Tasse taucht aus den Blättern auf): Hook. Zuerst nur der bebende Blätterhaufen, die Tasse kaum zu sehen.
- Bild 3 (Tasse steigt auf): Sie schießt nach oben, Blätter wirbeln in einer Spirale.
- Bild 4 (Hero-Shot): Zeitlupe, letzte Blätter fallen, Lichtschweif.

TON
Pochender Puls unter Streichern, der dichter wird, beim Auftauchen ein großer Einsatz. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## So, 07.02.2027 · Geschenkgutschein

**Szene:** Ein blushrosa Umschlag schwebt in der Luft, öffnet sich, Rosenblätter und ein Gutschein fliegen heraus.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am So, 07.02.2027 auf TikTok und als Instagram-Reel.
Produkt: Geschenkgutschein
Content-Idee: Ein blushrosa Umschlag schwebt in der Luft, öffnet sich, Rosenblätter und ein Gutschein fliegen heraus.
Ziel: Freundlich ertappen und sofort erlösen, ohne Druck.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Ertappt: Problem ansprechen
- START, das allererste Bild: Bild 2, der Umschlag reißt schon auf, Rosenblätter schießen heraus. Papier-Ratsch.
- Warum man es weiterschickt: Man schickt es dem, der es immer vergisst.
- Schleife: Der Umschlag schließt sich am Ende und fliegt erneut heran.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-02-07/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Valentinstag / in *7 Tagen*. / Und *du*?
   Das offene Herz öffnet sich bei „du“.
ERKLÄREN (Rahmen, Bild 1 → 2): Noch *kein* / Geschenk? / Morgen ist / *Bestellschluss*.
   Piktogramm: Kalender 14.02. eingekreist, Figur mit rotem „!“
WENDUNG (Rahmen, Bild 2 → 3): Und wer sich / nicht *entscheiden* / kann?
   Piktogramm: Tasse, Puzzle und Umschlag drehen sich, rotes „?“, Musik hält an
ANTWORT (Rahmen, Bild 3 → 4): Der / *Herzbloom-Gutschein* / kommt *sofort* / per *Mail*.
   Piktogramm: Umschlag fliegt ins Handy, „Pling“; das Herz schließt sich bei „sofort“
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): *Durchatmen*. / Du schaffst das.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (Umschlag schwebt): Kurze Ruhe nach dem Hook, Schein von innen.
- Bild 2 (Umschlag öffnet sich): Hook. Er reißt auf, Blätter fliegen in die Kamera.
- Bild 3 (Gutschein kommt heraus): Die Karte dreht sich ins Licht.
- Bild 4 (Gutschein und Umschlag): Hero-Shot, kurzer Funkel-Lauf über die Kante.

TON
Leicht nervöses Ticken mit Humor, bei „sofort“ ein erlösendes Pling und fröhlicher Beat. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Mi, 10.02.2027 · Herztasse + Gutschein

**Szene:** Uhrzeiger kreisen um die Herztasse und bleiben stehen – dann gleitet ein Gutschein-Umschlag ins Bild.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Mi, 10.02.2027 auf TikTok und als Instagram-Reel.
Produkt: Herztasse + Gutschein
Content-Idee: Uhrzeiger kreisen um die Herztasse und bleiben stehen – dann gleitet ein Gutschein-Umschlag ins Bild.
Ziel: Mit einem Augenzwinkern aus der Patsche helfen.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Humor: gemeinsames Geheimnis
- START, das allererste Bild: Bild 2, die Uhrzeiger rasen schon im Zeitraffer an der Tasse vorbei. Hektisches Ticken.
- Warum man es weiterschickt: Lachen: Man schickt es dem Vergesslichen.
- Schleife: Die Zeiger springen am Ende wieder an und rasen los.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-02-10/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Geschenk / *vergessen*? / Wir verraten / *nichts*.
   Das offene Herz öffnet sich bei „vergessen“.
ERKLÄREN (Rahmen, Bild 1 → 2): Noch *4* Tage. / Die Uhr / *läuft*.
   Piktogramm: Uhr mit rotem Zeiger, Figur schaut ertappt
WENDUNG (Rahmen, Bild 2 → 3): Bestellschluss / *verpasst*? / *Stopp*.
   Piktogramm: Zeiger frieren ein, komplette Stille
ANTWORT (Rahmen, Bild 3 → 4): Kein *Problem*: / Der Herzbloom-Gutschein / kommt *sofort* / per *Mail*.
   Piktogramm: Umschlag gleitet ins Bild, Handy macht „Pling“; das Herz schließt sich bei „Kein Problem“
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): Die Tasse dann mit / *euren Namen* / und *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): Unser / *Geheimnis*.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (Tasse in der Uhr): Überblick, die Tasse ist die ruhige Mitte im Chaos.
- Bild 2 (Zeiger ziehen vorbei): Hook. Zeitraffer ab dem ersten Bild, Bewegungsunschärfe an den Zeigern.
- Bild 3 (Umschlag gleitet heran): Zeit steht still, nur der Umschlag bewegt sich.
- Bild 4 (Tasse mit Umschlag): Hero-Shot, Zeiger laufen ganz entspannt weiter.

TON
Schnelles Ticken wird zum Beat, bei „Stopp“ totale Stille, danach entspannt und fröhlich. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```

## Sa, 13.02.2027 · Alle 3 + Gutschein

**Szene:** Finale vor Valentinstag: Herztasse, Zaubertasse, Fotopuzzle und Gutschein erscheinen nacheinander in einem Lichtkegel.

```text
Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!

WORUM ES GEHT
Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am Sa, 13.02.2027 auf TikTok und als Instagram-Reel.
Produkt: Alle 3 + Gutschein
Content-Idee: Finale vor Valentinstag: Herztasse, Zaubertasse, Fotopuzzle und Gutschein erscheinen nacheinander in einem Lichtkegel.
Ziel: Der letzte Rettungsanker vor Valentinstag, mit Lächeln statt Druck.

HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)
- Hook-Art: Dringlichkeit mit Humor
- START, das allererste Bild: Bild 4 für 0,3 s hell, dann Licht aus, eine Sirene als rote Lichtspur huscht vorbei. Kurzer Alarmton.
- Warum man es weiterschickt: Man schickt es allen, die morgen noch nichts haben.
- Schleife: Das Licht geht am Ende aus, der Alarm vom Anfang setzt ein.
- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, keine Begrüßung. Es muss auch als Standbild neugierig machen.
- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. Alle drei erzählen dasselbe.
- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.
- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.
- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.
- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.
- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.
- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.
- Kein Wasserzeichen einer anderen App.

SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)
Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).
1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.
2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.
3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung (neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.
4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.
5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.
Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.

MATERIAL
Die 4 Bilder liegen im Ordner bilder/2027-02-13/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.

STIL
Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten und gezieltes Licht.
Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.

DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)
HOOK (Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE): Morgen ist / *Valentinstag*. / Kein *Geschenk*?
   Das offene Herz öffnet sich bei „Geschenk“.
ERKLÄREN (Rahmen, Bild 1 → 2): Keine *Panik*. / *Herztasse*, / *Zaubertasse*, / *Fotopuzzle* –
   Piktogramm: Figur rennt im Kreis und bleibt stehen, dann die drei Silhouetten nacheinander
WENDUNG (Rahmen, Bild 2 → 3): und für alle / *Last-Minute-Herzen*
   Piktogramm: Uhr kurz vor zwölf, Musik hält an
ANTWORT (Rahmen, Bild 3 → 4): der *Gutschein*.
   Piktogramm: Umschlag landet mit „Pling“ im Handy; das Herz schließt sich bei „Gutschein“
PERSONALISIEREN (Rahmen, eigene Szene, etwa 2–3 s): Tassen mit / *euren Namen* / und *Datum*.
   Piktogramm: Eingabekarte und Tasse nebeneinander, Namen und Datum tippen sich ein, auf der Herztasse
SCHLUSS (Vollbild, Bild 4, die letzten 3–4 s): *Herzbloom*. / Geschenke, / die von *Herzen* / kommen.
Schlusskarte: Folgen-Karte mit dem Herzbloom-Profilbild, kurzer Aufruf „Jetzt bei Herzbloom“, kleine Zeile „Ab 2 Tassen 10 % sparen“.

PERSONALISIERUNG (Pflicht in jedem Tassen-Video)
Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.
- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. Zum Abschluss ein kleines Funkeln.
- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). Keine echten Kundendaten.
- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: „Mit *euren* / *Namen*. / Und eurem / *Datum*.“
- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in docs/videos/2026-12-21-herztasse-showreel.mp4.
- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.
- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. Rosenstrauß und Tassenform bleiben unverändert.

LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)
Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“
- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.
- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).

IM BILD (was im Rahmen passiert)
- Bild 1 (Licht auf der Herztasse): Hook. Alarm-Lichtspur, dann klackt der Kegel an.
- Bild 2 (Herztasse und Zaubertasse): Der Kegel wird mit einem Klack breiter.
- Bild 3 (dazu das Fotopuzzle): Nächster Klack, schnelle Fahrt entlang der Produkte.
- Bild 4 (alle mit Gutschein): Der Gutschein bekommt als Einziger einen goldenen Schein.

TON
Alarm wird zum treibenden Beat, vor dem Gutschein Stille, dann ein warmes Finale. Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt (leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.

TECHNIK UND REGELN
- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.
- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.
- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.
- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.
- Keine kostenpflichtigen Dienste.

BEVOR DU FERTIG BIST
Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild ohne Bruch ins erste übergeht.
Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den Untertitel, Produkt klar zu sehen, Personalisierung mit Namen und Datum gut lesbar, Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video.
```
