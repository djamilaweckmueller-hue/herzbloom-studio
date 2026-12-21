#!/usr/bin/env python3
"""Legt für jeden Tag einen Bilder-Ordner mit dem ChatGPT-Prompt an.

  python3 automation/bild_ordner.py tage.json

tage.json ist eine Liste von Tagen aus dem Content-Plan, je Tag 4 Clips:
  [{"datum": "2026-12-22", "format": "...", "produkt": "...", "idee": "...", "sprecher": "...",
    "clips": [{"prompt": "...", "ref": ["herztasse"]}, ... 4 Stück]}, ...]

Für jeden Tag entsteht bilder/<datum>/README.md mit 4 Prompts zum Kopieren.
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


def readme_tag(tag):
    zeilen = [f"# Bilder für {datum_de(tag['datum'])} · {tag['format']}", ""]
    if tag.get("produkt") and tag["produkt"] != "–":
        zeilen += [f"**Produkt:** {tag['produkt']}  "]
    zeilen += [f"**Szene:** {tag['idee']}  ", f"**Text im Video:** „{tag['sprecher']}“", "",
               "## So geht's", ""]
    schritte = ["Mach in ChatGPT die 4 Bilder nacheinander, Bild 1 bis Bild 4 (Kopier-Knopf oben rechts im grauen Kasten). "
                "Aus den 4 Bildern baut Claude ein 15-Sekunden-Motion-Design-Video."]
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
    return "\n".join(zeilen) + "\n"


def readme_uebersicht():
    zeilen = ["# Bilder für die Videos", "",
              "Ein Ordner pro Tag. Darin stehen 4 Prompts für ChatGPT; die 4 Bilder kommen in denselben Ordner.",
              "Aus den 4 Bildern macht Claude ein 15-Sekunden-Motion-Design-Video.", "",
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
