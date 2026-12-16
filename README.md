# ThorSynth @ ISBI 2027 — challenge website

Static website of the ThorSynth challenge (synthetic thoracic CT from 3T Dixon MRI), served with GitHub Pages.
No build step: plain HTML, CSS and JavaScript.

## Structure

| Path | Content |
| --- | --- |
| `index.html` | Home |
| `challenge.html` | Motivation, task, tracks, data, evaluation |
| `participate.html` | Participant guide |
| `live.html` | Live stats from Codabench: registered teams, phases, top 10 per track |
| `rules.html` | Schedule, rules, data terms, awards, FAQ |
| `organizers.html` | Organizing team and contacts |
| `assets/config.js` | **All dates and links**: timeline, Codabench, Zenodo, GitHub, email |
| `assets/site.js` | Shared header and footer, timeline, link handling |
| `assets/live.js` | Renders `data/codabench.json` on the live page |
| `data/codabench.json` | Snapshot of the public Codabench data, written by the GitHub Action |
| `scripts/fetch_codabench.py` | Reads the public Codabench API and writes `data/codabench.json` |
| `.github/workflows/codabench-stats.yml` | Runs the script every 6 hours and commits the JSON if it changed |
| `assets/site.css` | Styles |
| `RULES.md` | **Authoritative rules** of the challenge, with the list of pages that publish each section |
| `CLAUDE.md` | How to change the challenge content (for people and for Claude sessions) |
| `codabench/pages/` | Pages and terms of the Codabench competition, pushed on merge |
| `codabench/competition.yaml` | Page list, plus a record of the phases and settings set in the Codabench editor |
| `codabench/push_pages.py` | Dry run, `--check`, `--pull` and `--apply` against the Codabench API |
| `.github/workflows/codabench-pages.yml` | PR: comment with the Codabench pages that will change; merge: push them |
| `.github/workflows/rules-check.yml` | PR: fails if content pages change without `RULES.md` |
| `.github/workflows/codabench-drift.yml` | Weekly: opens an issue if Codabench was edited outside this repository |

## Editing

- **Dates and links**: edit `assets/config.js` only. Timeline, countdown, announcement bar and buttons update from it.
- **Notice for participants**: fill `notice` in `assets/config.js` (title, sub, text, link, `type` `"warning"` or `"info"`, `until` date). It appears above the title of every page and hides itself after `until`; set `notice: null` to remove it.
- **Registration deadline**: `registrationEnd` in `assets/config.js`, shown in the participant guide, the rules and the live page.
- **Links not public yet**: leave the value empty (`""`). The site shows the link as "coming soon" and makes it clickable as soon as a URL is filled in.
- **Texts and rules**: `RULES.md` is the single source of truth for the rules. Change a section there (with a changelog line) and, in the same pull request, every page listed under its *Published in*: site HTML, `assets/config.js` and `codabench/pages/`. `CLAUDE.md` has the full procedure and the section-to-page map. The `Rules check` workflow fails a PR that changes content pages without `RULES.md` (label `no-rules-change` for layout or wording only).
- **Codabench pages**: `codabench/pages/*.md` are the pages and terms of competition 18768. On a PR, the `Codabench pages` workflow comments which pages will change; on merge into `main` it pushes them with `codabench/push_pages.py --apply`, using the repository secret `CODABENCH_PUSH_TOKEN` (deliberately not `CODABENCH_TOKEN`, which the stats workflow would also pick up and use for its public JSON). Phases, dates, limits and leaderboard are set in the Codabench editor and recorded in `codabench/competition.yaml`. The `Codabench drift` workflow checks every Monday that nobody changed the pages directly on Codabench.
- **Live stats**: nothing to edit by hand. The workflow `Update Codabench stats` refreshes `data/codabench.json` every 6 hours; run it from the Actions tab to refresh now. It uses only public endpoints (`/api/competitions/18768/`, `/api/phases/<id>/get_leaderboard/`). If Codabench answers with something other than JSON, the run fails and the previous file stays in place.

## Publishing

GitHub Pages, branch `main`, folder `/ (root)`. Changes reach `main` only through pull requests approved by the repository owner.

## Browser cache

CSS, JS and logo files are loaded with a version tag (`?v=YYYYMMDD`). After changing
`assets/site.css`, `assets/site.js`, `assets/config.js` or a logo, update the tag in the
HTML files (and in `site.js` for the logos) so browsers download the new version.
