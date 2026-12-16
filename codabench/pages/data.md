## Task

Generate a synthetic chest CT (sCT) from a 3T Dixon MRI of the thorax. The reference standard is photon-counting CT (PCCT), registered to the MRI and resampled onto the native MRI grid. The same MRI is the input for both tracks; only the target reconstruction kernel changes.

## Images

Each case is a triplet acquired at IRCCS San Raffaele Hospital, Milan, during cardiovascular or mediastinal diagnostic work-up:

| Image | Acquisition |
| --- | --- |
| MRI (input) | 3T T1-weighted mDixon, Philips MR 7700, native grid about 0.86 × 0.86 × 3 mm |
| CT, Track 1 target | Non-contrast PCCT (Siemens Naeotom Alpha), Br40 kernel, quantitative iterative reconstruction Q3, 1 mm slices |
| CT, Track 2 target | Same acquisition, Bl60 kernel, Q3, 0.4 mm slices |

MRI and CT were both acquired in a single inspiratory breath-hold, mostly on the same day. Residual non-rigid misalignment (inspiration depth, cardiac motion, positioning) is expected. The input is the Dixon water image.

The complete triplet is released to every team, whatever track it enters: you may use both CT reconstructions during development, but each track is evaluated only against its own target.

## Registration and pre-processing

- Training CTs (Br40 and Bl60) are **rigidly aligned** to the MRI (the MRI is the fixed image) and resampled onto the native MRI grid (about 0.86 × 0.86 × 3 mm). The same rigid transform is applied to both kernels. The data are not resampled to 1 mm; you may resample them for training.
- Before resampling, each CT is low-pass filtered in its native space (anti-aliasing), so that the much finer CT detail does not fold into spurious noise on the coarser MRI grid. Bl60 is resampled from its own native grid.
- Everything you receive as model input is derived from the MRI only and prepared identically for training, validation and test: the Dixon water image, cropped around the body (20 mm margin) with unchanged intensities (no masking, bias-field correction or normalisation), and an **MRI mask** (`mri_mask`: body within the MRI field of view).
- An **overlap mask** (`overlap_mask`), training only, marks where both MRI and CT have valid data (body on both, within both fields of view, without the CT table). Outside it the CTs are set to −1024 HU. Use it to restrict your loss. Lung masks define the evaluation region of Track 2 and are not released.
- A metadata file lists, for each case, acquisition details such as the MRI–CT interval.
- Images are fully anonymised: personal information, study identifiers and burned-in annotations are removed.
- Files are compressed NIfTI (.nii.gz).

### Deformable registration

No deformed training CTs are released. The public pre-processing code includes a recommended deformable registration (elastix B-spline, adapted from SynthRAD2025) that you can run on the training data if you want deformably aligned pairs.

### Your choices

- You are free to use any registration to build your training pairs, or none, starting from the released rigid pairs. The public code includes a ready-to-use deformable example. State the one you used in your method description.
- Pre-processing of the input MRI is free (normalisation, bias-field correction, cropping, resampling), but every submitted sCT must have the geometry of the input MRI (size, spacing, origin, direction).
- The pre-processing code (rigid registration, anti-aliasing and the recommended deformable registration) is public on GitHub, so you can see exactly how the training pairs were built. The evaluation code will follow, so you can compute the metrics locally on part of the training set.

## Split

| Set | Cases | You get | Release |
| --- | --- | --- | --- |
| Training | 110–130 | MRI (Dixon water image), both CTs rigidly aligned, MRI mask, overlap mask, metadata | 14 Dec 2026 |
| Validation | ~15 | MRI and MRI mask | 13 Jan 2027 |
| Test | 40–50 | To be announced | 2 Feb 2027 |

Within the training set you are free to define your own internal training/validation split. Reference CTs and ROI masks of the validation and test sets are never released.

## How to get the data

1. The team leader creates a Codabench account and requests to join ThorSynth from this page (one account per team).
2. Open the ThorSynth record on Zenodo and request access, attaching the Data Use Agreement signed by the team leader.
3. Once the organizers approve the request, the download is unlocked.

## Limitations

The dataset comes from a single center, with a single scanner model per modality. Generalisation to other scanners, field strengths and CT technologies is outside the scope of this first edition.
