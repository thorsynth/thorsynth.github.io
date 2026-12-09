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

## Editing

- **Dates and links**: edit `assets/config.js` only. Timeline, countdown, announcement bar and buttons update from it.
- **Notice for participants**: fill `notice` in `assets/config.js` (title, sub, text, link, `type` `"warning"` or `"info"`, `until` date). It appears above the title of every page and hides itself after `until`; set `notice: null` to remove it.
- **Registration deadline**: `registrationEnd` in `assets/config.js`, shown in the participant guide, the rules and the live page.
- **Links not public yet**: leave the value empty (`""`). The site shows the link as "coming soon" and makes it clickable as soon as a URL is filled in.
- **Texts**: page texts come from the shared content document and are synced into the HTML files through pull requests.
- **Live stats**: nothing to edit by hand. The workflow `Update Codabench stats` refreshes `data/codabench.json` every 6 hours; run it from the Actions tab to refresh now. It uses only public endpoints (`/api/competitions/18768/`, `/api/phases/<id>/get_leaderboard/`). If Codabench answers with something other than JSON, the run fails and the previous file stays in place.

## Publishing

GitHub Pages, branch `main`, folder `/ (root)`. Changes reach `main` only through pull requests approved by the repository owner.

## Browser cache

CSS, JS and logo files are loaded with a version tag (`?v=YYYYMMDD`). After changing
`assets/site.css`, `assets/site.js`, `assets/config.js` or a logo, update the tag in the
HTML files (and in `site.js` for the logos) so browsers download the new version.
