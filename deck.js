// Homepage: short definition + "Play is Everywhere" card deck.
{
  const def = document.querySelector(".intro-def");
  if (def) def.textContent = window.SHORT_DEFINITION || "";

  const deck = document.querySelector(".deck");
  if (deck) {
    const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    deck.innerHTML = OBSERVATIONS.map((o, i) => {
      const cat = CATEGORIES[o.category] || { color: "#ccc", label: "" };
      return `
      <article class="obs${i === 0 ? " is-open" : ""}" role="listitem" style="--c:${cat.color}" data-i="${i}">
        <button class="obs-tab" type="button" aria-expanded="${i === 0}" aria-label="${esc(o.title)}">
          <span class="obs-num">${i + 1}</span>
        </button>
        <div class="obs-body">
          <p class="obs-cat"><i></i>${esc(cat.label)}</p>
          <h3>${esc(o.title)}</h3>
          <p class="obs-desc">${esc(o.description)}</p>
          <div class="obs-panel">
            <p class="obs-quote">“${esc(o.insight)}”</p>
            <p class="obs-meta">${esc(o.when)} · ${esc(o.where)}</p>
          </div>
          <div class="obs-actions">
            <button class="obs-map" type="button">Show on map</button>
            <a class="obs-go" href="observation.html?id=${encodeURIComponent(o.id)}" aria-label="Open ${esc(o.title)}">
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M4 11h14M12 5l6 6-6 6"/></svg>
            </a>
          </div>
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
        setTimeout(() => window.PlayMap && window.PlayMap.select(+c.dataset.i), 350);
      });
    });
  }
}
