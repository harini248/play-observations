// Homepage: short definition + "Play is Everywhere" deck, one panel per feeling.
{
  const def = document.querySelector(".intro-def");
  if (def) def.textContent = window.SHORT_DEFINITION || "";

  const deck = document.querySelector(".deck");
  if (deck) {
    const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    const total = OBSERVATIONS.length;
    const lede = document.querySelector(".everywhere .lede");
    if (lede) lede.textContent = `Over 4–5 weeks, our class recorded ${total} moments of play in the real world. Here they are grouped by the feeling each one gave off. Open a feeling to see its moments, or show them on the map.`;

    const groups = Object.keys(CATEGORIES)
      .map((key) => ({ key, cat: CATEGORIES[key], items: OBSERVATIONS.filter((o) => o.category === key) }))
      .filter((g) => g.items.length);

    deck.innerHTML = groups.map((g, gi) => {
      // a quote from the group to give each feeling a voice
      const voice = g.items.find((o) => o.insight && o.insight.length > 40 && o.insight.length < 170) || g.items[0];
      return `
      <article class="obs${gi === 0 ? " is-open" : ""}" role="listitem" style="--c:${g.cat.color}" data-cat="${g.key}">
        <button class="obs-tab" type="button" aria-expanded="${gi === 0}" aria-label="${esc(g.cat.label)}, ${g.items.length} observations">
          <span class="obs-num">${g.items.length}</span>
          <span class="obs-tab-label">${esc(g.cat.label)}</span>
        </button>
        <div class="obs-body">
          <div class="obs-top">
            <div>
              <p class="obs-cat"><i></i>${g.items.length} observation${g.items.length === 1 ? "" : "s"}</p>
              <h3>${esc(g.cat.label)}</h3>
            </div>
            <button class="obs-map" type="button">Show on map</button>
          </div>
          <p class="obs-voice">“${esc(voice.insight)}”</p>
          <ul class="obs-list">
            ${g.items.map((o) => `
            <li><a href="observation.html?id=${encodeURIComponent(o.id)}">
              <span class="obs-list-title">${esc(o.title)}</span>
              <span class="obs-list-meta">${esc(o.when.split(",").slice(0, 2).join(","))} · ${esc(o.where)}</span>
              <b aria-hidden="true">→</b>
            </a></li>`).join("")}
          </ul>
        </div>
      </article>`;
    }).join("");

    const cards = [...deck.querySelectorAll(".obs")];
    const open = (card) => {
      cards.forEach((c) => {
        const on = c === card;
        c.classList.toggle("is-open", on);
        c.querySelector(".obs-tab").setAttribute("aria-expanded", on);
      });
    };
    cards.forEach((c) => {
      c.querySelector(".obs-tab").addEventListener("click", () => open(c));
      c.addEventListener("mouseenter", () => { if (matchMedia("(hover: hover) and (min-width: 721px)").matches) open(c); });
      c.querySelector(".obs-map").addEventListener("click", () => {
        document.querySelector(".map-wrap").scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => window.PlayMap && window.PlayMap.showCategory(c.dataset.cat), 350);
      });
    });
    // When someone filters by a feeling on the map legend, open that panel here too.
    document.addEventListener("playfilter", (e) => {
      const c = cards.find((x) => x.dataset.cat === e.detail);
      if (c) open(c);
    });
  }
}
