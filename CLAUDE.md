# ThorSynth website and Codabench pages — instructions for Claude

This repository is the only place where the public content of the ThorSynth challenge changes.
It serves two front ends:
- the website https://thorsynth.github.io/ (GitHub Pages from `main`, plain HTML/CSS/JS, no build step);
- the Codabench competition 18768 (pages and terms in `codabench/pages/`, pushed by a GitHub Action).

These rules apply in every session, on any machine (local PC, remote cluster, cloud).

## Source of truth

1. `RULES.md` — the current rules, one numbered section per topic (R1–R12), each with a **Published in** list.
2. The pages listed there: site HTML and `assets/config.js`, and `codabench/pages/*.md`.
3. Nothing else. These are retired as sources and must not be edited or used to decide content:
   the Claude Docs "ThorSynth website: contenuti", "ThorSynth su Codabench: cosa pubblichiamo" and the per-page
   "ThorSynth · …" docs, and the OneDrive folder `Codabench/launch_v2`.

If you notice the site, Codabench and `RULES.md` disagree, do not pick a winner silently: tell the user and
list the difference in the PR description.

## How to make any change to the challenge

1. `git pull` on `main`, then create a branch with a short descriptive name.
2. Edit the relevant section of `RULES.md` first, and add one line to its **Changelog** (date, section, change).
3. Update **every** page in that section's **Published in** list, site and Codabench, in the same branch.
   Same facts, same numbers, same dates everywhere. Content is in English; keep the existing style
   (short sentences, dates as "1 Feb 2027", deadlines at 23:59 UTC, "sCT", "Codabench").
4. If you changed `assets/config.js`, `assets/site.css`, `assets/site.js` or a logo, bump the `?v=YYYYMMDD` tag
   in the HTML files (see README, "Browser cache").
5. Commit, push the branch and open a pull request. In this environment the GraphQL API may be blocked:
   use `gh api repos/thorsynth/thorsynth.github.io/pulls -f title=… -f head=<branch> -f base=main -f body=…`.
   In the PR body: what changed, which RULES sections, and anything the user must do by hand (see below).
6. Stop there. **Never merge**: the repository owner reviews and merges. Merging publishes the site and, through
   the workflow `Codabench pages`, the Codabench pages.

A change that alters no rule (layout, typo, wording) may skip step 2: say so in the PR and ask the owner to add the
label `no-rules-change`, otherwise the `Rules check` workflow fails.

## What is synced automatically, and what is not

| What | How it reaches the public |
| --- | --- |
| Site pages, `assets/config.js` | GitHub Pages, on merge |
| Codabench pages and terms (`codabench/pages/`) | Workflow `Codabench pages`, on merge (`push_pages.py --apply`) |
| Codabench phases, dates, submission limits, leaderboard, settings | **Not synced.** The owner changes them in the Codabench editor. In the PR, list exactly what to change there, and update `codabench/competition.yaml` to the new values |
| Announcements to participants | Codabench forum (by hand) and the `notice` in `assets/config.js` |

Never run `push_pages.py --apply` yourself, never ask for or handle the Codabench token, and never edit
Codabench through its API or editor. You may run `python codabench/push_pages.py` (dry run) or `--check`.
If Codabench was edited directly (the weekly `Codabench drift` issue), bring it back with
`python codabench/push_pages.py --pull`, reconcile `RULES.md`, and open a PR.

## Mapping: RULES section → pages

| Section | Website | Codabench |
| --- | --- | --- |
| R1 Challenge and tracks | `index.html`, `challenge.html#motivation #task #tracks` | Overview |
| R2 Timeline and phases | `assets/config.js` (timeline, registrationEnd, notice, todayNote), `participate.html#register #phases` | Timeline, Submission (Phases), Overview, Data & access (Split), Rules & FAQ, terms, phase settings (editor) |
| R3 Registration and data access | `participate.html#register`, `index.html` (path), `rules.html#faq` | Overview (How to join), Data & access, Rules & FAQ |
| R4 Data | `challenge.html#data`, `index.html` | Data & access, Overview |
| R5 Pre-processing and registration | `challenge.html#registration`, `rules.html#faq` | Data & access, Rules & FAQ |
| R6 Submission | `participate.html#phases #submission #checklist`, `index.html` | Submission, Rules & FAQ, phase descriptions (editor) |
| R7 Evaluation and ranking | `challenge.html#evaluation`, `rules.html#faq` | Evaluation, Rules & FAQ, leaderboard (editor) |
| R8 Participation rules | `rules.html#rules #faq`, `participate.html#checklist` | Rules & FAQ, terms, Submission |
| R9 Data terms | `rules.html#terms` | Rules & FAQ, terms |
| R10 Awards | `rules.html#awards`, `index.html` | Rules & FAQ |
| R11 Organizers and contact | `organizers.html`, `index.html` | Organizers, Overview |
| R12 Links and resources | `assets/config.js` | Overview, Submission, Organizers |

Codabench page files: Overview `overview.md`, Data & access `data.md`, Evaluation `evaluation.md`,
Submission `submission.md`, Timeline `timeline.md`, Rules & FAQ `rules.md`, Organizers `organizers.md`,
terms `terms.md` (all in `codabench/pages/`). Page titles must not change: `push_pages.py` matches by title.

## Never put in this repository (it is public)

- the Codabench token or any other credential;
- case IDs of validation/test, `mapping.csv`, patient or scanner identifiers, reference CTs, masks, the scoring
  program or reference data;
- the evaluation registrations (DIR A/B methods and parameters) before the test phase ends;
- decisions not yet announced, internal numbers not yet published, reasons and discussion.

Those belong to the organizers' private decision log (Notion database "ThorSynth · Decisioni"). When a change comes
from a decision there, mention the decision title in the PR. If this session has the Notion connector, after the
owner merges, set that decision to "Pubblicata" and link the PR; otherwise remind the user to do it.

## Changes that come up during other work

Working on something else (for example data pre-processing on the cluster) and a challenge change emerges:
- if it is decided, follow "How to make any change" above in this repository;
- if it is only a proposal, do not touch this repository: tell the user, so it goes into the decision log as "Aperta".
