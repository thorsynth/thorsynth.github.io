# ThorSynth @ ISBI 2027 — website

Static website of the ThorSynth challenge (synthetic thoracic CT from 3T Dixon MRI): https://thorsynth.github.io/

This repository only holds the published site and is updated automatically by the organizers.
Pull requests and issues here are not followed: questions about the challenge go on the
[Codabench forum](https://www.codabench.org/competitions/18768/), anything else to info.thorsynth2027@unisr.it.

The live statistics (`data/codabench.json`) are refreshed every 6 hours by `.github/workflows/codabench-stats.yml`,
which runs `scripts/fetch_codabench.py` against the public Codabench API.
