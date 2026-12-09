// Shared base-map look: white ground, grey streets, no labels, dashed grid.
window.Basemap = (() => {
  const STYLE_URL = "https://tiles.openfreemap.org/styles/positron"; // free map, no account needed
  const B = window.MAP_BOUNDS;

  function restyle(map) {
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

  // Dashed grid: 13 columns across the framed area, square cells, stretched to cover every point.
  function gridGeoJSON() {
    const toY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
    const toLat = (y) => (360 / Math.PI) * Math.atan(Math.exp(y)) - 90;
    const cellLng = (B.east - B.west) / 13;
    const cellY = (cellLng * Math.PI) / 180;
    const yTop = toY(B.north), PAD = 14;
    const lngsAll = OBSERVATIONS.map((o) => o.lng), latsAll = OBSERVATIONS.map((o) => o.lat);
    const iMin = Math.min(-PAD, Math.floor((Math.min(...lngsAll) - B.west) / cellLng) - PAD);
    const iMax = Math.max(13 + PAD, Math.ceil((Math.max(...lngsAll) - B.west) / cellLng) + PAD);
    const jMin = Math.min(-PAD, Math.floor((yTop - toY(Math.max(...latsAll))) / cellY) - PAD);
    const jMax = Math.max(9 + PAD, Math.ceil((yTop - toY(Math.min(...latsAll))) / cellY) + PAD);
    const lngs = [], lats = [];
    for (let i = iMin; i <= iMax; i++) lngs.push(B.west + i * cellLng);
    for (let j = jMin; j <= jMax; j++) lats.push(toLat(yTop - j * cellY));
    const w = lngs[0], e = lngs[lngs.length - 1], n = lats[0], s = lats[lats.length - 1];
    const lines = [...lngs.map((x) => [[x, n], [x, s]]), ...lats.map((y) => [[w, y], [e, y]])];
    return { type: "FeatureCollection", features: lines.map((c) => ({ type: "Feature", geometry: { type: "LineString", coordinates: c } })) };
  }

  // Call once after creating a map.
  function apply(map) {
    map.on("style.load", () => {
      restyle(map);
      map.addSource("grid", { type: "geojson", data: gridGeoJSON() });
      map.addLayer({
        id: "grid", type: "line", source: "grid", minzoom: 11.5,
        paint: { "line-color": "#111", "line-width": 1.4, "line-dasharray": [4, 3], "line-opacity": 0.9 },
      });
    });
  }

  return { STYLE_URL, apply };
})();
