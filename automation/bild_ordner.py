#!/usr/bin/env python3
"""Legt für jeden Tag einen Bilder-Ordner mit dem ChatGPT-Prompt an.

  python3 automation/bild_ordner.py tage.json

tage.json ist eine Liste von Tagen aus dem Content-Plan, je Tag 4 Clips:
  [{"datum": "2026-12-22", "format": "...", "produkt": "...", "idee": "...", "sprecher": "...",
    "clips": [{"prompt": "...", "ref": ["herztasse"]}, ... 4 Stück],
    "regie": {"ziel": "...", "szenen": ["Bild 1 (...): ...", ... 4 Stück], "musik": "..."}}, ...]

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

STIL = {
    "Apple-Style": "Apple-Style: ruhig, edel, das Produkt ist der Star. Viel Dunkelheit und gezieltes Licht, große, klare "
                   "Schrift, viel freier Raum, Zeitlupe und präzise Schnitte. Wenige Effekte, dafür perfekt ausgeführt.",
    "Teddy-Serie": "Teddy-Serie mit Bloomy: verspielt, warm, kuschelig. Die Figur steht im Mittelpunkt. Bewegungen federn "
                   "weich nach, kleine Herzchen, liebevolle Überraschungen, runde Übergänge.",
    "KI-Avatar-Serie": "KI-Avatar-Serie: ein Mini-Film in 4 Bildern mit Anfang, Wendung und Gefühl. Filmische Kamerafahrten, "
                       "Tiefe durch Parallaxe, Untertitel-Text passend zur Geschichte.",
}
ZEITEN = ["0–4 s", "4–7,5 s", "7,5–11,5 s", "11,5–15 s"]


def claude_prompt(tag):
    """Fertiger Prompt für Claude Code: fester Teil + Content-Idee des Tages + alles für ein Werbevideo."""
    d = tag["datum"]
    regie = tag.get("regie", {})
    tasse = any("tasse" in r for c in tag["clips"] for r in c["ref"])
    szenen = regie.get("szenen") or [f"Bild {n}: Szene aus Bild {n}, passend zur Idee." for n in range(1, 5)]
    schluss = ["Herzbloom-Logo (aus logo/export/)"]
    schluss.append("„Shop-Eröffnung · 01.01.2027“" if d < "2027-01-01" else "kurzer Aufruf „Jetzt bei Herzbloom“")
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
    z += ["", "MATERIAL",
          f"Die 4 Bilder liegen im Ordner bilder/{d}/ (Repository herzbloom-studio). Sieh dir jedes Bild zuerst an und ordne "
          "es nach Inhalt Bild 1 bis 4 zu. Animiere sie wirklich: freistellen, Ebenen, Parallaxe, Licht, Partikel. "
          "Keine einfache Diashow. Produkt und Figuren dürfen sich dabei nicht verändern.",
          "", "STIL", STIL.get(tag["format"], tag["format"]),
          "Marke: Farben Creme, Blushrosa und Weinrot, Schriften und Herzen wie im ersten Herzbloom-Video.",
          "", "ABLAUF (etwa 18 Sekunden, Zeiten dürfen leicht abweichen)"]
    z += [f"{t}: {s}" for t, s in zip(ZEITEN, szenen)]
    z += ["15–18 s: Schlusskarte mit " + ", ".join(schluss) + ". Das Produkt bleibt sichtbar.",
          "In den ersten 2 Sekunden muss etwas passieren, das zum Weiterschauen zwingt. Jeder Übergang ist anders und "
          "entsteht aus dem Bild heraus.",
          "", "TEXT IM VIDEO (wörtlich, in kurze Stücke geteilt, animiert im Takt)",
          f"„{tag['sprecher']}“",
          "Höchstens 2 kurze Zeilen gleichzeitig, auf dem Handy gut lesbar. Keine Sprecherstimme.",
          "", "TON", (regie["musik"] + " " if regie.get("musik") else "") +
          "Selbst erzeugte Musik und Soundeffekte, genau auf Schnitte und Bewegungen gesetzt. Keine fremde Musik.",
          "", "TECHNIK UND REGELN",
          "- Hochformat 1080×1920, 30 fps, MP4 mit Ton, 15 bis 20 Sekunden, höchstens etwa 15 MB.",
          "- Nichts Wichtiges in die unteren 20 % und an den rechten Rand, dort liegen die Knöpfe von TikTok und Instagram.",
          "- Keine Preise, Versandkosten, Lieferzeiten, Bewertungen oder Rabattcodes. Nichts erfinden.",
          "- Arbeite mit dem Renderer in renderer/ und halte dich an automation/VIDEO-PROMPT.md.",
          "- Keine kostenpflichtigen Dienste.",
          "", "BEVOR DU FERTIG BIST",
          "Prüfe Standbilder aus jeder Szene und jedem Übergang: Text lesbar, nichts abgeschnitten, nichts ungewollt "
          "unscharf, Produkt klar zu sehen. Verbessere alles, was nicht nach Showreel aussieht, und zeig mir dann das fertige Video."]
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


def main():
    tage = json.loads(pathlib.Path(sys.argv[1]).read_text())
    for tag in tage:
        ordner = BILDER / tag["datum"]
        ordner.mkdir(parents=True, exist_ok=True)
        (ordner / "README.md").write_text(readme_tag(tag))
        print(tag["datum"], "Bilder:", bilder_in(ordner) or "noch keine")
    (BILDER / "README.md").write_text(readme_uebersicht())


if __name__ == "__main__":
    main()
