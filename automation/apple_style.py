#!/usr/bin/env python3
"""Baut die ausführlichen ChatGPT-Bild-Prompts für alle Apple-Style-Tage (seit 24.12.2026).

Die Inhaberin will für jedes Apple-Style-Bild einen Prompt in dieser Form: Produkt, Szene, Licht,
Hintergrund, Kamera, Stil und Vermeiden. Pro Bild steht im Plan nur, was sich ändert:

  {"ref": ["herztasse"], "apple": {
      "titel": "...", "szene": [...], "licht": [...], "hintergrund": [...],
      "kamera": [...], "vermeiden": "..."}}

bild_ordner.py ruft prompt(clip) auf. Direkt aufgerufen schreibt das Skript die Übersicht für 2027:

  python3 automation/apple_style.py automation/apple-2027.json > bilder/apple-style-2027.md
"""
import datetime as dt
import json
import pathlib
import sys

ROSEN = ("the same watercolor bouquet: identical number, position and color of the pink and cream roses, green leaves, "
         "white lace wrap, pink satin bow and visible stems")
PRODUKT = {
    "herztasse": [
        "Heart mug: glossy white ceramic, same proportions, heart-shaped handle with the same thickness and curve",
        "Same pale, muted blush-pink print area with its white borders, and " + ROSEN,
        "Same print size and position. Keep the soft original colors, not stronger, darker or more saturated",
    ],
    "zaubertasse_schwarz": [
        "Color-changing mug in its cold state: completely black surface, same proportions, same handle shape and same "
        "surface finish as in its reference image, no visible motif unless the scene below asks for it",
    ],
    "zaubertasse_warm": [
        "Color-changing mug in its warm state: same proportions and same handle shape as in its reference image, with "
        + ROSEN,
        "Same print size, position and background color as in its reference image, soft original colors, not more saturated",
    ],
    "fotopuzzle": [
        "Photo jigsaw puzzle: same format, same piece shapes and thickness and the same printed photo as in the reference "
        "image, faces in the photo unchanged",
    ],
}
FEST = {
    "licht": ["Crisp, elongated highlights on edges and curves of the product, none covering the motif",
              "Whites stay clean with visible detail, blacks keep visible shape, nothing overexposed"],
    "kamera": ["Main subject horizontally centered, its middle slightly above the center of the image, never close to the "
               "top or bottom edge, so that a wide crop of the middle still shows it completely",
               "Main subject sharp from front to back, background softly blurred"],
    "stil": ["Real high-end commercial studio photography, natural material texture, fine realistic detail",
             "Calm, minimal, precise composition with a lot of empty space",
             "Not a 3D render, not an illustration, no plastic look, no excessive bloom"],
}


def liste(titel, zeilen):
    return [titel, *(f"- {z}" for z in zeilen), ""]


def prompt(clip):
    a, refs = clip["apple"], clip.get("ref", [])
    z = []
    if refs:
        bilder = "the uploaded image as the strict product reference" if len(refs) == 1 else \
            "the uploaded images as the strict product references"
        z += [f"Use {bilder} and create a new photorealistic advertising photo: {a['titel']} "
              "Vertical 9:16, highest available quality.", ""]
        produkt = [p for r in refs for p in PRODUKT[r]]
        if any("tasse" in r for r in refs) and not a.get("schrift"):
            produkt.append("If names, a date or placeholder lettering are visible in the reference, leave them out and continue "
                           "the plain print area there")
        z += liste("PRODUCT (must stay identical to the reference)", produkt)
    else:
        z += [f"Create a photorealistic advertising photo: {a['titel']} Vertical 9:16, highest available quality.", ""]
    z += liste("SCENE", a["szene"])
    z += liste("LIGHT", a["licht"] + FEST["licht"])
    z += liste("BACKGROUND", a["hintergrund"])
    z += liste("CAMERA", a["kamera"] + (FEST["kamera"][1:] if a.get("anschnitt") else FEST["kamera"]))
    z += liste("STYLE", FEST["stil"])
    verbot = [] if a.get("schrift") else ["Any added text, letters or numbers"]
    verbot += ["logos, watermarks", a.get("personen", "people, hands"), "extra objects"]
    if refs:
        verbot.append("changed product design, deformed or missing handle" if any("tasse" in r for r in refs)
                      else "changed product design")
    if not a.get("anschnitt"):  # Nahaufnahmen dürfen das Produkt anschneiden
        verbot.append("cropped product")
    if a.get("vermeiden"):
        verbot.append(a["vermeiden"])
    text = ", ".join(verbot)
    z += ["AVOID", text[0].upper() + text[1:] + "."]
    return "\n".join(z)


def main():
    from bild_ordner import REFERENZ, datum_de
    tage = json.loads(pathlib.Path(sys.argv[1]).read_text())
    z = ["# Apple-Style 2027: Bild-Prompts", "",
         "Für jeden Apple-Tag im Content-Plan 4 ausführliche ChatGPT-Prompts, Bild 1 bis Bild 4 in der Reihenfolge des Videos. "
         "Mach die 4 Bilder eines Tages im selben ChatGPT-Chat, dann passen sie besser zusammen.", "",
         "Die Ordner zum Hochladen entstehen später mit `automation/bild_ordner.py` aus denselben Daten.", ""]
    for t in tage:
        assert dt.date.fromisoformat(t["datum"]) and len(t["clips"]) == 4
        z += [f"## {datum_de(t['datum'])} · {t['produkt']}", "", f"**Szene:** {t['idee']}", ""]
        for n, clip in enumerate(t["clips"], 1):
            z += [f"### Bild {n}", ""]
            if clip["ref"]:
                z += ["📎 **Mit diesem Prompt in ChatGPT hochladen:** " + " + ".join(REFERENZ[r] for r in clip["ref"]), ""]
            z += ["```text", prompt(clip), "```", ""]
    print("\n".join(z).rstrip())


if __name__ == "__main__":
    main()
