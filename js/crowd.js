/* ==========================================================
   CROWD PREDICTION (rule-based baseline)
   A rule-based prediction engine (no machine learning): popularity x
   time-of-day curve x weekend x season x festival. Everything runs in the
   browser. Future scope: replace predictCrowd() with a model trained on
   real visitor counts.
   ========================================================== */

const SEASON = [1.2, 1.1, 1.0, 0.8, 0.7, 0.5, 0.5, 0.6, 0.7, 1.0, 1.2, 1.4]; // Jan..Dec

/* Festival / holiday list. Edit freely. places:null = all places */
const FESTIVALS = [
  { from: "2026-12-24", to: "2026-12-26", name: "Christmas holidays", factor: 1.5, places: null },
  { from: "2026-12-31", to: "2027-01-02", name: "New Year", factor: 1.6, places: null },
  { from: "2027-01-14", to: "2027-01-14", name: "Pous Sankranti (Tirthamukh fair)", factor: 1.8, places: ["dumboor"] },
  { from: "2027-01-14", to: "2027-01-14", name: "Pous Sankranti", factor: 1.2, places: null },
  { from: "2027-10-27", to: "2027-10-30", name: "Diwali (Matabari Mela)", factor: 2.0, places: ["tripura-sundari"] },
  { from: "2027-10-27", to: "2027-10-30", name: "Diwali", factor: 1.3, places: null }
];

function isoDate(d) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function festivalFor(iso, placeId) {
  let best = null;
  for (const f of FESTIVALS) {
    if (iso >= f.from && iso <= f.to && (!f.places || f.places.includes(placeId))) {
      if (!best || f.factor > best.factor) best = f;
    }
  }
  return best;
}

function hashStr(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }

/* returns { pct, level, label, festival } ; pct = % of safe capacity */
function predictCrowd(place, dateObj, hour, flags = {}) {
  const iso = isoDate(dateObj);
  const fest = festivalFor(iso, place.id);
  let festF = fest ? fest.factor : 1;
  if (flags.festival) festF = Math.max(festF, 1.8);
  const weekend = flags.weekend || [0, 6].includes(dateObj.getDay());
  const dayF = weekend ? 1.4 : 1;
  const seasonF = SEASON[dateObj.getMonth()];
  const profile = Math.exp(-0.5 * Math.pow((hour - place.peakHour) / place.spread, 2));
  const noise = 1 + ((hashStr(place.id + iso + Math.floor(hour)) % 17) - 8) / 100;
  let pct = 100 * place.popularity * (0.15 + 0.85 * profile) * dayF * seasonF * festF * 0.55 * noise;
  pct = Math.max(2, Math.round(pct));
  return { pct, ...crowdLevel(pct), festival: fest ? fest.name : (flags.festival ? "Simulated festival" : null), weekend };
}

function crowdLevel(pct) {
  if (pct < 35) return { level: "low", label: "Low" };
  if (pct < 65) return { level: "mod", label: "Moderate" };
  if (pct < 90) return { level: "high", label: "High" };
  return { level: "vhigh", label: "Very high" };
}
