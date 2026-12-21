#!/usr/bin/env python3
"""Lädt ein Video zu Buffer hoch und legt Entwürfe für TikTok und Instagram (Reel) an.

Es wird nichts veröffentlicht: jeder Beitrag landet als Entwurf in Buffer.

Beispiele:
  python3 automation/buffer_draft.py --video-url https://…/videos/clip.mp4 --caption-file caption.txt
  python3 automation/buffer_draft.py --video-file renderer/video.mp4 --caption-file caption.txt --dry-run

Der Buffer-Schlüssel steht NIE in diesem Repository. In der Cloud-Umgebung
"herzbloom-studio" ist er als Netzwerk-Secret für api.buffer.com und
uploads.buffer.com gespeichert; der Proxy setzt ihn selbst in den Header ein.
Deshalb schickt das Skript ohne BUFFER_API_KEY nur einen Platzhalter.
"""
import argparse
import base64
import json
import os
import pathlib
import sys
import time
import urllib.error
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
CONFIG = json.loads((HERE / "config.json").read_text())
ORG_ID = CONFIG["buffer"]["organization_id"]
CHANNELS = CONFIG["buffer"]["channels"]

API = "https://api.buffer.com"
UPLOADS = "https://uploads.buffer.com"
KEY = os.environ.get("BUFFER_API_KEY", "placeholder")


def http(method, url, body=None, headers=None, timeout=120):
    h = {"Authorization": f"Bearer {KEY}"}
    h.update(headers or {})
    req = urllib.request.Request(url, data=body, method=method, headers=h)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()


def graphql(query, variables=None):
    status, raw = http("POST", API, json.dumps({"query": query, "variables": variables or {}}).encode(),
                       {"Content-Type": "application/json"}, timeout=60)
    data = json.loads(raw or b"{}")
    if status != 200 or data.get("errors"):
        raise RuntimeError(f"Buffer API {status}: {json.dumps(data.get('errors') or data)[:500]}")
    return data["data"]


def wait_until_ready(asset_id):
    q = """query($org: OrganizationId!, $ids: [AssetId!]!) {
      assets(input: {organizationId: $org, ids: $ids}) { edges { node { id status type } } } }"""
    delay = 5
    for _ in range(12):
        time.sleep(delay)
        edges = graphql(q, {"org": ORG_ID, "ids": [asset_id]})["assets"]["edges"]
        node = next((e["node"] for e in edges if e["node"]["id"] == asset_id), None)
        if node is None:
            raise RuntimeError(f"Asset {asset_id} nicht gefunden")
        if node["status"] == "ready":
            return node
        if node["status"] == "failed":
            raise RuntimeError(f"Buffer konnte das Video {asset_id} nicht verarbeiten")
        delay = min(delay * 2, 60)
    raise RuntimeError(f"Asset {asset_id} ist nach mehreren Minuten noch nicht fertig")


def check_upload(status, raw, what):
    if status == 401:
        raise RuntimeError("uploads.buffer.com: 401 – der Schlüssel ist für uploads.buffer.com nicht gespeichert")
    if status == 403:
        raise RuntimeError(f"uploads.buffer.com: 403 – dem Schlüssel fehlen Rechte (assets:write): {raw[:200]!r}")
    if status not in (200, 201, 202):
        raise RuntimeError(f"{what} fehlgeschlagen ({status}): {raw[:300]!r}")
    asset = json.loads(raw)
    if status == 202 or asset.get("status") != "ready":
        asset = wait_until_ready(asset["id"])
    return asset


def upload_from_url(url):
    body = json.dumps({"url": url, "metadata": {"filename": url.rsplit("/", 1)[-1], "organizationId": ORG_ID}})
    status, raw = http("POST", f"{UPLOADS}/uploads/url", body.encode(),
                       {"Content-Type": "application/json", "Prefer": "wait=55"}, timeout=90)
    return status, raw


def upload_file(path):
    data = pathlib.Path(path).read_bytes()
    if len(data) > 100 * 1024 * 1024:
        raise RuntimeError("Datei über 100 MB – bitte kleiner encodieren")
    meta = ",".join(f"{k} {base64.b64encode(v.encode()).decode()}"
                    for k, v in (("filename", pathlib.Path(path).name), ("organizationId", ORG_ID)))
    return http("POST", f"{UPLOADS}/uploads", data, {
        "Tus-Resumable": "1.0.0",
        "Content-Type": "application/offset+octet-stream",
        "Upload-Length": str(len(data)),
        "Upload-Metadata": meta,
    }, timeout=300)


def upload(video_url=None, video_file=None):
    if video_url:
        status, raw = upload_from_url(video_url)
        if status == 422 and video_file:
            print("Buffer durfte die URL nicht laden – lade die Datei direkt hoch", file=sys.stderr)
        else:
            return check_upload(status, raw, "Upload von URL")
    status, raw = upload_file(video_file)
    return check_upload(status, raw, "Datei-Upload")


CREATE = """mutation($input: CreatePostInput!) {
  createPost(input: $input) {
    ... on PostActionSuccess { post { id } }
    ... on MutationError { message }
  }
}"""


def create_draft(network, asset_id, text, title, ai_generated, thumb_ms):
    meta = {
        "tiktok": {"tiktok": {"title": title[:90], "isAiGenerated": ai_generated}},
        "instagram": {"instagram": {"type": "reel", "shouldShareToFeed": True, "isAiGenerated": ai_generated}},
    }[network]
    video = {"id": asset_id, "metadata": {"thumbnailOffset": thumb_ms}}
    inp = {
        "channelId": CHANNELS[network],
        "text": text,
        "mode": "addToQueue",
        "schedulingType": "automatic",
        "saveToDraft": True,
        "assets": [{"video": video}],
        "metadata": meta,
    }
    res = graphql(CREATE, {"input": inp})["createPost"]
    if "post" not in res:
        raise RuntimeError(f"{network}: {res.get('message')}")
    return res["post"]["id"]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--video-url", help="öffentliche Video-URL (GitHub Pages)")
    ap.add_argument("--video-file", help="lokale MP4 (Ersatzweg, max. 100 MB)")
    ap.add_argument("--caption-file", required=True, help="Text des Beitrags inkl. Hashtags")
    ap.add_argument("--title", default="Herzbloom", help="kurzer Titel für TikTok")
    ap.add_argument("--channels", default="tiktok,instagram")
    ap.add_argument("--ai-generated", action="store_true", help="KI-Kennzeichnung setzen (KI-Stimme/-Bilder)")
    ap.add_argument("--thumbnail-ms", type=int, default=0, help="Vorschaubild: Millisekunde im Video")
    ap.add_argument("--dry-run", action="store_true", help="nur zeigen, nichts hochladen")
    a = ap.parse_args()
    if not (a.video_url or a.video_file):
        ap.error("--video-url oder --video-file angeben")

    text = pathlib.Path(a.caption_file).read_text().strip()
    networks = [n.strip() for n in a.channels.split(",") if n.strip()]
    for n in networks:
        if n not in CHANNELS:
            ap.error(f"unbekannter Kanal: {n}")

    if a.dry_run:
        print(json.dumps({"video": a.video_url or a.video_file, "channels": networks, "text": text,
                          "ai_generated": a.ai_generated}, ensure_ascii=False, indent=2))
        return

    asset = upload(a.video_url, a.video_file)
    result = {"asset_id": asset["id"], "drafts": {}}
    for n in networks:
        result["drafts"][n] = create_draft(n, asset["id"], text, a.title, a.ai_generated, a.thumbnail_ms)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
