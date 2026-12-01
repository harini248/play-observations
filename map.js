{
  const TILT = 64;              // degrees the map leans back in perspective view
  const PERSP_ANCHOR = 0.66;    // where the focused point sits vertically in perspective view (0 = top, 1 = bottom)
  const APPEAR_DELAY = 1000;    // ms before dots appear
  const STAGGER = 110;          // ms between each dot
  const MAX_ZOOM = 6;
  const EDGE_INSET = 14;        // px between edge chips and the map border

  const B = window.MAP_BOUNDS, Z = B.zoom, T = 256;
  const FOCUS = window.FOCUS_AREA;
  const SELECT_ZOOM = window.SELECT_ZOOM || 3.6;
  const stage = document.querySelector(".stage");
  const plane = stage.querySelector(".plane");
  const tilesEl = plane.querySelector(".tiles");
  const grid = plane.querySelector(".grid");
  const markersEl = plane.querySelector(".markers");
  const toggle = stage.querySelector(".view-toggle");
  const toggleLabel = toggle.querySelector("span");
  const fitBtn = stage.querySelector(".fit-btn");
  const fitLabel = fitBtn.querySelector("span");
  const edgesEl = stage.querySelector(".edges");
  const card = stage.querySelector(".card");
  const legend = document.querySelector(".legend");

  // ── Web-Mercator projection, in pixels at the base zoom level ──
  const worldSize = T * 2 ** Z;
  const project = (lat, lng) => {
    const s = Math.sin((lat * Math.PI) / 180);
    return {
      x: ((lng + 180) / 360) * worldSize,
      y: (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * worldSize,
    };
  };
  const nw = project(B.north, B.west);
  const se = project(B.south, B.east);
  const W = Math.round(se.x - nw.x), H = Math.round(se.y - nw.y);
  const toPlane = (lat, lng) => { const p = project(lat, lng); return { x: p.x - nw.x, y: p.y - nw.y }; };
  plane.style.width = W + "px";
  plane.style.height = H + "px";

  // ── Base map tiles, in three levels of detail ──
  //   z-1: the wide surroundings you see on the horizon
  //   z+1: the framed map area
  //   z+2: close-up patches around every point and the focus area (sharp when zoomed in)
  const seen = new Set();
  function addTiles(level, x0, y0, x1, y1, cls) {
    const f = 2 ** (level - Z), size = T / f;
    for (let tx = Math.floor(((nw.x + x0) * f) / T); tx <= Math.floor(((nw.x + x1) * f) / T); tx++) {
      for (let ty = Math.floor(((nw.y + y0) * f) / T); ty <= Math.floor(((nw.y + y1) * f) / T); ty++) {
        const key = `${level}/${ty}/${tx}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const img = new Image();
        img.alt = "";
        img.decoding = "async";
        img.className = cls;
        img.src = `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/${key}`;
        img.style.cssText = `left:${tx * size - nw.x}px;top:${ty * size - nw.y}px;width:${size}px;height:${size}px`;
        tilesEl.appendChild(img);
      }
    }
  }
  const PAD_X = W * 0.75, PAD_Y = H * 0.6;
  addTiles(Z - 1, -PAD_X, -PAD_Y, W + PAD_X, H + PAD_Y, "t-far");
  addTiles(Z + 1, 0, 0, W, H, "t-mid");
  const fp = toPlane(FOCUS.lat, FOCUS.lng);
  addTiles(Z + 2, fp.x - 220, fp.y - 160, fp.x + 220, fp.y + 160, "t-near");
  for (const o of OBSERVATIONS) {
    const p = toPlane(o.lat, o.lng);
    addTiles(Z + 2, p.x - 90, p.y - 70, p.x + 90, p.y + 70, "t-near");
  }

  // ── Dashed grid (13 columns across the framed map) ──
  const COLS = 13, cell = W / COLS;
  grid.setAttribute("width", W);
  grid.setAttribute("height", H);
  const gx0 = -Math.ceil(PAD_X / cell) * cell, gx1 = W + Math.ceil(PAD_X / cell) * cell;
  const gy0 = -Math.ceil(PAD_Y / cell) * cell, gy1 = H + Math.ceil(PAD_Y / cell) * cell;
  let lines = "";
  for (let x = gx0; x <= gx1 + 1; x += cell) lines += `<line x1="${x}" y1="${gy0}" x2="${x}" y2="${gy1}"/>`;
  for (let y = gy0; y <= gy1 + 1; y += cell) lines += `<line x1="${gx0}" y1="${y}" x2="${gx1}" y2="${y}"/>`;
  grid.innerHTML = lines;

  // ── Legend ──
  for (const key in CATEGORIES) {
    const li = document.createElement("li");
    const dot = document.createElement("i");
    dot.style.setProperty("--c", CATEGORIES[key].color);
    li.append(dot, document.createTextNode(CATEGORIES[key].label));
    legend.appendChild(li);
  }

  // ── Markers ──
  const areaName = (o) => (o.area || o.where.split(",").pop()).trim();
  const markers = OBSERVATIONS.map((o, i) => {
    const { x, y } = toPlane(o.lat, o.lng);
    const cat = CATEGORIES[o.category] || { color: "#bbb", label: "" };
    const m = document.createElement("div");
    m.className = "marker";
    m.style.left = x + "px";
    m.style.top = y + "px";
    m.innerHTML = `<div class="stand"><div class="pop"><button class="pin" type="button"></button></div></div>`;
    const pin = m.querySelector(".pin");
    pin.style.setProperty("--c", cat.color);
    pin.setAttribute("aria-label", `${o.title} (${cat.label})`);
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      if (suppressClick) return;
      select(i);
    });
    markersEl.appendChild(m);
    return { el: m, x, y, data: o, color: cat.color, area: areaName(o) };
  });

  // ── View state ──
  const state = { persp: false, fx: fp.x, fy: fp.y, z: FOCUS.zoom, sel: -1 };
  let s = 1, base = 1, sw = 0, sh = 0, cardTimer = 0;

  const anchorY = () => (state.persp ? PERSP_ANCHOR : 0.5);
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const minZoom = () => (state.persp ? 0.7 : 1);

  function clampState() {
    state.z = clamp(state.z, minZoom(), MAX_ZOOM);
    s = base * state.z * (state.persp ? 0.86 : 1);
    if (state.persp) {
      state.fx = clamp(state.fx, 0, W);
      state.fy = clamp(state.fy, H * 0.1, H);
    } else {
      // keep the flat map covering the whole stage
      state.fx = clamp(state.fx, sw / (2 * s), W - sw / (2 * s));
      state.fy = clamp(state.fy, sh / (2 * s), H - sh / (2 * s));
    }
  }

  function render() {
    sw = stage.clientWidth;
    sh = stage.clientHeight;
    base = Math.max(sw / W, sh / H);
    clampState();
    const tilt = state.persp ? TILT : 0;
    stage.style.setProperty("--tilt", tilt + "deg");
    plane.style.setProperty("--inv", 1 / s);
    // keep the grid lines the same thickness at any zoom
    grid.style.strokeWidth = 1.7 / s;
    grid.style.strokeDasharray = `${12 / s} ${9 / s}`;
    plane.style.transform =
      `translate(${sw / 2}px, ${sh * anchorY()}px) rotateX(${tilt}deg) scale3d(${s}, ${s}, ${s}) translate(${-state.fx}px, ${-state.fy}px)`;
    stage.classList.toggle("is-persp", state.persp);
    stage.classList.toggle("is-top", !state.persp);
    toggle.setAttribute("aria-pressed", state.persp);
    toggleLabel.textContent = state.persp ? "Top view" : "Perspective view";
    const zoomedOut = state.z < 1.6;
    fitLabel.textContent = zoomedOut ? `Back to ${FOCUS.label}` : "See all points";
    fitBtn.classList.toggle("is-back", zoomedOut);
  }

  // Zoom/pan to show a set of points (or the focus area)
  function fitPoints(list) {
    closeCard();
    if (list.length === 1) return select(list[0]);
    const xs = list.map((i) => markers[i].x), ys = list.map((i) => markers[i].y);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    state.fx = (minX + maxX) / 2;
    state.fy = (minY + maxY) / 2;
    const k = state.persp ? 0.86 : 1;
    const fitW = (sw * 0.75) / Math.max(maxX - minX, 1);
    const fitH = ((sh * (state.persp ? 0.4 : 0.7)) / Math.max(maxY - minY, 1));
    state.z = Math.min(fitW, fitH) / (base * k);
    if (state.persp) state.fy += (maxY - minY) * 0.1;
    render();
  }

  function goFocus() {
    closeCard();
    state.fx = fp.x;
    state.fy = fp.y;
    state.z = FOCUS.zoom;
    render();
  }

  // ── Info card ──
  function closeCard() {
    clearTimeout(cardTimer);
    card.hidden = true;
    if (state.sel > -1) markers[state.sel].el.classList.remove("is-active");
    state.sel = -1;
  }

  function placeCard() {
    card.style.left = sw / 2 + "px";
    card.style.top = sh * PERSP_ANCHOR - 66 + "px";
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
    placeCard();
    card.hidden = false;
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";
  }

  function select(i) {
    if (state.sel === i && !card.hidden) return;
    closeCard();
    state.sel = i;
    markers[i].el.classList.add("is-active");
    state.persp = true;
    state.fx = markers[i].x;
    state.fy = markers[i].y;
    state.z = SELECT_ZOOM;
    render();
    cardTimer = setTimeout(() => state.sel === i && showCard(i), 950);
  }

  function zoomBy(k, animate = true) {
    if (!animate) stage.classList.add("is-dragging");
    state.z *= k;
    render();
    if (!animate) {
      clearTimeout(zoomBy.t);
      zoomBy.t = setTimeout(() => stage.classList.remove("is-dragging"), 120);
    }
  }

  // ── Controls ──
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    closeCard();
    state.persp = !state.persp;
    render();
  });
  fitBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (fitBtn.classList.contains("is-back")) goFocus();
    else fitPoints(markers.map((_, i) => i));
  });
  stage.querySelector(".zoom-in").addEventListener("click", (e) => { e.stopPropagation(); zoomBy(1.5); });
  stage.querySelector(".zoom-out").addEventListener("click", (e) => { e.stopPropagation(); closeCard(); zoomBy(1 / 1.5); });

  card.addEventListener("click", (e) => e.stopPropagation());
  card.querySelector(".card-close").addEventListener("click", closeCard);
  stage.addEventListener("click", () => { if (!suppressClick) closeCard(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCard(); });

  // Scroll / trackpad pinch to zoom
  stage.addEventListener("wheel", (e) => {
    e.preventDefault();
    closeCard();
    zoomBy(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), false);
  }, { passive: false });

  // ── Drag to pan, two fingers to pinch-zoom ──
  const pointers = new Map();
  let drag = null, pinch = null, suppressClick = false;
  const UI = ".controls, .zoom-ctrls, .card, .edge";
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(UI)) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: state.z };
      drag = null;
      suppressClick = true;
      stage.classList.add("is-dragging");
      closeCard();
    } else if (pointers.size === 1) {
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, fx: state.fx, fy: state.fy, moving: false };
      suppressClick = false;
    }
  });
  stage.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      state.z = pinch.z * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.d);
      render();
      return;
    }
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moving) {
      if (Math.hypot(dx, dy) < 6) return;
      drag.moving = true;
      suppressClick = true;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("is-dragging");
      closeCard();
    }
    const ky = state.persp ? Math.cos((TILT * Math.PI) / 180) * 1.6 : 1;
    state.fx = drag.fx - dx / s;
    state.fy = drag.fy - dy / (s * ky);
    render();
  });
  const endPointer = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pinch && pointers.size < 2) pinch = null;
    if (pointers.size === 0) {
      stage.classList.remove("is-dragging");
      drag = null;
      setTimeout(() => (suppressClick = false), 0);
    }
  };
  stage.addEventListener("pointerup", endPointer);
  stage.addEventListener("pointercancel", endPointer);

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

  function updateEdges() {
    requestAnimationFrame(updateEdges);
    if (!edgesOn) return;
    const r = stage.getBoundingClientRect();
    const cx = r.width / 2, cy = r.height / 2;
    const top = r.width < 600 ? 60 : 70, inset = EDGE_INSET;
    const box = { l: inset + 40, r: r.width - inset - 40, t: top, b: r.height - inset - 16 };
    // find points that are off-screen and where their chip should sit
    const off = [];
    markers.forEach((m, i) => {
      const p = m.el.getBoundingClientRect();
      const x = p.left - r.left, y = p.top - r.top;
      if (x >= 0 && x <= r.width && y >= 0 && y <= r.height) return;
      const dx = x - cx, dy = y - cy;
      const t = Math.min(
        dx > 0 ? (box.r - cx) / dx : dx < 0 ? (box.l - cx) / dx : Infinity,
        dy > 0 ? (box.b - cy) / dy : dy < 0 ? (box.t - cy) / dy : Infinity
      );
      off.push({ i, x: cx + dx * t, y: cy + dy * t, a: Math.atan2(dy, dx) });
    });
    // merge chips that would overlap
    const groups = [];
    for (const o of off) {
      const g = groups.find((g) => Math.hypot(g.x - o.x, g.y - o.y) < 90);
      if (g) { g.items.push(o); } else groups.push({ x: o.x, y: o.y, a: o.a, items: [o] });
    }
    groups.forEach((g, k) => {
      const b = chip(k);
      b._group = g.items.map((o) => o.i);
      const first = markers[g.items[0].i];
      const label = g.items.length > 1 ? `${g.items.length} points` : first.area;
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

  // ── Resize ──
  let rz;
  window.addEventListener("resize", () => {
    stage.classList.add("is-dragging");
    render();
    if (!card.hidden) placeCard();
    clearTimeout(rz);
    rz = setTimeout(() => stage.classList.remove("is-dragging"), 100);
  });

  // ── Start ──
  stage.classList.add("is-dragging");
  render();
  requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.remove("is-dragging")));
  setTimeout(() => {
    markers.forEach((m, i) => setTimeout(() => m.el.classList.add("is-shown"), i * STAGGER));
    setTimeout(() => { edgesOn = true; edgesEl.classList.add("is-on"); }, markers.length * STAGGER + 300);
  }, APPEAR_DELAY);
  requestAnimationFrame(updateEdges);
}
