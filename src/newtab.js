"use strict";

const api = globalThis.browser ?? globalThis.chrome;
const store = api.storage.local;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const DEFAULTS = {
  bgType: "gradient",
  bgColor: "#2b3a55",
  gradA: "#5b8cff",
  gradB: "#ff7ac6",
  gradAngle: 135,
  gradAnimate: true,
  image: null,            // id of active image in imageHistory
  imageHistory: [],       // [{ id, src }] — src is a data: URL or https URL
  bgBlur: 0,
  bgDim: 10,

  glassBlur: 24,
  glassAlpha: 18,
  glassSat: 180,
  glassShine: 60,
  glassRadius: 22,
  glassTint: "#ffffff",
  textTheme: "light",

  showClock: true,
  clockSeconds: false,
  clock24: true,
  showGreeting: true,
  userName: "",
  showSearch: true,
  engine: "https://duckduckgo.com/?q=",
  showShortcuts: true,
  font: "system",
  scale: 100,
  vPos: 26,

  shortcuts: [
    { name: "YouTube", url: "https://www.youtube.com" },
    { name: "GitHub", url: "https://github.com" },
    { name: "Reddit", url: "https://www.reddit.com" },
    { name: "Wikipedia", url: "https://www.wikipedia.org" },
    { name: "Gmail", url: "https://mail.google.com" },
    { name: "Maps", url: "https://maps.google.com" },
  ],
};

const COLOR_PRESETS = ["#1b1f2a", "#2b3a55", "#3d2c5e", "#0f4c5c", "#6b2737", "#e9e4da",
                       "#ff9a62", "#3a7d44", "#5c6bc0", "#111111", "#f2f2f7", "#c2185b"];
const GRADIENT_PRESETS = [
  ["#5b8cff", "#ff7ac6"], ["#0f2027", "#2c5364"], ["#ff9966", "#ff5e62"],
  ["#a1c4fd", "#c2e9fb"], ["#43cea2", "#185a9d"], ["#141e30", "#243b55"],
  ["#f7971e", "#ffd200"], ["#8e2de2", "#4a00e0"], ["#fbc2eb", "#a6c1ee"],
  ["#00c6ff", "#0072ff"], ["#e96443", "#904e95"], ["#232526", "#414345"],
];

let S = structuredClone(DEFAULTS);

/* ---------------- storage ---------------- */
async function load() {
  const data = await store.get("settings");
  S = { ...structuredClone(DEFAULTS), ...(data.settings || {}) };
}
let saveTimer;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => store.set({ settings: S }), 150);
}

/* ---------------- apply ---------------- */
const root = document.documentElement;
function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

function applyBackground() {
  const bg = $("#bg");
  bg.classList.remove("animate");
  bg.style.backgroundImage = "";
  bg.style.backgroundColor = "";
  if (S.bgType === "color") {
    bg.style.backgroundColor = S.bgColor;
  } else if (S.bgType === "gradient") {
    bg.style.backgroundImage = `linear-gradient(${S.gradAngle}deg, ${S.gradA}, ${S.gradB})`;
    if (S.gradAnimate) bg.classList.add("animate");
  } else {
    const img = S.imageHistory.find(i => i.id === S.image);
    if (img) bg.style.backgroundImage = `url("${img.src.replace(/"/g, "%22")}")`;
    else bg.style.backgroundColor = S.bgColor;
  }
  bg.style.filter = S.bgBlur ? `blur(${S.bgBlur}px)` : "";
  $("#bg-dim").style.opacity = S.bgDim / 100;
}

function applyGlass() {
  root.style.setProperty("--glass-blur", S.glassBlur + "px");
  root.style.setProperty("--glass-alpha", S.glassAlpha / 100);
  root.style.setProperty("--glass-sat", S.glassSat + "%");
  root.style.setProperty("--glass-shine", S.glassShine / 100);
  root.style.setProperty("--radius", S.glassRadius + "px");
  root.style.setProperty("--tint", hexToRgb(S.glassTint));
  root.dataset.text = S.textTheme;
}

function applyLayout() {
  root.dataset.font = S.font;
  root.style.setProperty("--scale", S.scale / 100);
  root.style.setProperty("--v-pos", S.vPos + "vh");
  $('[data-widget="clock"]').classList.toggle("hidden", !S.showClock);
  $('[data-widget="search"]').classList.toggle("hidden", !S.showSearch);
  $('[data-widget="shortcuts"]').classList.toggle("hidden", !S.showShortcuts);
  tick();
}

function applyAll() {
  applyBackground();
  applyGlass();
  applyLayout();
  renderShortcuts();
  syncControls();
}

/* ---------------- clock ---------------- */
function tick() {
  const now = new Date();
  $("#time").textContent = now.toLocaleTimeString([], {
    hour: "2-digit", minute: "2-digit",
    second: S.clockSeconds ? "2-digit" : undefined,
    hour12: !S.clock24,
  });
  $("#date").textContent = now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });
  const h = now.getHours();
  const part = h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  $("#greeting").textContent = S.showGreeting ? part + (S.userName ? `, ${S.userName}` : "") : "";
}
setInterval(tick, 1000);

/* ---------------- search ---------------- */
$("#search").addEventListener("submit", e => {
  e.preventDefault();
  const q = $("#q").value.trim();
  if (!q) return;
  const looksLikeUrl = /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(q) && !q.includes(" ");
  location.href = /^https?:\/\//i.test(q) ? q : looksLikeUrl ? "https://" + q : S.engine + encodeURIComponent(q);
});

/* ---------------- shortcuts ---------------- */
function hostOf(url) { try { return new URL(url).hostname; } catch { return ""; } }
function iconFor(url) { return `https://icons.duckduckgo.com/ip3/${hostOf(url)}.ico`; }
function iconEl(sc, cls) {
  const img = document.createElement("img");
  img.src = iconFor(sc.url);
  img.alt = "";
  if (cls) img.className = cls;
  img.addEventListener("error", () => {
    const d = document.createElement("div");
    d.className = "letter";
    d.textContent = (sc.name[0] || "?").toUpperCase();
    img.replaceWith(d);
  }, { once: true });
  return img;
}

function renderShortcuts() {
  const wrap = $("#shortcuts");
  wrap.replaceChildren(...S.shortcuts.map(sc => {
    const a = document.createElement("a");
    a.className = "sc glass";
    a.href = sc.url;
    const span = document.createElement("span");
    span.textContent = sc.name;
    a.append(iconEl(sc), span);
    return a;
  }));

  const list = $("#sc-list");
  list.replaceChildren(...S.shortcuts.map((sc, i) => {
    const li = document.createElement("li");
    li.draggable = true;
    li.dataset.i = i;
    const name = document.createElement("span");
    name.textContent = sc.name;
    name.title = sc.url;
    const del = document.createElement("button");
    del.textContent = "✕";
    del.title = "Remove";
    del.addEventListener("click", () => { S.shortcuts.splice(i, 1); save(); renderShortcuts(); });
    li.append(iconEl(sc), name, del);
    return li;
  }));
}

// drag to reorder in settings list
let dragFrom = null;
$("#sc-list").addEventListener("dragstart", e => {
  const li = e.target.closest("li"); if (!li) return;
  dragFrom = +li.dataset.i; li.classList.add("dragging");
});
$("#sc-list").addEventListener("dragover", e => e.preventDefault());
$("#sc-list").addEventListener("drop", e => {
  e.preventDefault();
  const li = e.target.closest("li"); if (!li || dragFrom === null) return;
  const to = +li.dataset.i;
  const [moved] = S.shortcuts.splice(dragFrom, 1);
  S.shortcuts.splice(to, 0, moved);
  dragFrom = null; save(); renderShortcuts();
});
$("#sc-list").addEventListener("dragend", () => { dragFrom = null; renderShortcuts(); });

$("#sc-add").addEventListener("submit", e => {
  e.preventDefault();
  let url = $("#sc-url").value.trim();
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  if (!hostOf(url)) return;
  S.shortcuts.push({ name: $("#sc-name").value.trim(), url });
  $("#sc-name").value = $("#sc-url").value = "";
  save(); renderShortcuts();
});

/* ---------------- images ---------------- */
// Downscale big uploads so storage stays small and the tab opens fast.
function fileToDataUrl(file, max = 2560) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.9));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Not an image")); };
    img.src = url;
  });
}

function addImage(src) {
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  S.imageHistory.unshift({ id, src });
  S.imageHistory = S.imageHistory.slice(0, 12);
  S.image = id;
  S.bgType = "image";
  save(); applyBackground(); syncControls();
}

async function handleFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  try { addImage(await fileToDataUrl(file)); } catch (err) { alert(err.message); }
}

$("#img-file").addEventListener("change", e => handleFile(e.target.files[0]));
const dz = $("#dropzone");
["dragenter", "dragover"].forEach(t => dz.addEventListener(t, e => { e.preventDefault(); dz.classList.add("over"); }));
["dragleave", "drop"].forEach(t => dz.addEventListener(t, e => { e.preventDefault(); dz.classList.remove("over"); }));
dz.addEventListener("drop", e => handleFile(e.dataTransfer.files[0]));

$("#img-url-apply").addEventListener("click", () => {
  const u = $("#img-url").value.trim();
  if (!/^https?:\/\//i.test(u)) return;
  const test = new Image();
  test.onload = () => { addImage(u); $("#img-url").value = ""; };
  test.onerror = () => alert("Couldn't load that image.");
  test.src = u;
});

function renderThumbs() {
  $("#img-history").replaceChildren(...S.imageHistory.map(img => {
    const d = document.createElement("div");
    d.style.backgroundImage = `url("${img.src.replace(/"/g, "%22")}")`;
    d.classList.toggle("active", img.id === S.image);
    d.addEventListener("click", () => { S.image = img.id; S.bgType = "image"; save(); applyBackground(); syncControls(); });
    const x = document.createElement("button");
    x.textContent = "✕";
    x.addEventListener("click", ev => {
      ev.stopPropagation();
      S.imageHistory = S.imageHistory.filter(i => i.id !== img.id);
      if (S.image === img.id) S.image = S.imageHistory[0]?.id ?? null;
      save(); applyBackground(); syncControls();
    });
    d.append(x);
    return d;
  }));
}

/* ---------------- controls ---------------- */
// [element id, settings key, apply fn]
const BINDINGS = [
  ["bg-color", "bgColor", applyBackground],
  ["grad-a", "gradA", applyBackground],
  ["grad-b", "gradB", applyBackground],
  ["grad-angle", "gradAngle", applyBackground],
  ["grad-animate", "gradAnimate", applyBackground],
  ["bg-blur", "bgBlur", applyBackground],
  ["bg-dim-amt", "bgDim", applyBackground],
  ["glass-blur", "glassBlur", applyGlass],
  ["glass-alpha", "glassAlpha", applyGlass],
  ["glass-sat", "glassSat", applyGlass],
  ["glass-shine", "glassShine", applyGlass],
  ["glass-radius", "glassRadius", applyGlass],
  ["glass-tint", "glassTint", applyGlass],
  ["show-clock", "showClock", applyLayout],
  ["clock-seconds", "clockSeconds", applyLayout],
  ["clock-24", "clock24", applyLayout],
  ["show-greeting", "showGreeting", applyLayout],
  ["user-name", "userName", applyLayout],
  ["show-search", "showSearch", applyLayout],
  ["engine", "engine", applyLayout],
  ["show-shortcuts", "showShortcuts", applyLayout],
  ["font", "font", applyLayout],
  ["scale", "scale", applyLayout],
  ["v-pos", "vPos", applyLayout],
];

for (const [id, key, fn] of BINDINGS) {
  const el = document.getElementById(id);
  el.addEventListener("input", () => {
    S[key] = el.type === "checkbox" ? el.checked : el.type === "range" ? +el.value : el.value;
    showOutput(el);
    if (key === "bgColor") S.bgType = "color";
    if (key.startsWith("grad")) S.bgType = "gradient";
    fn(); save(); syncSegments();
  });
}

function showOutput(el) {
  const out = el.parentElement.querySelector("output");
  if (out) out.textContent = el.value;
}

function syncSegments() {
  $$("#bg-type button").forEach(b => b.classList.toggle("active", b.dataset.v === S.bgType));
  $$("#text-theme button").forEach(b => b.classList.toggle("active", b.dataset.v === S.textTheme));
  $$('.group[data-show]').forEach(g => g.hidden = g.dataset.show !== S.bgType);
}

function syncControls() {
  for (const [id, key] of BINDINGS) {
    const el = document.getElementById(id);
    if (el.type === "checkbox") el.checked = !!S[key]; else el.value = S[key];
    showOutput(el);
  }
  syncSegments();
  renderThumbs();
}

$$("#bg-type button").forEach(b => b.addEventListener("click", () => {
  S.bgType = b.dataset.v; save(); applyBackground(); syncSegments();
}));
$$("#text-theme button").forEach(b => b.addEventListener("click", () => {
  S.textTheme = b.dataset.v; save(); applyGlass(); syncSegments();
}));

// presets
$("#color-swatches").append(...COLOR_PRESETS.map(c => {
  const b = document.createElement("button");
  b.style.background = c; b.title = c;
  b.addEventListener("click", () => { S.bgColor = c; S.bgType = "color"; save(); applyBackground(); syncControls(); });
  return b;
}));
$("#grad-swatches").append(...GRADIENT_PRESETS.map(([a, z]) => {
  const b = document.createElement("button");
  b.style.background = `linear-gradient(135deg, ${a}, ${z})`;
  b.addEventListener("click", () => { S.gradA = a; S.gradB = z; S.bgType = "gradient"; save(); applyBackground(); syncControls(); });
  return b;
}));

/* ---------------- panel ---------------- */
const panel = $("#settings");
function togglePanel(open) {
  panel.classList.toggle("open", open);
  panel.setAttribute("aria-hidden", String(!open));
}
$("#open-settings").addEventListener("click", () => togglePanel(!panel.classList.contains("open")));
$("#close-settings").addEventListener("click", () => togglePanel(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") togglePanel(false); });
document.addEventListener("mousedown", e => {
  if (panel.classList.contains("open") && !panel.contains(e.target) && !$("#open-settings").contains(e.target)) togglePanel(false);
});

$$(".tabs button").forEach(b => b.addEventListener("click", () => {
  $$(".tabs button").forEach(x => x.classList.toggle("active", x === b));
  $$(".tab-body").forEach(t => t.hidden = t.dataset.tab !== b.dataset.tab);
}));

/* ---------------- import / export / reset ---------------- */
$("#export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "frosted-settings.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$("#import").addEventListener("change", async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    S = { ...structuredClone(DEFAULTS), ...data };
    save(); applyAll();
  } catch { alert("That file isn't a valid settings export."); }
  e.target.value = "";
});
$("#reset").addEventListener("click", () => {
  if (!confirm("Reset everything to defaults? Your uploaded images will be removed.")) return;
  S = structuredClone(DEFAULTS);
  save(); applyAll();
});

/* ---------------- boot ---------------- */
// keep multiple open tabs in sync
api.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.settings && !panel.classList.contains("open")) {
    S = { ...structuredClone(DEFAULTS), ...changes.settings.newValue };
    applyAll();
  }
});

load().then(() => { applyAll(); $("#q").focus(); });
