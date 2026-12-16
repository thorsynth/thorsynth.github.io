The two tracks are evaluated and ranked independently.

## Reference CTs

For every validation and test case, the real CT is brought into the MRI space by the organizers with **two deformable registrations (DIR A and DIR B)**, whose methods and parameters are published after the test phase. Each metric is computed against both references and **averaged**. Registrations are applied only to the real CT, never to your sCT, and no registration happens at inference.

## Global metrics

Computed separately for each track on the full HU range: inside the overlap of the MRI and reference CT body masks for Track 1 and inside the lung mask for Track 2, only where the two references agree (confidence mask).

| Metric | Description | Direction |
| --- | --- | --- |
| MAE | Mean absolute error in HU, voxel-wise accuracy | lower is better |
| ME | Mean signed error in HU, systematic bias (ranked on its absolute value) | closer to 0 is better |
| SSIM | Structural similarity, structure and texture | higher is better |

PSNR and the Pearson correlation of HU values are reported for reference only and do not enter the ranking.

## Region-of-interest metrics

For each region, the HU distribution of the synthetic CT is compared with the reference through the absolute difference of the regional mean and of the 10th, 50th and 90th percentiles. Regions are drawn from the tissues that carry the opportunistic biomarkers (lung parenchyma, ascending aorta, thymus, bone, adipose tissue, skeletal muscle); they are segmented by the organizers on both reference CTs, keeping only voxels that belong to the structure in both, and are never released. ROI metrics also include a variant that does not depend on registration: the sCT and the real CT are segmented independently and their HU distributions are compared. You do not need to produce or submit any segmentation.

## Ranking

For each track, teams are ranked on every metric; the final position is the aggregated rank across metrics. Teams whose scores differ by less than the disagreement between the two references are ranked as tied, using a bootstrap over patients. Metric weights and the exact tie rules are published before the validation phase. Further analyses, such as agreement on clinical biomarkers, are reported in the challenge paper and do not affect the ranking.

## Reference CT and known limitation

No perfectly aligned CT exists for a thoracic MRI. The reference is a registered CT, not a perfect ground truth, and residual registration errors are expected, especially at the pleura, diaphragm and heart borders.

To limit the impact of the registration choice on the ranking:
- every metric is averaged over the two references;
- voxel-wise metrics are computed only where the two references agree (confidence mask);
- ROI metrics include a variant that does not depend on registration (sCT and CT segmented independently);
- teams whose scores differ by less than the disagreement between the two references are ranked as tied.

Participants are free to use any registration for training and must declare it in their method description. The challenge paper will report whether the ranking depends on the reference used.

The evaluation code will be published on GitHub, so you can compute the metrics locally on part of the training set.

## The leaderboard on this page

- One table, with the columns of Track 1 and Track 2 grouped separately.
- It shows MAE, |ME| and SSIM, plus *Cases*, the number of cases scored. PSNR, Pearson correlation and ROI metrics are in the detailed results of each submission.
- A track you did not submit shows n/a.
- The validation leaderboard is a guide: only the test phase decides the final ranking, which follows the verification step and is sent to teams on 22 Feb 2027.
