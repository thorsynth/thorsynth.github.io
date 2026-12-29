/* ThorSynth site script: shared header/footer, timeline, pixel scanner, small widgets. */
{
  const C = window.THORSYNTH;
  const page = document.body.dataset.page || "home";
  const DAY = 864e5;
  const today = new Date(new Date().toISOString().slice(0, 10) + "T00:00:00Z");
  const d = s => new Date(s + "T00:00:00Z");
  const fmt = (s, o = { day: "numeric", month: "short", year: "numeric" }) => d(s).toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  const T = C.timeline;
  const launched = today >= d(T[0].date);

  /* ---------- header & footer ---------- */
  const nav = [
    ["home", "index.html", "Home"],
    ["challenge", "challenge.html", "Challenge & data"],
    ["participate", "participate.html", "Participant guide"],
    ["live", "live.html", "Live"],
    ["rules", "rules.html", "Rules & FAQ"],
    ["organizers", "organizers.html", "Organizers"]
  ];
  const next = T.find(t => d(t.end || t.date) >= today);
  const regBtn = launched && C.codabench
    ? `<a class="btn cta" href="${C.codabench}" target="_blank" rel="noopener">Register on Codabench</a>`
    : launched
    ? `<a class="btn cta" href="participate.html#register">How to register</a>`
    : `<a class="btn cta" href="participate.html#register">Registration opens ${fmt(T[0].date, { day: "numeric", month: "short" })}</a>`;
  const ann = next
    ? (launched
        ? `<b>${next.label}</b>: ${next.text.charAt(0).toLowerCase() + next.text.slice(1)} on <span class="nowrap">${fmt(next.date)}</span>. <a href="participate.html">Participant guide</a>`
        : `Registration opens on Codabench on <b class="nowrap">${fmt(T[0].date)}</b>. Data access requires a signed Data Access Agreement. <a href="participate.html#register">How to register</a>`)
    : `ThorSynth 2027 is closed. Thank you to all participating teams.`;
  const header = `
    <div class="announce" role="note">${ann}</div>
    <nav class="nav" aria-label="Main">
      <div class="wrap">
        <a class="brand" href="index.html"><img class="m" src="assets/logo-nograd.svg?v=2026120202" alt="" width="495" height="386"><img class="w" src="assets/title.svg?v=2026120202" alt="ThorSynth" width="600" height="160"></a>
        <button class="menu" aria-expanded="false" aria-controls="links">Menu</button>
        <div class="links" id="links">${nav.map(([k, h, l]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</div>
        ${regBtn}
      </div>
    </nav>`;
  const footer = `
    <footer class="foot">
      <div class="wrap">
        <div>
          <a class="brand" href="index.html"><img class="m" src="assets/logo-nograd.svg?v=2026120202" alt="" width="495" height="386"><img class="w" src="assets/title.svg?v=2026120202" alt="ThorSynth" width="600" height="160"></a>
          <p style="margin-top:12px">Synthetic thoracic CT from 3T Dixon MRI. A challenge of the IEEE International Symposium on Biomedical Imaging 2027, Lausanne.</p>
        </div>
        <div><h4>Challenge</h4><a href="challenge.html">Task & tracks</a><a href="challenge.html#data">Data</a><a href="challenge.html#evaluation">Evaluation</a><a href="live.html">Live stats</a></div>
        <div><h4>Take part</h4><a href="participate.html">Participant guide</a><a href="participate.html#submission">Submission format</a><a href="rules.html">Rules & FAQ</a>${C.codabench ? `<a href="${C.codabench}" target="_blank" rel="noopener">Codabench page</a>` : `<span class="soon-f">Codabench page · coming soon</span>`}</div>
        <div><h4>Contact</h4><a href="mailto:${C.email}">${C.email}</a>${C.github ? `<a href="${C.github}" target="_blank" rel="noopener">Scripts on GitHub</a>` : `<span class="soon-f">Scripts on GitHub · coming soon</span>`}<a href="${C.isbi}" target="_blank" rel="noopener">ISBI 2027</a></div>
      </div>
      <div class="legal">Organised by IRCCS San Raffaele Hospital and Vita-Salute San Raffaele University, Milan, Italy. Dates are provisional until the challenge launch.</div>
    </footer>`;
  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  /* ---------- participant notice (config.js > notice) ---------- */
  // Rendered inside the hero (home) or the page header (inner pages), above the title.
  const N = C.notice;
  const host = document.querySelector(".hero .wrap > div, .page-head .wrap");
  if (N && host && (!N.until || today <= d(N.until))) {
    const box = document.createElement("div");
    box.className = "notice " + (["info", "alert"].includes(N.type) ? N.type : "warning");
    box.setAttribute("role", "status");
    box.innerHTML = `<span class="n-lab"><i aria-hidden="true"></i><span></span></span>${N.sub ? '<span class="n-sub"></span>' : ""}${N.text ? '<span class="n-det"></span>' : ""}`;
    box.querySelector(".n-lab span").textContent = N.title;
    if (N.sub) box.querySelector(".n-sub").textContent = N.sub;
    if (N.text) {
      const det = box.querySelector(".n-det");
      det.textContent = N.text + " ";
      if (N.link && N.link.href) {
        const a = document.createElement("a");
        a.href = N.link.href; a.textContent = (N.link.label || "More") + " ›";
        if (/^http/.test(N.link.href)) { a.target = "_blank"; a.rel = "noopener"; }
        det.appendChild(a);
      }
    }
    host.prepend(box);
  }
  const navEl = document.querySelector(".nav");
  const menuBtn = document.querySelector(".menu");
  menuBtn.addEventListener("click", () => {
    const open = navEl.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });

  /* ---------- config-driven links and dates ---------- */
  // Links read from config.js. An empty value means the resource is not public yet:
  // buttons and "more" links become a disabled "coming soon" label, inline links become plain text.
  document.querySelectorAll("[data-link]").forEach(a => {
    const v = C[a.dataset.link];
    if (v) { a.href = v; if (/^http/.test(v)) { a.target = "_blank"; a.rel = "noopener"; } return; }
    const label = a.textContent.replace(/[›\s]+$/, "").trim();
    const el = document.createElement("span");
    if (a.classList.contains("btn") || a.classList.contains("go") || a.classList.contains("more")) {
      el.className = a.className + " soon";
      el.setAttribute("aria-disabled", "true");
      el.innerHTML = `${label} <em>coming soon</em>`;
    } else {
      el.textContent = label;
    }
    a.replaceWith(el);
  });
  document.querySelectorAll("[data-date]").forEach(el => {
    const t = T.find(x => x.label === el.dataset.date);
    if (t) el.textContent = fmt(t.date) + (t.end ? " – " + fmt(t.end) : "");
  });
  document.querySelectorAll("[data-regend]").forEach(el => { el.textContent = C.registrationEnd ? fmt(C.registrationEnd) : "the end of the validation phase"; });
  document.querySelectorAll("[data-email]").forEach(el => { el.textContent = C.email; if (el.tagName === "A") el.href = "mailto:" + C.email; });

  /* ---------- level-bar timeline ---------- */
  // Stops: past (solid), active (yellow), future (dashed placeholder).
  // A phase stays active from its date until the next milestone starts; the last one until its own end date.
  // Before the first milestone a "Today" stop (C.todayNote) is shown instead.
  const lastStart = T.reduce((k, t, i) => (d(t.date) <= today ? i : k), -1);
  const last = T[T.length - 1];
  const cur = lastStart === T.length - 1 && today > d(last.end || last.date) ? T.length : lastStart;
  const stateOf = t => { const i = T.indexOf(t); return i < cur ? "done" : i === cur ? "now" : "future"; };
  const todayStop = { date: today.toISOString().slice(0, 10), label: "Today", text: C.todayNote || "", today: true };
  const withToday = cur < 0 ? [todayStop, ...T] : T.slice();
  const short = { day: "numeric", month: "short" };

  const tl = document.getElementById("timeline");
  if (tl) {
    tl.style.setProperty("--n", withToday.length);
    tl.innerHTML = withToday.map((t, i) => {
      const st = t.today ? "now today" : stateOf(t);
      const sameMonth = t.end && t.date.slice(0, 7) === t.end.slice(0, 7);
      const when = !t.end ? fmt(t.date, short) : sameMonth ? fmt(t.date, { day: "numeric" }) + "–" + fmt(t.end, short) : fmt(t.date, short) + "–" + fmt(t.end, short);
      return `<div class="stop ${st}">
        <div class="bar" aria-hidden="true"></div>
        <div class="when">${when}${t.tbc ? '<span class="tbc">tbc</span>' : ""}</div><div class="what">${t.label}</div><div class="txt">${t.text}</div></div>`;
    }).join("");
    const nx = document.getElementById("next");
    if (nx && next) {
      const days = Math.ceil((d(next.date) - today) / DAY);
      nx.innerHTML = days > 0
        ? `<span class="big">${days} day${days === 1 ? "" : "s"}</span><span>to <b>${next.label}</b> (${fmt(next.date)}): ${next.text}. All deadlines 23:59 UTC.</span>`
        : `<span class="big">Now</span><span><b>${next.label}</b> is running until ${fmt(next.end || next.date)}.</span>`;
    }
  }

  /* ---------- vertical schedule ---------- */
  const vt = document.getElementById("schedule-list");
  if (vt) {
    const F = { day: "numeric", month: "long", year: "numeric" };
    vt.innerHTML = withToday.map((t, i) => {
      const st = t.today ? "now today" : ({ done: "past", now: "now", future: "future" })[stateOf(t)];
      return `<li class="${st}"><span class="dot" aria-hidden="true"></span><div class="d">${fmt(t.date, F)}${t.end ? "<br>– " + fmt(t.end, F) : ""}${t.tbc ? " (tbc)" : ""}</div><div><b>${t.label}</b><span class="t">${t.text}</span></div></li>`;
    }).join("");
  }

  /* ---------- copy buttons ---------- */
  document.querySelectorAll(".code").forEach(box => {
    const b = document.createElement("button");
    b.className = "copy"; b.type = "button"; b.textContent = "Copy";
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(box.querySelector("pre").innerText); b.textContent = "Copied"; }
      catch (e) { b.textContent = "Select and copy"; }
      setTimeout(() => (b.textContent = "Copy"), 1600);
    });
    box.appendChild(b);
  });
}
