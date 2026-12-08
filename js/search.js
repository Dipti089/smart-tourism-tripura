const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

function searchText(p) {
  const l = loc(p);
  const tags = [p.category, p.hike ? "hiking trek trail" : "", p.underrated ? "hidden gem offbeat" : ""].join(" ");
  return { name: norm(p.name), place: norm(l.district + " " + l.area), all: norm([p.name, l.district, l.area, l.state, tags].join(" ")) };
}
function searchPlaces(q) {
  const words = norm(q).split(" ").filter(Boolean);
  if (!words.length) return [];
  const out = [];
  for (const p of PLACES) {
    const t = searchText(p);
    const toks = t.all.split(" ");
    if (!words.every((w) => toks.some((x) => x.startsWith(w)))) continue;
    let score = 0;
    for (const w of words) {
      if (t.name.startsWith(w)) score += 6; else if (t.name.split(" ").some((x) => x.startsWith(w))) score += 4; else if (t.name.includes(w)) score += 3;
      if (t.place.includes(w)) score += 1;
    }
    out.push({ p, score: score + p.popularity });
  }
  return out.sort((a, b) => b.score - a.score).map((r) => r.p);
}

function pageSearch(arg) {
  const q = decodeURIComponent(arg || ""), res = searchPlaces(q);
  return `<div class="pagehead"><div class="wrap"><h1>Search</h1><p>${q ? `${res.length} place${res.length === 1 ? "" : "s"} found for “${esc(q)}”` : "Type a place, district or type in the search box above."}</p></div></div>
  <div class="wrap section">${res.length ? `<div class="grid">${res.map(placeCard).join("")}</div>` :
    `<div class="empty">${q ? "No place found. Try a district name like Khowai, or a type like waterfall, temple or hiking." : "Start typing in the search box."} <a href="#/explore">Browse all places</a></div>`}</div>`;
}
function afterSearch() {}

(function initSearch() {
  const bar = document.querySelector(".topbar"), nav = document.getElementById("nav");
  if (!bar || !nav) return;
  const box = document.createElement("div");
  box.className = "searchbox";
  box.innerHTML = '<input id="q" type="search" placeholder="Search places, districts..." aria-label="Search places" autocomplete="off"><div id="sugg" class="sugg" hidden></div>';
  nav.after(box);
  const q = box.querySelector("#q"), sg = box.querySelector("#sugg");
  let items = [], cur = -1;
  const close = () => { sg.hidden = true; cur = -1; };
  const mark = () => sg.querySelectorAll("a").forEach((a, i) => a.classList.toggle("on", i === cur));
  const open = () => {
    const v = q.value.trim();
    if (!v) return close();
    items = searchPlaces(v).slice(0, 6);
    sg.innerHTML = items.length
      ? items.map((p) => `<a href="#/place/${p.id}"><b>${esc(p.name)}</b><span>${esc(loc(p).district)} · ${esc(p.category)}</span></a>`).join("") + `<a href="#/search/${encodeURIComponent(v)}" class="all">See all results for “${esc(v)}”</a>`
      : `<div class="none">No place found</div>`;
    sg.hidden = false; cur = -1;
  };
  q.addEventListener("input", open);
  q.addEventListener("focus", open);
  q.addEventListener("keydown", (e) => {
    const links = sg.querySelectorAll("a");
    if (e.key === "ArrowDown") { e.preventDefault(); if (links.length) { cur = (cur + 1) % links.length; mark(); } }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (links.length) { cur = (cur - 1 + links.length) % links.length; mark(); } }
    else if (e.key === "Escape") { close(); q.blur(); }
    else if (e.key === "Enter") {
      e.preventDefault();
      const v = q.value.trim(); if (!v) return;
      if (cur >= 0 && links[cur]) location.hash = links[cur].getAttribute("href"); else location.hash = "#/search/" + encodeURIComponent(v);
      close(); q.blur();
    }
  });
  sg.addEventListener("click", () => { close(); q.value = ""; });
  document.addEventListener("click", (e) => { if (!box.contains(e.target)) close(); });
  window.addEventListener("hashchange", close);
})();