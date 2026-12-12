/* The Custom arrangement: a free canvas, like a design tool or a phone's home screen.
   Every widget has its own spot on the screen, so moving or stretching one never pushes the others.
   A spot is stored as how far across and down the free room it sits (0 = left/top edge, 1 = right/bottom),
   so a widget at an edge stays at that edge, and a centred one stays centred, on any screen size.
   Loaded after newtab.js and shares its globals. */

const CANVAS_MARGIN = 24;   // how far in from the edges new widgets are kept
const CANVAS_TOGGLES = {    // widget -> its switch in the Widgets tab (so permissions are asked the same way)
  clock: "show-clock", weather: "show-weather", search: "show-search", player: "show-player", shortcuts: "show-shortcuts",
  calendar: "show-calendar", worldclock: "show-worldclock", timer: "show-timer", recent: "show-recent", bookmarks: "show-bookmarks",
};
const CANVAS_INFO = {
  clock: ["Clock", "The time, date and greeting", '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'],
  search: ["Search", "Search the web", '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>'],
  shortcuts: ["Shortcuts", "Your favourite sites", '<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>'],
  weather: ["Weather", "Now and the next days", '<path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 11.2 3.5 3.5 0 0 0 7 18z"/>'],
  calendar: ["Calendar", "This month at a glance", '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'],
  worldclock: ["World clocks", "The time in other cities", '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17"/>'],
  timer: ["Timer", "Focus sessions and breaks", '<circle cx="12" cy="13.5" r="7"/><path d="M12 10v3.5l2 1.5M9.5 3.5h5"/>'],
  player: ["Now playing", "Control what's playing", '<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>'],
  recent: ["Recently closed", "Bring a tab back", '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5V9h4.5"/><path d="M12 8v4.5l3 1.5"/>'],
  bookmarks: ["Bookmarks", "A bookmarks folder", '<path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/>'],
};
const isCanvas = () => S.layout === "custom";
const canvasTarget = name => $$(DRAG_TARGETS[name]).find(e => !e.closest(".hidden") && e.getBoundingClientRect().width);
const rectWH = r => ({ w: r.right - r.left, h: r.bottom - r.top });

// a top left corner on screen → the stored spot, and back. 0 and 1 are a small margin in from the edges
// (or the very edge, on a window too small for it)
function canvasSpan(size, screen) {
  const m = Math.max(0, Math.min(CANVAS_MARGIN, (screen - size) / 2));
  return [m, Math.max(0, screen - size - 2 * m)];   // where 0 sits, and how far it is from 0 to 1
}
function canvasFrac(x, y, w, h) {
  const [mx, sx] = canvasSpan(w, innerWidth), [my, sy] = canvasSpan(h, innerHeight);
  const fx = sx > 0 ? (x - mx) / sx : .5, fy = sy > 0 ? (y - my) / sy : .5;
  return [+Math.min(1, Math.max(0, fx)).toFixed(4), +Math.min(1, Math.max(0, fy)).toFixed(4)];
}
function canvasXY([fx, fy], w, h, W = innerWidth, H = innerHeight) {
  const [mx, sx] = canvasSpan(w, W), [my, sy] = canvasSpan(h, H);
  return [mx + fx * sx, my + fy * sy];
}

/* Widgets may sit on top of each other: you put them there, so they stay. The one you moved or
   stretched last is on top. S.canvasZ is the stacking order, bottom first. */
function raiseCanvas(name) {
  S.canvasZ = [...(S.canvasZ || []).filter(n => n !== name && n in DRAG_TARGETS), name];
  applyCanvasZ();
}
function applyCanvasZ() {
  const z = S.canvasZ || [];
  for (const n of Object.keys(DRAG_TARGETS)) {
    const i = z.indexOf(n);
    for (const el of widgetsFor(n)) i < 0 ? el.style.removeProperty("--cz") : el.style.setProperty("--cz", i + 1);
  }
}
// S.canvasView is the window size the spots were arranged at. Arranging at another size starts from
// what's on screen now (a smaller window may have moved a widget out of another's way).
function claimCanvas() {
  if (!isCanvas()) return;
  const v = S.canvasView;
  if (v && v[0] === innerWidth && v[1] === innerHeight) return;
  S.canvas = { ...S.canvas, ...bakeCanvas() };
  S.canvasView = [innerWidth, innerHeight];
}

// Measure widgets as they'll be once their animations are done: a widget fading in, gliding over or
// stretching would otherwise be measured part way and land in the wrong spot.
function settledMeasure(fn) {
  const held = [];
  for (const n of Object.keys(DRAG_TARGETS)) for (const el of new Set([...widgetsFor(n), ...$$(DRAG_TARGETS[n])])) {
    for (const a of el.getAnimations()) {
      if (a.playState !== "running" && a.playState !== "paused") continue;
      // endless loops (the search beam, a spinning ring) never settle, and don't change a widget's size
      const end = a.effect?.getComputedTiming().endTime;
      if (!Number.isFinite(end)) continue;
      held.push([a, a.currentTime, a.playState]);
      a.pause();
      a.currentTime = end;
    }
  }
  try { return fn(); }
  finally { for (const [a, t, st] of held) { a.currentTime = t; if (st === "running") a.play(); } }
}

// The spot for a new widget: room around it first (so things don't bunch up), then as close as it can be
// to where it was dropped, or to the middle of the screen.
function freeSpot(w, h, taken, prefer, roomWanted = 64) {
  const M = CANVAS_MARGIN, W = innerWidth, H = innerHeight;
  const px = prefer ? prefer.x - w / 2 : (W - w) / 2, py = prefer ? prefer.y - h / 2 : (H - h) / 2;
  const maxX = Math.max(M, W - w - M), maxY = Math.max(M, H - h - M);
  let best = null;
  const step = 16;
  for (let y = M; y <= maxY + .5; y += step) for (let x = M; x <= maxX + .5; x += step) {
    let room = 1e9;
    for (const t of taken) {
      const dx = Math.max(t.left - (x + w), x - t.right, 0), dy = Math.max(t.top - (y + h), y - t.bottom, 0);
      const overlap = dx === 0 && dy === 0;
      room = Math.min(room, overlap ? -1 : Math.hypot(dx, dy));
    }
    const score = Math.min(room, roomWanted) * 1e5 - Math.hypot(x - px, y - py);
    if (!best || score > best.score) best = { x, y, score };
  }
  // the exact drop point wins when it's clear
  if (prefer) {
    const x = Math.min(Math.max(Math.min(M, W - w), px), Math.max(0, W - w - M)), y = Math.min(Math.max(Math.min(M, H - h), py), Math.max(0, H - h - M));
    if (!taken.some(t => x < t.right + GAP * 2 && t.left - GAP * 2 < x + w && y < t.bottom + GAP * 2 && t.top - GAP * 2 < y + h)) return [x, y];
  }
  return best ? [best.x, best.y] : [M, M];
}

// what to keep clear of besides the widgets: the ⚙️ button
function reservedRects() {
  const g = $("#open-settings").getBoundingClientRect();
  return g.width ? [{ left: g.left - 8, top: g.top - 8, right: g.right + 8, bottom: g.bottom + 8 }] : [];
}

// covering more than a sliver: over 6% of the smaller of the two
function badOverlap(a, b) {
  const ow = Math.min(a.right, b.right) - Math.max(a.left, b.left), oh = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
  if (ow <= 0 || oh <= 0) return false;
  const area = r => (r.right - r.left) * (r.bottom - r.top);
  return ow * oh > .06 * Math.min(area(a), area(b));
}

let canvasDrop = null;   // { name, x, y }: a widget dragged in from the gallery, waiting to appear
function layoutCanvas() { return settledMeasure(layoutCanvasNow); }
function layoutCanvasNow() {
  // not before the settings are on the page (until then every widget shows, and hidden ones would get spots)
  if (!("layout" in root.dataset)) return;
  const items = Object.keys(DRAG_TARGETS).flatMap(n => widgetsFor(n).map(el => [n, el]));
  if (!isCanvas()) {
    for (const [, el] of items) if ("cv" in el.dataset) { delete el.dataset.cv; el.style.removeProperty("left"); el.style.removeProperty("top"); }
    return;
  }
  const k = S.scale / 100;
  applyCanvasZ();
  const live = items.filter(([n, el]) => !el.classList.contains("hidden") && !(sizing && sizing.name === n));
  // measure each from 0, 0, then put it where it belongs
  for (const [, el] of live) { el.dataset.cv = ""; el.style.left = "0px"; el.style.top = "0px"; }
  const placed = reservedRects(), later = [], reserved = placed.length;
  if (sizing) placed.push(visualRect(sizing.name, sizing.el));
  // the window it was arranged in, and whether this one is smaller
  const view = S.canvasView, smaller = !view || innerWidth < view[0] || innerHeight < view[1];
  const box = (x, y, w, h) => ({ left: x, top: y, right: x + w, bottom: y + h });
  for (const [n, el] of live) {
    const t = canvasTarget(n);
    if (!t) continue;
    const r = visualRect(n, t), { w, h } = rectWH(r);
    if (!S.canvas?.[n]) { later.push([n, el, r, w, h]); continue; }
    let [x, y] = canvasXY(S.canvas[n], w, h);
    // where it was when you arranged it: overlaps you made on purpose stay
    const was = view ? box(...canvasXY(S.canvas[n], w, h, view[0], view[1]), w, h) : null;
    // A smaller window can squeeze a widget on top of another one that it wasn't on before: show it in
    // the nearest clear spot instead (its saved spot stays, for when the window is big again).
    if (!drag?.started && !sizing && smaller && placed.slice(reserved).some(q => badOverlap(box(x, y, w, h), q) && !(was && q.was && badOverlap(was, q.was)))) {
      [x, y] = freeSpot(w, h, placed, { x: x + w / 2, y: y + h / 2 }, GAP * 2 + 6);
    }
    el.style.left = (x - r.left) / k + "px";
    el.style.top = (y - r.top) / k + "px";
    placed.push({ ...box(x, y, w, h), was });
  }
  // newly shown widgets find a spot with room around it
  for (const [n, el, r, w, h] of later) {
    const drop = canvasDrop?.name === n ? canvasDrop : null;
    const [x, y] = freeSpot(w, h, placed, drop);
    if (drop) canvasDrop = null;
    S.canvas = { ...S.canvas, [n]: canvasFrac(x, y, w, h) };
    el.style.left = (x - r.left) / k + "px";
    el.style.top = (y - r.top) / k + "px";
    placed.push({ left: x, top: y, right: x + w, bottom: y + h });
  }
  if (later.length) save();
  placeArrangeBar(placed.slice(reserved));
}

// The Arrange bar sits at the top, unless widgets are there: then at the bottom, whichever covers less.
function placeArrangeBar(rects) {
  const bar = $("#arrange-bar");
  if (bar.hidden) return;
  const w = bar.offsetWidth, h = bar.offsetHeight, left = (innerWidth - w) / 2;
  const covered = top => rects.reduce((sum, r) => {
    const ow = Math.min(r.right, left + w) - Math.max(r.left, left), oh = Math.min(r.bottom + 12, top + h) - Math.max(r.top - 12, top);
    return sum + (ow > 0 && oh > 0 ? ow * oh : 0);
  }, 0);
  const atTop = covered(16), atBottom = covered(innerHeight - 16 - h);
  if (atBottom < atTop) root.dataset.barAt = "bottom"; else delete root.dataset.barAt;
}
onLayout.push(layoutCanvas);
// widgets change size by themselves (the time, a lyric, a new month): keep each on its spot
const canvasWatch = new ResizeObserver(() => { if (isCanvas()) queueFit(); });
for (const n of Object.keys(DRAG_TARGETS)) for (const el of [...widgetsFor(n), ...$$(DRAG_TARGETS[n])]) canvasWatch.observe(el);

// keep a widget's visible top left corner at x, y (its zoom scales it around its middle)
function canvasPin(name, x, y) {
  const t = canvasTarget(name);
  if (!t) return;
  const r = visualRect(name, t), k = S.scale / 100;
  for (const el of widgetsFor(name)) {
    if (el.classList.contains("hidden")) continue;
    el.style.left = (parseFloat(el.style.left) || 0) + (x - r.left) / k + "px";
    el.style.top = (parseFloat(el.style.top) || 0) + (y - r.top) / k + "px";
  }
}
// after a stretch: it grew from its top left corner, so remember the spot it ended up in
function canvasRemember(name) { settledMeasure(() => rememberNow(name)); }
function rememberNow(name) {
  if (!isCanvas()) return;
  const t = canvasTarget(name);
  if (!t) return;
  const r = visualRect(name, t), { w, h } = rectWH(r);
  S.canvas = { ...S.canvas, [name]: canvasFrac(r.left, r.top, w, h) };
  layoutCanvas();
}

// everything where it is on screen right now, as canvas spots
function bakeCanvas() { return settledMeasure(bakeNow); }
function bakeNow() {
  const out = {};
  for (const n of Object.keys(DRAG_TARGETS)) {
    const t = canvasTarget(n);
    if (!t) continue;
    const r = visualRect(n, t), { w, h } = rectWH(r);
    out[n] = canvasFrac(r.left, r.top, w, h);
  }
  return out;
}
const layoutLabel = v => $(`#layout-pick button[data-v="${v}"]`)?.textContent.trim() || v;
const canvasUndoState = () => ({ layout: S.layout, canvas: S.canvas, canvasView: S.canvasView, offsets: S.offsets, boxes: S.boxes });
function restoreCanvasState(st) { Object.assign(S, st); save(); applyLayout(); syncSegments(); }

// Moving or stretching anything by hand switches to Custom, starting from exactly what's on screen.
function enterCustom() {
  if (isCanvas()) return;
  const before = canvasUndoState(), from = layoutLabel(S.layout);
  S.canvas = bakeCanvas();
  S.canvasView = [innerWidth, innerHeight];
  S.offsets = {};
  S.layout = "custom";
  applyLayout();
  save(); syncSegments();
  showToast(`Switched to Custom, starting from ${from}`, "Undo", () => restoreCanvasState(before));
}
// Reset positions on the canvas: start again from the Centered arrangement
function resetCanvas() {
  rememberArrange("reset positions");
  const before = canvasUndoState();
  flipMove($$("#stage > .widget:not(.hidden)"), () => {
    S.layout = "center"; S.offsets = {};
    applyLayout(); fitSides();
    S.canvas = bakeCanvas();
    S.canvasView = [innerWidth, innerHeight];
    S.layout = "custom";
    applyLayout();
  }, S.scale / 100);
  save(); syncSegments();
  showToast("Positions reset", "Undo", () => restoreCanvasState(before));
}

/* ---------------- the Custom tile ---------------- */
$("#layout-pick").addEventListener("click", e => {
  const b = e.target.closest('button[data-v="custom"]');
  if (!b || isCanvas()) return;
  // the first time, start from the arrangement on screen now
  if (!Object.keys(S.canvas || {}).length) { S.canvas = bakeCanvas(); S.canvasView = [innerWidth, innerHeight]; }
  S.offsets = {};
  setTimeout(() => showToast("Custom: place widgets anywhere", "Arrange", () => { togglePanel(false); setArranging(true); }));
}, true);

/* ---------------- adding and removing ---------------- */
// switch a widget on or off through its own switch, so permission prompts and side effects all happen
async function setShown(name, on) {
  syncIfStale();   // (the switches must show the settings before one is flipped)
  const ids = name === "clock" && !on ? ["show-clock", "show-greeting"] : [CANVAS_TOGGLES[name]];
  for (const id of ids) {
    const el = document.getElementById(id);
    if (!el || el.checked === on) continue;
    el.checked = on;
    el.dispatchEvent(new Event("input"));
  }
  if (!on) return true;
  const key = { clock: "showClock" }[name] || "show" + name[0].toUpperCase() + name.slice(1);
  for (let i = 0; i < 1200; i++) {   // a permission prompt may take a while
    if (S[key] === true) return true;
    if (!document.getElementById(CANVAS_TOGGLES[name]).checked) return false;
    await new Promise(r => setTimeout(r, 50));
  }
  return false;
}
const isShown = n => widgetsFor(n).some(el => !el.classList.contains("hidden"));

async function addWidget(name, at) {
  if (at && !isCanvas()) enterCustom();
  if (isCanvas()) {
    claimCanvas();
    if (at) canvasDrop = { name, ...at };
    S.canvas = { ...S.canvas }; delete S.canvas[name];   // a fresh spot with room around it
  }
  const ok = await setShown(name, true);
  if (!ok) { canvasDrop = null; return; }
  if (isCanvas()) raiseCanvas(name);
  if ("arranging" in root.dataset) setArranging(true);   // handles on the new one too
  renderGallery();
}
async function removeWidget(name) {
  const before = S.canvas?.[name];
  await setShown(name, false);
  if (isCanvas()) { S.canvas = { ...S.canvas }; delete S.canvas[name]; save(); }
  renderGallery();
  // the toast's Undo and Ctrl+Z share one way back, and only one of them gets to use it
  const step = rememberAction(`remove ${CANVAS_INFO[name][0]}`, async () => {
    if (isCanvas() && before) S.canvas = { ...S.canvas, [name]: before };
    await setShown(name, true);
    if ("arranging" in root.dataset) setArranging(true);
    renderGallery();
  });
  showToast(`${CANVAS_INFO[name][0]} removed`, "Undo", () => { if (!step.done) { step.done = true; step.undo(); } });
}
// Arrow keys nudge the widget you last touched by 1 px (Shift: 10 px), for exact lining up
let picked = null;
document.addEventListener("pointerdown", e => {
  if (!("arranging" in root.dataset)) return;
  const t = e.target.closest?.(".drag-target");
  $$(".drag-target.picked").forEach(el => el.classList.remove("picked"));
  picked = t ? Object.keys(DRAG_TARGETS).find(n => t.matches(DRAG_TARGETS[n])) : null;
  t?.classList.add("picked");
  if (t && document.activeElement?.closest("#stage")) document.activeElement.blur();   // the search box would keep the arrow keys
}, true);
document.addEventListener("keydown", e => {
  const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (!dir || !picked || !("arranging" in root.dataset) || e.target.closest?.("input, textarea, select")) return;
  e.preventDefault();
  rememberArrange(`nudge ${ORDER_NAMES[picked] || picked}`, undefined, "nudge:" + picked);   // a run of nudges is one step
  enterCustom();
  claimCanvas();
  raiseCanvas(picked);
  const t = canvasTarget(picked);
  if (!t) return;
  const r = settledMeasure(() => visualRect(picked, t)), { w, h } = rectWH(r), step = e.shiftKey ? 10 : 1;
  S.canvas = { ...S.canvas, [picked]: canvasFrac(r.left + dir[0] * step, r.top + dir[1] * step, w, h) };
  layoutCanvas(); save(); syncSegments();
});

// the ⊖ badge on each widget in Arrange mode
document.addEventListener("pointerdown", e => {
  if (e.target.closest?.(".rm-badge")) e.stopPropagation();   // not a drag
}, true);
document.addEventListener("click", e => {
  const badge = e.target.closest?.(".rm-badge");
  if (!badge) return;
  const name = Object.keys(DRAG_TARGETS).find(n => badge.parentElement.matches(DRAG_TARGETS[n]));
  if (name) removeWidget(name);
});

/* ---------------- the widget gallery ---------------- */
const gallery = $("#gallery");
function renderGallery() {
  if (gallery.hidden) return;
  gallery.querySelector(".gal-grid").replaceChildren(...Object.keys(CANVAS_INFO).map(n => {
    const [label, sub, icon] = CANVAS_INFO[n], on = isShown(n);
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "gal-tile" + (on ? " on" : "");
    tile.dataset.name = n;
    tile.title = on ? `${label} is on the page: click to bring it to the front` : `Click to add, or drag it onto the page`;
    tile.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><b></b><small></small><i aria-hidden="true"></i>`;
    tile.querySelector("b").textContent = label;
    tile.querySelector("small").textContent = on ? "On the page · click to bring forward" : sub;
    return tile;
  }));
}
function openGallery() {
  gallery.hidden = false;
  $("#arrange-add").setAttribute("aria-expanded", "true");
  renderGallery();
}
function closeGallery() {
  gallery.hidden = true;
  $("#arrange-add")?.setAttribute("aria-expanded", "false");
}
$("#arrange-add").addEventListener("click", () => gallery.hidden ? openGallery() : closeGallery());
document.addEventListener("keydown", e => { if (e.key === "Escape" && !gallery.hidden) { e.stopImmediatePropagation(); closeGallery(); } }, true);
document.addEventListener("pointerdown", e => {
  if (!gallery.hidden && !e.target.closest?.("#gallery, #arrange-add")) closeGallery();
});

// drag a tile out of the gallery and drop it where it should go; a plain click adds it with room around it
let galDrag = null;
gallery.addEventListener("pointerdown", e => {
  const tile = e.target.closest(".gal-tile");
  if (!tile || e.button !== 0) return;
  e.preventDefault();
  galDrag = { name: tile.dataset.name, on: tile.classList.contains("on"), sx: e.clientX, sy: e.clientY, ghost: null };
  tile.setPointerCapture(e.pointerId);
});
gallery.addEventListener("pointermove", e => {
  const d = galDrag;
  if (!d || d.on) return;
  if (!d.ghost && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return;
  if (!d.ghost) {
    d.ghost = document.createElement("div");
    d.ghost.className = "gal-ghost";
    d.ghost.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${CANVAS_INFO[d.name][2]}</svg><span></span>`;
    d.ghost.querySelector("span").textContent = CANVAS_INFO[d.name][0];
    document.body.append(d.ghost);
    gallery.classList.add("away");   // out of the way, so you can see where it lands
  }
  d.ghost.style.left = e.clientX + "px";
  d.ghost.style.top = e.clientY + "px";
});
gallery.addEventListener("pointerup", e => {
  const d = galDrag;
  galDrag = null;
  if (!d) return;
  gallery.classList.remove("away");
  if (d.ghost) {
    d.ghost.remove();
    closeGallery();
    addWidget(d.name, { x: e.clientX, y: e.clientY });
  } else if (!d.on) {
    addWidget(d.name);
  } else {
    bringToFront(d.name);
  }
});
// a widget hidden under others can always be found: its tile brings it up, picked for the arrow keys
function bringToFront(name) {
  closeGallery();
  if (!isCanvas()) return;
  raiseCanvas(name);
  save();
  const t = canvasTarget(name);
  if (!t) return;
  $$(".drag-target.picked").forEach(el => el.classList.remove("picked"));
  t.classList.add("picked");
  picked = name;
  t.classList.remove("cv-found");
  void t.offsetWidth;   // (restart the flash)
  t.classList.add("cv-found");
}
gallery.addEventListener("pointercancel", () => { galDrag?.ghost?.remove(); galDrag = null; gallery.classList.remove("away"); });
onSync.push(renderGallery);
addEventListener("resize", queueFit);
