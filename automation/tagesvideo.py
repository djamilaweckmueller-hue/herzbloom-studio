#!/usr/bin/env python3
"""Hilfsskript für den Nachtlauf (siehe automation/NACHTLAUF.md).

  python3 automation/tagesvideo.py status [--datum JJJJ-MM-TT]
      Welcher Tag ist dran? Zeigt Plan-Daten, Bilder und was noch fehlt (JSON).
  python3 automation/tagesvideo.py assets DATUM BILD1 BILD2 BILD3 BILD4
      Kopiert die 4 Bilder in der Reihenfolge Bild 1–4 nach renderer/videos/DATUM/assets/1–4.jpg
      und legt index.html an, falls es fehlt.
  python3 automation/tagesvideo.py publish DATUM KURZNAME --titel "…" [--mp4 PFAD]
      Legt das fertige Video nach docs/videos/DATUM-KURZNAME.mp4 und trägt es in docs/index.html ein.
  python3 automation/tagesvideo.py drafts DATUM --titel "…" --thumb-ms 7000 [--ki]
      Lädt docs/videos/DATUM-*.mp4 zu Buffer hoch, legt Entwürfe für TikTok und Instagram an
      (Text aus automation/captions/DATUM.txt) und schreibt automation/captions/DATUM.json.

  python3 automation/tagesvideo.py raster DATUM [--punkte "1:290,750 3:640,690"]
      Bild 1–4 mit 100-px-Raster nebeneinander (Koordinaten für Kamera und Effekte) → /tmp/raster-DATUM.jpg
      Mit --punkte werden geschätzte Punkte (Bild:x,y) grün markiert: so prüfen, bevor man sie benutzt.
  python3 automation/tagesvideo.py bogen DATUM
      Alle Kontrollbilder aus renderer/stills/DATUM als Übersicht → /tmp/bogen-DATUM-*.jpg

Nie zweimal Entwürfe für denselben Tag: gibt es automation/captions/DATUM.json, bricht drafts ab.
"""
import argparse
import datetime as dt
import glob
import json
import os
import pathlib
import shutil
import sys
import unicodedata
from zoneinfo import ZoneInfo

ROOT = pathlib.Path(__file__).resolve().parent.parent
BILDER = ROOT / "bilder"
VIDEOS = ROOT / "renderer" / "videos"
DOCS = ROOT / "docs" / "videos"
CAPT = ROOT / "automation" / "captions"
IMG_EXT = {".png", ".jpg", ".jpeg", ".webp", ".heic"}
FENSTER = 3  # heute + die nächsten 2 Tage


def heute():
    return dt.datetime.now(ZoneInfo("Europe/Berlin")).date()


def plan():
    tage = {}
    for f in sorted((ROOT / "automation").glob("tage-*.json")):
        for d in json.loads(f.read_text()):
            tage[d["datum"]] = d
    return tage


def bilder(datum):
    ordner = BILDER / datum
    if not ordner.is_dir():
        return []
    return sorted(str(p.relative_to(ROOT)) for p in ordner.iterdir()
                  if p.suffix.lower() in IMG_EXT and p.is_file())


def video(datum):
    v = sorted(glob.glob(str(DOCS / f"{datum}-*.mp4")))
    return str(pathlib.Path(v[-1]).relative_to(ROOT)) if v else None


def zustand(datum, tage):
    d = tage.get(datum)
    if not d:
        return {"datum": datum, "zustand": "nicht im Plan"}
    b = bilder(datum)
    v = video(datum)
    e = (CAPT / f"{datum}.json").exists()
    if v and e:
        z = "fertig"
    elif v:
        z = "nur Entwürfe fehlen"
    elif len(b) >= 4:
        z = "Video bauen"
    else:
        z = f"Bilder fehlen ({len(b)} von 4 da)"
    return {"datum": datum, "zustand": z, "bilder": b, "video": v, "entwuerfe": e}


def cmd_status(a):
    tage = plan()
    start = dt.date.fromisoformat(a.datum) if a.datum else heute()
    liste = [zustand((start + dt.timedelta(days=k)).isoformat(), tage) for k in range(FENSTER)]
    ziel = next((x for x in liste if x["zustand"] in ("Video bauen", "nur Entwürfe fehlen")), None)
    out = {"heute_berlin": heute().isoformat(), "fenster": liste, "ziel": None}
    if ziel:
        d = tage[ziel["datum"]]
        out["ziel"] = dict(ziel, plan=d, readme=f"bilder/{ziel['datum']}/README.md",
                           videoordner=f"renderer/videos/{ziel['datum']}")
    letzte = max(tage) if tage else None
    out["plan_reicht_bis"] = letzte
    if letzte and dt.date.fromisoformat(letzte) - start < dt.timedelta(days=4):
        out["hinweis"] = "Der Plan in automation/tage-*.json geht bald zu Ende: neue Bild-Ordner nötig."
    print(json.dumps(out, ensure_ascii=False, indent=2))


def cmd_assets(a):
    from PIL import Image
    ziel = VIDEOS / a.datum / "assets"
    ziel.mkdir(parents=True, exist_ok=True)
    for k, f in enumerate(a.bilder, 1):
        p = pathlib.Path(f)
        if not p.is_absolute():
            p = ROOT / p
        if not p.exists():  # Dateinamen aus GitHub-Uploads sind oft NFD-Unicode
            nfc = unicodedata.normalize("NFC", p.name)
            p = next((q for q in p.parent.iterdir() if unicodedata.normalize("NFC", q.name) == nfc), p)
        im = Image.open(p).convert("RGB")
        im.save(ziel / f"{k}.jpg", quality=93)
        print(f"Bild {k}: {p.name} {im.size[0]}×{im.size[1]} → {ziel.relative_to(ROOT)}/{k}.jpg")
    idx = VIDEOS / a.datum / "index.html"
    if not idx.exists():
        shutil.copy(VIDEOS / "schema-muster" / "index.html", idx)   # lädt lib/herzbloom.js und lib/schema.js
        print(f"index.html angelegt: {idx.relative_to(ROOT)}")


def cmd_publish(a):
    src = pathlib.Path(a.mp4)
    if not src.exists():
        sys.exit(f"Video fehlt: {src}")
    mb = src.stat().st_size / 1e6
    if mb > 30:
        sys.exit(f"Video ist {mb:.0f} MB groß – mit renderer/make_video.sh encodieren (30 fps, ~11 MB)")
    DOCS.mkdir(parents=True, exist_ok=True)
    dst = DOCS / f"{a.datum}-{a.kurzname}.mp4"
    shutil.copy(src, dst)
    idx = ROOT / "docs" / "index.html"
    s = idx.read_text()
    tag = dt.date.fromisoformat(a.datum).strftime("%d.%m.%Y")
    zeile = f'<li><a href="videos/{dst.name}">{tag} · {a.titel}</a></li>'
    if dst.name not in s:
        s = s.replace("</ul>", zeile + "\n</ul>")
        idx.write_text(s)
    print(json.dumps({"video": str(dst.relative_to(ROOT)), "mb": round(mb, 1),
                      "url": f"https://djamilaweckmueller-hue.github.io/herzbloom-studio/videos/{dst.name}"}, ensure_ascii=False))


def cmd_drafts(a):
    rec = CAPT / f"{a.datum}.json"
    if rec.exists():
        sys.exit(f"Für {a.datum} gibt es schon Entwürfe ({rec.relative_to(ROOT)}). Nichts doppelt anlegen.")
    v = video(a.datum)
    if not v:
        sys.exit(f"Kein Video für {a.datum} in docs/videos")
    cap = CAPT / f"{a.datum}.txt"
    if not cap.exists():
        sys.exit(f"Beschreibung fehlt: {cap.relative_to(ROOT)}")
    sys.path.insert(0, str(ROOT / "automation"))
    import buffer_draft as b
    text = cap.read_text().strip()
    asset = b.upload(None, str(ROOT / v))
    out = {"datum": a.datum, "video": v, "asset_id": asset["id"], "titel": a.titel,
           "thumbnail_ms": a.thumb_ms, "ki_gekennzeichnet": a.ki, "drafts": {},
           "angelegt": dt.datetime.now(ZoneInfo("Europe/Berlin")).isoformat(timespec="seconds")}
    try:
        for n in ("tiktok", "instagram"):
            out["drafts"][n] = b.create_draft(n, asset["id"], text, a.titel, a.ki, a.thumb_ms)
    finally:
        if out["drafts"]:
            rec.write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps(out, ensure_ascii=False, indent=2))


def cmd_raster(a):
    from PIL import Image, ImageDraw
    ims = []
    for k in range(1, 5):
        im = Image.open(VIDEOS / a.datum / "assets" / f"{k}.jpg").convert("RGB")
        d = ImageDraw.Draw(im)
        for x in range(0, im.width, 50):
            d.line([(x, 0), (x, im.height)], fill=(0, 230, 230) if x % 100 == 0 else (0, 140, 140), width=2 if x % 100 == 0 else 1)
            if x % 100 == 0:
                d.text((x + 3, 3), str(x), fill=(0, 0, 0))
        for y in range(0, im.height, 50):
            d.line([(0, y), (im.width, y)], fill=(0, 230, 230) if y % 100 == 0 else (0, 140, 140), width=2 if y % 100 == 0 else 1)
            if y % 100 == 0:
                d.text((3, y + 3), str(y), fill=(0, 0, 0))
        for tok in (a.punkte or "").split():
            b, xy = tok.split(":"); x, y = (float(v) for v in xy.split(",")[:2])
            if int(b) == k:
                d.ellipse([x - 16, y - 16, x + 16, y + 16], outline=(0, 255, 0), width=6)
        d.text((20, im.height - 60), f"BILD {k}  {im.width}x{im.height}", fill=(255, 0, 0))
        ims.append(im)
    h = 1400
    ims = [im.resize((round(im.width * h / im.height), h)) for im in ims]
    out = Image.new("RGB", (sum(i.width for i in ims) + 30, h), "white")
    x = 0
    for im in ims:
        out.paste(im, (x, 0)); x += im.width + 10
    path = f"/tmp/raster-{a.datum}.jpg"
    out.save(path, quality=88)
    print(path, "(Achtung: Bild ist verkleinert, die Zahlen am Raster sind Bildpunkte im Original)")


def cmd_bogen(a):
    from PIL import Image, ImageDraw
    fs = sorted((ROOT / "renderer" / "stills" / a.datum).glob("t*.jpg"), key=lambda f: float(f.stem[1:]))
    w, h, n = 360, 640, 10
    for b in range(0, len(fs), n):
        part = fs[b:b + n]
        im = Image.new("RGB", (w * 5 + 40, (h + 30) * ((len(part) + 4) // 5)), "white")
        d = ImageDraw.Draw(im)
        for i, f in enumerate(part):
            x, y = (i % 5) * (w + 10), (i // 5) * (h + 30)
            im.paste(Image.open(f).resize((w, h)), (x, y + 30)); d.text((x + 5, y + 8), f.name, fill=(0, 0, 0))
        path = f"/tmp/bogen-{a.datum}-{b // n + 1}.jpg"
        im.save(path, quality=88)
        print(path)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("status"); s.add_argument("--datum")
    s = sub.add_parser("assets"); s.add_argument("datum"); s.add_argument("bilder", nargs=4)
    s = sub.add_parser("publish"); s.add_argument("datum"); s.add_argument("kurzname"); s.add_argument("--titel", required=True)
    s.add_argument("--mp4", default=None)
    s = sub.add_parser("drafts"); s.add_argument("datum"); s.add_argument("--titel", required=True)
    s.add_argument("--thumb-ms", type=int, default=7000); s.add_argument("--ki", action="store_true")
    s = sub.add_parser("raster"); s.add_argument("datum"); s.add_argument("--punkte")
    s = sub.add_parser("bogen"); s.add_argument("datum")
    a = ap.parse_args()
    if a.cmd == "publish" and not a.mp4:
        a.mp4 = str(ROOT / "renderer" / "videos" / a.datum / "video.mp4")
    {"status": cmd_status, "assets": cmd_assets, "publish": cmd_publish, "drafts": cmd_drafts,
     "raster": cmd_raster, "bogen": cmd_bogen}[a.cmd](a)


if __name__ == "__main__":
    main()
