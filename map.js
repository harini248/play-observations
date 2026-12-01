{
  // ── Settings ──
  const STYLE_URL = "https://tiles.openfreemap.org/styles/positron"; // free map, no account needed
  const TILT = 68;               // degrees the map leans back in perspective view
  const APPEAR_DELAY = 1000;     // ms before dots appear
  const STAGGER = 110;           // ms between each dot

  const B = window.MAP_BOUNDS;
  const FOCUS = window.FOCUS_AREA;
  const SELECT_ZOOM = window.SELECT_ZOOM || 16.3;

  const stage = document.querySelector(".stage");
  const mapEl = stage.querySelector(".map");
  const toggle = stage.querySelector(".view-toggle");
  const toggleLabel = toggle.querySelector("span");
  const fitBtn = stage.querySelector(".fit-btn");
  const fitLabel = fitBtn.querySelector("span");
  const edgesEl = stage.querySelector(".edges");
  const card = stage.querySelector(".card");
  const legend = document.querySelector(".legend");

  // ── Legend ──
  for (const key in CATEGORIES) {
    const li = document.createElement("li");
    const dot = document.createElement("i");
    dot.style.setProperty("--c", CATEGORIES[key].color);
    li.append(dot, document.createTextNode(CATEGORIES[key].label));
    legend.appendChild(li);
  }

  // ── Map ──
  const map = new maplibregl.Map({
    container: mapEl,
    style: STYLE_URL,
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
  });
  map.touchZoomRotate.disableRotation();
  map.keyboard.disableRotation();
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");

  // Restyle the base map to match the Figma design: white ground, grey streets, no labels.
  function restyle() {
    for (const l of map.getStyle().layers) {
      const id = l.id, sl = l["source-layer"] || "", t = l.type;
      try {
        if (t === "symbol" || sl === "boundary" || sl === "aeroway" || sl === "mountain_peak") {
          map.setLayoutProperty(id, "visibility", "none");
        } else if (t === "background") {
          map.setPaintProperty(id, "background-color", "#ffffff");
        } else if (sl === "water" && t === "fill") {
          map.setPaintProperty(id, "fill-color", "#e9e9e9");
        } else if (sl === "waterway" && t === "line") {
          map.setPaintProperty(id, "line-color", "#e2e2e2");
        } else if (sl === "building" && t === "fill") {
          map.setPaintProperty(id, "fill-color", "#f4f4f4");
          map.setPaintProperty(id, "fill-outline-color", "#e8e8e8");
        } else if ((sl === "landcover" || sl === "landuse" || sl === "park") && t === "fill") {
          map.setPaintProperty(id, "fill-color", "#f6f6f6");
        } else if (sl === "transportation" && t === "line") {
          if (/casing/i.test(id)) map.setLayoutProperty(id, "visibility", "none");
          else map.setPaintProperty(id, "line-color", /rail|transit/i.test(id) ? "#d4d4d4" : "#c2c2c2");
        }
      } catch (e) { /* a layer we don't need to touch */ }
    }
  }

  // Dashed grid: 13 columns across the framed area, square cells, extended past the edges.
  function gridGeoJSON() {
    const toY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
    const toLat = (y) => (360 / Math.PI) * Math.atan(Math.exp(y)) - 90;
    const cellLng = (B.east - B.west) / 13;
    const cellY = (cellLng * Math.PI) / 180;
    const yTop = toY(B.north), PAD = 14;
    // stretch the grid so it also runs under far-away points
    const lngsAll = OBSERVATIONS.map((o) => o.lng), latsAll = OBSERVATIONS.map((o) => o.lat);
    const iMin = Math.min(-PAD, Math.floor((Math.min(...lngsAll) - B.west) / cellLng) - PAD);
    const iMax = Math.max(13 + PAD, Math.ceil((Math.max(...lngsAll) - B.west) / cellLng) + PAD);
    const jMin = Math.min(-PAD, Math.floor((yTop - toY(Math.max(...latsAll))) / cellY) - PAD);
    const jMax = Math.max(9 + PAD, Math.ceil((yTop - toY(Math.min(...latsAll))) / cellY) + PAD);
    const lngs = [], lats = [];
    for (let i = iMin; i <= iMax; i++) lngs.push(B.west + i * cellLng);
    for (let j = jMin; j <= jMax; j++) lats.push(toLat(yTop - j * cellY));
    const w = lngs[0], e = lngs[lngs.length - 1], n = lats[0], s = lats[lats.length - 1];
    const lines = [
      ...lngs.map((x) => [[x, n], [x, s]]),
      ...lats.map((y) => [[w, y], [e, y]]),
    ];
    return { type: "FeatureCollection", features: lines.map((c) => ({ type: "Feature", geometry: { type: "LineString", coordinates: c } })) };
  }

  map.on("style.load", () => {
    restyle();
    map.addSource("grid", { type: "geojson", data: gridGeoJSON() });
    map.addLayer({
      id: "grid",
      type: "line",
      source: "grid",
      minzoom: 11.5,
      paint: { "line-color": "#111", "line-width": 1.4, "line-dasharray": [4, 3], "line-opacity": 0.9 },
    });
  });

  // ── Markers ──
  let pinClicked = false;
  const areaName = (o) => (o.area || o.where.split(",").pop()).trim();
  const markers = OBSERVATIONS.map((o, i) => {
    const cat = CATEGORIES[o.category] || { color: "#bbb", label: "" };
    const el = document.createElement("div");
    el.className = "marker";
    el.innerHTML = `<div class="pop"><button class="pin" type="button"></button></div>`;
    const pin = el.querySelector(".pin");
    pin.style.setProperty("--c", cat.color);
    pin.setAttribute("aria-label", `${o.title} (${cat.label})`);
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      pinClicked = true;
      setTimeout(() => (pinClicked = false), 0);
      select(i);
    });
    new maplibregl.Marker({ element: el, anchor: "center", pitchAlignment: "viewport", rotationAlignment: "viewport" })
      .setLngLat([o.lng, o.lat])
      .addTo(map);
    return { el, lngLat: [o.lng, o.lat], data: o, color: cat.color, area: areaName(o) };
  });

  // ── View state ──
  let persp = false, sel = -1;
  const perspPadding = () => ({ top: mapEl.clientHeight * (mapEl.clientWidth < 600 ? 0.5 : 0.38), bottom: 0, left: 0, right: 0 });
  const flatPadding = { top: 0, bottom: 0, left: 0, right: 0 };

  function setPersp(on) {
    persp = on;
    stage.classList.toggle("is-persp", on);
    stage.classList.toggle("is-top", !on);
    toggle.setAttribute("aria-pressed", on);
    toggleLabel.textContent = on ? "Top view" : "Perspective view";
  }

  function updateFitLabel() {
    const out = map.getZoom() < focusZoom - 0.8;
    fitLabel.textContent = out ? `Back to ${FOCUS.label}` : "See all points";
    fitBtn.classList.toggle("is-back", out);
  }

  function fitPoints(list) {
    closeCard();
    if (list.length === 1) return select(list[0]);
    const b = new maplibregl.LngLatBounds();
    list.forEach((i) => b.extend(markers[i].lngLat));
    const h = mapEl.clientHeight, w = mapEl.clientWidth;
    const side = Math.min(90, w * 0.15);
    map.fitBounds(b, {
      padding: persp ? { top: h * 0.42, bottom: 60, left: side, right: side } : { top: 90, bottom: 70, left: side, right: side },
      pitch: persp ? TILT : 0,
      maxZoom: FOCUS.zoom + 0.5,
      duration: 1600,
    });
  }

  // The focus area = every point within FOCUS_AREA.radiusKm of its centre. Framed to fit any screen.
  const kmBetween = (a, b) => {
    const r = Math.PI / 180, x = (b[0] - a[0]) * r * Math.cos(((a[1] + b[1]) / 2) * r), y = (b[1] - a[1]) * r;
    return Math.hypot(x, y) * 6371;
  };
  const focusIdx = markers.map((m, i) => i).filter((i) => kmBetween([FOCUS.lng, FOCUS.lat], markers[i].lngLat) <= (FOCUS.radiusKm || 1.5));
  function focusCamera() {
    const w = mapEl.clientWidth, h = mapEl.clientHeight;
    const b = new maplibregl.LngLatBounds([FOCUS.lng, FOCUS.lat], [FOCUS.lng, FOCUS.lat]);
    focusIdx.forEach((i) => b.extend(markers[i].lngLat));
    const side = Math.min(80, w * 0.16);
    const pad = persp ? { top: h * 0.42, bottom: 50, left: side, right: side } : { top: 80, bottom: 60, left: side, right: side };
    const cam = map.cameraForBounds(b, { padding: pad, maxZoom: FOCUS.zoom }) || { center: [FOCUS.lng, FOCUS.lat], zoom: FOCUS.zoom };
    return { center: cam.center, zoom: cam.zoom };
  }
  function goFocus(animate = true) {
    closeCard();
    const cam = focusCamera();
    const opts = { ...cam, pitch: persp ? TILT : 0, padding: persp ? perspPadding() : flatPadding };
    if (animate) map.flyTo({ ...opts, duration: 1200 }); else map.jumpTo(opts);
    focusZoom = cam.zoom;
  }
  let focusZoom = FOCUS.zoom;

  // ── Info card ──
  function closeCard() {
    card.hidden = true;
    if (sel > -1) markers[sel].el.classList.remove("is-active");
    sel = -1;
  }

  function placeCard() {
    if (card.hidden || sel < 0) return;
    const p = map.project(markers[sel].lngLat);
    card.style.left = p.x + "px";
    card.style.top = p.y - 66 + "px";
  }

  function showCard(i) {
    const o = markers[i].data;
    card.style.setProperty("--c", markers[i].color);
    card.querySelector(".card-title").textContent = o.title;
    card.querySelector(".card-desc").textContent = o.description;
    card.querySelector(".c-when").textContent = o.when;
    card.querySelector(".c-where").textContent = o.where;
    card.querySelector(".c-people").textContent = o.people;
    card.querySelector(".card-insight").textContent = `“${o.insight}”`;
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
    else fitPoints(markers.map((_, i) => i));
  });
  stage.querySelector(".zoom-in").addEventListener("click", () => map.zoomIn({ duration: 400 }));
  stage.querySelector(".zoom-out").addEventListener("click", () => map.zoomOut({ duration: 400 }));
  card.querySelector(".card-close").addEventListener("click", closeCard);
  map.on("click", () => { if (!pinClicked) closeCard(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCard(); });

  // ── Edge chips: point the way to points outside the view ──
  let edgesOn = false;
  const chips = [];
  function chip(k) {
    if (!chips[k]) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "edge";
      b.innerHTML = `<svg class="arrow" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5"/></svg><span class="dots"></span><span class="label"></span>`;
      b.addEventListener("click", (e) => { e.stopPropagation(); fitPoints(b._group); });
      edgesEl.appendChild(b);
      chips[k] = b;
    }
    return chips[k];
  }

  // Points past the horizon (like New Hampshire) can't be drawn on the map, so hide them and use a chip.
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
      const beyond = map.project(m.lngLat).y < hy + 6;
      m.beyond = beyond;
      m.el.classList.toggle("is-beyond", beyond);
    });
  }

  function updateEdges() {
    if (!edgesOn) return;
    const w = mapEl.clientWidth, h = mapEl.clientHeight;
    const cx = w / 2, cy = h / 2;
    const box = { l: 14 + 46, r: w - 14 - 46, t: w < 600 ? 62 : 74, b: h - 22 };
    const off = [];
    markers.forEach((m, i) => {
      const p = map.project(m.lngLat);
      if (!m.beyond && p.x >= -8 && p.x <= w + 8 && p.y >= -8 && p.y <= h + 8) return;
      let dx = p.x - cx, dy = p.y - cy;
      if (m.beyond) {
        // point it "up and toward" the far point: use its direction on the flat map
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
      const label = g.items.length > 1 ? `${g.items.length} points` : markers[g.items[0].i].area;
      const lab = b.querySelector(".label");
      if (lab.textContent !== label) lab.textContent = label;
      const dotsHtml = g.items.slice(0, 3).map((o) => `<i style="--c:${markers[o.i].color}"></i>`).join("");
      const dots = b.querySelector(".dots");
      if (dots.innerHTML !== dotsHtml) dots.innerHTML = dotsHtml;
      b.setAttribute("aria-label", `Go to ${label}`);
      b.querySelector(".arrow").style.transform = `rotate(${g.a}rad)`;
      b.style.left = g.x + "px";
      b.style.top = g.y + "px";
      b.hidden = false;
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

  // ── Start: dots appear a second after the map has loaded ──
  setPersp(false);
  goFocus(false);
  updateFitLabel();
  map.once("load", () => {
    setTimeout(() => {
      markers.forEach((m, i) => setTimeout(() => m.el.classList.add("is-shown"), i * STAGGER));
      setTimeout(() => { edgesOn = true; edgesEl.classList.add("is-on"); updateEdges(); }, markers.length * STAGGER + 300);
    }, APPEAR_DELAY);
  });
}
