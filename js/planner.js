/* ==========================================================
   ITINERARY PLANNER (smart version)
   Input : date, time window, chosen places, "keep my order" or not
   Uses  : travel time, opening hours, visit duration, crowd level
   Smart :
     1. WAITING-TIME FILLERS: if a chosen place is crowded when you
        would arrive, and a quieter slot exists later, the planner adds
        a nearby quiet place (hidden gems first) to visit in between,
        then takes you back to the chosen place when it is calmer.
     2. EXTRA STOPS: if time is left at the end, it suggests nearby places
        (close to your last stop) that are open and not crowded.
   ========================================================== */

const CROWDED = 60;      // % of capacity: at or above this a place is "crowded"
const MIN_GAP = 45;      // minutes of waiting that justify adding a filler
const MAX_FILLERS = 2;   // fillers per chosen place
const EXTRA_MAX_TRAVEL = 75; // minutes: how far "nearby" can be for extra stops
const FILLER_MAX_BACK = 50;   // minutes: a waiting-time stop must be this close to the crowded place
const FILLER_MAX_DETOUR = 40; // minutes of extra driving a waiting-time stop may add

const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
const fmtTime = (min) => {
  min = Math.round(min);
  const h = Math.floor(min / 60) % 24, m = min % 60, ap = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${ap}`;
};
const fmtDur = (min) => { min = Math.round(min); const h = Math.floor(min / 60), m = min % 60; return h ? (m ? `${h} h ${m} min` : `${h} h`) : `${m} min`; };

function km(a, b) {
  const R = 6371, rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
/* Road distance ~ 1.4 x straight line, average speed 35 km/h on Tripura roads */
const roadKm = (a, b) => km(a, b) * 1.4;
const travelMin = (a, b) => Math.round((roadKm(a, b) / 35) * 60);

/* Average crowd % during a visit (cached, because the planner asks many times) */
function makeCrowdFn(dateObj, flags) {
  const cache = new Map();
  return (p, start, dur) => {
    const key = p.id + "|" + start + "|" + dur;
    let v = cache.get(key);
    if (v === undefined) {
      const pts = [];
      for (let t = start; t <= start + dur; t += 30) pts.push(predictCrowd(p, dateObj, t / 60, flags).pct);
      v = pts.reduce((a, b) => a + b, 0) / pts.length;
      cache.set(key, v);
    }
    return v;
  };
}

/* Pick the best nearby quiet place to visit while `p` is crowded.
   It must fit between leaving `pos` at time t and being back at `p` by `target`. */
function pickFiller(ctx, pos, t, p, target, used) {
  let best = null;
  const direct = travelMin(pos, p);
  for (const f of ctx.pool) {
    if (used.has(f.id)) continue;
    const tf = travelMin(pos, f), back = travelMin(f, p);
    if (back > FILLER_MAX_BACK || tf + back - direct > FILLER_MAX_DETOUR) continue;   // only truly nearby places, small detour
    const fStart = Math.max(t + tf, toMin(f.open));
    const stay = Math.min(f.duration, target - back - fStart);
    if (stay < Math.max(40, f.duration * 0.6)) continue;      // not enough time for a worthwhile visit
    const fEnd = fStart + stay;
    if (fEnd > toMin(f.close) || fEnd > ctx.winEnd) continue;
    const c = ctx.crowd(f, fStart, stay);
    if (c >= CROWDED) continue;                                // fillers must be calm
    const detour = tf + back - direct;
    const score = (f.underrated ? 25 : 0) - c / 2 - Math.max(0, detour) / 4 - Math.abs(target - (fEnd + back)) / 8;
    if (!best || score > best.score) best = { f, tf, fStart, fEnd, stay, c, score };
  }
  return best;
}

/* Schedule ONE fixed visiting order. */
function scheduleOrder(order, ctx, opts) {
  const items = [], dropped = [], used = new Set();
  let t = ctx.winStart, pos = ctx.origin;
  for (const p of order) {
    let fillers = 0;
    for (;;) {
      const tr = travelMin(pos, p), arrive = t + tr;
      const open = toMin(p.open), close = toMin(p.close), s0 = Math.max(arrive, open);
      // candidate start times: now, or later (every 30 min, up to opts.maxWait minutes)
      const cands = [];
      for (let s = s0; s <= s0 + opts.maxWait; s += 30) {
        const e = s + p.duration;
        if (e > close || e > ctx.winEnd) break;
        cands.push({ s, e, crowd: ctx.crowd(p, s, p.duration) });
      }
      if (!cands.length) {
        const why = s0 + p.duration > close ? `Would not finish before it closes at ${fmtTime(close)}` : "Not enough time left in your window";
        dropped.push({ place: p, reason: why });
        break;
      }
      const c0 = cands[0];
      const best = cands.reduce((a, b) => (b.crowd + (b.s - s0) / opts.waitCost < a.crowd + (a.s - s0) / opts.waitCost ? b : a));
      const gap = best.s - s0;

      // Crowded now and calmer later: fill the waiting time with a nearby quiet place
      if (opts.fillers && fillers < MAX_FILLERS && c0.crowd >= CROWDED && gap >= MIN_GAP) {
        const f = pickFiller(ctx, pos, t, p, best.s, used);
        if (f) {
          items.push({
            place: f.f, filler: true, forPlace: p.name,
            reason: `${p.name} is expected to be crowded around ${fmtTime(s0)}. Visit ${f.f.name} first and go to ${p.name} when it is calmer.`,
            travel: f.tf, travelKm: Math.round(roadKm(pos, f.f)), arrive: t + f.tf, start: f.fStart, end: f.fEnd,
            wait: f.fStart - (t + f.tf), crowd: Math.round(f.c), ...crowdLevel(Math.round(f.c))
          });
          used.add(f.f.id); t = f.fEnd; pos = f.f; fillers++;
          continue; // re-evaluate the chosen place from the new position and time
        }
      }
      items.push({
        place: p, travel: tr, travelKm: Math.round(roadKm(pos, p)), arrive, start: best.s, end: best.e,
        wait: best.s - arrive, afterFiller: fillers > 0, crowd: Math.round(best.crowd), ...crowdLevel(Math.round(best.crowd))
      });
      t = best.e; pos = p;
      break;
    }
  }
  return { items, dropped, endTime: t, opts };
}

function permutations(arr) {
  if (arr.length <= 1) return [arr];
  const out = [];
  arr.forEach((x, i) => permutations([...arr.slice(0, i), ...arr.slice(i + 1)]).forEach((r) => out.push([x, ...r])));
  return out;
}

/* Ways to schedule one order. The planner tries each and keeps the best, so a
   filler or a wait is only used if it does NOT make you lose a chosen place. */
/* waitCost: minutes of waiting that equal 1 crowd point. Waiting is cheaper when a filler uses the time. */
const VARIANTS_ALL  = [{ fillers: true, maxWait: 240, waitCost: 10 }, { fillers: false, maxWait: 120, waitCost: 4 }, { fillers: false, maxWait: 0, waitCost: 4 }];
const VARIANTS_FAST = [{ fillers: true, maxWait: 240, waitCost: 10 }, { fillers: false, maxWait: 0, waitCost: 4 }];

function scoreResult(r, winStart) {
  const stops = r.items.filter((i) => !i.filler);
  return stops.length * 1000 + (r.items.length - stops.length) * 40 - stops.reduce((a, i) => a + i.crowd, 0) - (r.endTime - winStart) * 0.3;
}
function bestOf(orders, ctx, variants) {
  let best = null;
  for (const order of orders) for (const v of variants) {
    const r = scheduleOrder(order, ctx, v);
    const score = scoreResult(r, ctx.winStart);
    if (!best || score > best.score) best = { ...r, score };
  }
  return best || { items: [], dropped: [], endTime: ctx.winStart, score: 0 };
}

/* Main entry. keepOrder=true: visit in exactly the order given (and suggest a
   better order if one avoids crowds). keepOrder=false: planner picks the order. */
function buildItinerary({ dateISO, start, end, ids, simulate, keepOrder, origin }) {
  const dateObj = new Date(dateISO + "T00:00:00");
  const flags = simulate ? { festival: true, weekend: true } : {};
  const chosen = ids.map((id) => PLACES.find((p) => p.id === id)).filter(Boolean).slice(0, 7);
  const chosenIds = new Set(chosen.map((p) => p.id));
  const ctx = { origin: origin || BASE, dateObj, winStart: toMin(start), winEnd: toMin(end), flags, crowd: makeCrowdFn(dateObj, flags), pool: PLACES.filter((p) => !chosenIds.has(p.id)) };

  const best = keepOrder ? bestOf([chosen], ctx, VARIANTS_ALL) : bestOf(permutations(chosen), ctx, VARIANTS_FAST);

  // If the user fixed the order, check whether another order would be clearly better
  let alt = null;
  if (keepOrder && chosen.length >= 2) {
    const free = bestOf(permutations(chosen), ctx, VARIANTS_FAST);
    const mine = best.items.filter((i) => !i.filler).map((i) => i.place.id).join(",");
    const theirs = free.items.filter((i) => !i.filler).map((i) => i.place.id);
    if (theirs.join(",") !== mine && free.score > best.score + 30) {
      const crowdOf = (r) => { const st = r.items.filter((i) => !i.filler); return st.length ? Math.round(st.reduce((a, i) => a + i.crowd, 0) / st.length) : 0; };
      alt = { order: theirs, names: theirs.map((id) => byId(id).name), stops: theirs.length, crowd: crowdOf(free), myStops: best.items.filter((i) => !i.filler).length, myCrowd: crowdOf(best) };
    }
  }

  // Extra stops: nearby places that still fit after the last stop and are not crowded
  const last = best.items.length ? best.items[best.items.length - 1] : null;
  const from = last ? last.place : ctx.origin;
  const startFrom = last ? last.end : ctx.winStart;
  const inPlan = new Set([...best.items.map((i) => i.place.id), ...best.dropped.map((d) => d.place.id)]);
  const extras = [];
  for (const p of PLACES) {
    if (inPlan.has(p.id)) continue;
    const tr = travelMin(from, p);
    if (tr > EXTRA_MAX_TRAVEL) continue;
    const s = Math.max(startFrom + tr, toMin(p.open)), e = s + p.duration;
    if (e > toMin(p.close) || e > ctx.winEnd) continue;
    const crowd = Math.round(ctx.crowd(p, s, p.duration));
    if (crowd >= 65) continue;
    extras.push({ place: p, travel: tr, travelKm: Math.round(roadKm(from, p)), from: from.name, start: s, end: e, crowd, ...crowdLevel(crowd), rank: tr - (p.underrated ? 15 : 0) + crowd / 3 });
  }
  extras.sort((a, b) => a.rank - b.rank);

  return {
    dateISO, start, end, flags, keepOrder: !!keepOrder, items: best.items, dropped: best.dropped, extras: extras.slice(0, 4),
    alt, endTime: best.endTime, freeMin: Math.max(0, ctx.winEnd - startFrom), lastName: last ? last.place.name : ctx.origin.name, origin: ctx.origin, originName: ctx.origin.name || 'your start'
  };
}

/* Best 2-hour window of a place on a date (inside opening hours) */
function bestWindow(place, dateObj, flags = {}) {
  const o = toMin(place.open) / 60, c = toMin(place.close) / 60;
  let best = null;
  for (let h = Math.ceil(o); h + 2 <= c; h++) {
    const v = (predictCrowd(place, dateObj, h, flags).pct + predictCrowd(place, dateObj, h + 1, flags).pct) / 2;
    if (!best || v < best.v) best = { h, v };
  }
  return best ? { from: best.h * 60, to: (best.h + 2) * 60, ...crowdLevel(Math.round(best.v)) } : null;
}
