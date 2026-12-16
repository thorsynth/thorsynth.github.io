## Rules

- One Codabench account per team. The team leader registers and signs the DUA. Each person may belong to one team only. Registration requests are accepted until the end of the validation phase (1 Feb 2027, 23:59 UTC); later requests are declined.
- No manual editing of the synthetic CTs.
- Validation and test MRIs may only be used as input for inference. They must not be used in any form of training, including unsupervised or self-supervised learning, pseudo-labelling or fine-tuning.
- Publicly available external datasets and pretrained models may be used. Any external dataset, pretrained model or model weights must be publicly accessible to all participants and disclosed in the method description; private datasets and non-public pretrained weights are not permitted.
- Any registration may be used to build training pairs. The method description must state which one was used.
- Members of the organizers' groups may take part but are not eligible for awards.
- Violations may lead to disqualification.

## Data terms

By joining ThorSynth you agree to the Data Use Agreement. In short: data may be used only for this challenge and for non-commercial research as defined in the DUA; redistribution of the images is not allowed; no attempt to re-identify patients; the organizers may publish results, rankings and method descriptions of participating teams.

## Awards

The best teams of each track are invited to present their method at the ThorSynth session of ISBI 2027 in Lausanne and to co-author the joint challenge paper. Certificates and any sponsored prizes will be announced before the test phase.

## FAQ

| Question | Answer |
| --- | --- |
| How do I register? I cannot find a "Join" button. | Registration is done from the **My Submissions** tab: tick the box to accept the terms and confirm. Your request is then reviewed by the organizers, who also check the team leader's signed Data Use Agreement. |
| Can I enter only one track? | Yes. Submit synthetic CTs only for that track. Each track has its own ranking. |
| Why does registration need manual approval? | The images are clinical data. Access is granted only after the team leader's signed Data Use Agreement is received and checked. |
| Does Codabench run my model? | Not in the validation phase: you upload synthetic CTs and the scoring program evaluates them. The test phase will require a Docker container with your method; details will be announced later. |
| Which Dixon contrasts are provided? | The water image, the same contrast given as input in the validation and test phases. |
| Which registration should I use for training? | Any, or none. The training data provide rigidly aligned CTs, and the public pre-processing code includes a recommended deformable registration. State the registration you used in your method description. |
| How is the reference CT for validation and test built? | The organizers register the real CT to the MRI with two deformable registrations and average every metric over the two references. See the Evaluation page. |
| How many people can be in a team? | There is no fixed limit, but each person may belong to one team only. |
| Where do I ask a question? | On the Codabench forum, so all teams see the answer. Account and DUA matters: the challenge email. |
