# ThorSynth @ ISBI 2027 — Rules (authoritative)

This file is the single source of truth for the current rules of the ThorSynth challenge.
The website (this repository) and the Codabench competition
[18768](https://www.codabench.org/competitions/18768/) are views of it.

- A change to the challenge starts here: edit the section, add a line to the [Changelog](#changelog),
  then update every page listed under **Published in** for that section, in the same pull request.
- Only what is decided and public goes here. Open questions, reasons behind decisions and anything
  that must stay private until a later phase (for example the evaluation registrations) are kept
  in the organizers' private decision log, never in this public repository.
- Dates are in UTC. A deadline on a date means 23:59 UTC of that date.

Sections: [R1 Challenge and tracks](#r1-challenge-and-tracks) ·
[R2 Timeline and phases](#r2-timeline-and-phases) ·
[R3 Registration and data access](#r3-registration-and-data-access) ·
[R4 Data](#r4-data) ·
[R5 Pre-processing and registration](#r5-pre-processing-and-registration) ·
[R6 Submission](#r6-submission) ·
[R7 Evaluation and ranking](#r7-evaluation-and-ranking) ·
[R8 Participation rules](#r8-participation-rules) ·
[R9 Data terms](#r9-data-terms) ·
[R10 Awards](#r10-awards) ·
[R11 Organizers and contact](#r11-organizers-and-contact) ·
[R12 Links and resources](#r12-links-and-resources) ·
[Changelog](#changelog)

---

## R1 Challenge and tracks

- **Task:** generate a synthetic chest CT (sCT), in Hounsfield Units, from a 3T Dixon MRI of the thorax.
- **Reference standard:** photon-counting CT (PCCT), registered to the MRI and resampled onto the native MRI grid.
- **Motivation:** chest CT carries opportunistic biomarkers (thymic fatty involution, skeletal-muscle and adipose-tissue
  attenuation, trabecular bone attenuation) that need calibrated HU, which MRI cannot provide.
- **Event:** ISBI 2027 challenge, results session in Lausanne, Switzerland, 25–28 May 2027.
- **Tracks:** the same MRI is the input of both; only the target CT kernel changes. Teams enter one or both.
  Each track has its own leaderboard and its own ranking.

| Track | Kernel | Focus | Typical window (orientation only) |
| --- | --- | --- | --- |
| Track 1 – Mediastinal kernel | Br40 | Soft tissue, great vessels, thymus, mediastinal fat | W 400 / L 40 |
| Track 2 – Lung kernel | Bl60 | Lung parenchyma, airways, bone; sharp, high-frequency texture | W 1500 / L −600 |

Metrics are computed on the full HU range, not on these windows.

**Published in:** site `index.html` (hero, tracks, why), `challenge.html#motivation`, `#task`, `#tracks` ·
Codabench *Overview*, competition title and description.

## R2 Timeline and phases

**Status (16 Dec 2026): the release of the training data is on hold**, waiting for the final legal approval of the
Data Use Agreement by the organizers' institution. The data are ready. Accepted participants receive an email with the
Zenodo link when they are released. The phases will be extended to make up for the delay, within the fixed
ISBI 2027 deadlines; updates are posted on the Codabench forum.

| Date | Milestone |
| --- | --- |
| 1 Dec 2026 | Challenge goes live, registration opens on Codabench |
| 14 Dec 2026 (on hold, see above) | Training triplets released to teams with an approved DUA |
| 13 Jan 2027 | Validation MRIs released, validation leaderboard opens |
| 2 – 20 Feb 2027 | Test phase, final submissions |
| 22 Feb 2027 | Final ranking sent to participants |
| 26 Feb 2027 | Challenge paper submission deadline (ISBI 2027) |
| 25–28 May 2027 | Results session at ISBI 2027, Lausanne |

Codabench phases:

| Phase | Dates | Submissions | Leaderboard |
| --- | --- | --- | --- |
| Launch | 1 – 13 Dec 2026 | None (locked phase) | – |
| Open training | 14 Dec 2026 – 12 Jan 2027 | None (locked phase) | – |
| Validation | 13 Jan – 1 Feb 2027 | 2 per day | Public, updated on every submission |
| Test | 2 – 20 Feb 2027 | To be announced | To be announced |

- **Registration** is open during Launch, Open training and Validation, until **1 Feb 2027, 23:59 UTC**.
  It closes when the test phase starts.
- Dates marked *tbc* may move; any change is announced on the Codabench forum.

**Published in:** site `assets/config.js` (`timeline`, `registrationEnd`, `notice`, `todayNote`), rendered on
`index.html` and `rules.html#schedule`; `participate.html#register`, `#phases` ·
Codabench *Timeline*, *Submission* (Phases), *Overview* (How to join), *Data & access* (Split),
*Rules & FAQ*, terms, and the **phase settings** (dates, limits, descriptions: Codabench editor only, see `CLAUDE.md`).

## R3 Registration and data access

1. The team leader creates a Codabench account and opens the ThorSynth competition. One account per team.
2. In the **My Submissions** tab, the team leader ticks the box to accept the terms and confirms. This sends the
   registration request (there is no "Join" button).
3. The team leader requests access to the ThorSynth record on Zenodo, attaching the Data Use Agreement (DUA) signed by
   the team leader.
4. The organizers approve the Codabench request after checking the signed DUA (registration is never auto-approved),
   and approval of the Zenodo request unlocks the download.

**Published in:** site `participate.html#register`, `index.html` (Your path to ISBI), `rules.html#faq` ·
Codabench *Overview* (How to join), *Data & access* (How to get the data), *Rules & FAQ* (FAQ).

## R4 Data

- **Cases:** 150–200 MRI–CT triplets from IRCCS San Raffaele Hospital, Milan, acquired during cardiovascular or
  mediastinal diagnostic work-up. Fully anonymised (personal information, study identifiers and burned-in annotations
  removed). Compressed NIfTI (`.nii.gz`).
- **Images:**

| Image | Acquisition |
| --- | --- |
| MRI (input) | 3T T1-weighted mDixon, Philips MR 7700, native grid about 0.86 × 0.86 × 3 mm; the input is the Dixon water image |
| CT, Track 1 target | Non-contrast PCCT (Siemens Naeotom Alpha), Br40, quantitative iterative reconstruction Q3, 1 mm slices |
| CT, Track 2 target | Same acquisition, Bl60, Q3, 0.4 mm slices |

- MRI and CT were acquired in a single inspiratory breath-hold, mostly on the same day; residual non-rigid misalignment
  (inspiration depth, cardiac motion, positioning) is expected.
- The complete triplet is released to every team, whatever track it enters; each track is evaluated only against its
  own target.
- **Split:**

| Set | Cases | Teams receive | Release |
| --- | --- | --- | --- |
| Training | 110–130 | MRI (Dixon water), Br40 and Bl60 CTs rigidly aligned, `mri_mask`, `overlap_mask`, metadata | 14 Dec 2026 (on hold, see R2) |
| Validation | ~15 | MRI and `mri_mask` | 13 Jan 2027 |
| Test | 40–50 | To be announced | 2 Feb 2027 |

- Teams may define their own internal split of the training set. Reference CTs and ROI masks of validation and test
  are never released. Lung masks (Track 2 evaluation region) are not released.
- **Limitation:** single center, single scanner model per modality; generalisation to other scanners, field strengths
  and CT technologies is out of scope for this edition.

**Published in:** site `challenge.html#data`, `index.html` (hero facts) · Codabench *Data & access* (Images, Split,
Limitations), *Overview* (The task).

## R5 Pre-processing and registration

Released training data:
- Br40 and Bl60 CTs are **rigidly aligned** to the MRI (MRI = fixed image) with the same rigid transform, and resampled
  onto the **native MRI grid** (about 0.86 × 0.86 × 3 mm), not to 1 mm. Teams may resample for training.
- Before resampling, each CT is low-pass filtered in its native space (**anti-aliasing**). Bl60 is resampled from its
  own native grid.
- **Model input is derived from the MRI only** and prepared identically for training, validation and test: the Dixon
  water image cropped around the body (20 mm margin) with unchanged intensities (no masking, bias-field correction or
  normalisation), and `mri_mask` (body within the MRI field of view).
- `overlap_mask` (training only): where both MRI and CT have valid data (body on both, within both fields of view,
  without the CT table). Outside it the CTs are −1024 HU. Intended to restrict the training loss.
- A metadata file lists acquisition details per case, such as the MRI–CT interval.
- **No deformed training CTs are released.** The public pre-processing code includes a recommended deformable
  registration (elastix B-spline, adapted from SynthRAD2025) with a ready-to-use example.

Teams' choices:
- Any registration, or none, may be used to build training pairs, starting from the rigid pairs; it must be stated in
  the method description.
- Pre-processing of the input MRI is free (normalisation, bias-field correction, cropping, resampling), but every sCT
  must have the geometry of its input MRI (size, spacing, origin, direction).
- The pre-processing code (rigid registration, anti-aliasing, recommended deformable registration) is released on
  GitHub; the evaluation code follows, so metrics can be computed locally on part of the training set.

**Published in:** site `challenge.html#registration`, `rules.html#faq` · Codabench *Data & access*
(Registration and pre-processing), *Rules & FAQ* (FAQ).

## R6 Submission

Validation phase (result submission, Codabench does not run the model):
- One `.zip` with one top-level folder per track entered: `track1_br40/` and/or `track2_bl60/`.
- One sCT per validation MRI, named `<case_id>.nii.gz` with the input case ID, in the input MRI geometry.
- Values in HU, compressed NIfTI; int16 recommended, float32 accepted. Values are clipped to [−1024, 3071] HU before
  scoring. Other files are ignored; other formats (`.nii`, `.mha`) count as missing cases.
- A track with missing cases is not scored (n/a); a volume with the wrong geometry is rejected.
- **Each submission replaces the previous one for all tracks**: always include every track entered.
- Limit: 2 submissions per day. Each track is scored as a separate Codabench task, with its own log.
- Codabench storage quota is 15 GB per account; a complete int16 zip for both tracks is about 700 MB.

Test phase: a Docker container with the team's method; how and for which teams it is run, the format and the limits
will be announced.

**Published in:** site `participate.html#phases`, `#submission`, `#checklist`, `index.html` (Your path) ·
Codabench *Submission*, *Rules & FAQ* (FAQ), phase descriptions (editor).

## R7 Evaluation and ranking

- The two tracks are evaluated and ranked independently.
- **Reference CTs:** for each validation and test case the real CT is brought into MRI space by the organizers with two
  deformable registrations (DIR A and DIR B), whose methods and parameters are published after the test phase. Every
  metric is computed against both references and averaged. Registrations are applied only to the real CT, never to
  the sCT; no registration happens at inference.
- **Global metrics** (full HU range; Track 1 inside the overlap of the MRI and reference-CT body masks, Track 2 inside
  the lung mask; only where the two references agree, i.e. the confidence mask):

| Metric | Meaning | Ranking direction |
| --- | --- | --- |
| MAE | Mean absolute error (HU) | lower is better |
| ME | Mean signed error (HU), bias | ranked on \|ME\|, closer to 0 is better |
| SSIM | Structural similarity | higher is better |

  PSNR and Pearson correlation of HU values are reported only and do not enter the ranking.
- **ROI metrics:** absolute difference of the regional mean and of the 10th, 50th and 90th HU percentiles in lung
  parenchyma, ascending aorta, thymus, bone, adipose tissue and skeletal muscle. Regions are segmented by the organizers
  on both reference CTs (voxels in the structure on both) and never released. A registration-free variant segments sCT
  and real CT independently. Teams submit no segmentation.
- **Ranking:** per track, teams are ranked on every metric and the final position is the aggregated rank. Teams whose
  scores differ by less than the disagreement between the two references are tied (bootstrap over patients).
  Metric weights and exact tie rules are published before the validation phase. Further analyses (for example clinical
  biomarker agreement) go in the challenge paper and do not affect the ranking.
- **Leaderboard (Codabench):** one table, Track 1 and Track 2 columns grouped; shows MAE, |ME|, SSIM and *Cases*
  (cases scored); PSNR, Pearson and ROI metrics in the detailed results of each submission; a track not submitted
  shows n/a. The validation leaderboard is a guide; only the test phase decides the final ranking, sent on
  22 Feb 2027 after verification.
- **Known limitation:** the reference is a registered CT, not a perfect ground truth (errors expected at pleura,
  diaphragm, heart borders). The challenge paper reports whether the ranking depends on the reference used.

**Published in:** site `challenge.html#evaluation`, `rules.html#faq` · Codabench *Evaluation*,
*Rules & FAQ* (FAQ), leaderboard settings (editor).

## R8 Participation rules

- One Codabench account per team; the team leader registers and signs the DUA. Each person belongs to one team only;
  no fixed limit on team size.
- Registration requests are accepted until 1 Feb 2027, 23:59 UTC; later requests are declined.
- No manual editing of the synthetic CTs.
- Validation and test MRIs may only be used as input for inference, never in any form of training, including
  unsupervised or self-supervised learning, pseudo-labelling or fine-tuning.
- Publicly available external datasets and pretrained models may be used. Every external dataset, pretrained model or
  weight must be publicly accessible to all participants and disclosed in the method description; private datasets and
  non-public pretrained weights are not permitted.
- Any registration may be used to build training pairs; the method description states which one.
- Members of the organizers' groups may take part but are not eligible for awards.
- Violations may lead to disqualification.

**Published in:** site `rules.html#rules`, `#faq`, `participate.html#checklist` · Codabench *Rules & FAQ*, terms,
*Submission* (Before you upload).

## R9 Data terms

Joining ThorSynth means agreeing to the Data Use Agreement. In short: data only for this challenge and for
non-commercial research as defined in the DUA; no redistribution of the images; no attempt to re-identify patients;
the organizers may publish results, rankings and method descriptions of participating teams. The full DUA is attached
to the access request on Zenodo.

**Published in:** site `rules.html#terms` · Codabench *Rules & FAQ* (Data terms), terms.

## R10 Awards

The best teams of each track are invited to present at the ThorSynth session of ISBI 2027 in Lausanne and to
co-author the joint challenge paper. Certificates and any sponsored prizes are announced before the test phase.

**Published in:** site `rules.html#awards`, `index.html` (Your path) · Codabench *Rules & FAQ* (Awards).

## R11 Organizers and contact

- Organizers: Prof. Alberto Traverso, Marcello Agazzi, Francesco Pisu, Marta Liberotti, Davide Serra,
  Nicolò Pecco, Davide Vignale, Prof. Anna Palmisano, Prof. Antonio Esposito (roles in `codabench/pages/organizers.md`).
- Institutions: S-RACE (San Raffaele AI Centre) and School of Medicine, Vita-Salute San Raffaele University, Milan;
  Department of Advanced Imaging for Personalized Medicine, IRCCS San Raffaele Hospital, Milan.
- Questions on task, data and rules: Codabench forum. DUA, accounts and anything else: info.thorsynth2027@unisr.it.
- Sponsors to be announced.

**Published in:** site `organizers.html`, `index.html` (Organised by) · Codabench *Organizers*, *Overview*.

## R12 Links and resources

| Resource | Link | Purpose |
| --- | --- | --- |
| Website | https://thorsynth.github.io/ | Task, data, metrics, timeline, rules, FAQ |
| Codabench | https://www.codabench.org/competitions/18768/ | Registration, submissions, leaderboard, forum |
| Zenodo | not public yet | Dataset, released on request with the signed DUA |
| GitHub | not public yet | Pre-processing, co-registration and helper scripts, evaluation code, possibly baselines |
| ISBI 2027 | https://biomedicalimaging.org/2027/ | Conference |

**Published in:** site `assets/config.js` (`codabench`, `dataHost`, `github`, `email`, `isbi`) · Codabench *Overview*
(Where everything lives), *Submission* (Help), *Organizers* (Contact).

---

## Changelog

Public changes to the rules, newest first. One line per change, with the date it was published.

| Date | Section | Change |
| --- | --- | --- |
| 2026-12-16 | R2, R4 | Training data release on hold pending the legal approval of the DUA; phases to be extended within the ISBI 2027 deadlines. |
| 2026-12-16 | – | `RULES.md` created as the single source of truth, from the website and the live Codabench pages. |
| 2026-12-15 | R4, R5 | Native MRI grid (no 1 mm resampling), anti-aliasing, Bl60 from its own grid; model input from the MRI only; masks `mri_mask` and `overlap_mask`; Dixon water image only; no deformed training CTs. |
| 2026-12-14 | R5, R7 | Free choice of training registration; evaluation against two deformable references (DIR A, DIR B), published after the test phase. |
