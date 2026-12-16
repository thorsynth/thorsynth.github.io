## Phases

| Phase | Dates | What happens | Submissions | Leaderboard |
| --- | --- | --- | --- | --- |
| Launch | 1 – 13 Dec 2026 | Join on Codabench (tick the terms box in *My Submissions*) and request data access on Zenodo | None | – |
| Open training | 14 Dec 2026 – 12 Jan 2027 | Train your models on the training triplets | None | – |
| Validation | 13 Jan – 1 Feb 2027 | Upload sCTs for the ~15 validation MRIs to iterate and check your pipeline | 2 per day | Public, updated on every submission |
| Test | 2 – 20 Feb 2027 | A Docker container of your method; how it is run on the 40–50 test MRIs will be announced | To be announced | To be announced |

You can join the challenge until 1 Feb 2027, 23:59 UTC.

In the validation phase Codabench does not run your model: you upload synthetic CTs and the organizers' scoring program evaluates them.

## Validation submission format

Upload a single .zip with one folder for each track you enter:

```
submission.zip
├── track1_br40/
│   ├── <case_id>.nii.gz
│   └── ...
└── track2_bl60/
    ├── <case_id>.nii.gz
    └── ...
```

- Put the track folders at the top of the zip. Leave out the folder of a track you do not enter.
- One sCT per validation MRI, named with the input case ID.
- Same geometry as the input MRI: size, spacing, origin and direction. Pre-processing of the MRI is free, but the sCT must be returned in the input MRI geometry.
- Values in Hounsfield Units, stored as compressed NIfTI. We recommend int16; float32 is accepted. Values are clipped to [−1024, 3071] HU before scoring.
- Other files are ignored.

## How to prepare and upload a validation submission

1. Run your model on each validation MRI.
2. Save each synthetic CT as `<case_id>.nii.gz`, in Hounsfield Units, with the geometry of its input MRI.
3. Put the files in `track1_br40/` and/or `track2_bl60/` and zip the folders, for example `zip -r submission.zip track1_br40 track2_bl60`.
4. During the validation phase, upload the zip from *My Submissions*.
5. Open your submission to read the log of each track, then check *Results*: the *Cases* column shows how many cases were scored.

## Before you upload

- Every validation case has an sCT for each track you enter. A track with missing cases is not scored: it shows n/a and the log lists the missing cases.
- Geometry matches the input MRI; the scoring program rejects mismatched volumes.
- No manual editing of the synthetic CTs.
- Validation and test MRIs are used only as input for inference, never in any form of training.

## How submissions work on Codabench

- **Each submission replaces the previous one for all tracks.** Always include every track you participate in: a zip with only Track 1 leaves Track 2 at n/a.
- **Check the logs.** Each track is scored as a separate task; open your submission to read what the scoring program found.
- **Storage quota.** Every Codabench account has a 15 GB storage quota, and your submissions count towards it. A complete validation zip for both tracks is about 700 MB in int16, so the quota fills after about 20 submissions. Delete old submissions under *Profile → Resources* to free space; the submission shown on the leaderboard cannot be deleted. float32 files double the size.

## Common submission errors

- A track folder with another name (for example `Track1/`): the track is not scored and shows n/a; the log lists the folders found.
- A missing case, or a file not named with its case ID: the track shows n/a and the log lists the missing cases.
- Files in another format (for example `.nii` or `.mha`): they are ignored, so their cases count as missing.
- A volume whose geometry differs from the input MRI: it is rejected.
- A zip with only one track when you take part in both: the other track goes back to n/a.

## Test phase

The test phase will require a Docker container with your method; how and for which teams it is run will be announced later.

## Help

Questions about the task, data or rules go on the Codabench forum, so every team sees the answer. For DUA and account matters, write to info.thorsynth2027@unisr.it.
