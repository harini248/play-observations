// Play page: final definition, then the weekly reports with a definition
// that rewrites itself as you scroll, highlighting what changed each week.
{
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Words in `cur` that are new compared with `prev` (word-level longest common subsequence).
  function diffHTML(prev, cur) {
    const norm = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
    const a = prev ? prev.split(/\s+/) : [], b = cur.split(/\s+/);
    const A = a.map(norm), Bn = b.map(norm);
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--)
      for (let j = b.length - 1; j >= 0; j--)
        dp[i][j] = A[i] === Bn[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const keep = new Array(b.length).fill(!prev);
    for (let i = 0, j = 0; i < a.length && j < b.length; ) {
      if (A[i] === Bn[j]) { keep[j] = true; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    // group runs of new words into one <mark>
    let out = "", run = [];
    const flush = () => { if (run.length) { out += `<mark>${esc(run.join(" "))}</mark> `; run = []; } };
    b.forEach((w, j) => { if (keep[j]) { flush(); out += esc(w) + " "; } else run.push(w); });
    flush();
    return out.trim();
  }

  // ── Final definition at the top ──
  const finalText = FINAL_DEFINITION.join(" ");
  document.querySelector(".final-def").innerHTML = FINAL_DEFINITION.map((p) => `<p>${esc(p)}</p>`).join("");

  // ── Stages: the four weeks, then the final form ──
  const stages = [
    ...REPORTS.map((r) => ({ key: `week-${r.week}`, label: `Week ${r.week}`, def: r.definition, report: r })),
    { key: "final", label: "Final", def: finalText },
  ];
  stages.forEach((s, i) => { s.html = diffHTML(i ? stages[i - 1].def : "", s.def); });

  const obsFor = (week) => OBSERVATIONS
    .map((o) => ({ o, link: (o.reports || []).find((r) => r.week === week) }))
    .filter((x) => x.link);

  const reportsEl = document.querySelector(".reports");
  reportsEl.innerHTML = stages.map((s, i) => {
    if (!s.report) {
      return `
      <section class="report report-final" id="${s.key}" data-i="${i}">
        <p class="eyebrow">Final Form</p>
        <h2>Where it landed</h2>
        <p class="report-def-inline">${s.html}</p>
        <p>Over four weeks, my definition grew from curiosity alone to include vulnerability, challenge, and the influence of the places and people around us. The last change was the most important: our environment doesn’t compete with our freedom to play. It shapes whether we feel that freedom at all.</p>
        <p><a class="text-link" href="index.html">See every observation on the map →</a></p>
      </section>`;
    }
    const r = s.report;
    const links = obsFor(r.week);
    return `
      <section class="report" id="${s.key}" data-i="${i}">
        <p class="eyebrow">Weekly Report ${r.week}</p>
        <h2>${esc(r.title)}</h2>
        <ul class="tags">
          <li><span>Observed</span> ${esc(r.observed)}</li>
          ${r.readings.map((x) => `<li><span>Reading</span> ${esc(x)}</li>`).join("")}
        </ul>
        <p class="report-def-inline">${s.html}</p>
        ${r.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
        ${links.length ? `
        <div class="connected">
          <p class="connected-title">Connected observations</p>
          ${links.map(({ o, link }) => {
            const c = (CATEGORIES[o.category] || {}).color || "#ccc";
            return `<a class="conn" style="--c:${c}" href="observation.html?id=${encodeURIComponent(o.id)}">
              <i></i><span><strong>${esc(o.title)}</strong>${esc(link.why)}</span><b aria-hidden="true">→</b></a>`;
          }).join("")}
        </div>` : ""}
      </section>`;
  }).join("");

  // ── Sticky definition panel (desktop) ──
  const dots = document.querySelector(".def-dots");
  dots.innerHTML = stages.map((s, i) => `<a href="#${s.key}" data-i="${i}" aria-label="${s.label}"><span>${s.label}</span></a>`).join("");
  const weekEl = document.querySelector(".def-week"), textEl = document.querySelector(".def-text");
  let current = -1;
  function show(i) {
    if (i === current) return;
    current = i;
    weekEl.textContent = stages[i].label === "Final" ? "Final form" : stages[i].label;
    textEl.classList.remove("is-in");
    void textEl.offsetWidth;
    textEl.innerHTML = stages[i].html;
    textEl.classList.add("is-in");
    dots.querySelectorAll("a").forEach((a, k) => a.classList.toggle("is-on", k === i));
  }
  show(0);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) show(+e.target.dataset.i); });
  }, { rootMargin: "-35% 0px -55% 0px" });
  reportsEl.querySelectorAll(".report").forEach((el) => io.observe(el));
}
