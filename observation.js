// Detail page: one moment of play: what, when, where, how it felt,
// plus the other moments at the same place and with the same feeling.
{
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const $ = (s) => document.querySelector(s);
  const id = new URLSearchParams(location.search).get("id");
  const o = OBSERVATIONS.find((x) => x.id === id);
  const main = $(".detail");

  if (!o) {
    main.innerHTML = `<a class="back" href="index.html">← Back to the map</a>
      <h1 class="d-title">Moment not found</h1>`;
  } else {
    const cat = CATEGORIES[o.category];
    const place = o.place || o.area;
    document.title = `${o.title} · ARTG 3400`;
    main.style.setProperty("--c", cat.color);

    $(".d-feel").textContent = cat.label;
    $(".d-title").textContent = o.title;
    $(".d-when").textContent = o.when;
    const placeLink = $(".d-place");
    placeLink.textContent = o.where;
    placeLink.href = `index.html#place-${slug(place)}`;
    if (o.photo) {
      $(".d-photo").hidden = false;
      $(".d-photo img").src = o.photo;
    }
    $(".d-desc").textContent = o.description;
    $(".d-quote").textContent = o.insight ? `“${o.insight}”` : "";
    $(".d-quote").hidden = !o.insight;

    const row = (x) => `
      <li><a href="observation.html?id=${encodeURIComponent(x.id)}" style="--c:${CATEGORIES[x.category].color}">
        <i></i><span><strong>${esc(x.title)}</strong>${esc(x.when)} · ${esc(x.where)}</span><b aria-hidden="true">→</b>
      </a></li>`;

    // Same place
    const here = OBSERVATIONS.filter((x) => x !== o && (x.place || x.area) === place);
    const ph = $(".related-place");
    if (here.length) {
      ph.querySelector("h2").textContent = `Other moments at ${place}`;
      ph.querySelector(".related-list").innerHTML = here.map(row).join("");
    } else {
      ph.querySelector("h2").textContent = `The only moment recorded at ${place}`;
      ph.querySelector(".related-list").remove();
    }

    // Same feeling, somewhere else
    const alike = OBSERVATIONS.filter((x) => x !== o && x.category === o.category && (x.place || x.area) !== place);
    const pf = $(".related-feel");
    pf.querySelector("h2").textContent = `Other places where play felt like ${cat.label.toLowerCase()}`;
    pf.querySelector(".related-list").innerHTML = alike.map(row).join("");
    if (!alike.length) pf.remove();
  }
}
