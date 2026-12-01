// ─────────────────────────────────────────────────────────────
// Edit this file to change the map, the categories and the observations.
// Each observation needs a lat/lng (find one by right-clicking a spot in
// Google Maps and copying the two numbers it shows).
// ─────────────────────────────────────────────────────────────

window.CATEGORIES = {
  humor: { label: "Humor or Silliness", color: "#E29BE0" },
  focus: { label: "Focus or Presence", color: "#CBE29E" },
  awe:   { label: "Awe or Wonder",      color: "#99E0D5" },
};

// The area of Boston the map shows.
window.MAP_BOUNDS = { north: 42.392, south: 42.316, west: -71.170, east: -71.020, zoom: 14 };

// Where the map opens, and how close it zooms (1 = whole map).
window.FOCUS_AREA = { label: "Northeastern", lat: 42.3412, lng: -71.0885, zoom: 2.6 };

// How close the map zooms when a point is selected.
window.SELECT_ZOOM = 3.6;

window.OBSERVATIONS = [
  {
    category: "humor",
    title: "Playing with Dog",
    description: "Tug-of-war with a stuffed toy: one person, one dog.",
    when: "Tue, Oct 6, 3:50 am",
    where: "Home, Brighton",
    people: "2 (one is a dog)",
    insight: "The dog was familiar with me and trusted me, which made the play feel safe and comfortable.",
    lat: 42.3470, lng: -71.1545,
  },
  // ── Placeholders below: replace with your real observations ──
  {
    category: "focus",
    title: "Observation title",
    description: "Placeholder: one-line description of the play.",
    when: "Day, Date, Time",
    where: "Place, Somerville",
    people: "—",
    insight: "Placeholder insight. Replace this with what you noticed.",
    lat: 42.3840, lng: -71.1040,
  },
  {
    category: "focus",
    title: "Observation title",
    description: "Placeholder: one-line description of the play.",
    when: "Day, Date, Time",
    where: "Place, Fenway",
    people: "—",
    insight: "Placeholder insight. Replace this with what you noticed.",
    lat: 42.3418, lng: -71.0930,
  },
  {
    category: "humor",
    title: "Observation title",
    description: "Placeholder: one-line description of the play.",
    when: "Day, Date, Time",
    where: "Place, Northeastern",
    people: "—",
    insight: "Placeholder insight. Replace this with what you noticed.",
    lat: 42.3393, lng: -71.0885,
  },
  {
    category: "humor",
    title: "Observation title",
    description: "Placeholder: one-line description of the play.",
    when: "Day, Date, Time",
    where: "Place, Mission Hill",
    people: "—",
    insight: "Placeholder insight. Replace this with what you noticed.",
    lat: 42.3368, lng: -71.0935,
  },
  {
    category: "awe",
    title: "Observation title",
    description: "Placeholder: one-line description of the play.",
    when: "Day, Date, Time",
    where: "Place, Back Bay",
    people: "—",
    insight: "Placeholder insight. Replace this with what you noticed.",
    lat: 42.3455, lng: -71.0838,
  },
  {
    category: "focus",
    title: "Observation title",
    description: "Placeholder: one-line description of the play.",
    when: "Day, Date, Time",
    where: "Place, South End",
    people: "—",
    insight: "Placeholder insight. Replace this with what you noticed.",
    lat: 42.3445, lng: -71.0805,
  },
];
