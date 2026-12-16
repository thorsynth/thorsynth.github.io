# ThorSynth: Synthetic thoracic CT from 3T Dixon MRI

*ISBI 2027 challenge · Lausanne, 25–28 May 2027*

Turn a radiation-free thoracic MRI into a calibrated CT in Hounsfield Units, benchmarked against photon-counting CT. Two tracks, one for each reconstruction kernel.

---

## How to join

1. Sign in to Codabench (or create an account) and open this competition.
2. Go to the **My Submissions** tab.
3. Tick the box to accept the terms and confirm. This sends your registration request.
4. Wait for approval from the organizers. Approval also requires the Data Use Agreement signed by the team leader and attached to the access request on Zenodo.

Registration is open until 1 Feb 2027, 23:59 UTC (end of the validation phase).

> If you cannot find a "Join" button, this is expected: registration is done from **My Submissions**.

## The task

Generate a synthetic chest CT (sCT) from a 3T Dixon MRI of the thorax. The reference standard is photon-counting CT (PCCT), registered to the MRI and resampled onto the native MRI grid. The dataset contains 150–200 MRI–CT triplets from IRCCS San Raffaele Hospital, Milan.

## Two tracks

Teams enter one or both tracks. Each track has its own leaderboard and its own ranking.

| Track | Kernel | Focus |
| --- | --- | --- |
| Track 1 – Mediastinal kernel | Br40 | Soft tissue, great vessels, thymus and mediastinal fat, where small HU differences carry the clinical signal. |
| Track 2 – Lung kernel | Bl60 | Lung parenchyma, airways and bone, with the sharp, high-frequency texture of a lung reconstruction. |

## Why chest CT from MRI?

Chest CT carries opportunistic biomarkers (thymus, body composition, bone density) that depend on calibrated Hounsfield Units, which MRI cannot provide. ThorSynth benchmarks MRI-to-CT synthesis against photon-counting CT, so patients scanned with MRI can benefit too.

## Where everything lives

| Where | What |
| --- | --- |
| [Challenge website](https://thorsynth.github.io/) | Task, data description, metrics, timeline, rules and FAQ |
| Codabench (this page) | Team registration, submissions, the validation leaderboard and the forum |
| Zenodo | The dataset, released on request once your signed Data Use Agreement is approved |
| GitHub | Pre-processing, co-registration and helper scripts for working with the data, and possibly baselines |

## Organised by

S-RACE San Raffaele AI Centre, Vita-Salute San Raffaele University, and the Department of Advanced Imaging for Personalized Medicine, IRCCS San Raffaele Hospital, Milan, Italy.
