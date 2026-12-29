/* ThorSynth site configuration.
   Edit this file only: every link and date on the site is read from here. */
window.THORSYNTH = {
  // TODO: replace with the real Codabench competition URL once published
  codabench: "https://www.codabench.org/competitions/18768/", // Codabench competition page
  get codabenchLeaderboard() { return this.codabench ? this.codabench + "#/results-tab" : ""; },
  get codabenchPhases() { return this.codabench ? this.codabench + "#/pages-tab" : ""; },
  daa: "https://zenodo.org/records/25759214", // Data Access Agreement to download and sign (its own Zenodo record)
  dataHost: "https://zenodo.org/records/25213377", // Zenodo record (restricted access, request + signed DAA): empty = "coming soon"
  github: "https://github.com/thorsynth/thorsynth-challenge", // pre-processing, co-registration, helper scripts (and possibly baselines): empty = "coming soon"
  email: "info.thorsynth2027@unisr.it",
  registrationEnd: "2027-02-01",       // last day to request to join on Codabench (end of validation, 23:59 UTC)
  isbi: "https://biomedicalimaging.org/2027/",
  // Notice for participants, shown at the top of every page (above the title).
  // type: "warning" (amber), "alert" (red) or "info" (blue). Shown until the end of the day in `until` (UTC); set notice: null to hide it.
  notice: {
    type: "info",
    title: "Training data available",
    sub: "Updated phase dates to be announced",
    text: "The training data can now be requested on Zenodo with the signed Data Access Agreement. Sorry for the delay, and thank you for your patience. We will extend the challenge phases to make up for it: the updated schedule will be published here and on the Codabench forum as soon as the ISBI 2027 organizers confirm it.",
    link: { href: "participate.html#register", label: "How to get the data" }
  },
  todayNote: "", // shown on the \"Today\" marker of the timeline

  // Timeline: ISO dates (end = optional). Deadlines are 23:59 UTC.
  timeline: [
    { date: "2026-12-01", label: "Launch", text: "Challenge goes live, registration opens on Codabench (open until 1 Feb)" },
    { date: "2026-12-29", label: "Training data", text: "Training triplets released to teams with an approved DAA" },
    { date: "2027-01-13", label: "Validation", text: "Validation MRIs released, leaderboard opens" },
    { date: "2027-02-02", end: "2027-02-20", label: "Test", text: "Test phase, final submissions (format to be announced)" },
    { date: "2027-02-22", label: "Results", text: "Final ranking sent to participants" },
    { date: "2027-02-26", label: "Papers", text: "Challenge paper submission deadline (ISBI 2027)" },
    { date: "2027-05-25", end: "2027-05-28", label: "ISBI 2027", text: "Results session in Lausanne, Switzerland" }
  ]
};
