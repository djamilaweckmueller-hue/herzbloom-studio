#!/usr/bin/env python3
"""Legt für jeden Tag einen Bilder-Ordner mit dem ChatGPT-Prompt an.

  python3 automation/bild_ordner.py tage.json
  python3 automation/bild_ordner.py --video-prompts automation/apple-2027.json > bilder/apple-style-2027-video-prompts.md
      Nur die Video-Prompts zum Lesen, ohne Ordner anzulegen.

tage.json ist eine Liste von Tagen aus dem Content-Plan, je Tag 4 Clips:
  [{"datum": "2026-12-22", "format": "...", "produkt": "...", "idee": "...", "sprecher": "...",
    "clips": [{"prompt": "...", "ref": ["herztasse"]}, ... 4 Stück],
    "regie": {"ziel": "...", "szenen": ["Bild 1 (...): ...", ... 4 Stück], "musik": "..."}}, ...]

Apple-Style-Tage: Statt "prompt" steht im Clip "apple" (Titel, Szene, Licht, Hintergrund, Kamera).
Daraus baut automation/apple_style.py den ausführlichen Prompt. Das gilt für jeden Apple-Style-Tag.

Für jeden Tag entsteht bilder/<datum>/README.md mit 4 Prompts zum Kopieren
und ganz unten dem Prompt für Claude Code, der aus den 4 Bildern das Video macht.
Die Inhaberin erzeugt die 4 Bilder in der ChatGPT-App und lädt sie in denselben Ordner hoch.
Bilder, die schon im Ordner liegen, werden nie angefasst.
"""
import datetime as dt
import json
import pathlib
import re
import sys

import apple_style

ROOT = pathlib.Path(__file__).resolve().parent.parent
BILDER = ROOT / "bilder"
BILD_ENDUNGEN = {".png", ".jpg", ".jpeg", ".webp"}
WOCHENTAG = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]

# Erster Auftritt jeder Figur: dieses Bild dient später als Vorlage, damit sie gleich aussieht.
FIGUREN = {
    "Bloomy": ("Bloomy", "2026-12-22", "Keep Bloomy exactly as in the earlier image of him."),
    "Lina": ("Lina und Ben", "2026-12-26", "Keep Lina and Ben exactly as in the earlier image of them."),
}


def datum_de(iso):
    d = dt.date.fromisoformat(iso)
    return f"{WOCHENTAG[d.weekday()]}, {d.strftime('%d.%m.%Y')}"


def bilder_in(ordner):
    return sorted(p.name for p in ordner.glob("*") if p.suffix.lower() in BILD_ENDUNGEN)


REFERENZ = {
    "herztasse": "Produktfoto der **Herztasse** (weiße Tasse mit Herzhenkel und Rosenstrauß)",
    "zaubertasse_schwarz": "Produktfoto der **Zaubertasse kalt** (ganz schwarz, Motiv noch unsichtbar)",
    "zaubertasse_warm": "Produktfoto der **Zaubertasse warm** (Rosenstrauß sichtbar)",
    "fotopuzzle": "Produktfoto vom **Fotopuzzle**",
}


def figuren_tipps(tag):
    tipps = []
    text = " ".join(c["prompt"] for c in tag["clips"])
    for schluessel, (name, erstes, satz) in FIGUREN.items():
        if schluessel not in text:
            continue
        verb = "aussehen" if " und " in name else "aussieht"
        if tag["datum"] == erstes:
            tipps.append(f"Hier tritt {name} zum ersten Mal auf. Mach alle Bilder mit {name} im selben ChatGPT-Chat, "
                         f"auch an den späteren Tagen, damit {name} immer gleich {verb}.")
        elif tag["datum"] > erstes:
            tipps.append(f"Damit {name} gleich {verb}: Mach die Bilder im selben ChatGPT-Chat wie die ersten Bilder "
                         f"von {name} ([{erstes}](../{erstes}/)) und schreib unter jeden Prompt mit {name}: `{satz}` "
                         f"Ist das ein neuer Chat, lade ein Bild aus dem Ordner {erstes} dazu hoch.")
    return tipps


# Dieser Teil steht auf Wunsch der Inhaberin immer wörtlich am Anfang (22.12.2026). Nicht ändern.
FESTER_TEIL = ("Erstelle ein dynamisches 15-20 Sekunden-Motion-Graphics-Video, das zeigt, was für ein unglaublicher "
               "Motion-Designer du bist – so, als wäre es dein Showreel für deine Bewerbung für einen shop. Gib alles!")

# Tonfall je Format. Der Aufbau ist seit dem 23.12.2026 für alle Formate gleich: das Herzbloom-Schema.
STIL = {
    "Apple-Style": "Apple-Style: edel, das Produkt ist der Star. Starker, bewegter Hook, danach ruhiger Takt (etwa 100 BPM, eine Einblendung "
                   "pro Schlag), viel Luft, wenige und perfekt gezeichnete Piktogramme, im Rahmen langsame Kamerafahrten "
                   "und gezieltes Licht.",
    "Teddy-Serie": "Teddy-Serie mit Bloomy: verspielt, warm, kuschelig. Bloomy als Teddy-Piktogramm, federnde Bewegungen, "
                   "Herzchen, kleine Überraschungen, etwa 120 BPM.",
    "KI-Avatar-Serie": "KI-Avatar-Serie: ein Mini-Film mit Anfang, Wendung und Gefühl. Lina und Ben als Strichfiguren wie im "
                       "Referenzvideo, mit Sprechblasen, Fragezeichen und Herzen, etwa 110 BPM.",
}
PHASEN = {
    "HOOK": "Vollbild, etwa 0–2,5 s, Start siehe HOOK UND REICHWEITE",
    "ERKLÄREN": "Rahmen, Bild 1 → 2",
    "WENDUNG": "Rahmen, Bild 2 → 3",
    "ANTWORT": "Rahmen, Bild 3 → 4",
    "PERSONALISIEREN": "Rahmen, eigene Szene, etwa 2–3 s",
    "NEUE FRAGE": "Rahmen, Bild 4",
    "SCHLUSS": "Vollbild, Bild 4, die letzten 3–4 s",
}
SCHEMA = [
    "SCHEMA (gilt für jedes Herzbloom-Video, nach dem Referenzvideo der Inhaberin)",
    "Baue das Video mit renderer/lib/schema.js. Muster: renderer/videos/schema-muster/ (Code, Ton, Zeitplan).",
    "1. HOOK im Vollbild (höchstens 2,5 s): Das stärkste Bild füllt den Bildschirm und bewegt sich ab dem ersten Bild, darüber "
    "große weiße Untertitel. Eine konkrete Frage oder Behauptung, die neugierig macht. Dabei zeichnet sich ein rotes, offenes Herz: Die Frage ist offen.",
    "2. ERKLÄR-LAYOUT: Das Bild schrumpft in einen abgerundeten Rahmen oben, das offene Herz wandert in seine Ecke. "
    "Darunter große Untertitel auf Creme, darunter schwarze Piktogramme auf einer gezeichneten Bodenlinie mit kleiner "
    "grauer Beschriftung. Im Rahmen wechseln die Bilder mit der Geschichte, mit Kamerafahrt, harten Schnitten und Effekten.",
    "3. OFFENE FRAGEN: Jeder Satz macht neugierig auf den nächsten. Alle 2 bis 3 Sekunden gibt es eine kleine Belohnung "
    "(neues Bild, Bewegung, Pointe). Die große Auflösung kommt etwa nach der Hälfte bis zwei Dritteln.",
    "4. ANTWORT: Das offene Herz fliegt herbei und schließt sich, mit Herzchen-Explosion und Klang.",
    "5. SCHLUSS im Vollbild: Bild 4 groß, Aufruf in Untertiteln, die Folgen-Karte von Herzbloom fällt herein und wird angetippt.",
    "Untertitel: 1 bis 3 Wörter pro Einblendung, ein Schlüsselwort in Weinrot, neue Einblendung auf dem Schlag der Musik.",
]


# Aus der Recherche vom 25.12.2026 (automation/VIRAL-RECHERCHE.md). Gilt für jedes Video.
def viral_block(tag):
    v = tag.get("viral", {})
    z = ["HOOK UND REICHWEITE (wichtigster Teil, die ersten 3 Sekunden entscheiden)"]
    if v:
        z += [f"- Hook-Art: {v['hook_typ']}",
              f"- START, das allererste Bild: {v['erstes_bild']}",
              f"- Warum man es weiterschickt: {v['weiterschicken']}",
              f"- Schleife: {v['loop']}"]
    else:
        z += ["- START: Beginne mit dem stärksten Moment aus den 4 Bildern, mitten in der Bewegung.",
              "- Schleife: Das letzte Bild geht ohne Bruch in das erste über."]
    z += ["- Bild 0 ist scharf, hell genug und schon in Bewegung: keine Einblendung, kein Weißblitz, keine Unschärfe, kein Logo, "
          "keine Begrüßung. Es muss auch als Standbild neugierig machen.",
          "- Der Hook wirkt dreifach gleichzeitig: Bewegung im Bild, Text und ein auffälliges Geräusch auf Bild 0. "
          "Alle drei erzählen dasselbe.",
          "- Die erste Einblendung steht ab Bild 0 lesbar da. Spätestens nach 2,5 s ist der ganze Hook-Satz gelesen, auch ohne Ton.",
          "- Etwa alle 1 bis 2 s ändert sich sichtbar etwas: Schnitt, Zoom, neues Piktogramm oder Effekt. "
          "Kein Standbild länger als 1,5 s, außer zum Lesen der Namen.",
          "- Kurz vor der Auflösung ein Moment Stille (0,3 bis 0,5 s), dann Bild, Ton und Text auf denselben Schlag.",
          "- Halte, was der Hook verspricht: Die Auflösung muss klar zu sehen sein. Keine erfundenen Geschichten, Zahlen oder Kundenstimmen.",
          "- Länge: lieber 15 bis 17 s als 20 s. Streiche Leerlauf, nicht die Lesezeit.",
          "- Schleife im Ton: Nach dem Schlussakkord führt ein kurzer Auftakt zurück zum ersten Geräusch. "
          "Die Folgen-Karte ist vorher vollständig zu sehen und verschwindet in den letzten 0,3 s.",
          "- Kein Wasserzeichen einer anderen App."]
    return z


# Steht auf Wunsch der Inhaberin (25.12.2026) immer im Prompt, sobald eine Tasse vorkommt. Nicht weglassen.
PERSONALISIERUNG = [
    "PERSONALISIERUNG (Pflicht in jedem Tassen-Video)",
    "Zeig sichtbar, dass man die Tasse personalisieren kann: mit eigenen Namen und einem Datum. Eigene kleine Szene, "
    "etwa 2 bis 3 Sekunden, an der Stelle PERSONALISIEREN im Drehbuch (sonst direkt nach der ANTWORT). Das Video bleibt insgesamt bei 15 bis 20 Sekunden.",
    "- Ablauf: Erst steht dort „Name + Name“ und „Datum“. Dann tippen sich Beispielnamen und ein Datum Buchstabe für "
    "Buchstabe ein, mit blinkendem Cursor und leisem Tippgeräusch, und erscheinen gleichzeitig auf der Tasse. "
    "Zum Abschluss ein kleines Funkeln.",
    "- Beispiel: „Mia + Ben“ und „12.05.2023“. Kommen im Video Figuren vor, nimm ihre Namen (z. B. „Lina + Ben“, „Bloomy + Du“). "
    "Keine echten Kundendaten.",
    "- Untertitel dazu stehen im Drehbuch unter PERSONALISIEREN. Fehlt die Zeile dort, nimm: "
    "„Mit *euren* / *Namen*. / Und eurem / *Datum*.“",
    "- Herztasse: 3D-Tasse mit drawMug und updateTex aus renderer/lib/herzbloom.js, sie dreht sich zur Seite mit den Namen. "
    "Vorbild ist die Tipp-Szene in renderer/web/main.js (mugText, cardUI), fertig zu sehen in "
    "docs/videos/2026-12-21-herztasse-showreel.mp4.",
    "- Zaubertasse: Dafür gibt es kein 3D-Modell. Zeig die Eingabekarte und eine gezeichnete schwarze Tasse, auf der Namen und "
    "Datum mit der Wärme erscheinen. Nimm nicht die Herztasse als Ersatz.",
    "- Die Namen müssen auf dem Handy gut lesbar sein und mindestens 1 Sekunde fertig stehen bleiben. "
    "Rosenstrauß und Tassenform bleiben unverändert.",
]


# Steht auf Wunsch der Inhaberin (26.12.2026) in jedem Prompt, für jedes TikTok und jedes Reel. Nicht weglassen.
ANMELDUNG = [
    "LINK UND E-MAIL-ANMELDUNG (Pflicht in jedem Video)",
    "Weise im SCHLUSS auf den Link in der Bio und die E-Mail-Anmeldung hin, als letzte Untertitel im Vollbild, "
    "zusätzlich zum Drehbuch: „Trag dich mit / deiner *E-Mail* ein. / Link in der *Bio*.“",
    "- „Link in der Bio“ steht mindestens 1 Sekunde gut lesbar da, ohne die Folgen-Karte oder andere Zeilen zu überdecken. "
    "Das Video bleibt bei höchstens 20 Sekunden: Kürze dafür andere Stellen im Schluss.",
    "- Keine Adresse ins Video schreiben und nichts versprechen (kein Rabatt, kein Geschenk für die Anmeldung).",
]


def claude_prompt(tag):
    """Fertiger Prompt für Claude Code: fester Teil + Schema + Inhalt des Tages."""
    d = tag["datum"]
    regie = tag.get("regie", {})
    tasse = any("tasse" in r for c in tag["clips"] for r in c["ref"])
    szenen = regie.get("szenen") or [f"Bild {n}: Szene aus Bild {n}, passend zur Idee." for n in range(1, 5)]
    schluss = ["Folgen-Karte mit dem Herzbloom-Profilbild"]
    schluss.append("Zeile „Shop-Eröffnung · 01.01.2027“" if d < "2027-01-01" else "kurzer Aufruf „Jetzt bei Herzbloom“")
    if tasse:
        schluss.append("kleine Zeile „Ab 2 Tassen 10 % sparen“")
    z = [FESTER_TEIL, "",
         "WORUM ES GEHT",
         f"Werbevideo für Herzbloom, einen kleinen Shop für personalisierte Geschenke. Es erscheint am {datum_de(d)} "
         "auf TikTok und als Instagram-Reel.",
         f"Produkt: {tag['produkt']}" if tag.get("produkt") and tag["produkt"] != "–" else "Produkt: Herztasse „Rosenstrauß“",
         f"Content-Idee: {tag['idee']}"]
    if regie.get("ziel"):
        z.append(f"Ziel: {regie['ziel']}")
    z += ["", *viral_block(tag),
          "", *SCHEMA,
          "", "MATERIAL",
          f"Die 4 Bilder liegen im Ordner bilder/{d}/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne "
          "es nach Inhalt Bild 1 bis 4 zu. Im Rahmen ist meist nur ein breiter Ausschnitt zu sehen: Wähle ihn so, dass "
          "Produkt und Figuren drin sind. Produkt und Figuren dürfen sich nicht verändern.",
          "", "STIL", STIL.get(tag["format"], tag["format"]),
          "Marke: Farben Creme, Blushrosa und Weinrot, Schriften wie im Muster.",
          "", "DREHBUCH (Untertitel wörtlich; „/“ = neue Einblendung, *Wort* = Schlüsselwort in Weinrot)"]
    if tag.get("skript"):
        for phase, text, picto in tag["skript"]:
            z.append(f"{phase} ({PHASEN.get(phase, 'Rahmen')}): {text}")
            if picto and not picto.startswith("keins (Vollbild); das offene Herz") and phase != "SCHLUSS":
                z.append(f"   Piktogramm: {picto}")
            elif picto.startswith("keins"):
                z.append("   " + picto.split("; ", 1)[1][0].upper() + picto.split("; ", 1)[1][1:] + ".")
    else:
        z += [f"Schreib das Drehbuch selbst nach dem Schema. Der Text der Inhaberin steht darin wörtlich: „{tag['sprecher']}“",
              "Vorne ein konkreter Hook in höchstens 10 Wörtern, dann Sätze, die neugierig machen, die Antwort nach etwa der Hälfte."]
    z.append(f"Schlusskarte: {', '.join(schluss)}.")
    if tasse:
        z += ["", *PERSONALISIERUNG]
    z += ["", *ANMELDUNG]
    z += ["", "IM BILD (was im Rahmen passiert)"]
    z += [f"- {s}" for s in szenen]
    z += ["", "TON", (regie["musik"] + " " if regie.get("musik") else "") +
          "Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte, Untertitel und Piktogramme gesetzt "
          "(leises Klicken bei jeder Einblendung, Klang beim Schließen des Herzens). Keine fremde Musik, keine Stimme.",
          "", "TECHNIK UND REGELN",
          "- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.",
          "- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.",
          "- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.",
          "- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.",
          "- Keine kostenpflichtigen Dienste.",
          "", "BEVOR DU FERTIG BIST",
          "Hook-Test: Sieh dir die Standbilder bei 0,0 s, 0,5 s, 1,0 s und 2,5 s an. Würde jemand, der Herzbloom nicht kennt, "
          "allein davon anhalten und verstehen, worum es geht? Wenn nicht, bau den Anfang neu. Prüfe auch, ob das letzte Bild "
          "ohne Bruch ins erste übergeht.",
          "Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts überlappt den "
          "Untertitel, Produkt klar zu sehen" + (", Personalisierung mit Namen und Datum gut lesbar" if tasse else "") +
          ", Hinweis auf Link in der Bio und E-Mail-Anmeldung gut lesbar" +
          ". Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video."]
    return "\n".join(z)


def readme_tag(tag):
    zeilen = [f"# Bilder für {datum_de(tag['datum'])} · {tag['format']}", ""]
    if tag.get("produkt") and tag["produkt"] != "–":
        zeilen += [f"**Produkt:** {tag['produkt']}  "]
    zeilen += [f"**Szene:** {tag['idee']}  ", f"**Text im Video:** „{tag['sprecher']}“", "",
               "## So geht's", ""]
    schritte = ["Mach in ChatGPT die 4 Bilder nacheinander, Bild 1 bis Bild 4 (Kopier-Knopf oben rechts im grauen Kasten). "
                "Aus den 4 Bildern baut Claude mit dem Prompt ganz unten ein 15- bis 20-Sekunden-Motion-Design-Video."]
    if any(c["ref"] for c in tag["clips"]):
        schritte.append("Über jedem Prompt steht mit 📎, welches Produktfoto du in ChatGPT **zusammen mit dem Prompt** hochlädst. "
                        "Nimm dafür dein eigenes Produktfoto, damit das Design genau stimmt.")
    schritte.append("Neues Schema seit 23.12.: Im Video steht das Bild meist in einem breiten Rahmen. Achte darauf, dass "
                    "Produkt und Figuren in der Bildmitte sind und nicht am oberen oder unteren Rand.")
    schritte += figuren_tipps(tag)
    schritte.append("Lade die 4 Bilder hier in diesen Ordner hoch: oben rechts **Add file → Upload files**, "
                    "dann unten **Commit changes**. Am besten heißen sie `1`, `2`, `3`, `4`; "
                    "sonst ordne ich sie nach Inhalt zu.")
    zeilen += [f"{i}. {t}" for i, t in enumerate(schritte, 1)]
    for n, clip in enumerate(tag["clips"], 1):
        zeilen += ["", f"## Bild {n}", ""]
        if clip["ref"]:
            zeilen += ["📎 **Mit diesem Prompt in ChatGPT hochladen:** " + " + ".join(REFERENZ[r] for r in clip["ref"]), ""]
        zeilen += ["```text", clip["prompt"], "```"]
    zeilen += ["", "## Prompt für Claude Code: das Video aus den 4 Bildern", "",
               "Erst wenn alle 4 Bilder in diesem Ordner liegen: Prompt kopieren und in Claude Code im Repository "
               "`herzbloom-studio` einfügen. Der Nachtlauf benutzt ihn auch von selbst.", "",
               "```text", claude_prompt(tag), "```"]
    return "\n".join(zeilen) + "\n"


def readme_uebersicht():
    zeilen = ["# Bilder für die Videos", "",
              "Ein Ordner pro Tag. Darin stehen 4 Prompts für ChatGPT; die 4 Bilder kommen in denselben Ordner.",
              "Ganz unten steht der Prompt für Claude Code: Damit wird aus den 4 Bildern ein 15- bis 20-Sekunden-Video.", "",
              "| Tag | Format | Produktfotos dazu | Bilder da |", "|---|---|---|---|"]
    for ordner in sorted(p for p in BILDER.iterdir() if p.is_dir()):
        readme = ordner / "README.md"
        if not readme.exists():
            continue
        fmt = readme.read_text().splitlines()[0].split("·")[-1].strip()
        n = len(bilder_in(ordner))
        da = "✅ 4/4" if n >= 4 else f"{n}/4"
        fotos = []
        for z in readme.read_text().splitlines():
            if z.startswith("📎"):
                for name in re.findall(r"\*\*([^*]+)\*\*", z.split(":**", 1)[1]):
                    if name not in fotos:
                        fotos.append(name)
        zeilen.append(f"| [{datum_de(ordner.name)}]({ordner.name}/) | {fmt} | {', '.join(fotos) or '–'} | {da} |")
    return "\n".join(zeilen) + "\n"


def video_prompts(tage):
    """Alle Prompts für Claude Code in einer Datei zum Lesen und Kopieren."""
    z = ["# Video-Prompts für Claude Code", "",
         "Ein fertiger Prompt pro Tag, zum Kopieren. Zuerst müssen die 4 Bilder des Tages in `bilder/<datum>/` liegen. "
         "Die Bild-Prompts dazu stehen in [apple-style-2027.md](apple-style-2027.md)."]
    for tag in tage:
        z += ["", f"## {datum_de(tag['datum'])} · {tag['produkt']}", "", f"**Szene:** {tag['idee']}", "",
              "```text", claude_prompt(tag), "```"]
    return "\n".join(z) + "\n"


def main():
    if sys.argv[1] == "--video-prompts":
        sys.stdout.write(video_prompts(json.loads(pathlib.Path(sys.argv[2]).read_text())))
        return
    tage = json.loads(pathlib.Path(sys.argv[1]).read_text())
    for tag in tage:
        for clip in tag["clips"]:
            if "apple" in clip:  # Apple-Style: ausführlicher Prompt aus dem festen Schema
                clip["prompt"] = apple_style.prompt(clip)
        ordner = BILDER / tag["datum"]
        ordner.mkdir(parents=True, exist_ok=True)
        (ordner / "README.md").write_text(readme_tag(tag))
        print(tag["datum"], "Bilder:", bilder_in(ordner) or "noch keine")
    (BILDER / "README.md").write_text(readme_uebersicht())


if __name__ == "__main__":
    main()
