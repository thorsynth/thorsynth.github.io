"""Keep the pages of the ThorSynth competition on Codabench in step with codabench/pages/.

Usage (from the repository root):
    python codabench/push_pages.py              # dry run: lists the pages that would change, sends nothing
    python codabench/push_pages.py --check      # same, but exits with status 1 if anything differs
    python codabench/push_pages.py --pull       # overwrites codabench/pages/ with the live pages (no token)
    python codabench/push_pages.py --apply      # backs up the live pages, then updates Codabench (token needed)

Options:
    --summary FILE      also write the result as Markdown (used for pull-request comments)
    --token-file PATH   JSON file {"token": "..."}; default: the CODABENCH_TOKEN environment variable
    --competition ID    default 18768
    --backup-dir DIR    where --apply saves the backup (default: codabench/backups, not committed)

Normally --apply runs only in GitHub Actions, after a merge into main, with the token stored as the
repository secret CODABENCH_PUSH_TOKEN (passed to this script as the CODABENCH_TOKEN variable). Dry run, --check and --pull read the public API and need no token.

The token is sent only in the Authorization header to www.codabench.org. It is never printed or written.

Pages are matched by title (competition.yaml `pages:`), plus the terms (competition.yaml `terms:`).

How Codabench updates pages (checked in the Codabench source):
- PATCH /api/competitions/<id>/ replaces the whole list of pages: a page left out is deleted.
  This script therefore always sends every page, with its id.
- The same request requires `whitelist_emails` and replaces it: the script sends back the current list.
Only the content of pages that have a local file is changed. Titles, order and pages without a local
file are kept as they are. Phases, dates, limits and leaderboards are NOT handled here (Codabench editor).
"""
import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone

BASE = "https://www.codabench.org/api"
HERE = os.path.dirname(os.path.abspath(__file__))


def load_token(path):
    if path:
        try:
            with open(path, encoding="utf-8") as f:
                token = json.load(f).get("token", "").strip()
        except FileNotFoundError:
            sys.exit(f"Token file not found: {path}")
        except (json.JSONDecodeError, AttributeError):
            sys.exit(f"Token file is not valid JSON of the form {{\"token\": \"...\"}}: {path}")
    else:
        token = os.environ.get("CODABENCH_TOKEN", "").strip()
    if not token or token.startswith("<"):
        return None
    return token


def request(method, path, token=None, body=None):
    data = json.dumps(body).encode("utf-8") if body is not None else None
    headers = {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "User-Agent": "thorsynth-organizer-script/1.1",
    }
    if token:
        headers["Authorization"] = f"Token {token}"
    req = urllib.request.Request(f"{BASE}{path}", data=data, method=method, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            text = r.read().decode("utf-8")
            ctype = r.headers.get("Content-Type", "")
    except urllib.error.HTTPError as e:
        sys.exit(f"{method} {path} failed: HTTP {e.code}: {e.read()[:500].decode('utf-8', 'replace')}")
    except urllib.error.URLError as e:
        sys.exit(f"{method} {path} failed: {e.reason}")
    if "json" not in ctype:
        sys.exit(f"{method} {path}: expected JSON, got {ctype or 'no content type'} "
                 "(anti-bot page or redirect?). Nothing was changed.")
    return json.loads(text)


def norm(text):
    return (text or "").replace("\r\n", "\n").strip() + "\n"


def bundle_files():
    """(list of (page title, relative file)), terms relative file or None, from competition.yaml."""
    with open(os.path.join(HERE, "competition.yaml"), encoding="utf-8") as f:
        yml = f.read()
    block = re.search(r"^pages:\s*\n((?:[ \t]+.*\n?)+)", yml, re.M)
    if not block:
        sys.exit("No 'pages:' list found in codabench/competition.yaml")
    pairs = [(t.strip().strip("\"'"), rel)
             for t, rel in re.findall(r"-\s*title:\s*(.+?)\s*\n\s*file:\s*(\S+)", block.group(1))]
    terms_m = re.search(r"^terms:\s*(\S+)", yml, re.M)
    return pairs, (terms_m.group(1) if terms_m else None)


def read(rel):
    with open(os.path.join(HERE, rel), encoding="utf-8") as f:
        return norm(f.read())


def write(rel, text):
    with open(os.path.join(HERE, rel), "w", encoding="utf-8", newline="\n") as f:
        f.write(norm(text))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    mode = ap.add_mutually_exclusive_group()
    mode.add_argument("--apply", action="store_true", help="send the update (token needed)")
    mode.add_argument("--check", action="store_true", help="exit 1 if Codabench differs from the files")
    mode.add_argument("--pull", action="store_true", help="overwrite the local files with the live pages")
    ap.add_argument("--summary", help="write a Markdown summary to this file")
    ap.add_argument("--token-file")
    ap.add_argument("--competition", default="18768")
    ap.add_argument("--backup-dir", default=os.path.join(HERE, "backups"))
    args = ap.parse_args()

    token = load_token(args.token_file)
    path = f"/competitions/{args.competition}/"
    # Only --apply uses the token; without one it still reports, and stops only if something must be sent.
    remote = request("GET", path, token if args.apply else None)
    pairs, terms_rel = bundle_files()
    remote_by_title = {p["title"]: p for p in remote["pages"]}

    if args.pull:
        for title, rel in pairs:
            if title in remote_by_title:
                write(rel, remote_by_title[title]["content"])
                print(f"  pulled  {title} -> {rel}")
            else:
                print(f"  WARNING: no page '{title}' on Codabench")
        if terms_rel:
            write(terms_rel, remote.get("terms") or "")
            print(f"  pulled  terms -> {terms_rel}")
        return

    mine = {title: read(rel) for title, rel in pairs}
    files = dict(pairs)
    out, changed = [], []
    for p in sorted(remote["pages"], key=lambda x: x.get("index", 0)):
        new = mine.get(p["title"])
        content = p["content"]
        if new is not None and norm(content) != new:
            changed.append((p["title"], len(norm(content)), len(new)))
            content = new
        out.append({"id": p["id"], "title": p["title"], "content": content, "index": p["index"]})
    missing = [t for t in mine if t not in remote_by_title]
    terms = read(terms_rel) if terms_rel else None
    terms_changed = terms is not None and norm(remote.get("terms")) != terms

    lines = [f"Competition {remote['id']}: {remote['title']}"]
    for t, a, b in changed:
        lines.append(f"  differs     {t:<16} live {a} -> repo {b} characters  ({files[t]})")
    for p in out:
        if p["title"] not in [c[0] for c in changed]:
            lines.append(f"  same        {p['title']}")
    lines.append(f"  {'differs' if terms_changed else 'same':<11} terms")
    for t in missing:
        lines.append(f"  WARNING: page '{t}' has no page with that title on Codabench; it is not created.")
    print("\n".join(lines))

    if args.summary:
        md = ["### Codabench pages", ""]
        if changed or terms_changed:
            md.append("On merge into `main` these will be updated on Codabench:")
            md.append("")
            md += [f"- **{t}** (`codabench/{files[t]}`): {a} → {b} characters" for t, a, b in changed]
            if terms_changed:
                md.append(f"- **Terms** (`codabench/{terms_rel}`)")
        else:
            md.append("No Codabench page changes: Codabench already matches `codabench/pages/`.")
        md += [f"- ⚠️ `{t}` has no page with that title on Codabench: it will not be created." for t in missing]
        md += ["", "_Phases, dates, limits and leaderboards are not synced: change them in the Codabench editor "
               "and record them in `codabench/competition.yaml`._"]
        with open(args.summary, "w", encoding="utf-8") as f:
            f.write("\n".join(md) + "\n")

    if not changed and not terms_changed:
        print("Nothing to update.")
        return
    if args.check:
        sys.exit("Codabench differs from codabench/pages/.")
    if not args.apply:
        print("\nDry run: nothing was sent.")
        return

    if not token:
        sys.exit("--apply needs a token to send these changes: set the CODABENCH_TOKEN secret/variable "
                 "or pass --token-file. Nothing was changed.")
    if "whitelist_emails" not in remote:
        sys.exit("The token is not recognised as an admin of this competition "
                 "(whitelist_emails missing from the response). Nothing was changed.")
    os.makedirs(args.backup_dir, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
    backup = os.path.join(args.backup_dir, f"codabench_backup_{stamp}.json")
    with open(backup, "w", encoding="utf-8") as f:
        json.dump({"pages": remote["pages"], "terms": remote.get("terms")}, f, ensure_ascii=False, indent=2)
    print(f"\nBackup of the live pages saved to {backup}")

    body = {"pages": out, "whitelist_emails": remote["whitelist_emails"]}
    if terms_changed:
        body["terms"] = terms
    request("PATCH", path, token, body)

    after = request("GET", path, token)
    got = {p["title"]: norm(p["content"]) for p in after["pages"]}
    bad = [t for t, _, _ in changed if got.get(t) != mine[t]]
    lost = [p["title"] for p in remote["pages"] if p["title"] not in got]
    terms_bad = terms_changed and norm(after.get("terms")) != terms
    if bad or lost or terms_bad or len(after.get("whitelist_emails", [])) != len(remote["whitelist_emails"]):
        sys.exit(f"Check after update FAILED. Differences: {bad}, missing pages: {lost}, terms: {terms_bad}. "
                 f"Restore from {backup} if needed.")
    print(f"Updated {len(changed)} page(s){' and the terms' if terms_changed else ''}. Verified on Codabench.")


if __name__ == "__main__":
    main()
