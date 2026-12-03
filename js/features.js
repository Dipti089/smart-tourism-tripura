/* ==========================================================
   FEATURES (added for Semester 7 final version)
   Only declares functions. app.js calls them. Nothing here needs a server.
     1. Live location + Google Maps navigation
     2. Optional fast-track (VIP) pass for very crowded temples
     3. "It is so crowded now" pop-up with nearby alternatives
     4. Hiking page
     5. Famous places by district (Home page)
     6. Several photos per place + visitor photo upload (IndexedDB)
   ========================================================== */

/* ---------- small helpers ---------- */
const gmapsUrl = (p) => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=driving`;
function geoOnce() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("This browser cannot share location."));
    navigator.geolocation.getCurrentPosition((r) => resolve({ lat: r.coords.latitude, lng: r.coords.longitude }),
      (e) => reject(new Error(e.code === 1 ? "Location permission was denied. Allow it in the browser address bar and try again." : "Could not get your location.")),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 });
  });
}
const hoursOf = (p) => { const a = []; for (let h = Math.ceil(toMin(p.open) / 60); h < Math.floor(toMin(p.close) / 60); h++) a.push(h); return a; };
const hLabel = (h) => fmtTime(h * 60);

/* ---------- modal ---------- */
function openModal(html) {
  const m = $("#modal"); m.innerHTML = `<div class="mbox" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false;
  m.onclick = (e) => { if (e.target === m) closeModal(); };
  m.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", closeModal));
}
function closeModal() { const m = $("#modal"); if (m) { m.hidden = true; m.innerHTML = ""; } }
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
window.addEventListener("hashchange", closeModal);

/* ---------- 3. crowd pop-up ---------- */
function crowdPopup(p, fromAdd) {
  const c = nowCrowd(p);
  if (c.pct < 65) return;
  const key = "stt_pop_" + p.id + (fromAdd ? "_a" : "_v");
  try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch (e) { /* ignore */ }
  const near = PLACES.filter((x) => x.id !== p.id && roadKm(p, x) <= 60).map((x) => ({ x, c: nowCrowd(x) }))
    .filter((r) => r.c.pct < CROWDED).sort((a, b) => km(p, a.x) - km(p, b.x)).slice(0, 3);
  openModal(`<h2>It is so crowded now</h2>
    <p><b>${esc(p.name)}</b> is very busy right now (${Math.min(c.pct, 150)}% of capacity). There are some calmer places nearby. Do you want to explore them?</p>
    ${near.length ? near.map((r) => `<div class="extra"><div><a href="#/place/${r.x.id}"><b>${esc(r.x.name)}</b></a><br><span class="muted">${Math.round(roadKm(p, r.x))} km away &middot; ${esc(loc(r.x).district)}</span> ${badge(r.c)}</div></div>`).join("") : '<p class="muted">No calm place within 60 km right now.</p>'}
    <div class="mact">
      <button class="btn" id="mExplore" type="button">Yes, explore more places</button>
      ${p.fastTrack ? `<a class="btn alt" href="#/fast/${p.id}">Get a fast-track pass</a>` : ""}
      <button class="btn ghost" data-close type="button">Keep viewing</button>
    </div>`);
  $("#mExplore").addEventListener("click", () => { state.district = loc(p).district; state.filter = "All"; closeModal(); location.hash = "#/explore"; });
}

/* ---------- 1. location + Google Maps ---------- */
let __watch = null, __watchLayers = [];
function stopWatch() { if (__watch != null && navigator.geolocation) navigator.geolocation.clearWatch(__watch); __watch = null; __watchLayers = []; }
window.addEventListener("hashchange", stopWatch);

function trackHTML(p) {
  return `<div class="panel" style="margin-top:12px"><div class="trk">
    <button class="btn sm" id="trkBtn" type="button">Track my location</button>
    <a class="btn sm ghost" target="_blank" rel="noopener" href="${gmapsUrl(p)}">Navigate in Google Maps</a></div>
    <div id="trkInfo" class="muted" style="margin-top:8px;font-size:.9rem">Shows your position on the map and how far you are from ${esc(p.name)}.</div></div>`;
}
function bindTrack(p, map) {
  const btn = $("#trkBtn"); if (!btn) return;
  btn.addEventListener("click", () => {
    if (__watch != null) { stopWatch(); btn.textContent = "Track my location"; $("#trkInfo").textContent = "Tracking stopped."; return; }
    if (!navigator.geolocation) { $("#trkInfo").textContent = "This browser cannot share location."; return; }
    if (!map) { $("#trkInfo").textContent = "The map needs an internet connection."; return; }
    $("#trkInfo").textContent = "Finding you...";
    let me = null, line = null, first = true;
    __watch = navigator.geolocation.watchPosition((r) => {
      const pos = { lat: r.coords.latitude, lng: r.coords.longitude };
      if (!me) { me = L.circleMarker([pos.lat, pos.lng], { radius: 9, color: "#fff", weight: 3, fillColor: "#2563eb", fillOpacity: 1 }).addTo(map).bindPopup("You are here"); line = L.polyline([[pos.lat, pos.lng], [p.lat, p.lng]], { color: "#2563eb", weight: 4, dashArray: "4 8" }).addTo(map); }
      else { me.setLatLng([pos.lat, pos.lng]); line.setLatLngs([[pos.lat, pos.lng], [p.lat, p.lng]]); }
      if (first) { map.fitBounds([[pos.lat, pos.lng], [p.lat, p.lng]], { padding: [30, 30] }); first = false; }
      const d = Math.round(roadKm(pos, p));
      $("#trkInfo").innerHTML = `You are about <b>${d} km</b> from ${esc(p.name)} (about ${fmtDur(travelMin(pos, p))} by road, estimated). Updates as you move.`;
    }, (e) => { stopWatch(); btn.textContent = "Track my location"; $("#trkInfo").textContent = e.code === 1 ? "Location permission was denied. Allow it in the browser address bar and try again." : "Could not get your location."; },
    { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
    btn.textContent = "Stop tracking";
  });
}

/* start point of a plan: Agartala or the visitor's location */
function originBox() {
  const o = state.origin;
  return `<div class="orderbox"><h3>Starting point</h3>
    <p style="margin:0 0 8px">${o ? `Your current location <span class="muted">(${o.lat.toFixed(3)}, ${o.lng.toFixed(3)})</span>` : "Agartala (default)"}</p>
    <button class="btn sm ghost" type="button" id="useLoc">Use my location as start</button>
    ${o ? ' <button class="btn sm ghost" type="button" id="resetLoc">Back to Agartala</button>' : ""}
    <span id="locMsg" class="muted" style="margin-left:8px"></span></div>`;
}
function originBind() {
  const u = $("#useLoc"); if (!u) return;
  u.addEventListener("click", async () => {
    $("#locMsg").textContent = "Finding you...";
    try { const g = await geoOnce(); state.origin = { ...g, name: "your location" }; state.plan = null; render(true); }
    catch (e) { $("#locMsg").textContent = e.message; }
  });
  const r = $("#resetLoc"); if (r) r.addEventListener("click", () => { state.origin = null; state.plan = null; render(true); });
}

/* ---------- 2. optional fast-track pass ---------- */
const ftStore = () => store.get("stt_fast", []);
const slotLeft = (p, date, hour) => Math.max(0, p.fastTrack.perHour - ftStore().filter((b) => b.placeId === p.id && b.date === date && b.hour === hour).reduce((a, b) => a + b.people, 0));
function logChoice(placeId, choice) { const a = store.get("stt_choices", []); a.push({ placeId, choice, ts: Date.now() }); store.set("stt_choices", a); }

function vipPanel(p) {
  if (!p.fastTrack) return "";
  const hs = hoursOf(p);
  if (state.ftPlace !== p.id) { state.ftPlace = p.id; state.ftHour = hs.includes(Math.round(p.peakHour)) ? Math.round(p.peakHour) : hs[0]; }
  return `<div class="panel vip" style="margin-top:18px"><h3>Fast-track pass (optional)</h3>
    <p class="muted" style="margin-top:-4px">Check if you need one. Choose your day and arrival time.</p>
    <div class="row"><label class="f"><span>Date</span><input type="date" id="ftDate" value="${state.ftDate}"></label>
    <label class="f"><span>Arrival time</span><select id="ftHour">${hs.map((h) => `<option value="${h}" ${h === +state.ftHour ? "selected" : ""}>${hLabel(h)}</option>`).join("")}</select></label></div>
    <div id="vipOut">${vipOutHTML(p)}</div></div>`;
}
function vipOutHTML(p) {
  const d = new Date(state.ftDate + "T00:00:00"), h = +state.ftHour, flags = flagsNow();
  const c = predictCrowd(p, d, h, flags);
  if (c.pct < CROWDED) return `<div class="good"><b>No pass needed.</b> Expected crowd at ${hLabel(h)} is ${badge(c)}. You can walk in normally.</div>
    <p class="muted" style="font-size:.85rem">Still want to skip any queue? <a href="#/fast/${p.id}" id="ftAnyway">Book a fast-track slot anyway</a>.</p>`;
  const bw = bestWindow(p, d, flags);
  const near = PLACES.filter((x) => x.id !== p.id && roadKm(p, x) <= 60 && predictCrowd(x, d, h, flags).pct < CROWDED).sort((a, b) => km(p, a) - km(p, b)).slice(0, 3);
  return `<div class="warn"><b>Expected to be crowded at ${hLabel(h)}</b> ${badge(c)}. Choose what suits you:</div>
    <div class="opt"><b>A. Fast-track pass</b><p>Use the separate fast-track line at your booked time (${slotLeft(p, state.ftDate, h)} places left in this slot).</p><a class="btn sm" data-choice="fast" href="#/fast/${p.id}">Get fast-track pass</a></div>
    <div class="opt"><b>B. Visit normally at a calmer time</b><p>${bw ? `Best time that day: <b>${fmtTime(bw.from)} - ${fmtTime(bw.to)}</b> (${bw.label} crowd).` : "No calmer time found that day."}</p>${bw ? `<button class="btn sm ghost" type="button" id="ftCalm" data-h="${Math.floor(bw.from / 60)}">Use this time</button>` : ""}</div>
    <div class="opt"><b>C. Visit nearby places first</b>${near.length ? near.map((x) => `<p style="margin:4px 0"><a data-choice="nearby" href="#/place/${x.id}">${esc(x.name)}</a> <span class="muted">${Math.round(roadKm(p, x))} km</span></p>`).join("") : "<p>No calm place nearby at that time.</p>"}</div>`;
}
function bindVip(p) {
  const d = $("#ftDate"); if (!d) return;
  const redo = () => { $("#vipOut").innerHTML = vipOutHTML(p); wire(); };
  const wire = () => {
    const c = $("#ftCalm"); if (c) c.addEventListener("click", () => { state.ftHour = +c.dataset.h; $("#ftHour").value = state.ftHour; logChoice(p.id, "calmer-time"); redo(); });
    document.querySelectorAll("#vipOut [data-choice]").forEach((a) => a.addEventListener("click", () => logChoice(p.id, a.dataset.choice === "fast" ? "fast-track" : "nearby-first")));
  };
  d.addEventListener("change", (e) => { if (e.target.value) { state.ftDate = e.target.value; redo(); } });
  $("#ftHour").addEventListener("change", (e) => { state.ftHour = +e.target.value; redo(); });
  wire();
}

function ftNote(i, plan) {
  if (i.filler || !i.place.fastTrack || i.crowd < CROWDED) return "";
  return `<p class="why vip">Expected crowd here is ${i.crowd}%. Optional: <button class="btn sm" type="button" data-ft="${i.place.id}" data-d="${plan.dateISO}" data-h="${Math.floor(i.start / 60)}">Get fast-track pass</button> or just keep the plan as it is.</p>`;
}
function ftBind() {
  document.querySelectorAll("[data-ft]").forEach((b) => b.addEventListener("click", () => { state.ftDate = b.dataset.d; state.ftHour = +b.dataset.h; state.ftPlace = b.dataset.ft; location.hash = "#/fast/" + b.dataset.ft; }));
}

function pageFast(id) {
  const p = byId(id);
  if (!p || !p.fastTrack) return `<div class="wrap section"><div class="empty">Fast-track passes are not offered for this place. <a href="#/explore">Back to Explore</a></div></div>`;
  const hs = hoursOf(p), d = new Date(state.ftDate + "T00:00:00");
  if (state.ftPlace !== p.id || !hs.includes(+state.ftHour)) { state.ftPlace = p.id; if (!hs.includes(+state.ftHour)) state.ftHour = hs[0]; }
  return `<div class="pagehead"><div class="wrap"><h1>Fast-track pass</h1><p>${esc(p.name)}. Optional and free. Pick a time slot and skip the long queue.</p></div></div>
  <div class="wrap section"><div class="panel"><form id="ftForm">
    <div class="row"><label class="f"><span>Date</span><input type="date" id="fDate" value="${state.ftDate}" required></label>
    <label class="f"><span>Time slot</span><select id="fSlot">${hs.map((h) => { const left = slotLeft(p, state.ftDate, h), c = predictCrowd(p, d, h, flagsNow());
      return `<option value="${h}" ${h === +state.ftHour ? "selected" : ""} ${left < 1 ? "disabled" : ""}>${hLabel(h)} - ${c.label} crowd - ${left} left</option>`; }).join("")}</select></label>
    <label class="f"><span>People</span><select id="fPpl">${[1, 2, 3, 4, 5, 6].map((n) => `<option>${n}</option>`).join("")}</select></label></div>
    <div class="row"><label class="f"><span>Name</span><input id="fName" required maxlength="60"></label><label class="f"><span>Email</span><input id="fMail" type="email" required maxlength="80"></label></div>
    <button class="btn" type="submit">Book fast-track slot</button>
    <p class="muted" style="font-size:.85rem">Demo: slots are free and saved on this device only. A real version would be linked to the temple's entry system.</p>
  </form></div></div>`;
}
function afterFast(id) {
  const p = byId(id); if (!p || !p.fastTrack) return;
  $("#fDate").addEventListener("change", (e) => { if (e.target.value) { state.ftDate = e.target.value; render(true); } });
  $("#fSlot").addEventListener("change", (e) => (state.ftHour = +e.target.value));
  $("#ftForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const hour = +$("#fSlot").value, people = +$("#fPpl").value, date = $("#fDate").value;
    if (slotLeft(p, date, hour) < people) { toast("Not enough places left in that slot"); return; }
    const bid = "FT-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const all = ftStore(); all.push({ id: bid, placeId: p.id, date, hour, people, name: $("#fName").value.trim(), email: $("#fMail").value.trim(), ts: Date.now() });
    store.set("stt_fast", all); location.hash = "#/ftpass/" + bid;
  });
}
function pageFtPass(id) {
  const b = ftStore().find((x) => x.id === id), p = b && byId(b.placeId);
  if (!b || !p) return `<div class="wrap section"><div class="empty">Pass not found on this device. <a href="#/trips">My trips</a></div></div>`;
  return `<div class="pagehead"><div class="wrap"><h1>Your fast-track pass</h1><p>Show this at the fast-track line.</p></div></div>
  <div class="wrap section"><div class="panel" style="max-width:520px;text-align:center"><div id="ftQr" style="display:inline-block;margin:6px"></div>
    <h2 class="code" style="margin:6px 0">${esc(b.id)}</h2><p><b>${esc(p.name)}</b></p>
    <p>${esc(b.date)} &middot; ${hLabel(b.hour)} - ${hLabel(b.hour + 1)} &middot; ${b.people} person${b.people > 1 ? "s" : ""}</p><p class="muted">${esc(b.name)}</p>
    <a class="btn sm ghost" href="#/trips">My trips</a> <a class="btn sm ghost" target="_blank" rel="noopener" href="${gmapsUrl(p)}">Navigate</a></div></div>`;
}
function afterFtPass(id) {
  const el = $("#ftQr"); if (!el) return;
  if (typeof QRCode === "undefined") { el.textContent = "(QR needs internet)"; return; }
  new QRCode(el, { text: "STT-FT:" + id, width: 150, height: 150 });
}
function fastList() {
  const a = ftStore().slice().reverse();
  if (!a.length) return "";
  return `<h2 style="margin-top:30px">Fast-track passes</h2><div class="panel tablewrap"><table><thead><tr><th>Pass</th><th>Place</th><th>Date and slot</th><th>People</th><th></th></tr></thead><tbody>
    ${a.map((b) => `<tr><td class="code">${esc(b.id)}</td><td>${esc(byId(b.placeId)?.name || b.placeId)}</td><td>${esc(b.date)} ${hLabel(b.hour)}</td><td>${b.people}</td><td><a class="btn sm ghost" href="#/ftpass/${b.id}">Open</a></td></tr>`).join("")}</tbody></table></div>`;
}

/* ---------- 4. hiking page ---------- */
function pageHiking() {
  const list = PLACES.filter((p) => p.hike && loc(p).state === state.state);
  const ds = [...new Set(list.map((p) => loc(p).district))];
  const shown = list.filter((p) => (state.hikeLevel === "All" || p.hike.level === state.hikeLevel) && (state.hikeDistrict === "All" || loc(p).district === state.hikeDistrict));
  return `<div class="pagehead"><div class="wrap"><h1>Hiking and trekking</h1><p>The Northeast is hill country. Pick a trail by difficulty and district.</p></div></div>
  <div class="wrap section">
    <div class="warn"><b>Safety first.</b> Start early, carry water, wear shoes with grip, tell someone your route, and take a local guide on forest trails. Trail details here are estimates, check locally before you go.</div>
    <div class="filters"><div><div class="lbl">Difficulty</div><div class="chips">${chipRow("hl", ["All", "Easy", "Moderate", "Hard"].map((x) => [x, x]), state.hikeLevel)}</div></div>
    <div><div class="lbl">District</div><div class="chips">${chipRow("hd", [["All", "All districts"], ...ds.map((d) => [d, d])], state.hikeDistrict)}</div></div></div>
    ${shown.length ? `<div class="grid">${shown.map((p) => `<div class="pcard hk">${banner(p)}<div class="pbody"><h3><a href="#/place/${p.id}" style="text-decoration:none">${esc(p.name)}</a></h3>
      <div class="meta"><span class="badge hl-${p.hike.level.toLowerCase()}">${esc(p.hike.level)}</span> <span>about ${esc(p.hike.hours)} h</span> <span>&middot; ${esc(loc(p).district)}</span></div>
      <p><b>Trail:</b> ${esc(p.hike.trail)}</p><p><b>Best time:</b> ${esc(p.hike.bestTime)}</p><p class="muted">${esc(p.hike.note)}</p>
      <button class="btn sm" type="button" data-hadd="${p.id}">Add to plan</button> <a class="btn sm ghost" target="_blank" rel="noopener" href="${gmapsUrl(p)}">Navigate</a></div></div>`).join("")}</div>`
      : '<div class="empty">No hiking places match these filters yet. More trails will be added in Semester 8 for the whole Northeast.</div>'}
  </div>`;
}
function afterHiking() {
  document.querySelectorAll(".chip[data-hl]").forEach((b) => b.addEventListener("click", () => { state.hikeLevel = b.dataset.hl; render(true); }));
  document.querySelectorAll(".chip[data-hd]").forEach((b) => b.addEventListener("click", () => { state.hikeDistrict = b.dataset.hd; render(true); }));
  document.querySelectorAll("[data-hadd]").forEach((b) => b.addEventListener("click", () => {
    if (state.sel.length >= 7) { toast("Maximum 7 places per plan"); return; }
    if (!state.sel.includes(b.dataset.hadd)) state.sel.push(b.dataset.hadd);
    toast(byId(b.dataset.hadd).name + " added to your plan");
  }));
}

/* ---------- 5. famous places by district (home) ---------- */
function famSection() {
  const ds = districtList();
  if (!state.famDistrict || !ds.includes(state.famDistrict)) state.famDistrict = ds.find((d) => inState().some((p) => loc(p).district === d)) || ds[0];
  const all = inState().filter((p) => loc(p).district === state.famDistrict).sort((a, b) => b.popularity - a.popularity);
  return `<section class="section" id="fam"><div class="wrap"><h2>Famous places in each district</h2>
    <p class="muted">Choose a district to see its best-known places, so you never pick places that are far apart by mistake.</p>
    <div class="chips" style="margin-bottom:16px">${chipRow("fam", ds.map((d) => [d, `${d} (${inState().filter((p) => loc(p).district === d).length})`]), state.famDistrict)}</div>
    ${all.length ? `<div class="grid">${all.slice(0, 4).map(placeCard).join("")}</div>
      <p style="margin-top:14px"><button class="btn sm ghost" type="button" id="famAll">See all ${all.length} place${all.length > 1 ? "s" : ""} in ${esc(state.famDistrict)}</button></p>` : noPlacesMsg(state.famDistrict)}</div></section>`;
}
function famBind() {
  document.querySelectorAll("#fam .chip[data-fam]").forEach((b) => b.addEventListener("click", () => {
    state.famDistrict = b.dataset.fam; $("#fam").outerHTML = famSection(); famBind();
  }));
  const a = $("#famAll"); if (a) a.addEventListener("click", () => { state.district = state.famDistrict; state.filter = "All"; location.hash = "#/explore"; });
}

/* ---------- 6. photos: several per place + visitor uploads ---------- */
const IMG_EXT = ["jpg", "jpeg", "png", "webp"];
function probe(src) { return new Promise((res) => { const im = new Image(); im.onload = () => res(src); im.onerror = () => res(null); im.src = src; }); }
async function findPhotos(p) {
  const out = [];
  (p.photos || []).forEach((s) => out.push(s));
  if (p.photo) out.push(p.photo);
  const slots = await Promise.all([1, 2, 3, 4, 5, 6].map(async (n) => {
    const base = n === 1 ? `images/${p.id}` : `images/${p.id}-${n}`;
    for (const e of IMG_EXT) { const r = await probe(`${base}.${e}`); if (r) return r; }
    return null;
  }));
  slots.forEach((s) => s && out.push(s));
  return [...new Set(out)];
}

/* IndexedDB for visitor photos (browser only) */
function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open("stt_photos", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("photos", { keyPath: "id" });
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function idbDo(mode, fn) {
  const db = await idb();
  return new Promise((res, rej) => { const tx = db.transaction("photos", mode), st = tx.objectStore("photos"), out = fn(st); tx.oncomplete = () => res(out && out.result !== undefined ? out.result : undefined); tx.onerror = () => rej(tx.error); });
}
const photoAll = () => idbDo("readonly", (s) => s.getAll()).catch(() => []);
const photoPut = (rec) => idbDo("readwrite", (s) => s.put(rec));
const photoDel = (id) => idbDo("readwrite", (s) => s.delete(id));

function galleryHTML(p) {
  return `<div id="gal" class="gal"><div class="gmain" style="border-radius:14px;overflow:hidden">${banner(p, true)}</div><div class="thumbs" id="thumbs"></div></div>`;
}
async function loadGallery(p) {
  const own = (await findPhotos(p)).map((s) => ({ src: s }));
  let vis = [];
  try { vis = (await photoAll()).filter((x) => x.placeId === p.id && x.status === "approved").map((x) => ({ src: x.data, visitor: true })); } catch (e) { /* ignore */ }
  const list = [...own, ...vis];
  const gal = $("#gal"); if (!gal || !list.length) return;
  const show = (i) => {
    const it = list[i];
    $(".gmain", gal).innerHTML = `<div class="banner big" style="background:#111"><img class="ph" style="opacity:1" src="${esc(it.src)}" alt="${esc(p.name)} photo ${i + 1}">${it.visitor ? '<span class="star">Visitor photo</span>' : ""}</div>`;
    gal.querySelectorAll(".thumbs button").forEach((b, k) => b.classList.toggle("on", k === i));
  };
  $("#thumbs").innerHTML = list.length > 1 ? list.map((it, i) => `<button type="button" aria-label="Photo ${i + 1}"><img src="${esc(it.src)}" alt=""></button>`).join("") : "";
  gal.querySelectorAll(".thumbs button").forEach((b, i) => b.addEventListener("click", () => show(i)));
  show(0);
}
function placeExtras(p, map) { loadGallery(p); bindTrack(p, map); bindVip(p); crowdPopup(p, false); }

/* feedback with photos (replaces the old form) */
function pageFeedback(id) {
  const t = store.get("stt_trips", []).find((x) => x.id === id);
  if (!t) return `<div class="wrap section"><div class="empty">Trip not found. <a href="#/trips">My trips</a></div></div>`;
  const yn = (name, opts) => `<div class="radio">${opts.map((o, i) => `<label><input type="radio" name="${name}" value="${o}" ${i === 0 ? "required" : ""}> ${o}</label>`).join("")}</div>`;
  return `<div class="pagehead"><div class="wrap"><h1>How was your trip?</h1><p>Takes a minute. Your answers and photos help other travellers.</p></div></div>
  <div class="wrap section"><form class="panel" id="fbForm">
    <h3>Rate each place</h3>
    <div class="row">${t.items.map((i) => `<label class="f"><span>${esc(i.name)}</span><select name="r_${i.id}" required><option value="">Choose</option>${[5, 4, 3, 2, 1].map((n) => `<option value="${n}">${"★".repeat(n)} (${n})</option>`).join("")}</select></label>`).join("")}</div>
    <h3>Was the crowd what we predicted?</h3>${yn("crowd", ["Lower than predicted", "As predicted", "Higher than predicted"])}
    <h3 style="margin-top:16px">Did the itinerary work for your time?</h3>${yn("worked", ["Yes", "Mostly", "No"])}
    <h3 style="margin-top:16px">Did we help you discover a new place?</h3>${yn("discovered", ["Yes", "No"])}
    <label class="f" style="margin-top:16px"><span>Comments (optional)</span><textarea name="comment" rows="3" maxlength="400"></textarea></label>
    <h3 style="margin-top:16px">Add photos (optional)</h3>
    <div class="row"><label class="f"><span>Photos are of</span><select name="pplace">${t.items.map((i) => `<option value="${i.id}">${esc(i.name)}</option>`).join("")}</select></label>
    <label class="f"><span>Choose up to 4 photos</span><input type="file" id="fphotos" accept="image/*" multiple></label></div>
    <div id="fprev" class="thumbs"></div>
    <label class="keep"><input type="checkbox" id="fcons"> I took these photos and allow them to be shown on this website after review.</label>
    <button class="btn" type="submit">Send feedback</button>
  </form></div>`;
}
function shrinkImage(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => { const s = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL("image/jpeg", 0.72)); };
    im.onerror = () => { URL.revokeObjectURL(url); rej(new Error("bad image")); }; im.src = url;
  });
}
function afterFeedback(id) {
  const t = store.get("stt_trips", []).find((x) => x.id === id); if (!t) return;
  const fi = $("#fphotos");
  fi.addEventListener("change", () => {
    const fs = [...fi.files];
    if (fs.length > 4) { toast("Maximum 4 photos"); fi.value = ""; $("#fprev").innerHTML = ""; return; }
    if (fs.some((f) => f.size > 8 * 1024 * 1024 || !f.type.startsWith("image/"))) { toast("Each photo must be an image under 8 MB"); fi.value = ""; $("#fprev").innerHTML = ""; return; }
    $("#fprev").innerHTML = fs.map((f) => `<span class="th"><img alt="" src="${URL.createObjectURL(f)}"></span>`).join("");
  });
  $("#fbForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(e.target), ratings = {}, files = [...fi.files];
    if (files.length && !$("#fcons").checked) { toast("Please tick the photo permission box"); return; }
    t.items.forEach((i) => (ratings[i.id] = +f.get("r_" + i.id)));
    let saved = 0;
    for (const file of files) {
      try { const data = await shrinkImage(file); await photoPut({ id: "PH" + Date.now() + Math.random().toString(36).slice(2, 6), placeId: f.get("pplace"), tripId: id, data, status: "pending", ts: Date.now() }); saved++; }
      catch (err) { /* skip this photo */ }
    }
    if (files.length && saved < files.length) toast("Some photos could not be saved on this browser");
    const all = store.get("stt_feedback", []).filter((x) => x.tripId !== id);
    all.push({ tripId: id, ratings, crowd: f.get("crowd"), worked: f.get("worked"), discovered: f.get("discovered"), comment: (f.get("comment") || "").trim(), photos: saved, ts: Date.now() });
    store.set("stt_feedback", all);
    toast(saved ? "Thank you! Your photos will appear after review." : "Thank you for your feedback!");
    location.hash = "#/trips";
  });
}

/* admin additions */
function adminExtras() {
  const fast = ftStore().slice().reverse(), ch = store.get("stt_choices", []);
  const tally = {}; ch.forEach((c) => { const k = c.placeId + "|" + c.choice; tally[k] = (tally[k] || 0) + 1; });
  return `<h2 style="margin-top:34px">Fast-track bookings</h2>
    ${fast.length ? `<div class="panel tablewrap"><table><thead><tr><th>Pass</th><th>Place</th><th>Date and slot</th><th>People</th><th>Name</th></tr></thead><tbody>${fast.map((b) => `<tr><td class="code">${esc(b.id)}</td><td>${esc(byId(b.placeId)?.name || b.placeId)}</td><td>${esc(b.date)} ${hLabel(b.hour)}</td><td>${b.people}</td><td>${esc(b.name)}</td></tr>`).join("")}</tbody></table></div>` : '<div class="empty">No fast-track bookings yet.</div>'}
    <h3>What visitors chose when a place was crowded</h3>
    ${Object.keys(tally).length ? `<div class="panel tablewrap"><table><thead><tr><th>Place</th><th>Choice</th><th>Times</th></tr></thead><tbody>${Object.entries(tally).map(([k, n]) => { const [pid, c] = k.split("|"); return `<tr><td>${esc(byId(pid)?.name || pid)}</td><td>${esc(c)}</td><td>${n}</td></tr>`; }).join("")}</tbody></table></div>` : '<div class="empty">No choices recorded yet.</div>'}
    <h2 style="margin-top:34px">Visitor photos</h2><div id="vphotos" class="muted">Loading...</div>`;
}
async function adminExtrasBind() {
  const box = $("#vphotos"); if (!box) return;
  const draw = async () => {
    const all = (await photoAll()).sort((a, b) => b.ts - a.ts);
    if (!$("#vphotos")) return;
    box.className = "";
    box.innerHTML = all.length ? `<div class="vgrid">${all.map((x) => `<div class="vph"><img src="${x.data}" alt=""><div><b>${esc(byId(x.placeId)?.name || x.placeId)}</b><br><span class="badge ${x.status === "approved" ? "lv-low" : "lv-mod"}">${x.status}</span><br>
      ${x.status !== "approved" ? `<button class="btn sm" data-ap="${x.id}" type="button">Approve</button> ` : ""}<button class="btn sm ghost" data-dl="${x.id}" type="button">Delete</button></div></div>`).join("")}</div>` : '<div class="empty">No visitor photos yet. They appear here after visitors send feedback with photos. Approved photos show in the place gallery.</div>';
    box.querySelectorAll("[data-ap]").forEach((b) => b.addEventListener("click", async () => { const r = all.find((x) => x.id === b.dataset.ap); r.status = "approved"; await photoPut(r); draw(); }));
    box.querySelectorAll("[data-dl]").forEach((b) => b.addEventListener("click", async () => { await photoDel(b.dataset.dl); draw(); }));
  };
  try { await draw(); } catch (e) { box.textContent = "Photos are not available in this browser."; }
}

/* ---------- About / History ----------
   Every place shows "About". Only ids in HISTORIC also get a "History" section. */
const HISTORIC = ["ujjayanta", "neermahal", "unakoti", "tripura-sundari", "pilak", "devtamura", "boxanagar",
  "chaturdasha", "kasba-kali-bari", "malancha-niwas", "gunabati", "jagannath-temple"];
function aboutHTML(p) {
  if (HISTORIC.includes(p.id) && p.history) {
    const about = p.about || `${p.tagline} Allow about ${fmtDur(p.duration)} for a visit. Entry: ${p.fee}.`;
    return `<h2>About</h2><p>${esc(about)}</p><h3>History</h3><p>${esc(p.history)}</p>`;
  }
  return `<h2>About</h2><p>${esc(p.about || p.history || p.tagline)}</p>`;
}