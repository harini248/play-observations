// ─────────────────────────────────────────────────────────────
// Edit this file to change the map, the categories and the observations.
// Each observation needs a lat/lng (find one by right-clicking a spot in
// Google Maps and clicking the two numbers at the top of the menu).
// ─────────────────────────────────────────────────────────────

window.CATEGORIES = {
  humor: { label: "Humor or Silliness", color: "#E29BE0" },
  focus: { label: "Focus or Presence", color: "#CBE29E" },
  awe:   { label: "Awe or Wonder",      color: "#99E0D5" },
};

// The area of Boston the dashed grid covers.
window.MAP_BOUNDS = { north: 42.392, south: 42.316, west: -71.170, east: -71.020 };

// Where the map opens. It frames every point within radiusKm of this spot,
// never zooming closer than `zoom` (bigger = closer; 13 ≈ all of Boston, 16 ≈ a few blocks).
window.FOCUS_AREA = { label: "Northeastern", lat: 42.3412, lng: -71.0885, radiusKm: 1.5, zoom: 15 };

// How close the map zooms when a point is selected.
window.SELECT_ZOOM = 16.3;

window.OBSERVATIONS = [
  // `id` is used in the detail-page link (observation.html?id=...).
  // `reports` links this observation to weekly reports (1–4), with a one-line reason shown on the detail page.
  // `area` is the short name shown on the edge chip when the point is off-screen.
  {
    category: "humor",
    id: "dog",
    title: "Playing with Dog",
    reports: [{ week: 2, why: "Trust and comfort made the play feel safe, the same conditions the acting circle needed." }],
    description: "Tug-of-war with a stuffed toy: one person, one dog.",
    when: "Tue, Oct 6, 3:50 am",
    where: "Home, Brighton",
    people: "2 (one is a dog)",
    insight: "The dog was familiar with me and trusted me, which made the play feel safe and comfortable.",
    area: "Brighton",
    lat: 42.3470, lng: -71.1545,
  },
  {
    category: "humor",
    id: "pumpkin-cheesecake",
    title: "Pumpkin Cheesecake",
    reports: [{ week: 4, why: "Play that needs a reason or a plan to start, and how much our surroundings decide that." }],
    description: "Three roommates split the last of a pumpkin cheesecake to see who would end up with the final bite.",
    when: "Fri, Sep 11, 3:26 pm",
    where: "Dorm room, West Village H",
    people: "3",
    insight: "Play is not very common among my age group, unless it’s planned, like a board game, card game, video game, etc.",
    area: "West Village H",
    lat: 42.3386, lng: -71.0922,
  },
  {
    category: "humor",
    id: "carrying-furniture",
    title: "Carrying Furniture",
    reports: [{ week: 2, why: "Strangers joined in and turned a chore into a shared “side quest”: play built between people." }],
    description: "Roommates find a couch on the curb and recruit two passing students to help carry it home.",
    when: "Sun, Oct 4, 2:30 am",
    where: "Huntington Avenue",
    people: "5",
    insight: "They were talking to each other, comparing it to a “side quest” in a video game.",
    area: "Huntington Ave",
    lat: 42.3415, lng: -71.0866,
  },
  {
    category: "focus",
    id: "juggling",
    title: "Juggling",
    reports: [{ week: 1, why: "This is the Krentzman Quad juggler from Week 1, adding a fourth ball for no reason but curiosity." }],
    description: "A student practices juggling tricks on a campus quad while people walk by or stop to watch.",
    when: "Mon, Sep 14, 2:30 pm",
    where: "Krentzman Quad",
    people: "1, plus onlookers",
    insight: "Seeing how concentrated Player 1 was in his craft despite the bustling students walking around him, it seemed like he was grounded and focused.",
    area: "Krentzman Quad",
    lat: 42.3398, lng: -71.0886,
  },
  {
    category: "focus",
    id: "zumba",
    title: "Zumba",
    reports: [{ week: 2, why: "Being silly in front of others feels safe when everyone is doing it." }, { week: 4, why: "The room’s shared energy pulls people in, like the BC tailgate." }],
    description: "A Zumba class dancing together at the gym.",
    when: "Tue, Oct 13, 7:00 pm",
    where: "Marino Center",
    people: "8",
    insight: "…you don’t worry about how you look and can just have fun.",
    area: "Marino Center",
    lat: 42.3402, lng: -71.0905,
  },
  {
    category: "awe",
    id: "rain-stick",
    title: "Rain Stick",
    reports: [{ week: 1, why: "Like the rain chains case study: an object whose sound gives people more to notice." }],
    description: "One person flips the class rain stick installation in the library to hear it.",
    when: "Tue, Oct 13, 3:00 pm",
    where: "Snell Library",
    people: "1",
    insight: "The sound of the rain stick was a surprise, which I think instilled some sort of awe or curious feeling.",
    area: "Snell Library",
    lat: 42.3384, lng: -71.0881,
  },
  {
    category: "focus",
    id: "cambia",
    title: "Cambia on the Mountain",
    reports: [{ week: 3, why: "A tiring climb that still felt like play, the same idea as the Great Blue Hill hike." }],
    description: "Five friends play a card game at the summit after a tiring hike.",
    when: "Sat, Oct 10, 4:06 pm",
    where: "Mt. Pemigewasset, NH",
    people: "5",
    insight: "The game started off as a learning lesson that quickly became an exciting competition between us, and the experience was one that I won’t ever forget.",
    area: "New Hampshire",
    lat: 44.0978, lng: -71.6989,
  },
];
