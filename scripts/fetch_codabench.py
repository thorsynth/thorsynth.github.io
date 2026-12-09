"""Fetch public ThorSynth data from the Codabench API and write it to a JSON file for the website.

Usage: python scripts/fetch_codabench.py [output_path]
Optional env var CODABENCH_TOKEN: organizer API token (not needed for the public data used here).

Only public endpoints are used:
  /api/competitions/<id>/          counts, phases, submission limits
  /api/phases/<id>/get_leaderboard/ public leaderboard of each phase (top TOP_N rows per track)
"""
import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone

BASE = "https://www.codabench.org/api"
COMPETITION_ID = 18768
TOP_N = 10
OUT = sys.argv[1] if len(sys.argv) > 1 else "data/codabench.json"


def get(path):
    headers = {
        "Accept": "application/json",
        "User-Agent": "thorsynth-website-bot/1.0 (+https://thorsynth.github.io)",
    }
    token = os.environ.get("CODABENCH_TOKEN")
    if token:
        headers["Authorization"] = f"Token {token}"
    req = urllib.request.Request(f"{BASE}{path}", headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            body = r.read().decode()
            ctype = r.headers.get("Content-Type", "")
            final_url = r.geturl()
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code} on {path}: {e.read()[:300]!r}")
    if "json" not in ctype:
        # Anti-bot page or redirect instead of JSON: fail loudly, keep the old file.
        sys.exit(f"Non-JSON response on {path} (final URL {final_url}, type {ctype}): {body[:300]!r}")
    return json.loads(body)


def track_name(task_name):
    # "Validation - Track 1 (Br40)" -> "Track 1 (Br40)"
    return re.sub(r"^.*?-\s*(?=Track)", "", task_name).strip()


def tracks_of(phase_id):
    lb = get(f"/phases/{phase_id}/get_leaderboard/?page_size=all")
    tracks = []
    for t in lb.get("tasks", []):
        cols = [
            {"key": c["key"], "title": c["title"], "sorting": c.get("sorting")}
            for c in t.get("columns", []) if not c.get("hidden")
        ]
        entries = []
        for s in lb.get("submissions", []):
            scores = {
                sc["column_key"]: float(sc["score"])
                for sc in s.get("scores", []) if sc.get("task_id") == t["id"]
            }
            if scores:
                entries.append({"team": s.get("owner"), "submitted": s.get("created_when"), "scores": scores})
        # Codabench returns rows already in leaderboard order
        for i, e in enumerate(entries, 1):
            e["rank"] = i
        tracks.append({
            "task_id": t["id"],
            "name": track_name(t["name"]),
            "columns": cols,
            "total_entries": len(entries),
            "top": entries[:TOP_N],
        })
    return tracks


def main():
    c = get(f"/competitions/{COMPETITION_ID}/")
    phases = []
    for p in c.get("phases", []):
        phases.append({
            "id": p["id"],
            "name": p["name"],
            "start": p.get("start"),
            "end": p.get("end"),
            "status": p.get("status"),  # Previous / Current / Next
            "is_final": p.get("is_final_phase", False),
            "submissions_open": not p.get("is_locked_phase", False),
            "max_submissions_per_day": p.get("max_submissions_per_day") if p.get("has_max_submissions") else None,
            "max_submissions_total": p.get("max_submissions_per_person") if p.get("has_max_submissions") else None,
            "tracks": tracks_of(p["id"]),
        })
    data = {
        "updated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "source": f"{BASE}/competitions/{COMPETITION_ID}/",
        "competition": {
            "id": c["id"],
            "title": c["title"],
            "url": f"https://www.codabench.org/competitions/{COMPETITION_ID}/",
        },
        "participants_count": c.get("participants_count"),
        "submissions_count": c.get("submissions_count"),
        "current_phase": next((p["name"] for p in phases if p["status"] == "Current"), None),
        "next_phase": next((p["name"] for p in phases if p["status"] == "Next"), None),
        "phases": phases,
    }
    os.makedirs(os.path.dirname(OUT) or ".", exist_ok=True)
    with open(OUT, "w") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")
    print(json.dumps(data, indent=2))


if __name__ == "__main__":
    main()
