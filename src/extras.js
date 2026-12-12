/* Day & night looks, the bookmarks widget and most-visited shortcuts.
   Loaded after newtab.js and shares its globals (S, $, save, api, GATES, onSync …). */

/* ---------------- day & night ----------------
   Two looks (background + text color). The one for the time of day is shown; whatever you change
   is saved into the look being shown, so editing the night look is just: Editing → Night. */
const DN_KEYS = [...BG_KEYS, "textTheme"];
const pickLook = () => Object.fromEntries(DN_KEYS.map(k => [k, structuredClone(S[k])]));
const toMin = t => { const [h, m] = String(t || "0:0").split(":").map(Number); return (h || 0) * 60 + (m || 0); };
function periodNow() {
  const d = new Date(), now = d.getHours() * 60 + d.getMinutes(), day = toMin(S.schedDay), night = toMin(S.schedNight);
  if (day === night) return "day";
  return day < night ? (now >= day && now < night ? "day" : "night") : (now >= night && now < day ? "night" : "day");
}
const activePeriod = () => S.schedEdit === "day" || S.schedEdit === "night" ? S.schedEdit : periodNow();
let shownPeriod = null;
function ensureLooks() {
  S.looks = { ...S.looks };
  if (!S.looks.day) S.looks.day = pickLook();
  // a sensible first night: the same picture, darker, with light text
  if (!S.looks.night) S.looks.night = { ...pickLook(), bgDim: Math.min(80, S.bgDim + 35), textTheme: "light" };
}
function schedTick(force) {
  if (!S.schedOn) { shownPeriod = null; return; }
  ensureLooks();
  const p = activePeriod();
  if (p === shownPeriod && !force) return;
  shownPeriod = p;
  Object.assign(S, structuredClone(S.looks[p]));
  applyBackground(); applyGlass(); syncControls();
}
onSave.push(() => { if (S.schedOn && shownPeriod) S.looks = { ...S.looks, [shownPeriod]: pickLook() }; });

function lookBackground(look, el) {
  el.style.background = "";
  if (!look) return;
  if (look.bgType === "color") el.style.background = look.bgColor;
  else if (look.bgType === "gradient") el.style.background = `linear-gradient(${look.gradAngle}deg, ${look.gradA}, ${look.gradB})`;
  else if (look.bgType === "live") el.style.background = `radial-gradient(circle at 30% 35%, ${look.liveA}, transparent 60%), radial-gradient(circle at 75% 70%, ${look.liveB}, transparent 60%), ${look.liveBase}`;
  else if (look.bgType === "video") {
    const v = S.videoHistory.find(x => x.id === look.video);
    el.style.background = v?.poster ? `center / cover url("${v.poster}")` : "#000";
  } else if (look.bgType === "image") {
    const img = S.imageHistory.find(x => x.id === look.image);
    if (img) mediaUrl(img.src).then(u => { el.style.background = `center / cover url("${u.replace(/"/g, "%22")}")`; }).catch(() => {});
  }
  el.style.boxShadow = `inset 0 0 0 999px rgb(0 0 0 / ${(look.bgDim || 0) / 100})`;
}
function renderLooks() {
  if (!S.schedOn) return;
  ensureLooks();
  for (const b of $$(".sched-look")) {
    lookBackground(S.looks[b.dataset.look], b);
    b.classList.toggle("active", b.dataset.look === shownPeriod);
    b.dataset.text = S.looks[b.dataset.look]?.textTheme || "light";
  }
}
$$(".sched-look").forEach(b => b.addEventListener("click", () => {
  S.schedEdit = b.dataset.look; save(); schedTick(true); syncSegments();
}));
// leaving Customise goes back to the look for the time of day
new MutationObserver(() => {
  if (!panel.classList.contains("open") && S.schedEdit !== "auto") { S.schedEdit = "auto"; save(); schedTick(true); }
}).observe(panel, { attributes: true, attributeFilter: ["class"] });
setInterval(() => { if (!document.hidden) schedTick(); }, 30000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) schedTick(); });

/* ---------------- bookmarks widget ---------------- */
GATES.showBookmarks = async () => {
  try { return await api.permissions.request({ permissions: ["bookmarks"] }); } catch { return false; }
};
let bmPath = [];   // folders you clicked into, on top of the chosen one
let bmWired = false;
// now: you opened a folder (or went back), so show it straight away, pointer on the list or not
async function renderBookmarks(now = false) {
  if (!S.showBookmarks) return;
  const list = $("#bm-list");
  if (!api.bookmarks) {
    updateList(list, "reload", () => [Object.assign(document.createElement("li"), { className: "muted small", textContent: "Reload this tab to finish turning this on" })]);
    return;
  }
  if (!bmWired) {
    for (const ev of ["onCreated", "onRemoved", "onChanged", "onMoved"]) api.bookmarks[ev]?.addListener(() => { renderBookmarks(); fillBmFolders(true); });
    bmWired = true;
  }
  const id = bmPath.at(-1) || S.bmFolder;
  let node, kids = [];
  try { [node] = await api.bookmarks.get(id); kids = await api.bookmarks.getChildren(id); }
  catch { bmPath = []; if (S.bmFolder !== "toolbar_____") { S.bmFolder = "toolbar_____"; return renderBookmarks(); } }
  $("#bm-title").textContent = node?.title || "Bookmarks";
  $("#bm-back").hidden = !bmPath.length;
  const shown = kids.filter(k => k.type !== "separator" && (k.url ? /^(https?|file|ftp):/i.test(k.url) : true)).slice(0, S.bmCount);
  // (rebuilt only when the folder really changed: see updateList)
  const sig = JSON.stringify([id, shown.map(k => [k.id, k.title, k.url])]);
  updateList(list, sig, () => shown.length ? shown.map(bmRow) : [Object.assign(document.createElement("li"), { className: "muted small", textContent: "This folder is empty" })], now);
}
function bmRow(k) {
  const li = document.createElement("li");
  const a = document.createElement(k.url ? "a" : "button");
  if (k.url) { a.href = k.url; a.title = k.url; } else { a.type = "button"; a.className = "bm-folder"; }
  const icon = document.createElement(k.url ? "img" : "span");
  if (k.url) {
    icon.src = iconFor(k.url); icon.alt = "";
    icon.addEventListener("error", () => { icon.src = "icons/icon.svg"; }, { once: true });
  } else {
    icon.className = "bm-ficon";
    icon.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>';
  }
  const text = document.createElement("span");
  text.textContent = k.title || (k.url ? hostOf(k.url) : "Folder");
  a.append(icon, text);
  if (!k.url) a.addEventListener("click", () => { bmPath.push(k.id); renderBookmarks(true); });
  li.append(a);
  return li;
}
$("#bm-back").addEventListener("click", () => { bmPath.pop(); renderBookmarks(true); });

// the folder picker: every bookmark folder, indented under its parent
let bmFilled = false;
async function fillBmFolders(again) {
  if (!api.bookmarks || (bmFilled && !again)) return;
  bmFilled = true;
  let tree;
  try { tree = await api.bookmarks.getTree(); } catch { return; }
  const sel = $("#bm-folder"), opts = [];
  const walk = (n, depth) => {
    for (const c of n.children || []) {
      if (c.url || c.type === "separator") continue;
      opts.push(new Option(" ".repeat(depth) + (c.title || "Folder"), c.id));
      walk(c, depth + 1);
    }
  };
  for (const rootNode of tree) walk(rootNode, 0);
  sel.replaceChildren(...opts);
  sel.value = S.bmFolder;
}

/* ---------------- most visited ---------------- */
let topLoaded = false;
async function loadTopSites() {
  if (S.topSites === "off") { topSitesList = []; return; }
  if (!api.topSites) { showToast("Reload this tab to finish turning on most visited sites"); return; }
  let sites = [];
  try { sites = await api.topSites.get({ limit: 40, onePerDomain: true, includeFavicon: false }); } catch { /* ignore */ }
  topSitesList = sites.filter(s => /^https?:/i.test(s.url)).map(s => ({ name: s.title || hostOf(s.url), url: s.url }));
  topLoaded = true;
  renderShortcuts();
}
function topSitesChanged() {
  if (S.topSites === "off") { topSitesList = []; renderShortcuts(); return; }
  // asked for right inside the click, as Firefox requires
  api.permissions.request({ permissions: ["topSites"] }).then(ok => {
    if (!ok) { S.topSites = "off"; save(); syncSegments(); return; }
    loadTopSites();
  }).catch(() => { S.topSites = "off"; save(); syncSegments(); });
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && S.topSites !== "off") loadTopSites(); });

/* ---------------- settings & hooks ---------------- */
addBindings([
  ["sched-on", "schedOn", () => { shownPeriod = null; S.schedEdit = "auto"; schedTick(true); renderLooks(); }],
  ["sched-day", "schedDay", () => schedTick()],
  ["sched-night", "schedNight", () => schedTick()],
  ["show-bookmarks", "showBookmarks", () => { applyLayout(); fillBmFolders(); }],
  ["bm-folder", "bmFolder", () => { bmPath = []; renderBookmarks(); }],
  ["bm-count", "bmCount", renderBookmarks],
  ["top-count", "topCount", () => renderShortcuts()],
]);
addSegments([
  ["sched-edit", "schedEdit", () => { schedTick(true); renderLooks(); }],
  ["top-sites", "topSites", topSitesChanged],
]);
onLayout.push(() => {
  renderBookmarks();
  if (S.topSites !== "off" && !topLoaded) loadTopSites();
  if (S.schedOn && !shownPeriod) schedTick(true);
});
onSync.push(() => {
  $("#sched-opts").hidden = !S.schedOn;
  $("#bm-opts").hidden = !S.showBookmarks;
  $("#top-count-row").hidden = S.topSites === "off";
  if (S.showBookmarks) fillBmFolders();
  renderLooks();
});
