// Detail page: one observation, its place on the map, and its cross-connections.
{
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const $ = (s) => document.querySelector(s);
  const id = new URLSearchParams(location.search).get("id");
  const idx = OBSERVATIONS.findIndex((o) => o.id === id);
  const main = $(".detail");

  if (idx < 0) {
    main.innerHTML = `<a class="back" href="index.html">← All observations</a>
      <h1 class="d-title">Observation not found</h1>
      <p>That link doesn’t match any observation. <a class="text-link" href="index.html">Back to the map →</a></p>`;
  } else {
    const o = OBSERVATIONS[idx];
    const cat = CATEGORIES[o.category] || { color: "#ccc", label: "" };
    document.title = `${o.title} · ARTG 3400`;
    main.style.setProperty("--c", cat.color);

    $(".d-cat").textContent = cat.label;
    $(".d-title").textContent = o.title;
    $(".d-desc").textContent = o.description;
    $(".d-quote").textContent = `“${o.insight}”`;
    $(".d-when").textContent = o.when;
    $(".d-where").textContent = o.where;
    $(".d-people").textContent = o.people;

    // ── Work out what links this observation to the others ──
    const day = (x) => x.when.split(",").slice(0, 2).join(",").trim();               // "Tue, Oct 13"
    const hour = (x) => {
      const m = x.when.match(/(\d{1,2}):(\d{2})\s*(am|pm)/i);
      if (!m) return null;
      let h = +m[1] % 12; if (m[3].toLowerCase() === "pm") h += 12;
      return h;
    };
    const size = (x) => parseInt(x.people, 10);
    const km = (a, b) => {
      const r = Math.PI / 180, dx = (b.lng - a.lng) * r * Math.cos(((a.lat + b.lat) / 2) * r), dy = (b.lat - a.lat) * r;
      return Math.hypot(dx, dy) * 6371;
    };
    const late = (x) => { const h = hour(x); return h !== null && h < 5; };
    const fmtKm = (d) => (d < 1 ? `${Math.round(d * 1000 / 10) * 10} m away` : `${d.toFixed(d < 10 ? 1 : 0)} km away`);

    const links = OBSERVATIONS.map((x, i) => {
      if (i === idx) return null;
      const why = [];
      const d = km(o, x);
      if (day(x) === day(o)) why.push(`Same day, ${day(o)}`);
      if (late(o) && late(x)) why.push("Both in the middle of the night");
      if (!isNaN(size(o)) && size(x) === size(o)) why.push(`Same group size: ${size(o)}`);
      if (x.category === o.category) why.push(`Also ${cat.label}`);
      if (d < 0.2) why.push(fmtKm(d));
      return why.length ? { i, x, why, d } : null;
    }).filter(Boolean).sort((a, b) => b.why.length - a.why.length || a.d - b.d);

    // Weekly reports this observation connects to
    $(".links-reports").innerHTML = (o.reports || []).map((r) => {
      const rep = REPORTS.find((x) => x.week === r.week);
      if (!rep) return "";
      return `<a class="link-report" href="play.html#week-${r.week}">
        <p class="eyebrow">Weekly Report ${r.week} · ${esc(rep.title)}</p>
        <p class="link-why">${esc(r.why)}</p>
        <span class="link-go">Read the report →</span>
      </a>`;
    }).join("");

    $(".links-obs").innerHTML = links.map(({ x, why }) => {
      const c = (CATEGORIES[x.category] || {}).color || "#ccc";
      return `<a class="conn" style="--c:${c}" href="observation.html?id=${encodeURIComponent(x.id)}">
        <i></i>
        <span><strong>${esc(x.title)}</strong>
          <span class="why">${why.map((w) => `<em>${esc(w)}</em>`).join("")}</span></span>
        <b aria-hidden="true">→</b></a>`;
    }).join("") || `<p class="links-empty">No direct links to other observations yet.</p>`;

    // ── Previous / next ──
    const prev = OBSERVATIONS[(idx - 1 + OBSERVATIONS.length) % OBSERVATIONS.length];
    const next = OBSERVATIONS[(idx + 1) % OBSERVATIONS.length];
    $(".pager").innerHTML = `
      <a href="observation.html?id=${encodeURIComponent(prev.id)}"><span>← Previous</span>${esc(prev.title)}</a>
      <span class="pager-count">${idx + 1} / ${OBSERVATIONS.length}</span>
      <a class="next" href="observation.html?id=${encodeURIComponent(next.id)}"><span>Next →</span>${esc(next.title)}</a>`;

    // ── Mini map: tilted, flies in, dashed lines to nearby connected points ──
    const mapEl = $(".mini-map");
    if (window.maplibregl) {
      const map = new maplibregl.Map({
        container: mapEl,
        style: Basemap.STYLE_URL,
        center: [o.lng, o.lat],
        zoom: 13.2,
        pitch: 0,
        maxPitch: 75,
        attributionControl: false,
        scrollZoom: false,
        dragRotate: false,
        touchPitch: false,
      });
      map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
      Basemap.apply(map);

      const near = links.filter((l) => l.d < 3);
      map.on("load", () => {
        map.addSource("links", {
          type: "geojson",
          data: { type: "FeatureCollection", features: near.map((l) => ({
            type: "Feature", properties: { c: (CATEGORIES[l.x.category] || {}).color || "#999" },
            geometry: { type: "LineString", coordinates: [[o.lng, o.lat], [l.x.lng, l.x.lat]] },
          })) },
        });
        map.addLayer({ id: "links", type: "line", source: "links",
          paint: { "line-color": "#111", "line-width": 1.6, "line-dasharray": [1, 2] } });

        const addPin = (x, main) => {
          const el = document.createElement("div");
          el.className = `marker is-shown${main ? " is-main" : ""}`;
          el.innerHTML = `<div class="pop"><a class="pin" href="observation.html?id=${encodeURIComponent(x.id)}" aria-label="${esc(x.title)}"></a></div>`;
          el.querySelector(".pin").style.setProperty("--c", (CATEGORIES[x.category] || {}).color || "#ccc");
          new maplibregl.Marker({ element: el, anchor: "center", pitchAlignment: "viewport", rotationAlignment: "viewport" })
            .setLngLat([x.lng, x.lat]).addTo(map);
        };
        near.forEach((l) => addPin(l.x, false));
        addPin(o, true);

        const b = new maplibregl.LngLatBounds([o.lng, o.lat], [o.lng, o.lat]);
        near.forEach((l) => b.extend([l.x.lng, l.x.lat]));
        const cam = map.cameraForBounds(b, { padding: 70, maxZoom: 16.4 });
        setTimeout(() => map.flyTo({ center: [o.lng, o.lat], zoom: Math.min(cam ? cam.zoom - 0.6 : 16, 16.4), pitch: 58, duration: 2200, essential: true }), 400);
      });
    }
  }
}
