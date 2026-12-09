/* ThorSynth live page: renders data/codabench.json, written every 6 h by the GitHub Action
   .github/workflows/codabench-stats.yml (scripts/fetch_codabench.py). */
{
  const DATA_URL = "data/codabench.json";
  const STALE_HOURS = 24; // older than this: yellow "stale" indicator
  const DAY = 864e5;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const fmtDate = s => new Date(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const fmtDateTime = s => new Date(s).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";
  const ago = s => {
    const m = Math.round((Date.now() - new Date(s)) / 6e4);
    if (m < 60) return `${Math.max(m, 1)} min ago`;
    const h = Math.round(m / 60);
    return h < 48 ? `${h} h ago` : `${Math.round(h / 24)} days ago`;
  };
  const days = s => Math.ceil((new Date(s) - Date.now()) / DAY);
  const ST = { Previous: ["done", "Closed"], Current: ["now", "Running"], Next: ["up", "Upcoming"] };

  const render = D => {
    /* sync indicator */
    const age = (Date.now() - new Date(D.updated_at)) / 36e5;
    $("sync").classList.toggle("stale", age > STALE_HOURS);
    $("sync-text").textContent = `Last synced ${fmtDateTime(D.updated_at)} · ${ago(D.updated_at)}`;

    const P = D.phases;
    const cur = P.find(p => p.status === "Current");
    const nxt = P.find(p => p.status === "Next");
    const firstOpen = P.find(p => p.submissions_open && p.status !== "Previous");
    const entries = P.reduce((n, p) => n + (p.status !== "Next" ? Math.max(0, ...p.tracks.map(t => t.total_entries)) : 0), 0);

    /* stat tiles */
    const regEnd = (window.THORSYNTH || {}).registrationEnd ? new Date(window.THORSYNTH.registrationEnd + "T00:00:00Z") : null;
    const tiles = [
      ["Teams registered", D.participants_count, regEnd
        ? (Date.now() <= regEnd.getTime() + DAY ? `Registration is open until ${fmtDate(regEnd)}, 23:59 UTC. Each team registers once, through its leader.` : `Registration closed on ${fmtDate(regEnd)}.`)
        : "Codabench accounts that requested to join. Each team registers once, through its leader."],
      ["Submissions", D.submissions_count, D.submissions_count ? `${entries} on the public leaderboards.` : "None yet: submissions open with the validation phase."],
      ["Current phase", cur ? cur.name : "Between phases", cur ? `Until ${fmtDate(cur.end)}.` : nxt ? `${nxt.name} opens on ${fmtDate(nxt.start)}.` : "The challenge is closed.", true],
      firstOpen && firstOpen.status === "Next"
        ? ["Leaderboard opens in", `${days(firstOpen.start)} day${days(firstOpen.start) === 1 ? "" : "s"}`, `${firstOpen.name} phase, ${fmtDate(firstOpen.start)}.`, true]
        : ["Submissions", firstOpen ? "Open" : "Closed", firstOpen ? `${firstOpen.name}: up to ${firstOpen.max_submissions_per_day} per day.` : "No phase is accepting submissions.", true]
    ];
    $("stats").innerHTML = tiles.map(([k, v, t, word]) =>
      `<div class="px lift stat"><div class="k">${esc(k)}</div><div class="v${word ? " word" : ""}">${esc(v ?? "—")}</div><p>${esc(t)}</p></div>`).join("");

    /* phases table */
    $("phases").innerHTML = P.map(p => {
      const [cls, lab] = ST[p.status] || ["up", p.status];
      const lim = !p.submissions_open ? "No submissions"
        : `Up to ${p.max_submissions_per_day}/day` + (p.max_submissions_total && p.max_submissions_total < 100 ? `, ${p.max_submissions_total} in total` : "");
      const n = p.submissions_open ? Math.max(0, ...p.tracks.map(t => t.total_entries)) : "—";
      return `<tr><td data-l="Phase" class="pn">${esc(p.name)}</td><td data-l="Status"><span class="st ${cls}">${lab}</span></td><td data-l="Opens">${fmtDate(p.start)}</td><td data-l="Closes">${p.end ? fmtDate(p.end) : "—"}</td><td data-l="Submissions" class="lim">${lim}</td><td data-l="Entries" class="n">${n}</td></tr>`;
    }).join("");

    /* standings: only phases that accept submissions */
    const boards = P.filter(p => p.submissions_open);
    let ph = (boards.find(p => p.status === "Current") || boards[0] || {}).id;
    let ti = 0;
    const tabs = (el, items, isOn, onPick) => {
      el.innerHTML = items.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${isOn(x, i)}">${esc(x.label)}</button>`).join("");
      el.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { onPick(+b.dataset.i); draw(); }));
    };
    const draw = () => {
      const phase = boards.find(p => p.id === ph);
      if (!phase) return;
      const track = phase.tracks[ti] || phase.tracks[0];
      tabs($("tr-tabs"), phase.tracks.map(t => ({ label: t.name.replace(" (", " · ").replace(")", "") })), (x, i) => i === ti, i => (ti = i));
      tabs($("ph-tabs"), boards.map(p => ({ label: p.name, id: p.id })), x => x.id === ph, i => (ph = boards[i].id));
      $("live-title").textContent = `${track.name.replace(" (", " · ").replace(")", "")} — ${phase.name}`;
      $("live-count").textContent = track.total_entries ? `${track.total_entries} team${track.total_entries === 1 ? "" : "s"} on the board` : "";
      const cols = track.columns;
      $("live-head").innerHTML = `<tr><th>Rank</th><th>Team</th>${cols.map(c => `<th class="n">${esc(c.title)}${c.sorting === "asc" ? " ↓" : c.sorting === "desc" ? " ↑" : ""}</th>`).join("")}</tr>`;
      const dec = k => (k === "ssim" ? 3 : k === "n_cases" ? 0 : 1);
      $("live-body").innerHTML = track.top.length
        ? track.top.map(e => `<tr><td data-l="Rank"><span class="rk rk${e.rank}">${e.rank}</span></td><td data-l="Team" class="team">${esc(e.team)}</td>${cols.map(c => `<td class="n" data-l="${esc(c.title)}">${e.scores[c.key] == null ? "—" : Number(e.scores[c.key]).toFixed(dec(c.key))}</td>`).join("")}</tr>`).join("")
        : `<tr class="empty"><td colspan="${cols.length + 2}"><div class="live-empty"><b>No entries yet</b><span>${phase.status === "Next"
            ? `Submissions for the ${esc(phase.name.toLowerCase())} phase open on ${fmtDate(phase.start)}${days(phase.start) > 0 ? `, in ${days(phase.start)} days` : ""}.`
            : "No team has submitted to this track yet."}</span></div></td></tr>`;
    };
    if (boards.length) draw();
    else $("live-lb").hidden = true;
  };

  fetch(DATA_URL, { cache: "no-cache" })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(render)
    .catch(() => {
      $("sync").classList.add("err");
      $("sync-text").textContent = "Live data unavailable right now. See the competition on Codabench.";
      $("stats").innerHTML = "";
    });
}
