#!/usr/bin/env python3
"""Legt für jeden Tag einen Bilder-Ordner mit dem ChatGPT-Prompt an.

  python3 automation/bild_ordner.py tage.json

tage.json ist eine Liste von Zeilen aus dem Content-Plan:
  [{"datum": "2026-12-22", "format": "...", "produkt": "...", "idee": "...", "prompt": "..."}, ...]

Für jeden Tag entsteht bilder/<datum>/README.md mit dem Prompt zum Kopieren.
Die Inhaberin erzeugt das Bild in der ChatGPT-App und lädt es in denselben Ordner hoch.
Bilder, die schon im Ordner liegen, werden nie angefasst.
"""
import datetime as dt
import json
import pathlib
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


def schritte(tag):
    p = tag["prompt"]
    s = ["Öffne ChatGPT und füge den Prompt unten ein (Kopier-Knopf oben rechts im grauen Kasten)."]
    if "uploaded reference image" in p:
        foto = "deiner Zaubertasse (schwarz)" if "matte black" in p else "deiner Herztasse"
        s.append(f"Lade im selben Chat ein Foto {foto} hoch, damit das Design stimmt.")
    for schluessel, (name, erstes, satz) in FIGUREN.items():
        if schluessel not in p:
            continue
        verb = "aussehen" if " und " in name else "aussieht"
        if tag["datum"] == erstes:
            s.append(f"Das ist das erste Bild von {name}. Es dient später als Vorlage, damit {name} immer gleich {verb}.")
        elif tag["datum"] > erstes:
            s.append(f"Damit {name} gleich {verb}: Mach das Bild im selben ChatGPT-Chat wie das erste Bild "
                     f"von {name} ([{erstes}](../{erstes}/)) und schreib unter den Prompt: `{satz}` "
                     f"Ist das ein neuer Chat, lade das Bild aus dem Ordner {erstes} dazu hoch.")
    s.append("Lade das fertige Bild hier in diesen Ordner hoch: oben rechts **Add file → Upload files**, "
             "dann unten **Commit changes**.")
    return s


def readme_tag(tag):
    zeilen = [f"# Bild für {datum_de(tag['datum'])} · {tag['format']}", ""]
    if tag.get("produkt") and tag["produkt"] != "–":
        zeilen += [f"**Produkt:** {tag['produkt']}  "]
    zeilen += [f"**Szene:** {tag['idee']}", "", "## So geht's", ""]
    zeilen += [f"{i}. {t}" for i, t in enumerate(schritte(tag), 1)]
    zeilen += ["", "Mindestens 1 Bild, gern bis zu 3, zum Beispiel noch eine Nahaufnahme. "
               "Der Dateiname ist egal.", "", "## Prompt", "", "```text", tag["prompt"], "```", ""]
    return "\n".join(zeilen)


def readme_uebersicht():
    zeilen = ["# Bilder für die Videos", "",
              "Ein Ordner pro Tag. Darin steht der Prompt für ChatGPT; das fertige Bild kommt in denselben Ordner.",
              "Die Automatisierung baut nachts aus den Bildern das Video für den Tag.", "",
              "| Tag | Format | Bild da? |", "|---|---|---|"]
    for ordner in sorted(p for p in BILDER.iterdir() if p.is_dir()):
        readme = ordner / "README.md"
        if not readme.exists():
            continue
        fmt = readme.read_text().splitlines()[0].split("·")[-1].strip()
        da = "✅" if bilder_in(ordner) else "–"
        zeilen.append(f"| [{datum_de(ordner.name)}]({ordner.name}/) | {fmt} | {da} |")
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
