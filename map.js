{
  // ── Settings ──
  const TILT = 68;               // degrees the map leans back in perspective view
  const APPEAR_DELAY = 1000;     // ms before places appear
  const STAGGER = 70;            // ms between each place

  const FOCUS = window.FOCUS_AREA;
  const SELECT_ZOOM = window.SELECT_ZOOM || 16.6;

  const stage = document.querySelector(".stage");
  const mapEl = stage.querySelector(".map");
  const toggle = stage.querySelector(".view-toggle");
  const toggleLabel = toggle.querySelector("span");
  const fitBtn = stage.querySelector(".fit-btn");
  const fitLabel = fitBtn.querySelector("span");
  const edgesEl = stage.querySelector(".edges");
  const card = stage.querySelector(".card");
  const legend = document.querySelector(".legend-list");
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const CAT_KEYS = Object.keys(CATEGORIES);

  // ── Group observations into places ──
  const byPlace = new Map();
  OBSERVATIONS.forEach((o) => {
    const key = o.place || o.area || o.where;
    if (!byPlace.has(key)) byPlace.set(key, []);
    byPlace.get(key).push(o);
  });
  const places = [...byPlace.entries()].map(([name, items]) => {
    const lng = items.reduce((s, o) => s + o.lng, 0) / items.length;
    const lat = items.reduce((s, o) => s + o.lat, 0) / items.length;
    const counts = {};
    CAT_KEYS.forEach((k) => (counts[k] = items.filter((o) => o.category === k).length));
    return { name, id: slug(name), items, lngLat: [lng, lat], counts };
  });

  // A pie of the feelings at a place (or one solid colour when filtered to a single feeling).
  function pie(counts, only) {
    const keys = only ? [only] : CAT_KEYS.filter((k) => counts[k]);
    const total = keys.reduce((s, k) => s + counts[k], 0);
    if (keys.length === 1) return CATEGORIES[keys[0]].color;
    let at = 0;
    const stops = keys.map((k) => {
      const from = (at / total) * 360; at += counts[k];
      return `${CATEGORIES[k].color} ${from}deg ${(at / total) * 360}deg`;
    });
    return `conic-gradient(${stops.join(", ")})`;
  }
  const sizeFor = (n) => Math.round(30 + 9 * Math.sqrt(n - 1));   // 1 moment → 30px, 9 → 55px

  // ── Legend: what each feeling means; click one to show only that feeling ──
  for (const key of CAT_KEYS) {
    const c = CATEGORIES[key];
    const li = document.createElement("li");
    li.innerHTML = `<button type="button" data-cat="${key}" aria-pressed="false">
      <i style="--c:${c.color}"></i>
      <span><strong>${esc(c.label)}</strong>${c.meaning ? `<em>${esc(c.meaning)}</em>` : ""}</span>
    </button>`;
    li.firstElementChild.addEventListener("click", () => setFilter(filter === key ? null : key));
    legend.appendChild(li);
  }
  const clearBtn = document.querySelector(".legend-clear");
  clearBtn.addEventListener("click", () => setFilter(null));

  // ── Map ──
  const map = new maplibregl.Map({
    container: mapEl,
    style: Basemap.STYLE_URL,
    center: [FOCUS.lng, FOCUS.lat],
    zoom: FOCUS.zoom,
    pitch: 0,
    maxPitch: 80,
    minZoom: 5.5,
    maxZoom: 18.5,
    dragRotate: false,
    pitchWithRotate: false,
    touchPitch: false,
    attributionControl: false,
    renderWorldCopies: false,
    cooperativeGestures: matchMedia("(max-width: 720px)").matches, // phones: two fingers to move the map, so the page still scrolls
  });
  map.touchZoomRotate.disableRotation();
  map.keyboard.disableRotation();
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  Basemap.apply(map);

  // ── Place markers ──
  let pinClicked = false;
  const markers = places.map((p, i) => {
    const el = document.createElement("div");
    el.className = "marker";
    el.innerHTML = `<div class="pop"><button class="pin" type="button"></button></div>`;
    const pin = el.querySelector(".pin");
    const s = sizeFor(p.items.length);
    pin.style.setProperty("--s", s + "px");
    pin.style.background = pie(p.counts);
    pin.setAttribute("aria-label", `${p.name}: ${p.items.length} moment${p.items.length > 1 ? "s" : ""} of play`);
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      pinClicked = true;
      setTimeout(() => (pinClicked = false), 0);
      select(i);
    });
    new maplibregl.Marker({ element: el, anchor: "center", pitchAlignment: "viewport", rotationAlignment: "viewport" })
      .setLngLat(p.lngLat)
      .addTo(map);
    return { el, pin, size: s, ...p };
  });

  // ── Feeling filter ──
  let filter = null;
  function setFilter(cat) {
    filter = cat || null;
    legend.closest(".legend").classList.toggle("is-filtered", !!filter);
    legend.querySelectorAll("button[data-cat]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === filter));
    markers.forEach((m) => {
      const n = filter ? m.counts[filter] : m.items.length;
      m.el.classList.toggle("is-filtered", n === 0);
      if (n) {
        m.pin.style.background = pie(m.counts, filter);
        m.pin.style.setProperty("--s", sizeFor(n) + "px");
      }
    });
    if (sel > -1 && filter && !markers[sel].counts[filter]) closeCard();
    else if (sel > -1) fillCard(sel);
    updateEdges();
  }
  const visible = (m) => !filter || m.counts[filter] > 0;

  // ── View state ──
  let persp = false, sel = -1;
  const perspPadding = () => ({ top: mapEl.clientHeight * (mapEl.clientWidth < 600 ? 0.55 : 0.42), bottom: 0, left: 0, right: 0 });
  const flatPadding = { top: 0, bottom: 0, left: 0, right: 0 };

  function setPersp(on) {
    persp = on;
    stage.classList.toggle("is-persp", on);
    stage.classList.toggle("is-top", !on);
    toggle.setAttribute("aria-pressed", on);
    toggleLabel.textContent = on ? "Top view" : "Perspective view";
  }

  // Frame the places around Northeastern (anything within FOCUS_AREA.radiusKm), at any screen size.
  const kmBetween = (a, b) => {
    const r = Math.PI / 180, x = (b[0] - a[0]) * r * Math.cos(((a[1] + b[1]) / 2) * r), y = (b[1] - a[1]) * r;
    return Math.hypot(x, y) * 6371;
  };
  const focusIdx = markers.map((m, i) => i).filter((i) => kmBetween([FOCUS.lng, FOCUS.lat], markers[i].lngLat) <= (FOCUS.radiusKm || 1.2));
  let focusZoom = FOCUS.zoom;
  function cameraFor(list, extraTop) {
    const w = mapEl.clientWidth, h = mapEl.clientHeight;
    const b = new maplibregl.LngLatBounds(markers[list[0]].lngLat, markers[list[0]].lngLat);
    list.forEach((i) => b.extend(markers[i].lngLat));
    const side = Math.min(80, w * 0.14);
    const pad = persp ? { top: h * 0.45, bottom: 50, left: side, right: side } : { top: 80 + (extraTop || 0), bottom: 60, left: side, right: side };
    return map.cameraForBounds(b, { padding: pad, maxZoom: FOCUS.zoom }) || { center: markers[list[0]].lngLat, zoom: FOCUS.zoom };
  }
  function goFocus(animate = true) {
    closeCard();
    const cam = cameraFor(focusIdx.length ? focusIdx : [0]);
    const opts = { center: cam.center, zoom: cam.zoom, pitch: persp ? TILT : 0, padding: persp ? perspPadding() : flatPadding };
    if (animate) map.flyTo({ ...opts, duration: 1200 }); else map.jumpTo(opts);
    focusZoom = cam.zoom;
  }
  function fitPlaces(list) {
    closeCard();
    if (list.length === 1) return select(list[0]);
    const cam = cameraFor(list);
    map.flyTo({ center: cam.center, zoom: Math.min(cam.zoom, FOCUS.zoom), pitch: persp ? TILT : 0, padding: persp ? perspPadding() : flatPadding, duration: 1600 });
  }
  function updateFitLabel() {
    const out = map.getZoom() < focusZoom - 0.8;
    fitLabel.textContent = out ? `Back to ${FOCUS.label}` : "See all places";
    fitBtn.classList.toggle("is-back", out);
  }

  // ── Place card: how it felt here, and the moments recorded here ──
  function closeCard() {
    card.hidden = true;
    if (sel > -1) markers[sel].el.classList.remove("is-active");
    sel = -1;
  }
  function placeCard() {
    if (card.hidden || sel < 0) return;
    const p = map.project(markers[sel].lngLat);
    const top = p.y - (persp ? markers[sel].size * 1.45 + 12 : markers[sel].size / 2 + 14);
    card.style.left = Math.min(Math.max(p.x, 200), mapEl.clientWidth - 200) + "px";
    card.style.top = top + "px";
    // never run past the top of the map (phones show the card as a bottom sheet instead)
    card.style.maxHeight = mapEl.clientWidth > 720 ? Math.max(220, top - 12) + "px" : "";
  }
  function fillCard(i) {
    const m = markers[i];
    const items = filter ? m.items.filter((o) => o.category === filter) : m.items;
    const total = m.items.length;
    const feelings = CAT_KEYS.filter((k) => m.counts[k]).sort((a, b) => m.counts[b] - m.counts[a]);
    const top = feelings[0];
    card.style.setProperty("--c", CATEGORIES[top].color);
    card.querySelector(".card-title").textContent = m.name;
    card.querySelector(".card-desc").textContent =
      total === 1 ? `1 moment of play, and it felt like ${CATEGORIES[top].label.toLowerCase()}.`
      : feelings.length === 1 ? `${total} moments of play, all of them ${CATEGORIES[top].label.toLowerCase()}.`
      : `${total} moments of play, mostly ${CATEGORIES[top].label.toLowerCase()}.`;
    card.querySelector(".feel-bar").innerHTML = feelings.map((k) =>
      `<span style="--c:${CATEGORIES[k].color};flex:${m.counts[k]}" title="${esc(CATEGORIES[k].label)}"></span>`).join("");
    card.querySelector(".feel-keys").innerHTML = feelings.map((k) =>
      `<li><i style="--c:${CATEGORIES[k].color}"></i>${esc(CATEGORIES[k].label)} <b>${m.counts[k]}</b></li>`).join("");
    card.querySelector(".moments").innerHTML = items.map((o) => `
      <li><a href="observation.html?id=${encodeURIComponent(o.id)}">
        <i style="--c:${CATEGORIES[o.category].color}"></i>
        <span><strong>${esc(o.title)}</strong>${esc(o.when)}</span>
        <b aria-hidden="true">→</b>
      </a></li>`).join("");
  }
  function showCard(i) {
    fillCard(i);
    card.hidden = false;
    placeCard();
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";
  }
  function select(i) {
    if (sel === i && !card.hidden) return;
    closeCard();
    sel = i;
    markers[i].el.classList.add("is-active");
    setPersp(true);
    history.replaceState(null, "", `#place-${markers[i].id}`);
    map.flyTo({ center: markers[i].lngLat, zoom: SELECT_ZOOM, pitch: TILT, padding: perspPadding(), duration: 1400, essential: true });
    map.once("moveend", () => { if (sel === i) showCard(i); });
  }

  // ── Controls ──
  toggle.addEventListener("click", () => {
    closeCard();
    setPersp(!persp);
    map.easeTo({ pitch: persp ? TILT : 0, padding: persp ? perspPadding() : flatPadding, duration: 1000 });
  });
  fitBtn.addEventListener("click", () => {
    if (fitBtn.classList.contains("is-back")) goFocus();
    else fitPlaces(markers.map((_, i) => i).filter((i) => visible(markers[i])));
  });
  stage.querySelector(".zoom-in").addEventListener("click", () => map.zoomIn({ duration: 400 }));
  stage.querySelector(".zoom-out").addEventListener("click", () => map.zoomOut({ duration: 400 }));
  card.querySelector(".card-close").addEventListener("click", closeCard);
  card.addEventListener("click", (e) => e.stopPropagation());
  map.on("click", () => { if (!pinClicked) closeCard(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCard(); });

  // ── Edge chips: point the way to places outside the view ──
  let edgesOn = false;
  const chips = [];
  function chip(k) {
    if (!chips[k]) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "edge";
      b.innerHTML = `<svg class="arrow" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5"/></svg><span class="dots"></span><span class="label"></span>`;
      b.addEventListener("click", (e) => { e.stopPropagation(); fitPlaces(b._group); });
      edgesEl.appendChild(b);
      chips[k] = b;
    }
    return chips[k];
  }

  // Places past the horizon (like New Hampshire) can't be drawn, so hide them and use a chip.
  function horizonY() {
    try {
      if (map.getPitch() <= 0) return -Infinity;
      const pad = map.getPadding(), t = map.transform;
      return t.height / 2 + (pad.top - pad.bottom) / 2 - t.getHorizon();
    } catch (e) { return -Infinity; }
  }
  function updateHorizon() {
    const hy = horizonY();
    markers.forEach((m) => {
      m.beyond = map.project(m.lngLat).y < hy + 6;
      m.el.classList.toggle("is-beyond", m.beyond);
    });
  }

  function updateEdges() {
    if (!edgesOn) return;
    const w = mapEl.clientWidth, h = mapEl.clientHeight;
    const cx = w / 2, cy = h / 2;
    const box = { l: 60, r: w - 60, t: w < 600 ? 62 : 74, b: h - 22 };
    const off = [];
    markers.forEach((m, i) => {
      if (!visible(m)) return;
      const p = map.project(m.lngLat);
      if (!m.beyond && p.x >= -8 && p.x <= w + 8 && p.y >= -8 && p.y <= h + 8) return;
      let dx = p.x - cx, dy = p.y - cy;
      if (m.beyond) {
        const c = map.getCenter(), r = Math.PI / 180;
        dx = (m.lngLat[0] - c.lng) * Math.cos(c.lat * r);
        dy = -(m.lngLat[1] - c.lat);
      }
      const t = Math.min(
        dx > 0 ? (box.r - cx) / dx : dx < 0 ? (box.l - cx) / dx : Infinity,
        dy > 0 ? (box.b - cy) / dy : dy < 0 ? (box.t - cy) / dy : Infinity
      );
      off.push({ i, x: cx + dx * t, y: cy + dy * t, a: Math.atan2(dy, dx) });
    });
    const groups = [];
    for (const o of off) {
      const g = groups.find((g) => Math.hypot(g.x - o.x, g.y - o.y) < 90);
      if (g) g.items.push(o); else groups.push({ x: o.x, y: o.y, a: o.a, items: [o] });
    }
    groups.forEach((g, k) => {
      const b = chip(k);
      b._group = g.items.map((o) => o.i);
      const label = g.items.length > 1 ? `${g.items.length} places` : markers[g.items[0].i].name;
      const lab = b.querySelector(".label");
      if (lab.textContent !== label) lab.textContent = label;
      const dotsHtml = g.items.slice(0, 3).map((o) => `<i style="background:${pie(markers[o.i].counts, filter)}"></i>`).join("");
      const dots = b.querySelector(".dots");
      if (dots.innerHTML !== dotsHtml) dots.innerHTML = dotsHtml;
      b.setAttribute("aria-label", `Go to ${label}`);
      b.querySelector(".arrow").style.transform = `rotate(${g.a}rad)`;
      b.hidden = false;
      const bw = b.offsetWidth / 2 + 6, bh = b.offsetHeight / 2 + 6;   // keep the whole chip inside the map
      b.style.left = Math.min(Math.max(g.x, bw), w - bw) + "px";
      b.style.top = Math.min(Math.max(g.y, bh), h - bh) + "px";
    });
    for (let k = groups.length; k < chips.length; k++) chips[k].hidden = true;
  }

  map.on("move", () => { updateHorizon(); placeCard(); updateEdges(); });
  map.on("zoom", updateFitLabel);
  map.on("resize", () => {
    if (persp) map.setPadding(perspPadding());
    placeCard();
    updateEdges();
  });

  // ── Start: places appear a second after the map loads ──
  setPersp(false);
  goFocus(false);
  updateFitLabel();
  map.once("load", () => {
    setTimeout(() => {
      markers.forEach((m, i) => setTimeout(() => m.el.classList.add("is-shown"), i * STAGGER));
      setTimeout(() => {
        edgesOn = true; edgesEl.classList.add("is-on"); updateEdges();
        // a link like index.html#place-snell-library opens that place
        const m = location.hash.match(/^#place-(.+)$/);
        const i = m ? markers.findIndex((x) => x.id === m[1]) : -1;
        if (i > -1) select(i);
      }, markers.length * STAGGER + 300);
    }, APPEAR_DELAY);
  });
}
