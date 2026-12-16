/* ThorSynth site configuration.
   Edit this file only: every link and date on the site is read from here. */
window.THORSYNTH = {
  // TODO: replace with the real Codabench competition URL once published
  codabench: "https://www.codabench.org/competitions/18768/", // Codabench competition page
  get codabenchLeaderboard() { return this.codabench ? this.codabench + "#/results-tab" : ""; },
  get codabenchPhases() { return this.codabench ? this.codabench + "#/pages-tab" : ""; },
  get dua() { return this.dataHost; },  // the DUA is attached to the access request on Zenodo
  dataHost: "",                       // Zenodo record (restricted access, request + DUA): empty = "coming soon"
  github: "",                         // pre-processing, co-registration, helper scripts (and possibly baselines): empty = "coming soon"
  email: "info.thorsynth2027@unisr.it",
  registrationEnd: "2027-02-01",       // last day to request to join on Codabench (end of validation, 23:59 UTC)
  isbi: "https://biomedicalimaging.org/2027/",
  // Notice for participants, shown at the top of every page (above the title).
  // type: "warning" (amber), "alert" (red) or "info" (blue). Shown until the end of the day in `until` (UTC); set notice: null to hide it.
  notice: {
    type: "alert",
    title: "Hang tight: training data release on hold",
    sub: "Phases will be extended to make up for the delay, within the fixed ISBI 2027 deadlines",
    text: "The training data are ready, but their release is waiting for the final legal approval of the Data Use Agreement by our institution, which is taking longer than expected. We will release them as soon as the approval is granted, and all accepted participants will receive an email with the link to the Zenodo record. We will extend the challenge phases to make up for the delay, though still within the deadline set by ISBI 2027. Updates will be posted on the Codabench forum. Sorry for the wait.",
    link: { href: "https://www.codabench.org/competitions/18768/", label: "Follow updates on Codabench" }
  },
  todayNote: "Waiting for ISBI 2027 approval", // shown on the \"Today\" marker of the timeline

  // Timeline: ISO dates (end = optional). Deadlines are 23:59 UTC.
  timeline: [
    { date: "2026-12-01", label: "Launch", text: "Challenge goes live, registration opens on Codabench (open until 1 Feb)" },
    { date: "2026-12-14", label: "Training data", text: "Training triplets released to teams with an approved DUA" },
    { date: "2027-01-13", label: "Validation", text: "Validation MRIs released, leaderboard opens" },
    { date: "2027-02-02", end: "2027-02-20", label: "Test", text: "Test phase, final submissions (format to be announced)" },
    { date: "2027-02-22", label: "Results", text: "Final ranking sent to participants" },
    { date: "2027-02-26", label: "Papers", text: "Challenge paper submission deadline (ISBI 2027)" },
    { date: "2027-05-25", end: "2027-05-28", label: "ISBI 2027", text: "Results session in Lausanne, Switzerland" }
  ]
};
