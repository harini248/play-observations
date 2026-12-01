{
  const TILT = 64;              // degrees the map leans back in perspective view
  const PERSP_ANCHOR = 0.66;    // where the focused point sits vertically in perspective view (0 = top, 1 = bottom)
  const APPEAR_DELAY = 1000;    // ms before dots appear
  const STAGGER = 110;          // ms between each dot

  const B = window.MAP_BOUNDS, Z = B.zoom, T = 256;
  const stage = document.querySelector(".stage");
  const plane = stage.querySelector(".plane");
  const tilesEl = plane.querySelector(".tiles");
  const grid = plane.querySelector(".grid");
  const markersEl = plane.querySelector(".markers");
  const toggle = stage.querySelector(".view-toggle");
  const toggleLabel = toggle.querySelector("span");
  const card = stage.querySelector(".card");
  const legend = document.querySelector(".legend");

  // ── Web-Mercator projection (same maths the tile server uses) ──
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
  plane.style.width = W + "px";
  plane.style.height = H + "px";

  // ── Base map tiles (extra margin so the map reaches past the edges when tilted) ──
  const PAD_X = W * 0.75, PAD_Y = H * 0.6;
  for (let tx = Math.floor((nw.x - PAD_X) / T); tx <= Math.floor((se.x + PAD_X) / T); tx++) {
    for (let ty = Math.floor((nw.y - PAD_Y) / T); ty <= Math.floor((se.y + PAD_Y) / T); ty++) {
      const img = new Image();
      img.alt = "";
      img.decoding = "async";
      img.src = `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/${Z}/${ty}/${tx}`;
      img.style.left = tx * T - nw.x + "px";
      img.style.top = ty * T - nw.y + "px";
      tilesEl.appendChild(img);
    }
  }

  // ── Dashed grid (13 columns, rows to match) ──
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
  const markers = OBSERVATIONS.map((o, i) => {
    const p = project(o.lat, o.lng);
    const x = p.x - nw.x, y = p.y - nw.y;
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
    return { el: m, x, y, data: o, color: cat.color };
  });

  // ── View state ──
  const state = { persp: false, fx: W / 2, fy: H / 2, sel: -1 };
  let s = 1, sw = 0, sh = 0, cardTimer = 0;

  const anchorY = () => (state.persp ? PERSP_ANCHOR : 0.5);
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

  function clampFocus() {
    if (state.persp) {
      state.fx = clamp(state.fx, 0, W);
      state.fy = clamp(state.fy, H * 0.15, H);
    } else {
      // keep the flat map covering the whole stage
      state.fx = clamp(state.fx, sw / (2 * s), W - sw / (2 * s));
      state.fy = clamp(state.fy, sh / (2 * s), H - sh / (2 * s));
    }
  }

  function render() {
    sw = stage.clientWidth;
    sh = stage.clientHeight;
    const base = Math.max(sw / W, sh / H);
    s = state.persp ? base * 0.86 : base;
    clampFocus();
    const tilt = state.persp ? TILT : 0;
    stage.style.setProperty("--tilt", tilt + "deg");
    plane.style.setProperty("--inv", 1 / s);
    plane.style.transform =
      `translate(${sw / 2}px, ${sh * anchorY()}px) rotateX(${tilt}deg) scale3d(${s}, ${s}, ${s}) translate(${-state.fx}px, ${-state.fy}px)`;
    stage.classList.toggle("is-persp", state.persp);
    stage.classList.toggle("is-top", !state.persp);
    toggle.setAttribute("aria-pressed", state.persp);
    toggleLabel.textContent = state.persp ? "Top view" : "Perspective view";
  }

  // ── Info card ──
  function closeCard() {
    clearTimeout(cardTimer);
    card.hidden = true;
    if (state.sel > -1) markers[state.sel].el.classList.remove("is-active");
    state.sel = -1;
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
    card.style.left = sw / 2 + "px";
    card.style.top = sh * PERSP_ANCHOR - 66 + "px";
    card.hidden = false;
    // re-trigger the pop-in animation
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
    render();
    cardTimer = setTimeout(() => state.sel === i && showCard(i), 950);
  }

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    closeCard();
    state.persp = !state.persp;
    state.fx = W / 2;
    state.fy = H / 2;
    render();
  });

  card.addEventListener("click", (e) => e.stopPropagation());
  card.querySelector(".card-close").addEventListener("click", closeCard);
  stage.addEventListener("click", () => { if (!suppressClick) closeCard(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCard(); });

  // ── Drag to pan ──
  let drag = null, suppressClick = false;
  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest(".view-toggle, .card")) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, fx: state.fx, fy: state.fy, moving: false };
    suppressClick = false;
  });
  stage.addEventListener("pointermove", (e) => {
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
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    stage.classList.remove("is-dragging");
    drag = null;
    setTimeout(() => (suppressClick = false), 0);
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  // ── Resize ──
  let rz;
  window.addEventListener("resize", () => {
    stage.classList.add("is-dragging"); // no animation while resizing
    render();
    if (!card.hidden) { card.style.left = sw / 2 + "px"; card.style.top = sh * PERSP_ANCHOR - 66 + "px"; }
    clearTimeout(rz);
    rz = setTimeout(() => stage.classList.remove("is-dragging"), 100);
  });

  // ── Start ──
  stage.classList.add("is-dragging");
  render();
  requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.remove("is-dragging")));
  setTimeout(() => {
    markers.forEach((m, i) => setTimeout(() => m.el.classList.add("is-shown"), i * STAGGER));
  }, APPEAR_DELAY);
}
