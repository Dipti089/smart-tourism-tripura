/* ==========================================================
   APP: pages, routing, storage
   Pages: Home, Explore, Place detail, Plan, Pass, My trips,
          Feedback, Admin (live crowd + insights)
   Data is stored in the browser (localStorage). For a real
   system, replace the `store` helper with calls to your backend.
   ========================================================== */

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } }
};
const byId = (id) => PLACES.find((p) => p.id === id);

const state = {
  sim: false,
  sel: [],            // chosen places, in visiting order
  keep: true,         // visit in my order
  district: "All",    // Explore filter
  pd: "All",          // Plan page district filter
  state: "Tripura",
  date: isoDate(new Date()),
  start: "09:00",
  end: "18:00",
  plan: null,
  filter: "All",
  origin: null, famDistrict: null, hikeLevel: "All", hikeDistrict: "All", ftDate: isoDate(new Date()), ftHour: 11
};

const flagsNow = () => (state.sim ? { festival: true, weekend: true } : {});
/* "Now" crowd. In demo mode we pretend it is a festival Saturday at 12:00 so alerts are visible. */
const nowCrowd = (p) => { const n = new Date(); return predictCrowd(p, n, state.sim ? 12 : n.getHours() + n.getMinutes() / 60, flagsNow()); };
const badge = (c) => `<span class="badge lv-${c.level}">${c.label}${c.pct != null ? " &middot; " + Math.min(c.pct, 150) + "%" : ""}</span>`;

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2600); }

/* ---------- states and districts (ready to grow to all of Northeast India) ----------
   Each place has a  district: "Area name (Area)"  text, and optionally  state: "Assam".
   To add a state later: add its places with  state: "Assam", add the state and its
   districts to STATES below, and remove it from COMING.                                   */
const STATES = { Tripura: ["West Tripura", "Sepahijala", "Khowai", "Gomati", "South Tripura", "Dhalai", "Unakoti", "North Tripura"] };
const COMING = ["Assam", "Meghalaya", "Mizoram", "Manipur", "Nagaland", "Arunachal Pradesh", "Sikkim"];
function loc(p) {
  const m = /^(.*?)\s*\((.*)\)\s*$/.exec(p.district || "");
  return { state: p.state || "Tripura", district: m ? m[1].trim() : p.district || "Other", area: m ? m[2].trim() : "" };
}
const inState = () => PLACES.filter((p) => loc(p).state === state.state);
function districtsOf(list) {
  const order = STATES[state.state] || [];
  return [...new Set(list.map((p) => loc(p).district))].sort((a, b) => ((order.indexOf(a) < 0 ? 99 : order.indexOf(a)) - (order.indexOf(b) < 0 ? 99 : order.indexOf(b))) || a.localeCompare(b));
}
/* every district of the state, including ones that have no places yet */
const districtList = () => { const order = STATES[state.state] || []; return [...order, ...districtsOf(inState()).filter((d) => !order.includes(d))]; };
const noPlacesMsg = (d) => `<div class="empty">No places have been added for <b>${esc(d)}</b> yet. They will appear here once they are added to the data files.</div>`;
const groupByDistrict = (list) => districtsOf(list).map((d) => ({ district: d, places: list.filter((p) => loc(p).district === d) }));
const stateSelect = () => `<label class="f statesel"><span>State</span><select id="stateSel" aria-label="State"><option>${esc(state.state)}</option>${COMING.map((c) => `<option disabled>${esc(c)} (coming soon)</option>`).join("")}</select></label>`;
const chipRow = (attr, items, cur) => items.map(([v, l]) => `<button type="button" class="chip ${cur === v ? "on" : ""}" data-${attr}="${esc(v)}">${esc(l)}</button>`).join("");

/* ---------- banners: real photo if present, otherwise an illustration ----------
   To add a photo: save it as images/<place id>.jpg (e.g. images/neermahal.jpg).
   No code change needed. .jpeg, .png and .webp also work.
   Or set  photo: "images/anything.jpg"  inside the place in data.js.            */
const ART = { ujjayanta: "palace", neermahal: "lakepalace", unakoti: "rock", devtamura: "rock", "tripura-sundari": "temple",
  sepahijala: "forest", jampui: "hills", dumboor: "lake", pilak: "stupa", boxanagar: "stupa" };
const PH_EXT = ["jpg", "jpeg", "png", "webp"];
function phNext(img) {
  if (img.dataset.custom) { img.remove(); return; }
  const i = +img.dataset.i + 1;
  if (i >= PH_EXT.length) { img.remove(); return; }
  img.dataset.i = i; img.src = `images/${img.dataset.id}.${PH_EXT[i]}`;
}
function artSVG(kind) {
  const f = "rgba(255,255,255,.30)", g = "rgba(255,255,255,.16)", d = "rgba(0,0,0,.20)";
  const sun = `<circle cx="235" cy="32" r="15" fill="${g}"/>`;
  const trees = (xs, y, h) => xs.map((x) => `<path d="M${x} ${y}l${h * 0.28} ${h}h-${h * 0.56}z" fill="${f}"/>`).join("");
  const scenes = {
    palace: `${sun}<rect x="60" y="80" width="180" height="40" fill="${f}"/><path d="M126 80a24 24 0 0 1 48 0z" fill="${f}"/><rect x="149" y="42" width="2" height="14" fill="${f}"/>
      <rect x="72" y="62" width="22" height="18" fill="${f}"/><path d="M72 62a11 11 0 0 1 22 0z" fill="${f}"/><rect x="206" y="62" width="22" height="18" fill="${f}"/><path d="M206 62a11 11 0 0 1 22 0z" fill="${f}"/>
      ${[84, 102, 120, 138, 156, 174, 192, 210].map((x) => `<rect x="${x}" y="92" width="7" height="14" rx="3" fill="${d}"/>`).join("")}`,
    lakepalace: `${sun}<rect x="105" y="66" width="90" height="22" fill="${f}"/><path d="M137 66a13 13 0 0 1 26 0z" fill="${f}"/><path d="M110 66a9 9 0 0 1 18 0z" fill="${f}"/><path d="M172 66a9 9 0 0 1 18 0z" fill="${f}"/>
      <path d="M0 92q18-8 37 0t37 0 37 0 37 0 37 0 37 0 37 0 37 0V120H0z" fill="${g}"/><path d="M0 104q22-7 45 0t45 0 45 0 45 0 45 0 45 0 30 0V120H0z" fill="${f}"/>`,
    rock: `<path d="M50 120 80 46 120 30 170 40 215 120z" fill="${f}"/><circle cx="145" cy="62" r="13" fill="${d}"/><path d="M145 76v28M133 86h24" stroke="${d}" stroke-width="5" stroke-linecap="round"/>${trees([40, 232, 256], 78, 40)}`,
    temple: `${sun}<path d="M150 14l13 20h-26z" fill="${f}"/><path d="M141 34h18l10 18h-38z" fill="${f}"/><path d="M130 52h40l12 20h-64z" fill="${f}"/><rect x="108" y="72" width="84" height="48" fill="${f}"/><rect x="141" y="90" width="18" height="30" rx="9" fill="${d}"/><path d="M0 108q40-10 80 0t80 0 70 0 70 0V120H0z" fill="${g}"/>`,
    forest: `${sun}<path d="M0 100q70-24 150-4t150-8V120H0z" fill="${g}"/>${trees([20, 70, 120, 175, 225, 270], 52, 56)}${trees([45, 95, 150, 200, 250], 72, 46)}`,
    hills: `${sun}<path d="M0 90 60 44 110 78 170 28 230 76 300 40V120H0z" fill="${g}"/><path d="M0 108 70 68 130 98 200 62 300 104V120H0z" fill="${f}"/>${[60, 90, 120, 200, 232, 262].map((x, i) => `<circle cx="${x}" cy="${104 + (i % 2) * 6}" r="4" fill="rgba(255,190,80,.7)"/>`).join("")}`,
    lake: `${sun}<path d="M0 78h300v42H0z" fill="${g}"/><path d="M0 98q25-7 50 0t50 0 50 0 50 0 50 0 50 0V120H0z" fill="${f}"/><ellipse cx="80" cy="78" rx="34" ry="9" fill="${f}"/>${trees([66, 82], 54, 24)}<ellipse cx="210" cy="80" rx="42" ry="10" fill="${f}"/>${trees([192, 208, 224], 52, 28)}<path d="M120 30q6-6 12 0M138 22q6-6 12 0" stroke="${f}" stroke-width="2.5" fill="none"/>`,
    bridge: `${sun}<path d="M0 100h300v20H0z" fill="${g}"/><rect x="30" y="76" width="240" height="6" fill="${f}"/>${[60, 110, 160, 210, 250].map((x) => `<rect x="${x}" y="82" width="4" height="22" fill="${f}"/>`).join("")}<rect x="140" y="38" width="6" height="44" fill="${f}"/><path d="M143 40 40 76M143 40l103 36" stroke="${f}" stroke-width="2" fill="none"/><path d="M0 108q25-7 50 0t50 0 50 0 50 0 50 0 50 0V120H0z" fill="${f}"/>`,
    science: `${sun}<path d="M90 96a60 60 0 0 1 120 0z" fill="${f}"/><rect x="60" y="96" width="180" height="24" fill="${f}"/><circle cx="150" cy="62" r="8" fill="${d}"/><ellipse cx="150" cy="62" rx="22" ry="7" fill="none" stroke="${d}" stroke-width="2"/><circle cx="60" cy="30" r="2" fill="${f}"/><circle cx="90" cy="18" r="2" fill="${f}"/><circle cx="270" cy="20" r="2" fill="${f}"/>`,
    stupa: `${sun}<rect x="100" y="104" width="100" height="10" fill="${f}"/><rect x="108" y="94" width="84" height="10" fill="${f}"/><path d="M114 94a36 36 0 0 1 72 0z" fill="${f}"/><rect x="140" y="46" width="20" height="8" fill="${f}"/><rect x="146" y="30" width="8" height="16" fill="${f}"/><rect x="149" y="18" width="2" height="12" fill="${f}"/><path d="M0 112q50-10 100 0t100 0 100 0V120H0z" fill="${g}"/>`
  };
  return `<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${scenes[kind] || scenes.hills}</svg>`;
}
function banner(p, big = false) {
  const [a, b] = CATEGORY_STYLE[p.category] || ["#1f4d3a", "#7fb069"];
  const src = p.photo || `images/${p.id}.jpg`;
  return `<div class="banner${big ? " big" : ""}" style="background:linear-gradient(135deg,${a},${b})">${artSVG(p.art || ART[p.id])}
    <img class="ph" src="${esc(src)}" alt="${esc(p.name)}" loading="lazy" data-id="${esc(p.id)}" data-i="0" ${p.photo ? 'data-custom="1"' : ""} onerror="phNext(this)">
    <span>${esc(p.category)} &middot; ${esc(p.district)}</span>${p.underrated ? '<span class="star">Hidden gem</span>' : ""}</div>`;
}

function placeCard(p) {
  const c = nowCrowd(p);
  return `<a class="pcard" href="#/place/${p.id}">${banner(p)}
    <div class="pbody"><h3>${esc(p.name)}</h3><p>${esc(p.tagline)}</p>
    <div class="bar" title="Crowd now"><i class="lv-${c.level}" style="width:${Math.min(c.pct, 100)}%"></i></div>
    <div class="meta">${badge(c)} <span>Now</span><span>&middot; ${fmtTime(toMin(p.open))} - ${fmtTime(toMin(p.close))}</span></div></div></a>`;
}

/* ---------- maps (Leaflet + OpenStreetMap; needs internet) ---------- */
function drawMap(id, points, route) {
  const el = document.getElementById(id);
  if (!el) return;
  if (typeof L === "undefined") { el.textContent = "The map needs an internet connection (OpenStreetMap)."; return null; }
  const map = L.map(el, { scrollWheelZoom: false });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "&copy; OpenStreetMap contributors" }).addTo(map);
  const latlngs = [];
  points.forEach((pt) => {
    latlngs.push([pt.lat, pt.lng]);
    const icon = pt.n ? L.divIcon({ className: "", html: `<div style="background:#c8553d;color:#fff;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:700 13px Inter;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)">${pt.n}</div>`, iconSize: [26, 26], iconAnchor: [13, 13] }) : undefined;
    const m = L.marker([pt.lat, pt.lng], icon ? { icon } : {}).addTo(map);
    m.bindPopup(pt.html || esc(pt.name));
  });
  if (route && latlngs.length > 1) L.polyline(latlngs, { color: "#c8553d", weight: 4, dashArray: "8 8" }).addTo(map);
  map.fitBounds(latlngs, { padding: [30, 30], maxZoom: 11 });
  return map;
}

/* ---------- hourly chart ---------- */
function hourChart(p, dateObj) {
  const o = toMin(p.open) / 60, c = toMin(p.close) / 60;
  let html = '<div class="hours">';
  for (let h = 6; h <= 20; h++) {
    const open = h >= Math.floor(o) && h < c;
    const r = predictCrowd(p, dateObj, h, flagsNow());
    html += `<div class="col ${open ? "" : "off"}" title="${fmtTime(h * 60)}: ${r.label} (${r.pct}%)"><i class="lv-${r.level}" style="height:${Math.min(r.pct, 100)}%"></i>${h % 2 === 0 ? ((h + 11) % 12) + 1 + (h >= 12 ? "p" : "a") : "&nbsp;"}</div>`;
  }
  return html + "</div>";
}

/* ---------- pages ---------- */
function pageHome() {
  const gems = PLACES.filter((p) => p.underrated).slice(0, 3);
  return `
  <section class="hero2" id="hero" aria-label="Featured places">
    <div class="slides" id="slides"></div>
    <div class="hero-shade"></div>
    <div class="wrap hero-copy">
      <div class="tagline"><span>Predict crowds</span>&rarr;<span>Plan better</span>&rarr;<span>Explore more</span>&rarr;<span>Discover underrated places</span></div>
      <h1>Visit the Northeast smarter,<br>skip the queues.</h1>
      <p class="lead">Tell us your date and free time. We predict how crowded each place will be, build a trip plan that fits opening hours and travel time, and point you to quiet hidden gems nearby.</p>
      <div class="hero-actions"><a class="btn" href="#/plan">Plan my trip</a><a class="btn ghost light" href="#/explore">Explore places</a></div>
    </div>
    <div class="slide-cap" id="slideCap" aria-live="polite"></div>
    <button class="sl-btn prev" id="slPrev" aria-label="Previous place">&#8249;</button>
    <button class="sl-btn next" id="slNext" aria-label="Next place">&#8250;</button>
    <div class="dots" id="slDots"></div>
  </section>

  <section class="section"><div class="wrap"><h2>How it works</h2>
    <div class="steps">
      <div class="step"><b class="n">1</b><h3>Pick date and time</h3><p>Choose the day and how many hours you have.</p></div>
      <div class="step"><b class="n">2</b><h3>Choose destinations</h3><p>Select the places you want, or start from our suggestions.</p></div>
      <div class="step"><b class="n">3</b><h3>Crowd and time analysis</h3><p>We check crowd level, opening hours, visit duration and travel time.</p></div>
      <div class="step"><b class="n">4</b><h3>Smart itinerary and pass</h3><p>Get a timed plan, a digital pass, and tips for lesser-known places.</p></div>
    </div></div></section>


  ${famSection()}

  <section class="section"><div class="wrap"><h2>Hidden gems for a calmer trip</h2>
    <p class="muted">Lesser-known places that are quiet even in peak season.</p>
    <div class="grid">${gems.map(placeCard).join("")}</div></div></section>`;
}

/* ---------- home slideshow: uses your photos in /images, falls back to illustrations ---------- */
function findPhoto(p) {
  const list = p.photo ? [p.photo] : PH_EXT.map((e) => `images/${p.id}.${e}`);
  return new Promise((resolve) => {
    let i = 0;
    const next = () => { if (i >= list.length) return resolve(null); const im = new Image(); const src = list[i++]; im.onload = () => resolve(src); im.onerror = next; im.src = src; };
    next();
  });
}
async function afterHome() {
  famBind();
  const found = [];
  await Promise.all(PLACES.map(async (p) => { const src = await findPhoto(p); if (src) found.push({ p, src }); }));
  if (!$("#hero")) return; // user left the page while photos were loading
  found.sort((a, b) => PLACES.indexOf(a.p) - PLACES.indexOf(b.p));
  let slides = found.slice(0, 8);
  if (!slides.length) slides = PLACES.filter((p) => p.popularity >= 0.6).slice(0, 5).map((p) => ({ p, src: null }));
  $("#slides").innerHTML = slides.map(({ p, src }, i) => {
    const [c1, c2] = CATEGORY_STYLE[p.category] || ["#1f4d3a", "#7fb069"];
    return `<div class="slide ${i === 0 ? "on" : ""}" style="background:linear-gradient(135deg,${c1},${c2})">${src ? `<img src="${esc(src)}" alt="${esc(p.name)}">` : artSVG(p.art || ART[p.id])}</div>`;
  }).join("");
  $("#slDots").innerHTML = slides.map((_, i) => `<button class="${i === 0 ? "on" : ""}" aria-label="Show place ${i + 1}"></button>`).join("");
  let cur = 0, timer = null;
  const show = (n) => {
    cur = (n + slides.length) % slides.length;
    document.querySelectorAll("#slides .slide").forEach((el, i) => el.classList.toggle("on", i === cur));
    document.querySelectorAll("#slDots button").forEach((el, i) => el.classList.toggle("on", i === cur));
    const p = slides[cur].p, c = nowCrowd(p);
    $("#slideCap").innerHTML = `<small>${esc(p.category)} &middot; ${esc(p.district)}</small><b>${esc(p.name)}</b><span>${esc(p.tagline)}</span><div class="meta">${badge(c)} <a href="#/place/${p.id}">View details &rarr;</a></div>`;
  };
  const start = () => { stop(); if (slides.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) { timer = setInterval(() => show(cur + 1), 5500); window.__slideTimer = timer; } };
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  $("#slPrev").addEventListener("click", () => { show(cur - 1); start(); });
  $("#slNext").addEventListener("click", () => { show(cur + 1); start(); });
  document.querySelectorAll("#slDots button").forEach((el, i) => el.addEventListener("click", () => { show(i); start(); }));
  $("#hero").addEventListener("mouseenter", stop);
  $("#hero").addEventListener("mouseleave", start);
  if (slides.length < 2) { $("#slPrev").hidden = $("#slNext").hidden = true; }
  show(0); start();
}

function exploreList() {
  return inState().filter((p) => (state.district === "All" || loc(p).district === state.district) && (state.filter === "All" || (state.filter === "Hidden gems" ? p.underrated : state.filter === "Hiking" ? !!p.hike : p.category === state.filter)));
}
function pageExplore() {
  const all = inState(), ds = districtList();
  const cats = ["All", "Heritage", "Nature", "Religious", "Leisure", "Hiking", "Hidden gems"];
  const groups = groupByDistrict(exploreList());
  return `<div class="pagehead"><div class="wrap"><h1>Explore ${esc(state.state)}</h1><p>Choose a district to see what is there. Read about each place without leaving the site.</p></div></div>
  <div class="wrap section">
    <div class="filters">${stateSelect()}
      <div><div class="lbl">District</div><div class="chips">${chipRow("d", [["All", `All districts (${all.length})`], ...ds.map((d) => [d, `${d} (${all.filter((p) => loc(p).district === d).length})`])], state.district)}</div></div>
      <div><div class="lbl">Type</div><div class="chips">${chipRow("f", cats.map((c) => [c, c]), state.filter)}</div></div>
    </div>
    <div id="map" class="map"></div>
    ${groups.map((g) => `<h2 class="dh">${esc(g.district)} <small>${g.places.length} place${g.places.length > 1 ? "s" : ""}</small></h2><div class="grid">${g.places.map(placeCard).join("")}</div>`).join("") || (state.district !== "All" && !all.some((p) => loc(p).district === state.district) ? noPlacesMsg(state.district) : '<div class="empty">No places match this filter.</div>')}
  </div>`;
}
function afterExplore() {
  document.querySelectorAll(".chip[data-d]").forEach((b) => b.addEventListener("click", () => { state.district = b.dataset.d; render(true); }));
  document.querySelectorAll(".chip[data-f]").forEach((b) => b.addEventListener("click", () => { state.filter = b.dataset.f; render(true); }));
  drawMap("map", exploreList().map((p) => ({ lat: p.lat, lng: p.lng, name: p.name, html: `<b>${esc(p.name)}</b><br>${esc(p.district)}<br><a href="#/place/${p.id}">Open details</a>` })));
}

function pagePlace(id) {
  const p = byId(id);
  if (!p) return `<div class="wrap section"><div class="empty">Place not found. <a href="#/explore">Back to Explore</a></div></div>`;
  const d = new Date(state.date + "T00:00:00");
  const c = nowCrowd(p), bw = bestWindow(p, d, flagsNow());
  const near = PLACES.filter((x) => x.id !== p.id).sort((a, b) => km(p, a) - km(p, b)).slice(0, 3);
  const comments = store.get("stt_feedback", []).filter((f) => f.comment && f.ratings && f.ratings[p.id]).slice(-3).reverse();
  return `<div class="pagehead"><div class="wrap"><h1>${esc(p.name)}</h1><p>${esc(p.tagline)}</p></div></div>
  <div class="wrap section"><div class="two">
    <div>
      ${galleryHTML(p)}
      <div class="panel">${aboutHTML(p)} <h3>Highlights</h3><ul class="tick">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul><h3>Tip</h3><p>${esc(p.tips)}</p></div>
      <div class="panel" style="margin-top:18px"><h2>Crowd by hour</h2>
        <label class="f" style="max-width:220px"><span>Date</span><input type="date" id="pdate" value="${state.date}"></label>
        ${hourChart(p, d)}
        ${bw ? `<div class="good">Best time to visit on this day: <b>${fmtTime(bw.from)} - ${fmtTime(bw.to)}</b> (${bw.label} crowd).</div>` : ""}
        <p class="muted" style="font-size:.85rem">Grey bars are outside opening hours. Predictions use day of week, season, festivals and time of day.</p>
      </div>
      ${comments.length ? `<div class="panel" style="margin-top:18px"><h2>What travellers said</h2>${comments.map((f) => `<p>&ldquo;${esc(f.comment)}&rdquo; <span class="muted">- ${"★".repeat(f.ratings[p.id])}</span></p>`).join("")}</div>` : ""}
    </div>
    <aside>
      <div class="panel"><div class="meta" style="margin-bottom:10px">Right now: ${badge(c)}</div>
        <dl class="kv"><dt>Hours</dt><dd>${fmtTime(toMin(p.open))} - ${fmtTime(toMin(p.close))}</dd>
        <dt>Time needed</dt><dd>${fmtDur(p.duration)}</dd><dt>Entry</dt><dd>${esc(p.fee)}</dd>
        <dt>Best season</dt><dd>${esc(p.bestSeason)}</dd><dt>From Agartala</dt><dd>${Math.round(roadKm(BASE, p))} km, about ${fmtDur(travelMin(BASE, p))}</dd>
        <dt>How to reach</dt><dd>${esc(p.howToReach)}</dd></dl>
        <p><button class="btn" id="addPlan">Add to my plan</button></p>${p.hike ? `<p><a class="btn sm ghost" href="#/hiking">Hiking: ${esc(p.hike.level)}, about ${esc(p.hike.hours)} h</a></p>` : ""}</div>
      ${vipPanel(p)}
      <div id="pmap" class="map" style="height:260px;margin-top:18px"></div>${trackHTML(p)}
      <div class="panel" style="margin-top:18px"><h3>Nearby</h3>${near.map((n) => `<p style="margin:6px 0"><a href="#/place/${n.id}">${esc(n.name)}</a> <span class="muted">${Math.round(roadKm(p, n))} km</span></p>`).join("")}</div>
    </aside></div></div>`;
}
function afterPlace(id) {
  const p = byId(id); if (!p) return;
  $("#pdate").addEventListener("change", (e) => { if (e.target.value) { state.date = e.target.value; render(); } });
  $("#addPlan").addEventListener("click", () => { if (!state.sel.includes(p.id)) state.sel.push(p.id); toast(`${p.name} added to your plan`); crowdPopup(p, true); });
  const pm = drawMap("pmap", [{ lat: p.lat, lng: p.lng, name: p.name }]);
  placeExtras(p, pm);
}

function orderHTML() {
  if (!state.sel.length) return `<div class="muted">Tick places below. The first place you tick is visited first. You can move them up or down here.</div>`;
  return `<ol class="olist">${state.sel.map((id, i) => { const p = byId(id);
    return `<li><b>${i + 1}</b><span>${esc(p.name)} <small>${esc(loc(p).district)}</small></span><span class="ctl">
      <button type="button" data-mv="${i}" data-dir="-1" ${i === 0 ? "disabled" : ""} aria-label="Move up">&uarr;</button>
      <button type="button" data-mv="${i}" data-dir="1" ${i === state.sel.length - 1 ? "disabled" : ""} aria-label="Move down">&darr;</button>
      <button type="button" data-rm="${esc(id)}" aria-label="Remove">&times;</button></span></li>`; }).join("")}</ol>`;
}
function pagePlan() {
  const all = inState(), ds = districtList();
  const groups = groupByDistrict(all.filter((p) => state.pd === "All" || loc(p).district === state.pd));
  return `<div class="pagehead"><div class="wrap"><h1>Plan a trip</h1><p>Pick up to 7 places. If a place is crowded when you reach it, we suggest a quiet place nearby to visit first.</p></div></div>
  <div class="wrap section"><div class="panel"><form id="planForm">
    <div class="row">
      <label class="f"><span>Date of visit</span><input type="date" id="fdate" value="${state.date}" required></label>
      <label class="f"><span>Start time</span><input type="time" id="fstart" value="${state.start}" required></label>
      <label class="f"><span>Finish by</span><input type="time" id="fend" value="${state.end}" required></label>
      <label class="f"><span>District</span><select id="fdist"><option value="All" ${state.pd === "All" ? "selected" : ""}>All districts</option>${ds.map((d) => `<option value="${esc(d)}" ${state.pd === d ? "selected" : ""}>${esc(d)}</option>`).join("")}</select></label>
    </div>
    ${originBox()}
    <div class="orderbox"><h3>Your trip order</h3><div id="order">${orderHTML()}</div>
      <label class="keep"><input type="checkbox" id="keepOrder" ${state.keep ? "checked" : ""}> Visit in my order <span class="muted">(we will still tell you if another order avoids the crowds)</span></label></div>
    <div class="filters">${stateSelect()}<div><div class="lbl">Show places in</div><div class="chips">${chipRow("pd", [["All", "All districts"], ...ds.map((d) => [d, d])], state.pd)}</div></div></div>
    ${!groups.length && state.pd !== "All" ? noPlacesMsg(state.pd) : ""}
    ${groups.map((g) => `<h3 class="dh sm">${esc(g.district)} <small>${g.places.length} place${g.places.length > 1 ? "s" : ""}</small></h3>
      <div class="picks">${g.places.map((p) => `<label class="pick"><input type="checkbox" name="pl" value="${p.id}" ${state.sel.includes(p.id) ? "checked" : ""}><span><b>${esc(p.name)}</b>${p.underrated ? " &middot; hidden gem" : ""}<small>${esc(loc(p).area)}${loc(p).area ? " &middot; " : ""}${Math.round(roadKm(BASE, p))} km from Agartala &middot; ${fmtDur(p.duration)} visit</small></span></label>`).join("")}</div>`).join("")}
    <button class="btn" type="submit">Generate itinerary</button>
  </form></div>
  <div id="result">${state.plan ? resultHTML(state.plan) : ""}</div></div>`;
}
function generatePlan() {
  state.date = $("#fdate").value; state.start = $("#fstart").value; state.end = $("#fend").value; state.keep = $("#keepOrder").checked;
  if (toMin(state.end) <= toMin(state.start)) { toast("Finish time must be after start time"); return; }
  if (!state.sel.length) { toast("Choose at least one place"); return; }
  state.plan = buildItinerary({ dateISO: state.date, start: state.start, end: state.end, ids: [...state.sel], simulate: state.sim, keepOrder: state.keep, origin: state.origin });
  $("#result").innerHTML = resultHTML(state.plan);
  afterResult();
  $("#result").scrollIntoView({ behavior: "smooth", block: "start" });
}
function afterPlan() {
  const form = $("#planForm");
  const syncChecks = () => document.querySelectorAll("input[name=pl]").forEach((i) => (i.checked = state.sel.includes(i.value)));
  const refresh = () => { $("#order").innerHTML = orderHTML(); };
  form.addEventListener("change", (e) => {
    const t = e.target;
    if (t.name === "pl") {
      if (t.checked) { if (state.sel.length >= 7) { t.checked = false; toast("Maximum 7 places per plan"); return; } if (!state.sel.includes(t.value)) state.sel.push(t.value); }
      else state.sel = state.sel.filter((x) => x !== t.value);
      refresh();
    }
    if (t.id === "fdist") { state.pd = t.value; render(true); return; }
    if (t.id === "fdate") state.date = t.value;
    if (t.id === "fstart") state.start = t.value;
    if (t.id === "fend") state.end = t.value;
    if (t.id === "keepOrder") state.keep = t.checked;
  });
  form.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.pd !== undefined) { state.pd = b.dataset.pd; render(true); return; }
    if (b.dataset.mv !== undefined) { const i = +b.dataset.mv, j = i + +b.dataset.dir; if (j >= 0 && j < state.sel.length) { [state.sel[i], state.sel[j]] = [state.sel[j], state.sel[i]]; refresh(); } return; }
    if (b.dataset.rm !== undefined) { state.sel = state.sel.filter((x) => x !== b.dataset.rm); syncChecks(); refresh(); }
  });
  form.addEventListener("submit", (e) => { e.preventDefault(); generatePlan(); });
  originBind();
  if (state.plan) afterResult();
}

function resultHTML(plan) {
  const nice = new Date(plan.dateISO + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const festNote = plan.flags.festival ? "Simulated festival weekend" : "";
  if (!plan.items.length) return `<div class="warn" style="margin-top:20px">None of the selected places fit in this time window. ${plan.dropped.map((d) => `<br><b>${esc(d.place.name)}</b>: ${esc(d.reason)}`).join("")}<br>Try a longer window or fewer, closer places.</div>`;
  const stops = plan.items.filter((i) => !i.filler), fills = plan.items.filter((i) => i.filler);
  const high = stops.filter((i) => i.level === "high" || i.level === "vhigh");
  const alt = plan.alt;
  return `<h2 style="margin-top:28px">Your itinerary</h2><p class="muted">${nice} ${festNote ? "&middot; " + festNote : ""}</p>
  ${alt ? `<div class="warn"><b>A calmer order is available.</b> ${alt.names.map(esc).join(" &rarr; ")} keeps ${alt.stops} of your places at about ${alt.crowd}% average crowd (your order: ${alt.myStops} place${alt.myStops === 1 ? "" : "s"}, about ${alt.myCrowd}%). <button class="btn sm" id="useAlt" type="button">Use this order</button></div>` : ""}
  ${fills.length ? `<div class="good"><b>No wasted waiting.</b> ${fills.map((f) => `${esc(f.place.name)} (while ${esc(f.forPlace)} is crowded)`).join(" and ")} ${fills.length > 1 ? "were" : "was"} added to your plan.</div>` : ""}
  <div class="two"><div>
    <ol class="timeline">${plan.items.map((i, n) => `<li class="tl"><div class="time">${fmtTime(i.start)}<br><span class="muted" style="font-weight:500">to ${fmtTime(i.end)}</span></div>
      <div class="card ${i.filler ? "filler" : ""}" data-n="${n + 1}">
      ${i.filler ? '<span class="tag">Suggested while you wait</span>' : ""}
      <div class="travel">${n === 0 ? "From " + esc(plan.originName || "Agartala") : "Next stop"}: ${i.travelKm} km, about ${fmtDur(i.travel)}${!i.filler && i.wait > 0 ? ` &middot; shifted ${i.wait} min to avoid a rush` : ""}</div>
      <h3 style="margin:0 0 4px"><a href="#/place/${i.place.id}" style="text-decoration:none">${esc(i.place.name)}</a></h3>
      <div class="muted" style="font-size:.85rem;margin-bottom:4px">${esc(loc(i.place).district)}</div>
      <div class="meta">${badge({ level: i.level, label: i.label, pct: i.crowd })} <span>${esc(loc(i.place).district)}</span>${i.place.underrated ? ' <span class="badge" style="background:var(--green2)">Hidden gem</span>' : ""}</div>
      ${i.filler ? `<p class="why">${esc(i.reason)}</p>` : i.afterFiller ? '<p class="why">Calmer now than when you first arrived nearby.</p>' : ""}
      ${ftNote(i, plan)}<a class="navlink" target="_blank" rel="noopener" href="${gmapsUrl(i.place)}">Navigate in Google Maps</a></div></li>`).join("")}</ol>
    ${plan.dropped.map((d) => `<div class="warn"><b>${esc(d.place.name)}</b> was left out: ${esc(d.reason)}.</div>`).join("")}
    ${high.length ? `<div class="warn">Expect crowds at ${high.map((h) => esc(h.place.name)).join(", ")}. Consider another date, another order, or a hidden gem.</div>` : `<div class="good">Good plan: all your stops are expected to be low or moderate in crowd.</div>`}
    <p class="muted">Finish around <b>${fmtTime(plan.endTime)}</b>. Travel time is estimated from distance (about 35 km/h average).</p>
    <button class="btn alt" id="mkPass" type="button">Get my digital pass</button>
  </div>
  <div><div id="rmap" class="map" style="height:300px"></div>
    ${plan.extras.length ? `<div class="panel"><h3>You still have ${fmtDur(plan.freeMin)} free</h3><p class="muted" style="margin-top:-4px">Nearby places after ${esc(plan.lastName)} that are open and not crowded:</p>
      ${plan.extras.map((s) => `<div class="extra"><div><a href="#/place/${s.place.id}"><b>${esc(s.place.name)}</b></a>${s.place.underrated ? ' <span class="badge" style="background:var(--green2)">Hidden gem</span>' : ""}<br><span class="muted">${s.travelKm} km, ${fmtDur(s.travel)} away &middot; ${esc(loc(s.place).district)} &middot; ${fmtTime(s.start)} - ${fmtTime(s.end)}</span> ${badge(s)}</div><button class="btn sm ghost addx" type="button" data-add="${s.place.id}">Add to plan</button></div>`).join("")}</div>` : ""}
  </div></div>`;
}
function afterResult() {
  const plan = state.plan; if (!plan || !plan.items.length) return;
  drawMap("rmap", [{ ...(plan.origin || BASE), name: plan.originName || BASE.name, n: "S" }, ...plan.items.map((i, n) => ({ lat: i.place.lat, lng: i.place.lng, name: i.place.name, n: n + 1 }))], true);
  ftBind();
  const b = $("#mkPass"); if (b) b.addEventListener("click", passForm);
  const u = $("#useAlt"); if (u) u.addEventListener("click", () => { state.sel = [...plan.alt.order]; state.keep = true; render(true); generatePlan(); });
  document.querySelectorAll(".addx").forEach((x) => x.addEventListener("click", () => {
    if (state.sel.length >= 7) { toast("Maximum 7 places per plan"); return; }
    if (!state.sel.includes(x.dataset.add)) state.sel.push(x.dataset.add);
    render(true); generatePlan();
  }));
}

function passForm() {
  $("#result").insertAdjacentHTML("beforeend", `<div class="panel" id="passBox" style="margin-top:18px"><h3>Get your digital pass</h3>
    <form id="passF"><div class="row"><label class="f"><span>Name</span><input id="pname" required maxlength="60"></label><label class="f"><span>Email (for trip alerts)</span><input id="pmail" type="email" required maxlength="80"></label></div>
    <button class="btn" type="submit">Create pass</button></form></div>`);
  $("#passF").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = "TT-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const trips = store.get("stt_trips", []);
    trips.push({ id, name: $("#pname").value.trim(), email: $("#pmail").value.trim(), date: state.plan.dateISO, created: Date.now(),
      items: state.plan.items.map((i) => ({ id: i.place.id, name: i.place.name, start: i.start, end: i.end, filler: !!i.filler })) });
    store.set("stt_trips", trips);
    location.hash = "#/trip/" + id;
  });
  $("#passBox").scrollIntoView({ behavior: "smooth" });
}

function pageTrip(id) {
  const t = store.get("stt_trips", []).find((x) => x.id === id);
  if (!t) return `<div class="wrap section"><div class="empty">Pass not found on this device. <a href="#/trips">My trips</a></div></div>`;
  const nice = new Date(t.date + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return `<div class="pagehead"><div class="wrap"><h1>Digital pass</h1><p>Show this at the entrance where a pass is required.</p></div></div>
  <div class="wrap section"><div class="panel"><div class="pass">
    <div><div class="qr" id="qr"></div><p class="code" style="text-align:center;margin:10px 0 0">${esc(t.id)}</p></div>
    <div><h2>${esc(t.name)}</h2><p class="muted">${nice}</p>
      <table><thead><tr><th>Time slot</th><th>Place</th></tr></thead><tbody>${t.items.map((i) => `<tr><td>${fmtTime(i.start)} - ${fmtTime(i.end)}</td><td>${esc(i.name)}${i.filler ? ' <span class="muted">(suggested stop)</span>' : ""}</td></tr>`).join("")}</tbody></table>
      <p class="no-print" style="margin-top:16px"><button class="btn sm" onclick="window.print()">Print / save PDF</button> <a class="btn sm ghost" href="#/feedback/${t.id}">Give feedback</a></p>
      <p class="muted" style="font-size:.85rem">Prototype pass. A real deployment would verify the code against the server.</p></div>
  </div></div></div>`;
}
function afterTrip(id) {
  const el = $("#qr"); if (!el) return;
  const text = `STT:${id}`;
  if (typeof QRCode !== "undefined") new QRCode(el, { text, width: 180, height: 180 });
  else el.innerHTML = `<span class="muted">QR library needs internet.<br>Use the code below.</span>`;
}

function pageTrips() {
  const trips = store.get("stt_trips", []).slice().reverse();
  const fb = new Set(store.get("stt_feedback", []).map((f) => f.tripId));
  return `<div class="pagehead"><div class="wrap"><h1>My trips</h1><p>Your passes on this device, and a quick feedback form after the trip.</p></div></div>
  <div class="wrap section">${trips.length ? `<div class="panel tablewrap"><table><thead><tr><th>Pass</th><th>Date</th><th>Places</th><th></th></tr></thead><tbody>
    ${trips.map((t) => `<tr><td class="code">${esc(t.id)}</td><td>${esc(t.date)}</td><td>${t.items.map((i) => esc(i.name)).join(", ")}</td>
    <td><a class="btn sm ghost" href="#/trip/${t.id}">Pass</a> ${fb.has(t.id) ? '<span class="badge lv-low">Feedback sent</span>' : `<a class="btn sm" href="#/feedback/${t.id}">Feedback</a>`}</td></tr>`).join("")}</tbody></table></div>`
    : `<div class="empty">No trips yet. <a href="#/plan">Plan your first trip</a>.</div>`}${fastList()}</div>`;
}

function pageAdmin() {
  const rows = PLACES.map((p) => ({ p, c: nowCrowd(p) })).sort((a, b) => b.c.pct - a.c.pct);
  const fb = store.get("stt_feedback", []);
  const demo = fb.filter((f) => f.demo).length;
  const pct = (fn) => (fb.length ? Math.round((100 * fb.filter(fn).length) / fb.length) + "%" : "-");
  const avg = {};
  fb.forEach((f) => Object.entries(f.ratings).forEach(([k, v]) => ((avg[k] = avg[k] || []).push(v))));
  const alerts = rows.filter((r) => r.c.pct >= 90).map((r) => {
    const alt = PLACES.filter((x) => x.underrated && x.id !== r.p.id && nowCrowd(x).level === "low").sort((a, b) => km(r.p, a) - km(r.p, b))[0];
    return `<div class="warn"><b>${esc(r.p.name)}</b> is at ${r.c.pct}% of safe capacity. ${alt ? `Redirect visitors to <b>${esc(alt.name)}</b> (${Math.round(roadKm(r.p, alt))} km, low crowd).` : "Consider controlling entry by time slots."}</div>`;
  }).join("");
  return `<div class="pagehead"><div class="wrap"><h1>Admin dashboard</h1><p>Live crowd (simulated), alerts and visitor feedback. Turn on "Simulate festival weekend" in the top bar to see alerts.</p></div></div>
  <div class="wrap section">
    <h2>Live crowd</h2>${alerts || '<div class="good">No place is above 90% of capacity right now.</div>'}
    <div class="panel tablewrap"><table><thead><tr><th>Place</th><th style="width:40%">Load</th><th>Status</th></tr></thead><tbody>
    ${rows.map((r) => `<tr><td><a href="#/place/${r.p.id}">${esc(r.p.name)}</a></td><td><div class="bar"><i class="lv-${r.c.level}" style="width:${Math.min(r.c.pct, 100)}%"></i></div></td><td>${badge(r.c)}</td></tr>`).join("")}</tbody></table></div>
    <p class="muted" style="font-size:.85rem">In a real deployment these numbers come from sensors, cameras or ticket counts, and a trained model.</p>

    <h2 style="margin-top:34px">Visitor feedback insights</h2>
    <div class="stat"><div><b>${fb.length}</b>responses${demo ? ` (${demo} demo)` : ""}</div><div><b>${pct((f) => f.worked !== "No")}</b>found the itinerary helpful</div><div><b>${pct((f) => f.crowd !== "Higher than predicted")}</b>crowd as predicted or lower</div><div><b>${pct((f) => f.discovered === "Yes")}</b>discovered a new place</div></div>
    ${Object.keys(avg).length ? `<div class="panel tablewrap"><table><thead><tr><th>Place</th><th>Average rating</th><th>Ratings</th></tr></thead><tbody>${Object.entries(avg).map(([k, v]) => `<tr><td>${esc(byId(k)?.name || k)}</td><td>${(v.reduce((a, b) => a + b, 0) / v.length).toFixed(1)} ★</td><td>${v.length}</td></tr>`).join("")}</tbody></table></div>` : '<div class="empty">No feedback yet. Create a pass and submit the feedback form, or load demo data.</div>'}
    ${adminExtras()}
    <p style="margin-top:14px"><button class="btn sm alt" id="seed">Load demo feedback</button> <button class="btn sm ghost" id="csv">Download CSV</button> <button class="btn sm ghost" id="clear">Clear feedback</button></p>
  </div>`;
}
function afterAdmin() {
  adminExtrasBind();
  $("#seed").addEventListener("click", () => {
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    const all = store.get("stt_feedback", []);
    for (let i = 0; i < 12; i++) {
      const ids = [...PLACES].sort(() => Math.random() - 0.5).slice(0, 2 + Math.floor(Math.random() * 2)), ratings = {};
      ids.forEach((p) => (ratings[p.id] = 3 + Math.floor(Math.random() * 3)));
      all.push({ tripId: "DEMO" + i, demo: true, ratings, crowd: pick(["Lower than predicted", "As predicted", "As predicted", "Higher than predicted"]), worked: pick(["Yes", "Yes", "Mostly", "No"]), discovered: pick(["Yes", "No", "Yes"]), comment: "", ts: Date.now() });
    }
    store.set("stt_feedback", all); render();
  });
  $("#clear").addEventListener("click", () => { store.set("stt_feedback", []); render(); });
  $("#csv").addEventListener("click", () => {
    const q = (s) => `"${String(s ?? "").replace(/"/g, '""')}"`;
    const lines = ["trip,ratings,crowd,worked,discovered,comment"].concat(store.get("stt_feedback", []).map((f) => [f.tripId, JSON.stringify(f.ratings), f.crowd, f.worked, f.discovered, f.comment].map(q).join(",")));
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" })); a.download = "feedback.csv"; a.click();
  });
}

/* ---------- router ---------- */
function render(keep) {
  const [, page = "", arg = ""] = (location.hash.slice(1) || "/").split("/");
  const app = $("#app");
  if (window.__slideTimer) { clearInterval(window.__slideTimer); window.__slideTimer = null; }
  const routes = {
    "": [pageHome, afterHome], explore: [pageExplore, afterExplore], place: [() => pagePlace(arg), () => afterPlace(arg)], plan: [pagePlan, afterPlan],
    trip: [() => pageTrip(arg), () => afterTrip(arg)], trips: [pageTrips], feedback: [() => pageFeedback(arg), () => afterFeedback(arg)], admin: [pageAdmin, afterAdmin],
    search: [() => pageSearch(arg), () => afterSearch(arg)], hiking: [pageHiking, afterHiking], fast: [() => pageFast(arg), () => afterFast(arg)], ftpass: [() => pageFtPass(arg), () => afterFtPass(arg)]
  };
    const r = guardRoute(page) || routes[page] || routes[""];
  app.innerHTML = r[0]();
  if (r[1]) r[1]();
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.p === (page === "place" ? "explore" : page === "trip" || page === "feedback" || page === "ftpass" ? "trips" : page === "fast" ? "explore" : page)));
  $("#simBanner").hidden = !state.sim;
  authBar();
  if (!keep) window.scrollTo(0, 0);
}

$("#simToggle").addEventListener("change", (e) => { state.sim = e.target.checked; state.plan = null; render(); });
window.addEventListener("hashchange", () => render());
render();
