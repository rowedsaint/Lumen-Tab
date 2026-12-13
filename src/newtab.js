"use strict";

const api = globalThis.browser ?? globalThis.chrome;
const store = api.storage.local;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const DEFAULTS = {
  bgType: "gradient",     // color | gradient | image | video | live
  bgColor: "#2b3a55",
  gradA: "#5b8cff",
  gradB: "#ff7ac6",
  gradAngle: 135,
  gradAnimate: true,
  image: null,            // id of active image in imageHistory
  imageHistory: [],       // [{ id, src }] — src is a data: URL or https URL
  videoHistory: [],       // [{ id, src, name, poster }] — src is "idb:<key>" for files, or an https link
  video: null,            // id of the active video
  videoSpeed: 100,        // playback speed, %
  liveScene: "aurora",    // aurora | blobs | waves | stars | bokeh
  liveSpeed: 100,
  liveBase: "#050b18",
  liveA: "#2cf6b3",
  liveB: "#3a7bff",
  liveC: "#b44cff",
  bgBlur: 0,
  bgDim: 10,

  surface: "glass",        // glass | frosted | solid | outline | none
  surfaceAlpha: 45,        // solid fill opacity
  surfClock: "",           // per widget: "" = same as surface, or one of the surfaces
  surfWeather: "",
  surfSearch: "",
  surfPlayer: "",
  surfShortcuts: "",
  offsets: {},             // arrange mode: { widget: [x, y] } in screen px
  canvas: {},              // Custom arrangement: { widget: [x, y] }, each 0–1 of the free room across / down
  canvasView: null,        // the window [width, height] the canvas was arranged in
  canvasZ: [],             // Custom stacking order, bottom first: overlapping widgets show the last one moved on top
  sizes: {},               // per widget zoom in %, e.g. { clock: 120 }; missing = 100
  boxes: {},               // per widget stretch: { clock: [width, height] } in CSS px, null = natural
  schedOn: false,          // day & night looks
  schedDay: "07:00",
  schedNight: "19:00",
  schedEdit: "auto",       // which look edits go to: auto (the current one), day, night
  looks: { day: null, night: null },
  showBookmarks: false,
  bmFolder: "toolbar_____",
  bmCount: 12,
  topSites: "off",         // off | add (after your shortcuts) | only
  topCount: 8,
  arrangeSnap: true,       // smart guides while dragging
  edgeWidth: 1,            // border for the plain surfaces
  edgeColor: "#ffffff",
  edgeAlpha: 40,
  shadow: 50,
  glassBlur: 24,
  glassAlpha: 18,
  glassSat: 180,
  glassShine: 60,
  glassRadius: 22,
  radiusSplit: false,      // a corner radius per widget
  radiusClock: 22,
  radiusWeather: 22,
  radiusSearch: 29,
  radiusPlayer: 22,
  radiusShortcuts: 22,
  glassTint: "#ffffff",
  textTheme: "light",

  layout: "center",       // center | left | right | corners | dock | orbit | split | sidebar
  dockPos: "bottom",      // bottom | top | left | right
  canvasDock: "off",      // Custom only: shortcuts as tiles (off), or a dock: "row" (horizontal) | "column" (vertical)
  sidebarSide: "left",
  sidePlace: "auto",      // small widgets: auto (beside when crowded), side (always beside), below
  orbitSize: 38,          // radius, % of the shorter screen side
  order: ["clock", "weather", "search", "player", "shortcuts"],   // top to bottom
  font: "system",
  clockFont: "same",
  customFont: "",
  clockSize: 84,
  clockWeight: 600,
  scale: 100,
  vPos: 26,
  gearAutoHide: false,
  tourOffered: false,     // the first-open "take a tour?" has been answered
  animations: "auto",     // auto (follow the system) | full | reduced

  tabTitle: "",            // empty = "New Tab"; may use {time} {date} {greeting}
  tabFont: "normal",       // key of TAB_FONTS
  tabAnim: "none",         // none | typewriter | scroll | cursor
  tabSpeed: 5,
  tabIcon: "default",      // default | emoji | image
  tabEmoji: "✨",
  tabIconImg: null,        // data: URL (uploaded) or https URL

  showPlayer: false,
  playerStyle: "card",     // card | compact | album | vinyl | minimal
  playerPos: "page",       // page | tl | tr | bl
  playerFx: "glow",        // none | glow | pulse | beam
  playerColors: "cover",   // cover | colorful | mono | ocean | sunset | custom
  playerC1: "#ff4d6d",     // custom effect colors
  playerC2: "#ffbe0b",
  playerC3: "#3a86ff",
  playerBg: "glass",       // glass | art
  playerArt: true,
  playerProgress: true,
  playerSource: true,
  playerAutoHide: false,
  playerLyrics: false,     // synced lyrics from lrclib.net
  vizOn: false,
  vizBg: "off",            // the background reacts too: off | pulse | glow | hue
  vizPlace: "bottom",      // player | bottom | top | ring
  vizStyle: "bars",        // bars | mirror | wave | dots
  vizBars: 32,
  vizHeight: 50,
  vizOpacity: 80,
  vizThick: 55,            // bar width, % of the space each bar gets
  vizCenter: "screen",     // ring: screen | clock | player
  vizRingSize: 27,         // ring radius, % of the shorter screen side
  vizSpin: 0,              // ring rotation, -10..10

  zen: false,
  keysOn: true,
  keymap: {},              // your own keys: { action: key }, "" = off; missing = the default            // keyboard shortcuts

  showCalendar: false,
  calWeekStart: "mon",     // mon | sun
  calWeekNums: false,
  showWorldclock: false,
  worldClocks: [
    { tz: "America/New_York", label: "New York" },
    { tz: "Europe/London", label: "London" },
    { tz: "Asia/Tokyo", label: "Tokyo" },
  ],
  showTimer: false,
  timerMode: "pomodoro",   // timer | pomodoro | countdown
  timerMinutes: 10,
  pomoFocus: 25,
  pomoBreak: 5,
  pomoLong: 15,            // after every 4th focus
  countdownTo: "",         // datetime-local value
  countdownLabel: "",
  timerSound: true,
  timerRun: { endAt: null, left: null, phase: "focus", done: 0 },
  showRecent: false,
  recentCount: 5,

  profiles: [],            // [{ id, name, at, settings }]
  showClock: true,
  showDate: true,
  clockSeconds: false,
  clockFormat: "24",       // 24 | 12 (with AM/PM) | 12plain
  clockStyle: "digital",   // digital | analog
  dialSize: 200,
  dialNumbers: "quarters", // none | quarters | all | roman
  dialTicks: "minutes",    // none | hours | minutes
  dialFace: true,
  dialSweep: true,
  dialDigital: false,      // small digital time under the dial
  dialAccent: "#ff9f0a",   // second hand
  showGreeting: true,
  userName: "",
  showWeather: false,
  weatherLoc: null,       // { name, lat, lon }
  weatherUnit: "c",
  weatherForecast: true,
  showSearch: true,
  engine: "https://duckduckgo.com/?q=",
  searchPlaceholder: "",  // empty = "Search with <engine>"
  searchNewTab: false,
  searchFocus: true,
  searchStyle: "glass",   // glass | outline | minimal
  searchShape: "pill",    // pill | rounded | square
  searchHeight: 58,
  searchWidth: 100,       // % of the page column
  searchIcon: true,
  searchBeam: false,
  beamColors: "colorful",  // colorful | mono | ocean | sunset
  beamStrength: 70,
  beamSpeed: 5,
  beamShow: "always",      // always | focus | hover
  beamCount: "1",          // "1" | "2"
  beamDir: "cw",           // cw | reverse
  beamLength: 28,          // % of a lap
  beamWidth: 1.5,          // px
  beamGlow: 10,            // px of blur, 0 = no halo
  beamC1: "#ff4d6d",       // custom colors: tail, middle, head
  beamC2: "#ffbe0b",
  beamC3: "#3a86ff",
  searchSuggest: false,    // ask the search engine for suggestions as you type
  showShortcuts: true,
  showLabels: true,
  shortcutAlign: "center", // start | center | end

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

// Font stacks use fonts people already have installed, so nothing is downloaded.
const SYSTEM_STACK = '-apple-system, BlinkMacSystemFont, "Segoe UI Variable Text", "Segoe UI", Inter, Roboto, sans-serif';
const FONTS = {
  system:    ["System", SYSTEM_STACK],
  display:   ["Display", '"SF Pro Display", "Segoe UI Variable Display", "Segoe UI", "Helvetica Neue", Inter, sans-serif'],
  rounded:   ["Rounded", 'ui-rounded, "SF Pro Rounded", Nunito, Quicksand, "Varela Round", sans-serif'],
  geometric: ["Geometric", 'Futura, "Century Gothic", "Avenir Next", Avenir, Montserrat, "Trebuchet MS", sans-serif'],
  humanist:  ["Humanist", 'Optima, Candara, Seravek, "Gill Sans", "Gill Sans MT", Calibri, sans-serif'],
  condensed: ["Condensed", '"Bahnschrift SemiCondensed", "Arial Narrow", "Roboto Condensed", "Helvetica Neue", sans-serif'],
  serif:     ["Serif", '"New York", ui-serif, Georgia, "Times New Roman", serif'],
  elegant:   ["Elegant", 'Didot, "Bodoni 72", "Bodoni MT", "Playfair Display", Constantia, "Times New Roman", serif'],
  slab:      ["Slab", 'Rockwell, "Roboto Slab", "Courier New", Georgia, serif'],
  mono:      ["Mono", 'ui-monospace, "SF Mono", "JetBrains Mono", "Cascadia Code", Menlo, Consolas, monospace'],
  hand:      ["Handwritten", '"Segoe Print", "Bradley Hand", "Ink Free", "Comic Sans MS", cursive'],
  custom:    ["Custom…", null],
};

let S = structuredClone(DEFAULTS);

// Other scripts plug in here: things to run when the layout is applied or the
// panel is synced, and permission questions to ask before a setting turns on.
const onLayout = [], onSync = [], onBackground = [], onSave = [];
const GATES = {};   // settings key -> async () => true if allowed

/* ---------------- storage ---------------- */
async function load() {
  const data = await store.get("settings");
  const saved = data.settings || {};
  S = { ...structuredClone(DEFAULTS), ...saved };
  if (!("clockFormat" in saved) && saved.clock24 === false) S.clockFormat = "12";   // the old 24-hour switch
}
let saveTimer;
let lastWritten = "";   // what this tab saved last, so its own echo from storage.onChanged is ignored
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { for (const fn of onSave) fn(); lastWritten = JSON.stringify(S); store.set({ settings: S }); }, 150);
}

/* ---------------- apply ---------------- */
const root = document.documentElement;
function hexToRgb(h) {
  const n = parseInt(h.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

// Lay a copy of the current background over the new one and fade it out.
// Skipped while a slider or the color wheel is being dragged (changes < 400ms apart).
let lastBgChange = 0;
function crossfadeBackground(bg) {
  const now = Date.now(), quiet = now - lastBgChange > 400;
  lastBgChange = now;
  if (!quiet || calm()) return;
  if (["video", "live"].includes(root.dataset.bg) || ["video", "live"].includes(S.bgType)) return;   // those fade in on their own
  if (getComputedStyle(bg).display === "none") return;
  const old = bg.cloneNode(false);
  old.removeAttribute("id");
  old.className = "bg-old" + (bg.classList.contains("animate") ? " animate" : "");
  old.style.backgroundPosition = getComputedStyle(bg).backgroundPosition;
  old.addEventListener("animationend", () => old.remove());
  bg.after(old);
}

const BG_KEYS = ["bgType", "bgColor", "gradA", "gradB", "gradAngle", "gradAnimate", "image", "bgBlur", "bgDim",
  "video", "videoSpeed", "liveScene", "liveBase", "liveA", "liveB", "liveC"];
let appliedBg = "";
function applyBackground() {
  const bg = $("#bg");
  // nothing to do when the background did not change (e.g. a timer press synced from another tab)
  const sig = JSON.stringify(BG_KEYS.map(k => S[k]));
  if (sig === appliedBg) return;
  appliedBg = sig;
  crossfadeBackground(bg);
  if (!["color", "gradient", "image", "video", "live"].includes(S.bgType)) S.bgType = "gradient";  // e.g. the old see-through mode
  root.dataset.bg = S.bgType;
  bg.classList.remove("animate");
  bg.style.backgroundImage = "";
  bg.style.backgroundColor = "";
  if (S.bgType === "color") {
    bg.style.backgroundColor = S.bgColor;
  } else if (S.bgType === "gradient") {
    bg.style.backgroundImage = `linear-gradient(${S.gradAngle}deg, ${S.gradA}, ${S.gradB})`;
    if (S.gradAnimate) bg.classList.add("animate");
  } else if (S.bgType === "image") {
    const img = S.imageHistory.find(i => i.id === S.image);
    bg.style.backgroundColor = S.bgColor;
    // (a photo in IndexedDB, or a link: drawn once it's decoded, the last tab's stand-in until then)
    if (img) mediaUrl(img.src).then(u => showBgPhoto(img.id, u)).catch(() => root.style.removeProperty("--boot-img"));
  } else if (S.bgType === "video") {
    bg.style.backgroundColor = "#000";   // behind the video while it loads
  } else if (S.bgType === "live") {
    bg.style.backgroundColor = S.liveBase;
  }
  bg.style.filter = S.bgBlur ? `blur(${S.bgBlur}px)` : "";
  $("#bg-dim").style.opacity = S.bgDim / 100;
  dropBoot(!(S.bgType === "image" && S.imageHistory.some(i => i.id === S.image)));
  for (const fn of onBackground) fn();
}

/* ---------------- quick start ----------------
   boot.js draws the last tab's background, title and icon from a small copy in localStorage before
   anything else runs (reading the settings takes a moment). Keep that copy current, and take its
   stand-ins away once the real ones are drawn. */
const BOOT_KEY = "lumen-boot";
let bootThumb = null;   // { id, url }: a tiny copy of the background photo, for the next tab to show at once
try {
  const prev = JSON.parse(localStorage.getItem(BOOT_KEY));
  if (prev?.thumbId) bootThumb = { id: prev.thumbId, url: prev.img };
} catch {}
function dropBoot(withImage) {
  for (const v of ["--boot-color", "--boot-blur", "--boot-dim", ...(withImage ? ["--boot-img"] : [])]) root.style.removeProperty(v);
}
let bootTimer;
function writeBoot() {
  clearTimeout(bootTimer);
  bootTimer = setTimeout(() => {
    const t = S.bgType, b = { title: tabTitleChars().join(""), icon: faviconHref(), dim: String(S.bgDim / 100) };
    if (S.bgBlur) b.blur = `blur(${S.bgBlur}px)`;
    b.color = t === "video" ? "#000" : t === "live" ? S.liveBase : S.bgColor;
    if (t === "gradient") b.img = `linear-gradient(${S.gradAngle}deg, ${S.gradA}, ${S.gradB})`;
    else if (t === "image") {
      const img = S.imageHistory.find(i => i.id === S.image);
      if (img && /^https?:/i.test(img.src)) b.img = `url("${img.src.replace(/"/g, "%22")}")`;   // (the browser has it cached)
      else if (img && bootThumb?.id === img.id) { b.img = bootThumb.url; b.thumbId = img.id; }
    }
    try { localStorage.setItem(BOOT_KEY, JSON.stringify(b)); } catch {}
  }, 300);
}
onSave.push(writeBoot);
// the photo is ready: draw it (decoded first, so it appears in one go), drop the stand-in, and keep
// a tiny copy for the next new tab
function showBgPhoto(id, u) {
  const im = new Image();
  im.src = u;
  im.decode().catch(() => {}).then(() => {
    if (S.bgType !== "image" || S.image !== id) return;
    $("#bg").style.backgroundImage = `url("${u.replace(/"/g, "%22")}")`;
    root.style.removeProperty("--boot-img");
    if (bootThumb?.id === id || !im.naturalWidth) return;
    try {
      const c = document.createElement("canvas"), k = 48 / Math.max(im.naturalWidth, im.naturalHeight);
      c.width = Math.max(1, Math.round(im.naturalWidth * k));
      c.height = Math.max(1, Math.round(im.naturalHeight * k));
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      bootThumb = { id, url: `url("${c.toDataURL("image/jpeg", .7)}")` };
      writeBoot();
    } catch { /* another site's picture can't be copied: the next tab waits for it instead */ }
  });
}

// [setting, elements] that carry a surface; the settings button just follows the main one
const SURF_TARGETS = [
  ["surfClock", "#clock-card, #greeting-card"], ["surfWeather", "#weather"], ["surfSearch", "#search-wrap"],
  ["surfPlayer", "#player-wrap"], ["surfShortcuts", "#shortcuts"],
  [null, "#open-settings, #calendar, #worldclock, #timer, #recent, #bookmarks, #folder-pop, #suggest"],
];
const SURFACES = { glass: "Liquid glass", frosted: "Matte", solid: "Solid", outline: "Outline", none: "None" };
for (const sel of $$(".surf-pick")) {
  sel.add(new Option("Same as above", ""));
  for (const [v, label] of Object.entries(SURFACES)) sel.add(new Option(label, v));
}

const RADII = [
  ["radiusClock", "#clock-card, #greeting-card"], ["radiusWeather", "#weather"],
  ["radiusPlayer", "#player-wrap"], ["radiusShortcuts", "#shortcuts"],
];
function applyGlass() {
  root.style.setProperty("--glass-blur", S.glassBlur + "px");
  root.style.setProperty("--glass-alpha", S.glassAlpha / 100);
  root.style.setProperty("--glass-sat", S.glassSat + "%");
  root.style.setProperty("--glass-shine", S.glassShine / 100);
  root.style.setProperty("--radius", S.glassRadius + "px");
  // separate radii: each widget gets its own --radius (its insides follow it)
  for (const [key, sel] of RADII) {
    for (const el of $$(sel)) S.radiusSplit ? el.style.setProperty("--radius", S[key] + "px") : el.style.removeProperty("--radius");
  }
  if (S.radiusSplit) $("#search").style.setProperty("--search-r", S.radiusSearch + "px");
  else $("#search").style.removeProperty("--search-r");
  root.style.setProperty("--tint", hexToRgb(S.glassTint));
  root.dataset.text = S.textTheme;
  root.dataset.surface = S.surface;
  for (const [key, sel] of SURF_TARGETS) {
    const v = (key && S[key]) || S.surface;
    for (const el of $$(sel)) el.dataset.surf = v;
  }
  root.style.setProperty("--solid-a", S.surfaceAlpha / 100);
  root.style.setProperty("--edge-w", S.edgeWidth + "px");
  root.style.setProperty("--edge", `rgb(${hexToRgb(S.edgeColor)} / ${S.edgeAlpha / 100})`);
  root.style.setProperty("--shadow-k", S.shadow / 50);
}

function fontStack(key) {
  if (key === "custom") {
    const name = S.customFont.replace(/["'\\;{}<>]/g, "").trim();
    return name ? `"${name}", ${SYSTEM_STACK}` : SYSTEM_STACK;
  }
  return (FONTS[key] || FONTS.system)[1];
}

// Reduced motion: picked in General → Animations, or (on Auto) asked for by the system.
const systemReduce = matchMedia("(prefers-reduced-motion: reduce)");
const lessMotion = () => S.animations === "reduced" || (S.animations !== "full" && systemReduce.matches);
// Some motion only makes sense once the page is up, and never with reduced motion.
const calm = () => !("ready" in root.dataset) || lessMotion();

// Move elements, then glide each one from where it was to where it ended up.
function flipMove(els, change, scale = 1) {
  const before = calm() ? null : els.map(e => e.getBoundingClientRect());
  change();
  if (!before) return;
  els.forEach((e, i) => {
    const a = before[i], b = e.getBoundingClientRect();
    const dx = (a.left - b.left) / scale, dy = (a.top - b.top) / scale;
    if (!a.width || !b.width || (Math.abs(dx) < 1 && Math.abs(dy) < 1)) return;
    e.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }],
              { duration: 550, easing: "cubic-bezier(.2, .8, .2, 1)" });
  });
}

/* ---------------- widget order ---------------- */
const ORDER_NAMES = {
  clock: "Clock & greeting", weather: "Weather", search: "Search bar", player: "Media player", shortcuts: "Shortcuts",
  calendar: "Calendar", worldclock: "World clocks", timer: "Timer", recent: "Recently closed", bookmarks: "Bookmarks",
};
function normOrder(o) {
  const keys = Object.keys(ORDER_NAMES);
  const out = (Array.isArray(o) ? o : []).filter((k, i, a) => keys.includes(k) && a.indexOf(k) === i);
  for (const k of keys) if (!out.includes(k)) out.push(k);
  return out;
}
const widgetsFor = name => $$(name === "clock" ? '[data-widget="clock"], [data-widget="greeting"]' : `[data-widget="${name}"]`);

let renderedOrder = "";
function applyOrder() {
  S.order = normOrder(S.order);
  if (S.order.join() === renderedOrder) return;
  renderedOrder = S.order.join();
  flipMove($$("#stage > .widget"), () => {
    S.order.forEach((name, i) => widgetsFor(name).forEach(el => {
      el.style.order = i;
      el.style.setProperty("--rank", i);   // entrance stagger follows the order too
    }));
  }, pageScale());
}

function moveOrder(from, to) {
  if (to < 0 || to >= S.order.length || from === to) return;
  const [k] = S.order.splice(from, 1);
  S.order.splice(to, 0, k);
  save(); applyOrder(); renderOrderList();
}

const orderList = $("#order-list");
function renderOrderList() {
  const shown = {
    clock: S.showClock || S.showGreeting, weather: S.showWeather, search: S.showSearch,
    player: S.showPlayer, shortcuts: S.showShortcuts, calendar: S.showCalendar, worldclock: S.showWorldclock,
    timer: S.showTimer, recent: S.showRecent, bookmarks: S.showBookmarks,
  };
  const items = S.order.map((k, i) => {
    let li = orderList.querySelector(`li[data-k="${k}"]`);
    if (!li) {
      li = document.createElement("li");
      li.dataset.k = k;
      li.draggable = true;
      li.innerHTML = '<svg class="grip" viewBox="0 0 10 16" aria-hidden="true"><circle cx="3" cy="3" r="1.3"/><circle cx="7" cy="3" r="1.3"/><circle cx="3" cy="8" r="1.3"/><circle cx="7" cy="8" r="1.3"/><circle cx="3" cy="13" r="1.3"/><circle cx="7" cy="13" r="1.3"/></svg>'
        + '<span class="name"></span><small></small>'
        + '<button type="button" data-d="-1" aria-label="Move up">↑</button>'
        + '<button type="button" data-d="1" aria-label="Move down">↓</button>';
      li.querySelector(".name").textContent = ORDER_NAMES[k];
    }
    li.querySelector("small").textContent = shown[k] ? "" : "Hidden";
    li.classList.toggle("off", !shown[k]);
    li.querySelector('[data-d="-1"]').disabled = i === 0;
    li.querySelector('[data-d="1"]').disabled = i === S.order.length - 1;
    return li;
  });
  const settled = items.every((li, i) => orderList.children[i] === li);
  if (!settled) flipMove(items.filter(li => li.isConnected), () => orderList.append(...items));
  orderList.classList.toggle("unused", S.layout === "corners");
  $("#order-hint").textContent = {
    corners: "The Corners layout places widgets itself, so this order isn't used there.",
    dock:    "Top to bottom. Shortcuts stay in the dock.",
    orbit:   "Top to bottom in the middle. Shortcuts circle around it.",
    split:   "Top to bottom within each side: clock and weather on the left, the rest on the right.",
  }[S.layout] || "Top to bottom. Widgets next to each other share a row when there's room.";
}
orderList.addEventListener("click", e => {
  const b = e.target.closest("button[data-d]"); if (!b) return;
  const i = S.order.indexOf(b.closest("li").dataset.k);
  moveOrder(i, i + Number(b.dataset.d));
});
let orderDrag = null;
orderList.addEventListener("dragstart", e => {
  const li = e.target.closest("li"); if (!li) return;
  orderDrag = li.dataset.k; li.classList.add("dragging");
  e.dataTransfer.effectAllowed = "move";
});
orderList.addEventListener("dragover", e => {
  if (!orderDrag) return;
  e.preventDefault();
  const li = e.target.closest("li");
  if (!li || li.dataset.k === orderDrag || li.getAnimations().length) return;
  moveOrder(S.order.indexOf(orderDrag), S.order.indexOf(li.dataset.k));   // live, so you see where it lands
});
orderList.addEventListener("drop", e => e.preventDefault());
orderList.addEventListener("dragend", () => {
  orderDrag = null;
  $$("li", orderList).forEach(li => li.classList.remove("dragging"));
});

/* ---------------- arrange mode ---------------- */
// Each widget can be nudged anywhere with an offset on top of the layout, so it
// still follows the layout (and the order) and moving it back is just 0, 0.
const DRAG_TARGETS = {   // widget -> the visible part you grab
  clock: "#clock-card, #greeting-card", weather: "#weather", search: "#search",
  player: "#player", shortcuts: "#shortcuts",
  calendar: "#calendar", worldclock: "#worldclock", timer: "#timer", recent: "#recent", bookmarks: "#bookmarks",
};
/* ---------------- widget sizes ----------------
   Each widget can be scaled on its own (Layout → Widget sizes, or its corner in Arrange mode).
   The scale is visual only, so nothing else moves. In the ready-made arrangements it stops before it would
   cover another widget; on the free Custom canvas widgets may overlap. */
const sizeOf = name => (S.sizes?.[name] || 100) / 100;
function setSize(name, ws) {
  for (const el of $$(DRAG_TARGETS[name])) el.style.setProperty("--ws", ws);
}
function applySizes() {
  for (const name of Object.keys(DRAG_TARGETS)) setSize(name, sizeOf(name));
}
// what you actually see of a widget: the shortcut tiles rather than their (wide) row
function visualRect(name, el) {
  if (name === "shortcuts" && S.layout !== "custom") {   // (on the canvas the row is exactly as wide as its tiles)
    const tiles = $$("#shortcuts > .sc").map(t => t.getBoundingClientRect()).filter(r => r.width);
    if (tiles.length) return {
      left: Math.min(...tiles.map(r => r.left)), top: Math.min(...tiles.map(r => r.top)),
      right: Math.max(...tiles.map(r => r.right)), bottom: Math.max(...tiles.map(r => r.bottom)),
    };
  }
  const r = el.getBoundingClientRect();
  return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
}
// Everything needed to test sizes for one widget without touching the page: its box, the point it
// grows from, and every other widget's box.
function sizeProbe(name) {
  const el = $$(DRAG_TARGETS[name]).find(e => e.getBoundingClientRect().width);
  if (!el) return null;
  const r = el.getBoundingClientRect(), now = sizeOf(name);
  const origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };   // transform-origin: center
  return { name, el, now, origin, box: visualRect(name, el), others: otherRects(name) };
}
function otherRects(name) {
  const others = [];
  for (const [n, sel] of Object.entries(DRAG_TARGETS)) {
    if (n === name || (n === "shortcuts" && S.layout === "orbit")) continue;
    for (const o of $$(sel)) if (o.getBoundingClientRect().width && !o.closest(".hidden")) others.push(visualRect(n, o));
  }
  if (S.layout === "orbit" && name !== "shortcuts") {   // the orbit's tiles count one by one
    for (const t of $$("#shortcuts > .sc")) others.push(visualRect(null, t));
  }
  return others;
}
const GAP = 6, SNAP_GAP = 24;   // touching distance; the gap that smart guides line widgets up at
function overlapsAt(p, ws) {
  const k = ws / p.now, o = p.origin, b = p.box;
  const L = o.x + (b.left - o.x) * k, R = o.x + (b.right - o.x) * k, T = o.y + (b.top - o.y) * k, B = o.y + (b.bottom - o.y) * k;
  return p.others.some(q => L < q.right + GAP && q.left - GAP < R && T < q.bottom + GAP && q.top - GAP < B);
}
// the size closest to the one you asked for that covers nothing (shrinking is always allowed)
function fitSize(p, want) {
  want = Math.min(3, Math.max(.3, want));
  if (want <= p.now || !overlapsAt(p, want)) return want;
  if (overlapsAt(p, p.now)) return p.now;   // already touching: it may only shrink
  let lo = p.now, hi = want;
  for (let i = 0; i < 18; i++) { const mid = (lo + hi) / 2; overlapsAt(p, mid) ? hi = mid : lo = mid; }
  return lo;
}
function blockedFlash(el) {
  el.classList.remove("size-blocked");
  void el.offsetWidth;
  el.classList.add("size-blocked");
}

function applyOffsets() {
  for (const name of Object.keys(DRAG_TARGETS)) {
    const [x, y] = S.layout === "custom" ? [0, 0] : S.offsets?.[name] || [0, 0];
    for (const el of widgetsFor(name)) {
      el.style.setProperty("--dx", x + "px");
      el.style.setProperty("--dy", y + "px");
    }
  }
}
function settle(els) {   // glide to the new spot instead of jumping
  if (calm()) return;
  els.forEach(el => el.classList.add("settling"));
  setTimeout(() => els.forEach(el => el.classList.remove("settling")), 520);
}
const RESIZE_CORNERS = ["ne", "sw"];   // top right and bottom left; the top left corner has the ⊖ badge
function setArranging(on) {
  if (on) togglePanel(false);
  if (on) root.dataset.arranging = ""; else delete root.dataset.arranging;
  $("#arrange-bar").hidden = !on;
  for (const sel of Object.values(DRAG_TARGETS)) $$(sel).forEach(el => {
    el.classList.toggle("drag-target", on);
    el.querySelectorAll(":scope > :is(.rs-handle, .rm-badge)").forEach(h => h.remove());
    if (on) el.insertAdjacentHTML("beforeend",
      RESIZE_CORNERS.map(d => `<span class="rs-handle" data-dir="${d}" title="Drag any way to resize · Shift keeps the shape · double-click to reset" aria-hidden="true"></span>`).join("") +
      '<button type="button" class="rm-badge" title="Remove from the page" aria-label="Remove"></button>');
  });
  if (!on) closeGallery();
  else placeArrangeBar(otherRects(null));   // out of the way of widgets at the top
}

/* ---------------- undo / redo for arranging ----------------
   Ctrl+Z (⌘Z) takes back the last move, resize, nudge, size or removal; Ctrl+Shift+Z or Ctrl+Y redoes it.
   Each step keeps where everything was before it: the arrangement, spots, offsets, sizes and boxes. */
const arrangeState = () => structuredClone({ layout: S.layout, canvas: S.canvas, canvasView: S.canvasView, offsets: S.offsets, sizes: S.sizes, boxes: S.boxes });
const arrangePast = [], arrangeFuture = [];
let lastStep = null;
// before: the state from before the change (taken now if left out). Steps of one group close together
// (a slider being dragged, arrow-key nudges) count as one, so a single Ctrl+Z takes back the whole lot.
function rememberArrange(label, before = arrangeState(), group = null) {
  const now = Date.now();
  if (group && lastStep?.group === group && now - lastStep.at < 1200 && arrangePast.at(-1) === lastStep.entry) { lastStep.at = now; return; }
  const entry = { label, state: before };
  arrangePast.push(entry);
  if (arrangePast.length > 80) arrangePast.shift();
  arrangeFuture.length = 0;
  lastStep = { group, at: now, entry };
}
// a step that has its own way back (taking a widget off the page asks for permissions on the way back)
function rememberAction(label, undo) {
  const entry = { label, undo, done: false };
  arrangePast.push(entry);
  arrangeFuture.length = 0;
  lastStep = null;
  return entry;
}
function restoreArrange(st) {
  Object.assign(S, structuredClone(st));
  save(); applyLayout(); renderSizeList(); syncSegments();
}
async function undoArrange() {
  const entry = arrangePast.pop();
  lastStep = null;
  if (!entry) return showToast("Nothing to undo");
  if (entry.undo) {   // (if its toast's Undo already ran, go on to the step before it)
    if (entry.done) return undoArrange();
    entry.done = true;
    await entry.undo();
    return showToast(`Undone: ${entry.label}`);
  }
  arrangeFuture.push({ label: entry.label, state: arrangeState() });
  restoreArrange(entry.state);
  showToast(`Undone: ${entry.label}`, "Redo", redoArrange);
}
function redoArrange() {
  const entry = arrangeFuture.pop();
  lastStep = null;
  if (!entry) return showToast("Nothing to redo");
  arrangePast.push({ label: entry.label, state: arrangeState() });
  restoreArrange(entry.state);
  showToast(`Redone: ${entry.label}`, "Undo", undoArrange);
}
document.addEventListener("keydown", e => {
  if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
  const k = e.key.toLowerCase(), redo = (k === "z" && e.shiftKey) || (k === "y" && !e.shiftKey);
  if (k !== "z" && k !== "y") return;
  // text you're typing keeps the browser's own undo
  if (e.target.closest?.('textarea, [contenteditable], input:not([type="range"], [type="checkbox"], [type="color"], [type="button"])')) return;
  if (redo ? !arrangeFuture.length : !arrangePast.length) return;
  e.preventDefault();
  redo ? redoArrange() : undoArrange();
});

/* ---------------- free size ----------------
   Each widget's box can be stretched on its own: width and height, in CSS px.
   (Zoom, from Shift + corner or Layout → Widget sizes, makes the contents bigger too.) */
function setBox(name, w, h) {
  for (const el of $$(DRAG_TARGETS[name])) {
    el.style.width = el.style.maxWidth = w ? w + "px" : "";
    el.style.minWidth = w ? "0" : "";
    el.style.minHeight = h ? h + "px" : "";
    el.classList.toggle("boxed", !!h);   // taller than it needs: keep the contents in the middle
  }
}
function applyBoxes() {
  // stretched boxes belong to the Custom canvas; the ready-made arrangements size things themselves
  for (const name of Object.keys(DRAG_TARGETS)) { const [w, h] = S.layout === "custom" && S.boxes?.[name] || []; setBox(name, w, h); }
}
// how far a widget's right (or bottom) edge moves on screen for each CSS px of size: zoom, scale and
// centring all change it, so try it and see
function edgeRate(el, axis) {
  const cs = getComputedStyle(el), r0 = el.getBoundingClientRect();
  const keep = [el.style.width, el.style.maxWidth, el.style.minHeight];
  const base = parseFloat(axis === "x" ? cs.width : cs.height);
  if (axis === "x") el.style.width = el.style.maxWidth = base + 40 + "px"; else el.style.minHeight = base + 40 + "px";
  const r1 = el.getBoundingClientRect();
  [el.style.width, el.style.maxWidth, el.style.minHeight] = keep;
  return axis === "x" ? { base, edge: r0.right, rate: (r1.right - r0.right) / 40 } : { base, edge: r0.bottom, rate: (r1.bottom - r0.bottom) / 40 };
}

/* Two handles (top right, bottom left), any shape. Drag a corner:
   - sideways: wider (or narrower), the contents stay their size
   - down: taller
   - outwards both ways: the whole widget, contents too, grows
   - smaller than the contents need, either way: the contents shrink to fit
   Growing, the contents zoom by the smaller of the two stretches and the box takes the rest.
   Shift keeps the proportions, Alt turns the guides off for this drag. */
let sizing = null;

/* What a press in Arrange mode is aimed at, worked out from where things are on screen rather than from
   which element happens to be on top, so nothing invisible (a wide row, a stretched box, anything else)
   can get in the way. Widgets are tried front to back, each with its handles and ⊖ badge first (they
   reach a little past the corner). A press brings a widget to the front, so its handles are free after. */
const ARRANGE_UI = "#arrange-bar, #gallery, #toast, #keys-help, #folder-pop, .panel, #open-settings";
const hitMemo = new WeakMap();
function arrangeTargets() {   // visible widgets, the one on top first
  const out = [];
  for (const [name, sel] of Object.entries(DRAG_TARGETS)) {
    if (name === "shortcuts" && S.layout === "orbit") continue;   // (the orbit's circle stays put)
    for (const el of $$(sel)) {
      if (!el.classList.contains("drag-target") || el.closest(".hidden")) continue;
      const r = el.getBoundingClientRect();
      if (r.width && r.height) out.push({ name, el });
    }
  }
  const z = S.layout === "custom" ? S.canvasZ || [] : [];
  return out.sort((a, b) => (z.indexOf(b.name) - z.indexOf(a.name)) ||
    (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : -1));
}
function arrangeHitAt(x, y) {
  const inside = r => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  for (const { name, el } of arrangeTargets()) {   // front to back: a widget's handles and badge, then the widget
    for (const c of el.querySelectorAll(":scope > :is(.rs-handle, .rm-badge)")) {   // round: a circle, a touch bigger than drawn
      const r = c.getBoundingClientRect();
      if (r.width && Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2) <= r.width / 2 + 2) return c;
    }
    if (inside(visualRect(name, el))) return el;
  }
  return null;
}
function arrangeHit(e) {
  if (!("arranging" in root.dataset) || e.target.closest?.(ARRANGE_UI)) return null;
  if (!hitMemo.has(e)) hitMemo.set(e, arrangeHitAt(e.clientX, e.clientY));
  return hitMemo.get(e);
}
// pointing at something shows what a press would do; a covered widget comes forward while you point at its handle or badge
let hovered = null, hotControl = null, hoverRaf = 0, hoverAt = null;
function showArrangeHover() {
  hoverRaf = 0;
  const hit = !hoverAt || drag || sizing || !("arranging" in root.dataset) ? null : arrangeHitAt(...hoverAt);
  const t = hit?.closest(".drag-target") || null, control = hit && hit !== t;
  if (hovered !== t) { hovered?.classList.remove("hov", "hov-lift"); hovered = t; }
  t?.classList.add("hov");
  t?.classList.toggle("hov-lift", !!control);
  if (hotControl !== (control ? hit : null)) { hotControl?.classList.remove("hot"); hotControl = control ? hit : null; hotControl?.classList.add("hot"); }
  root.dataset.arrHit = !hit ? "" : hit.matches(".rm-badge") ? "remove" : hit.matches(".rs-handle") ? "resize" : "move";
}
document.addEventListener("pointermove", e => {
  if (!("arranging" in root.dataset)) return;
  hoverAt = e.target.closest?.(ARRANGE_UI) ? null : [e.clientX, e.clientY];
  hoverRaf ||= requestAnimationFrame(showArrangeHover);
}, true);
document.documentElement.addEventListener("pointerleave", () => { hoverAt = null; hoverRaf ||= requestAnimationFrame(showArrangeHover); });
function sizeState(s, W, H) {   // visual width/height on screen → zoom + box
  const k = pageScale();
  // contents zoom only when both sides go the same way: growing both → the smaller stretch,
  // shrinking both → the gentler shrink; one side alone just reshapes the box
  // and squeezing a side below what the contents need shrinks them to fit
  const fx = W / s.W0, fy = H / s.H0;
  const f = fx >= 1 && fy >= 1 ? Math.min(fx, fy) : Math.min(1, W / s.Wn, H / s.Hn);
  const z = Math.min(3, Math.max(.3, s.z0 * f));
  return { z, w: Math.max(40, Math.round(W / (k * z))), h: Math.max(24, Math.round(H / (k * z))) };
}
function applySizeState(s, W, H) {
  const st = sizeState(s, W, H);
  setSize(s.name, st.z);
  setBox(s.name, st.w, st.h);
  if (s.pin) {   // on the canvas the opposite corner stays put
    const t = canvasTarget(s.name), r = t && visualRect(s.name, t);
    if (r) canvasPin(s.name, s.west ? s.pin[0] - (r.right - r.left) : s.pin[0], s.north ? s.pin[1] - (r.bottom - r.top) : s.pin[1]);
  }
  return st;
}
document.addEventListener("pointerdown", e => {
  const handle = arrangeHit(e)?.closest(".rs-handle");
  if (!handle || e.button !== 0) return;
  endSizing(); endDrag();   // one left over from a release we never saw
  e.preventDefault();
  e.stopImmediatePropagation();   // a resize, not a move
  const target = handle.parentElement;
  const name = Object.keys(DRAG_TARGETS).find(n => target.matches(DRAG_TARGETS[n]));
  const west = handle.dataset.dir.includes("w"), north = handle.dataset.dir.includes("n");   // which edges the pointer moves
  const before = arrangeState();   // for Ctrl+Z
  enterCustom();   // on the free canvas the others stay exactly where they are
  claimCanvas();
  raiseCanvas(name);
  const r = target.getBoundingClientRect(), z0 = sizeOf(name), k = pageScale();
  // how far the right/bottom edge moves per px of width/height: 1 when the left edge stays put, ½ when centred
  const ex = edgeRate(target, "x"), ey = edgeRate(target, "y");
  // the size it takes on its own, with no box: below that the contents have to shrink
  const box = S.boxes?.[name];
  setBox(name, 0, 0);
  const nat = target.getBoundingClientRect();
  if (box) setBox(name, ...box);
  let ax = Math.min(1, Math.max(.4, ex.rate / (k * z0) || 1)), ay = Math.min(1, Math.max(.4, ey.rate / (k * z0) || 1));
  const vr = visualRect(name, target), pin = S.layout === "custom" ? [west ? vr.right : vr.left, north ? vr.bottom : vr.top] : null;
  if (pin) ax = ay = 1;
  sizing = {
    name, el: target, pin, west, north, before, sx: e.clientX, sy: e.clientY, z0, W0: r.width, H0: r.height, Wn: Math.min(r.width, nat.width) || r.width, Hn: Math.min(r.height, nat.height) || r.height,
    X0: west ? r.left : r.right, Y0: north ? r.top : r.bottom, ax, ay,
    lines: snapLines(name),
  };
  try { target.setPointerCapture(e.pointerId); } catch {}   // (the handle itself may have been rebuilt by the switch to Custom)
  target.classList.add("sizing");
}, true);

document.addEventListener("pointermove", e => {
  if (!sizing) return;
  if (!e.buttons) return endSizing();   // let go outside the window: the release never came
  const s = sizing;
  let gx = null, gy = null;
  // where the moving edges go: left or right, top or bottom
  let X = s.X0 + e.clientX - s.sx, Y = s.Y0 + e.clientY - s.sy;
  if (S.arrangeSnap !== e.altKey) {
    [gx, X] = snapAxis(s.lines.xs, [X], X);
    [gy, Y] = snapAxis(s.lines.ys, [Y], Y);
  }
  const grewX = () => (s.west ? s.X0 - X : X - s.X0), grewY = () => (s.north ? s.Y0 - Y : Y - s.Y0);
  let W = Math.max(30, s.W0 + grewX() / s.ax), H = Math.max(20, s.H0 + grewY() / s.ay);
  if (e.shiftKey) {   // same shape as when you started
    const f = Math.max(W / s.W0, H / s.H0);
    W = s.W0 * f; H = s.H0 * f; gx = gy = null;
  }
  applySizeState(s, W, H);
  // nudge once so the corner stays under the pointer, however the layout moved it
  const r = s.el.getBoundingClientRect();
  // (only along the way the pointer went: a reflow nudging the other edge isn't the user's doing)
  if (!e.shiftKey) {
    if (Math.abs(e.clientX - s.sx) > 3) W = Math.max(30, W + (s.west ? r.left - X : X - r.right) / s.ax);
    if (Math.abs(e.clientY - s.sy) > 3) H = Math.max(20, H + (s.north ? r.top - Y : Y - r.bottom) / s.ay);
    applySizeState(s, W, H);
  }
  // (it may grow over other widgets: on the free canvas nothing blocks it, and it stays on top)
  s.state = sizeState(s, W, H);
  showGuides(gx, gy, s.el.getBoundingClientRect());
}, true);

function endSizing() {
  if (!sizing) return;
  const s = sizing;
  sizing = null;
  s.el.classList.remove("sizing");
  showGuides(null, null);
  if (!s.state) return save();   // (just a press: it still came to the top)
  rememberArrange(`resize ${ORDER_NAMES[s.name] || s.name}`, s.before);
  S.sizes = { ...S.sizes, [s.name]: Math.round(s.state.z * 100) };
  if (S.sizes[s.name] === 100) delete S.sizes[s.name];
  S.boxes = { ...S.boxes, [s.name]: [s.state.w, s.state.h] };
  applySizes(); applyBoxes();
  canvasRemember(s.name);   // keep it where it ended up
  save(); renderSizeList(); queueFit(); syncSegments();
}
document.addEventListener("pointerup", endSizing, true);
document.addEventListener("pointercancel", endSizing, true);

document.addEventListener("dblclick", e => {
  const handle = arrangeHit(e)?.closest(".rs-handle");
  if (!handle) return;
  e.stopImmediatePropagation();
  const name = Object.keys(DRAG_TARGETS).find(n => handle.parentElement.matches(DRAG_TARGETS[n]));
  rememberArrange(`reset ${ORDER_NAMES[name] || name} size`);
  S.sizes = { ...S.sizes }; delete S.sizes[name];
  S.boxes = { ...S.boxes }; delete S.boxes[name];
  setSize(name, 1); setBox(name); save(); renderSizeList(); queueFit(); syncSegments();
}, true);

/* ---------------- smooth size changes ----------------
   When a card changes size by itself (the time, a lyric line, a new month, a mode switch),
   it stretches to the new size instead of jumping. */
// (not the search bar: it animates its own width and height, and two animations at once make it twitch)
const SMOOTH_SEL = "#clock-card, #greeting-card, #weather, #calendar, #worldclock, #timer, #recent, #bookmarks, #player, #suggest";
const lastSize = new WeakMap();
let lastWinResize = 0;
addEventListener("resize", () => { lastWinResize = Date.now(); });
const smoothWatch = new ResizeObserver(entries => {
  for (const { target: el } of entries) {
    const cs = getComputedStyle(el), now = [parseFloat(cs.width), parseFloat(cs.height)];
    const was = lastSize.get(el);
    lastSize.set(el, now);
    if ("stretching" in el.dataset) continue;   // our own animation
    if (!was || !was[0] || !was[1] || !now[0] || !now[1] || calm() || "arranging" in root.dataset || sizing
        || Date.now() - lastWinResize < 300 || (Math.abs(was[0] - now[0]) < 2 && Math.abs(was[1] - now[1]) < 2)) continue;
    el.dataset.stretching = "";
    const anim = el.animate([{ width: was[0] + "px", height: was[1] + "px" }, { width: now[0] + "px", height: now[1] + "px" }],
      { duration: 420, easing: "cubic-bezier(.22, .9, .25, 1)" });
    const done = () => { delete el.dataset.stretching; lastSize.set(el, [parseFloat(getComputedStyle(el).width), parseFloat(getComputedStyle(el).height)]); };
    anim.onfinish = done;
    anim.oncancel = done;
  }
});
$$(SMOOTH_SEL).forEach(el => smoothWatch.observe(el));

// Layout → Widget sizes: a slider per shown widget, held back the same way
function renderSizeList() {
  const list = $("#size-list");
  if (!list) return;
  const shown = Object.keys(DRAG_TARGETS).filter(n => $$(DRAG_TARGETS[n]).some(el => !el.closest(".hidden")));
  list.replaceChildren(...shown.map(name => {
    const row = document.createElement("label");
    row.className = "row";
    row.innerHTML = '<span class="lbl"></span><span class="ctl"><input type="range" min="30" max="300" step="5" data-unit="%"><output></output></span>';
    row.querySelector(".lbl").textContent = ORDER_NAMES[name];
    const input = row.querySelector("input");
    input.value = Math.round(sizeOf(name) * 100);
    showOutput(input);
    input.addEventListener("input", () => {
      const p = sizeProbe(name);
      const want = +input.value / 100;
      const ws = p && S.layout !== "custom" ? fitSize(p, want) : want;   // (the free canvas lets widgets overlap)
      if (want > ws + .01) { blockedFlash(p.el); input.value = Math.floor(ws * 20) * 5; }   // snap back to what fits
      const v = +input.value;
      rememberArrange(`${ORDER_NAMES[name]} size`, undefined, "size:" + name);   // one step per slide
      S.sizes = { ...S.sizes, [name]: v };
      if (v === 100) delete S.sizes[name];
      setSize(name, v / 100);
      if (S.layout === "custom") layoutCanvas();   // back on its spot in the same frame, or it twitches
      showOutput(input);
      save(); queueFit();
    });
    return row;
  }));
}
$("#sizes-reset").addEventListener("click", () => { rememberArrange("reset sizes"); S.sizes = {}; S.boxes = {}; applySizes(); applyBoxes(); save(); renderSizeList(); queueFit(); });
onSync.push(renderSizeList);
function resetOffsets(names = Object.keys(DRAG_TARGETS)) {
  settle($$("#stage > .widget"));
  S.offsets = { ...S.offsets };
  names.forEach(n => delete S.offsets[n]);
  applyOffsets(); save();
}

/* Moving: press a widget and drag it anywhere, over other widgets too (it goes on top).
   A press that doesn't move (a click, to pick it for the arrow keys) changes nothing. */
let drag = null;
document.addEventListener("pointerdown", e => {
  if (!("arranging" in root.dataset) || e.button !== 0) return;
  endSizing(); endDrag();   // one left over from a release we never saw: a new press always works
  const target = arrangeHit(e)?.closest(".drag-target");
  if (!target) return;
  const name = Object.keys(DRAG_TARGETS).find(n => target.matches(DRAG_TARGETS[n]));
  if (!name) return;
  drag = { name, target, before: arrangeState(), sx: e.clientX, sy: e.clientY, started: false };   // before: for Ctrl+Z
  if (S.layout === "custom") raiseCanvas(name);   // a press brings it to the front, even without moving it
  try { target.setPointerCapture(e.pointerId); } catch {}
  e.preventDefault();
  getSelection()?.removeAllRanges();   // text picked up before (or by) the press would stay highlighted
});
function startDrag() {
  const d = drag;
  d.started = true;
  enterCustom();   // moving anything by hand makes the arrangement Custom
  claimCanvas();
  raiseCanvas(d.name);
  // (the switch to Custom may have rebuilt or resized it: measure it as it is now, animations done)
  const t = d.target.isConnected && d.target.getBoundingClientRect().width ? d.target : canvasTarget(d.name) || d.target;
  const r = settledMeasure(() => visualRect(d.name, t));
  d.target = t;
  d.box = { left: r.left, top: r.top, width: r.right - r.left, height: r.bottom - r.top };
  d.lines = snapLines(d.name);
  t.classList.add("dragging");
  hoverAt = null; showArrangeHover();
}
// one layout per frame, however fast the pointer reports
function dragFrame() {
  const d = drag;
  if (!d) return;
  d.raf = 0;
  const e = d.ev, b = d.box;
  // where its top left corner goes, kept on the screen (as far in as its spot can go)
  const [mx, sx] = canvasSpan(b.width, innerWidth), [my, sy] = canvasSpan(b.height, innerHeight);
  let x = Math.min(Math.max(mx, b.left + e.clientX - d.sx), mx + sx);
  let y = Math.min(Math.max(my, b.top + e.clientY - d.sy), my + sy);
  // smart guides: line an edge or the middle up with another widget or the screen (Alt flips it)
  let gx = null, gy = null;
  if (S.arrangeSnap !== e.altKey) {
    [gx, x] = snapAxis(d.lines.xs, [x, x + b.width / 2, x + b.width], x);
    [gy, y] = snapAxis(d.lines.ys, [y, y + b.height / 2, y + b.height], y);
  }
  x = Math.round(x); y = Math.round(y);
  showGuides(gx, gy, { left: x, top: y, right: x + b.width, bottom: y + b.height });
  d.now = canvasFrac(x, y, b.width, b.height);
  S.canvas = { ...S.canvas, [d.name]: d.now };
  layoutCanvas();
}
document.addEventListener("pointermove", e => {
  const d = drag;
  if (!d) return;
  if (!e.buttons) return endDrag();   // let go outside the window: the release never came
  if (!d.started) {
    if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4) return;
    startDrag();
  }
  d.ev = e;
  d.raf ||= requestAnimationFrame(dragFrame);
});
// Lines a dragged widget can line up with: every other widget's edges and middles, and the screen's middle.
function snapLines(exclude) {
  // the screen's middle, and a comfortable margin in from each edge
  const M = CANVAS_MARGIN;
  const xs = [innerWidth / 2, M, innerWidth - M].map(v => ({ v, screen: true }));
  const ys = [innerHeight / 2, M, innerHeight - M].map(v => ({ v, screen: true }));
  for (const [name, sel] of Object.entries(DRAG_TARGETS)) {
    if (name === exclude) continue;
    for (const el of $$(sel)) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      for (const v of [r.left, r.left + r.width / 2, r.right]) xs.push({ v, from: r.top, to: r.bottom });
      for (const v of [r.top, r.top + r.height / 2, r.bottom]) ys.push({ v, from: r.left, to: r.right });
      // beside it, a tidy gap away (flush would count as touching)
      for (const v of [r.left - SNAP_GAP, r.right + SNAP_GAP]) xs.push({ v, from: r.top, to: r.bottom, gap: true });
      for (const v of [r.top - SNAP_GAP, r.bottom + SNAP_GAP]) ys.push({ v, from: r.left, to: r.right, gap: true });
    }
  }
  return { xs, ys };
}
// the closest line within reach of any of the widget's three edges/middle, and the offset that sits on it
function snapAxis(lines, mine, offset) {
  let best = null, gap = 7;
  for (const line of lines) {
    for (const [i, m] of mine.entries()) {
      if (line.gap && mine.length === 3 && i === 1) continue;   // a gap line is for an edge, not the middle
      const d = line.v - m;
      if (Math.abs(d) < Math.abs(gap)) { gap = d; best = line; }
    }
  }
  return best ? [best, offset + gap] : [null, offset];
}
function showGuides(gx, gy, box) {
  const v = $("#guide-v"), h = $("#guide-h");
  v.classList.toggle("on", !!gx);
  h.classList.toggle("on", !!gy);
  if (gx) {   // from the top of whichever is higher to the bottom of whichever is lower
    const from = gx.screen ? 0 : Math.min(gx.from, box.top) - 14, to = gx.screen ? innerHeight : Math.max(gx.to, box.bottom) + 14;
    Object.assign(v.style, { left: gx.v + "px", top: from + "px", height: to - from + "px" });
    v.classList.toggle("screen", !!gx.screen);
  }
  if (gy) {
    const from = gy.screen ? 0 : Math.min(gy.from, box.left) - 14, to = gy.screen ? innerWidth : Math.max(gy.to, box.right) + 14;
    Object.assign(h.style, { top: gy.v + "px", left: from + "px", width: to - from + "px" });
    h.classList.toggle("screen", !!gy.screen);
  }
}
function endDrag() {
  const d = drag;
  if (!d) return;
  if (d.raf) { cancelAnimationFrame(d.raf); dragFrame(); }   // the last move counts
  drag = null;
  d.target.classList.remove("dragging");
  showGuides(null, null);
  // it stays exactly where you let go, on top of anything under it
  if (d.now) { rememberArrange(`move ${ORDER_NAMES[d.name] || d.name}`, d.before); layoutCanvas(); save(); syncSegments(); }
  else if (S.layout === "custom") save();   // (it may have come to the front)
}
document.addEventListener("pointerup", endDrag);
document.addEventListener("pointercancel", endDrag);
addEventListener("blur", () => { endSizing(); endDrag(); });   // switched away mid-drag
document.addEventListener("dblclick", e => {
  const target = S.layout !== "custom" && arrangeHit(e)?.closest(".drag-target");
  if (!target) return;
  resetOffsets([Object.keys(DRAG_TARGETS).find(n => target.matches(DRAG_TARGETS[n]))]);
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && "arranging" in root.dataset) setArranging(false); });
$("#arrange-start").addEventListener("click", () => setArranging(true));
$("#arrange-done").addEventListener("click", () => setArranging(false));
$("#arrange-reset").addEventListener("click", () => S.layout === "custom" ? resetCanvas() : resetOffsets());
// Reset layout puts the default template back; for a few seconds the button offers to undo it.
const LAYOUT_KEYS = ["layout", "order", "offsets", "canvas", "canvasView", "canvasZ", "sizes", "boxes", "dockPos", "canvasDock", "sidebarSide", "orbitSize", "sidePlace", "vPos", "scale", "shortcutAlign"];
const resetBtn = $("#layout-reset"), resetText = $("#layout-reset-text");
let layoutUndo = null, undoTimer;
function setLayout(values) {
  settle($$("#stage > .widget"));
  for (const k of LAYOUT_KEYS) S[k] = structuredClone(values[k]);
  save(); applyLayout(); syncControls();
}
function showResetButton(undo) {
  resetBtn.classList.toggle("undo", undo);
  resetText.innerHTML = undo ? "Undo reset<small>Put your layout back</small>" : "Reset layout<small>Back to the default</small>";
}
resetBtn.addEventListener("click", () => {
  clearTimeout(undoTimer);
  if (layoutUndo) {
    setLayout(layoutUndo);
    layoutUndo = null;
    showResetButton(false);
    return;
  }
  const current = Object.fromEntries(LAYOUT_KEYS.map(k => [k, structuredClone(S[k])]));
  const same = LAYOUT_KEYS.every(k => JSON.stringify(S[k]) === JSON.stringify(DEFAULTS[k]));
  setLayout(DEFAULTS);
  if (same) return;   // nothing to undo
  layoutUndo = current;
  showResetButton(true);
  undoTimer = setTimeout(() => { layoutUndo = null; showResetButton(false); }, 8000);
});

// shortcuts drawn as one glass bar: the Dock arrangement, or Custom with a dock picked
const isDock = () => S.layout === "dock" || (S.layout === "custom" && S.canvasDock !== "off");
function applyLayout() {
  if (S.layout === "grid") S.layout = "center";   // the Grid arrangement was taken out again
  delete S.gridPos;
  root.dataset.layout = S.layout;
  root.dataset.dock = S.dockPos;
  root.dataset.canvasDock = S.canvasDock;
  root.dataset.scDock = isDock() ? "on" : "off";
  root.dataset.side = S.sidebarSide;
  root.style.setProperty("--orbit-r", S.orbitSize + "vmin");
  root.dataset.labels = S.showLabels ? "on" : "off";
  root.dataset.scAlign = S.shortcutAlign;
  root.dataset.searchStyle = S.searchStyle;
  root.dataset.searchShape = S.searchShape;
  root.dataset.searchIcon = S.searchIcon ? "on" : "off";
  root.dataset.beam = S.searchBeam ? "on" : "off";      // off also stops the animation
  root.dataset.beamColors = S.beamColors;
  root.style.setProperty("--beam-strength", S.beamStrength / 100);
  root.style.setProperty("--beam-dur", (12 / S.beamSpeed).toFixed(2) + "s");
  root.dataset.beamShow = S.beamShow;
  root.dataset.beamDir = S.beamDir;
  root.dataset.beamGlow = S.beamGlow > 0 ? "on" : "off";
  const lap = 100 / Number(S.beamCount);            // each beam gets this share of the loop
  root.style.setProperty("--beam-p", lap + "%");
  root.style.setProperty("--beam-len", Math.min(S.beamLength, lap * .9) + "%");
  root.style.setProperty("--beam-w", S.beamWidth + "px");
  root.style.setProperty("--beam-glow", S.beamGlow + "px");
  root.style.setProperty("--bc1", S.beamC1);
  root.style.setProperty("--bc2", S.beamC2);
  root.style.setProperty("--bc3", S.beamC3);
  root.style.setProperty("--search-h", S.searchHeight + "px");
  root.style.setProperty("--search-w", S.searchWidth + "%");
  const engineName = [...$("#engine").options].find(o => o.value === S.engine)?.text ?? "the web";
  $("#q").placeholder = S.searchPlaceholder.trim() || "Search with " + engineName;
  root.dataset.gear = S.gearAutoHide ? "hover" : "always";
  root.style.setProperty("--font", fontStack(S.font));
  root.style.setProperty("--clock-font", S.clockFont === "same" ? "var(--font)" : fontStack(S.clockFont));
  root.style.setProperty("--clock-size", S.clockSize + "px");
  root.style.setProperty("--clock-weight", S.clockWeight);
  root.style.setProperty("--scale", typeof pageScale === "function" ? pageScale() : S.scale / 100);   // (on the canvas: fitted to this window; canvas.js loads last)
  root.style.setProperty("--fit", typeof canvasFit === "function" ? canvasFit().f : 1);
  root.style.setProperty("--v-pos", S.vPos + "vh");

  const visible = {
    clock: S.showClock, greeting: !S.showClock && S.showGreeting, weather: S.showWeather, search: S.showSearch,
    player: S.showPlayer, shortcuts: S.showShortcuts, calendar: S.showCalendar, worldclock: S.showWorldclock,
    timer: S.showTimer, recent: S.showRecent, bookmarks: S.showBookmarks,
  };
  for (const [name, on] of Object.entries(visible)) {
    $(`[data-widget="${name}"]`).classList.toggle("hidden", S.zen || !on);
  }
  $("#date").hidden = !S.showDate;

  renderShortcuts();   // (does nothing unless the tiles or the dock need redrawing)
  applyOrder();
  applyOffsets();
  applySizes();
  applyBoxes();
  applyClock();
  tick();
  queueWeather();
  applyPlayer();
  for (const fn of onLayout) fn();
  queueFit();
}

/* ---------------- side rails ----------------
   With a lot switched on, the small cards leave the main column and line up beside it,
   so the page fits on one screen instead of scrolling. */
const RAIL_LAYOUTS = ["center", "left", "right", "lock", "bottom"];
const railKind = () => ({ lock: "left", bottom: "center" })[S.layout] || S.layout;
const bottomed = () => ["lock", "bottom"].includes(S.layout);
const SIDE_NAMES = ["weather", "calendar", "worldclock", "timer", "recent", "bookmarks"];
const RAIL_W = 272, RAIL_GAP = 20, EDGE = 28, EDGE_BOTTOM = 84;   // the bottom keeps clear of the ⚙️ button
let fitQueued = false;
function queueFit() {
  if (fitQueued) return;
  fitQueued = true;
  requestAnimationFrame(() => { fitQueued = false; fitSides(); if (typeof layoutCanvas === "function") layoutCanvas(); });   // canvas.js loads last
}
const pageOverflows = () => document.body.scrollHeight > document.body.clientHeight + 1;
function fitSides() {
  const stage = $("#stage");
  const all = SIDE_NAMES.map(n => $(`[data-widget="${n}"]`));
  // start from the normal flow every time, so the choice is the same however we got here
  delete root.dataset.railed;
  stage.style.removeProperty("width");
  stage.style.removeProperty("top");
  for (const el of all) {
    delete el.dataset.rail;
    if (S.layout !== "custom") { el.style.removeProperty("left"); el.style.removeProperty("top"); }   // on the canvas they're placed by layoutCanvas()
  }

  fitBento();
  if (!RAIL_LAYOUTS.includes(S.layout) || S.sidePlace === "below") return liftStage();
  const els = all.filter(el => !el.classList.contains("hidden"))
    .sort((a, b) => S.order.indexOf(a.dataset.widget) - S.order.indexOf(b.dataset.widget));
  if (!els.length || (S.sidePlace === "auto" && !pageOverflows())) return liftStage();

  const W = innerWidth, H = innerHeight, k = S.scale / 100, railW = RAIL_W * k;
  const stageRect = stage.getBoundingClientRect();
  let stageW = stageRect.width;
  const xs = [];   // the left edge of each column, in screen px
  if (railKind() === "center") {
    let gap = (W - stageW) / 2;
    if (gap < railW + 2 * EDGE) {   // squeeze the middle a little to make room
      stageW = W - 2 * (railW + 2 * EDGE);
      if (stageW < 460) return liftStage();
      stage.style.width = stageW + "px";
      gap = (W - stageW) / 2;
    }
    xs.push(gap / 2 - railW / 2, W - gap / 2 - railW / 2);
  } else {
    const left = railKind() === "left";
    let from = left ? stageRect.right + EDGE : EDGE, to = left ? W - EDGE : stageRect.left - EDGE;
    const width = n => n * railW + (n - 1) * RAIL_GAP;
    // two columns once there are three or more cards, if the middle can give up the room; one otherwise
    let n = els.length >= 3 ? 2 : 1;
    if (n === 2 && to - from < width(2) && stageW - (width(2) - (to - from)) < 480) n = 1;
    if (to - from < width(n)) {
      stageW -= width(n) - (to - from);
      if (stageW < 420) return liftStage();
      stage.style.width = stageW + "px";
      const r = stage.getBoundingClientRect();
      from = left ? r.right + EDGE : EDGE; to = left ? W - EDGE : r.left - EDGE;
    }
    const span = n * railW + (n - 1) * RAIL_GAP, start = from + (to - from - span) / 2;
    for (let i = 0; i < n; i++) xs.push(start + i * (railW + RAIL_GAP));
  }

  root.dataset.railed = "";
  for (const el of els) el.dataset.rail = "";
  // fill the shortest column first, keeping your order
  const cols = xs.map(x => ({ x, els: [], h: 0 }));
  for (const el of els) {
    const h = el.getBoundingClientRect().height;
    const col = cols.reduce((a, b) => b.h < a.h ? b : a);
    col.els.push([el, h]);
    col.h += (col.els.length > 1 ? RAIL_GAP : 0) + h;
  }
  for (const col of cols) {
    let y = Math.max(EDGE, (H - col.h) / 2);
    if (bottomed()) y = Math.max(EDGE, stage.getBoundingClientRect().bottom - parseFloat(getComputedStyle(stage).paddingBottom) - col.h);
    if (y + col.h > H - EDGE_BOTTOM) y = Math.max(EDGE, H - EDGE_BOTTOM - col.h);
    for (const [el, h] of col.els) {
      el.style.left = col.x / k + "px";   // zoom scales these, so hand it unscaled numbers
      const ws = parseFloat(el.style.getPropertyValue("--ws")) || 1;
      el.style.top = (y + (h - h / ws) / 2) / k + "px";   // a scaled card grows from its middle
      y += h + RAIL_GAP;
    }
  }
  liftStage();
}
// Bento: fill each row edge to edge, so no row ends with a gap. Cards in a short row share the spare columns.
const BENTO_SPAN = { search: 99, shortcuts: 99, clock: 2, greeting: 2, player: 2 };
function fitBento() {
  const items = $$("#stage > .widget");
  items.forEach(el => el.style.removeProperty("grid-column"));
  if (S.layout !== "bento") return;
  const cols = getComputedStyle($("#stage")).gridTemplateColumns.split(" ").length;
  const shown = items.filter(el => !el.classList.contains("hidden"))
    .sort((a, b) => (parseInt(getComputedStyle(a).order) || 0) - (parseInt(getComputedStyle(b).order) || 0));
  let row = [], used = 0;
  const close = () => {
    let spare = cols - used;
    for (let i = 0; spare > 0 && row.length; i = (i + 1) % row.length, spare--) row[i].span++;
    for (const it of row) it.el.style.gridColumn = `span ${it.span}`;
    row = []; used = 0;
  };
  for (const el of shown) {
    const span = Math.min(cols, BENTO_SPAN[el.dataset.widget] || 1);
    if (used + span > cols) close();
    if (span === cols) { el.style.gridColumn = "1 / -1"; continue; }
    row.push({ el, span }); used += span;
  }
  close();
}

// if the main column still runs off the bottom, move it up as far as it needs (never above the top edge)
function liftStage() {
  if (!RAIL_LAYOUTS.includes(S.layout) || bottomed() || !pageOverflows()) return;   // the bottom layouts grow upwards by themselves
  const stage = $("#stage");
  const over = document.body.scrollHeight - document.body.clientHeight;
  const top = stage.getBoundingClientRect().top;
  stage.style.top = Math.max(16, top - over) + "px";
}
addEventListener("resize", queueFit);
const fitWatch = new ResizeObserver(queueFit);
fitWatch.observe($("#stage"));
SIDE_NAMES.forEach(n => fitWatch.observe($(`[data-widget="${n}"]`)));

function applyAll(withPanel = true) {
  applyBackground();
  applyGlass();
  applyLayout();
  renderShortcuts();
  applyTab();
  if (withPanel) syncControls();
  else { syncSegments(); controlsStale = true; }
}
// Opening a new tab, the settings panel's controls (hundreds, in a closed panel) are filled in after the page is up.
let controlsStale = false;
const syncIfStale = () => { if (controlsStale) syncPanelControls(); };

/* ---------------- clock ---------------- */
function tick() {
  const now = new Date();
  const h12 = S.clockFormat !== "24";
  const parts = new Intl.DateTimeFormat([], {
    hour: h12 ? "numeric" : "2-digit", minute: "2-digit",
    second: S.clockSeconds ? "2-digit" : undefined, hour12: h12,
  }).formatToParts(now);
  const time = $("#time");
  time.textContent = parts.filter(p => p.type !== "dayPeriod").map(p => p.value).join("").trim();
  const period = parts.find(p => p.type === "dayPeriod")?.value;
  if (S.clockFormat === "12" && period) {
    const ap = document.createElement("span");
    ap.className = "ampm";
    ap.textContent = period;
    time.append(ap);
  }
  if (S.clockStyle === "analog") setHands(now);
  $("#date").textContent = now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });
  const greeting = S.showGreeting ? greetingFor(now) + (S.userName ? `, ${S.userName}` : "") : "";
  // With the clock hidden, the greeting gets its own card instead
  $("#greeting").textContent = S.showClock ? greeting : "";
  $("#greeting-card").textContent = S.showClock ? "" : greeting;
}
// tick on the second, so an analog second hand steps evenly
(function everySecond() { setTimeout(() => { tick(); everySecond(); }, 1005 - Date.now() % 1000); })();

/* ----- analog dial ----- */
const ROMAN = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
const at = (deg, r) => {   // point on the dial, 0deg = 12 o'clock
  const a = deg * Math.PI / 180;
  return [(100 + Math.sin(a) * r).toFixed(2), (100 - Math.cos(a) * r).toFixed(2)];
};
let dialKey = "";
function renderDial() {
  const key = [S.dialFace, S.dialTicks, S.dialNumbers].join();
  if (key === dialKey) return;
  dialKey = key;
  let h = S.dialFace ? '<circle class="dial-face" cx="100" cy="100" r="97"/>' : "";
  if (S.dialTicks !== "none") {
    for (let i = 0; i < 60; i++) {
      const hour = i % 5 === 0;
      if (!hour && S.dialTicks !== "minutes") continue;
      const [x1, y1] = at(i * 6, 91), [x2, y2] = at(i * 6, hour ? 81 : 86);
      h += `<line class="tick${hour ? " hr" : ""}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }
  }
  if (S.dialNumbers !== "none") {
    const r = S.dialTicks === "none" ? 80 : 68;
    for (let i = 1; i <= 12; i++) {
      if (S.dialNumbers === "quarters" && i % 3) continue;
      const [x, y] = at(i * 30, r);
      h += `<text class="dial-num" x="${x}" y="${y}">${S.dialNumbers === "roman" ? ROMAN[i % 12] : i}</text>`;
    }
  }
  h += '<g id="dial-h"><line class="hand hr" x1="100" y1="108" x2="100" y2="52"/></g>'
     + '<g id="dial-m"><line class="hand min" x1="100" y1="110" x2="100" y2="24"/></g>'
     + '<g id="dial-s"><line x1="100" y1="118" x2="100" y2="16"/></g>'
     + '<circle class="dial-cap" cx="100" cy="100" r="4"/>';
  $("#dial").innerHTML = h;
}
function setHands(now) {
  const s = now.getSeconds() + (S.dialSweep ? now.getMilliseconds() / 1000 : 0);
  const m = now.getMinutes() + s / 60, hr = now.getHours() % 12 + m / 60;
  $("#dial-h")?.setAttribute("transform", `rotate(${(hr * 30).toFixed(2)} 100 100)`);
  $("#dial-m")?.setAttribute("transform", `rotate(${(m * 6).toFixed(2)} 100 100)`);
  $("#dial-s")?.setAttribute("transform", `rotate(${(s * 6).toFixed(2)} 100 100)`);
}
// a sweeping second hand moves every frame, but only while it's on screen
let sweepRaf = 0;
function sweep() {
  sweepRaf = 0;
  if (S.clockStyle !== "analog" || !S.dialSweep || !S.clockSeconds || !S.showClock || S.zen || document.hidden || lessMotion()) return;   // (reduced: it ticks once a second instead)
  setHands(new Date());
  sweepRaf = requestAnimationFrame(sweep);
}
function applyClock() {
  root.dataset.clockStyle = S.clockStyle;
  root.dataset.clockSeconds = S.clockSeconds ? "on" : "off";
  root.dataset.dialDigital = S.dialDigital ? "on" : "off";
  root.style.setProperty("--dial-size", S.dialSize + "px");
  root.style.setProperty("--dial-accent", S.dialAccent);
  if (S.clockStyle === "analog") renderDial();
  if (!sweepRaf) sweep();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && !sweepRaf) sweep(); });

/* ---------------- browser tab: title & favicon ---------------- */
// Tab titles are drawn by Firefox in the system font, so "fonts" here are Unicode
// look-alike letters (Mathematical Alphanumeric Symbols etc.) that render anywhere.
// Each entry: [uppercase A, lowercase a, digit 0 or null] plus letters that live
// outside the block (the "holes" Unicode filled earlier).
const TAB_FONTS = {
  normal:     ["Normal"],
  bold:       ["Bold",          0x1D400, 0x1D41A, 0x1D7CE],
  italic:     ["Italic",        0x1D434, 0x1D44E, null, { h: "ℎ" }],
  boldItalic: ["Bold italic",   0x1D468, 0x1D482, null],
  sans:       ["Sans",          0x1D5A0, 0x1D5BA, 0x1D7E2],
  sansBold:   ["Sans bold",     0x1D5D4, 0x1D5EE, 0x1D7EC],
  script:     ["Script",        0x1D4D0, 0x1D4EA, null],     // bold script: no holes
  fraktur:    ["Gothic",        0x1D56C, 0x1D586, null],     // bold fraktur: no holes
  double:     ["Outline",       0x1D538, 0x1D552, 0x1D7D8,
               { C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ", Z: "ℤ" }],
  mono:       ["Typewriter",    0x1D670, 0x1D68A, 0x1D7F6],
  smallCaps:  ["Small caps"],
  circled:    ["Bubbles"],
  wide:       ["Wide"],
};
const SMALL_CAPS = "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ";

function styleText(text, font) {
  const f = TAB_FONTS[font];
  if (!f || font === "normal") return text;
  return Array.from(text, ch => {
    const c = ch.codePointAt(0);
    const upper = c >= 65 && c <= 90, lower = c >= 97 && c <= 122, digit = c >= 48 && c <= 57;
    if (font === "smallCaps") return lower ? SMALL_CAPS[c - 97] : ch;
    if (font === "circled") {
      if (upper) return String.fromCodePoint(0x24B6 + c - 65);
      if (lower) return String.fromCodePoint(0x24D0 + c - 97);
      if (digit) return c === 48 ? "⓪" : String.fromCodePoint(0x2460 + c - 49);
      return ch;
    }
    if (font === "wide") return c === 32 ? "　" : c > 32 && c < 127 ? String.fromCodePoint(c + 0xFEE0) : ch;
    const [, A, a, zero, holes] = f;
    if (holes?.[ch]) return holes[ch];
    if (upper) return String.fromCodePoint(A + c - 65);
    if (lower) return String.fromCodePoint(a + c - 97);
    if (digit && zero) return String.fromCodePoint(zero + c - 48);
    return ch;
  }).join("");
}

function greetingFor(now) {
  const h = now.getHours();
  return h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

// The title text with {time}, {date} and {greeting} filled in, styled, split into
// characters (Array.from keeps the 2-unit styled letters whole).
function tabTitleChars() {
  const now = new Date();
  const raw = (S.tabTitle.trim() || "New Tab")
    .replace(/\{time\}/gi, now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: S.clockFormat !== "24" }))
    .replace(/\{date\}/gi, now.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" }))
    .replace(/\{greeting\}/gi, greetingFor(now) + (S.userName ? `, ${S.userName}` : ""));
  return Array.from(styleText(raw, S.tabFont));
}

function showTitle(text) {
  document.title = text || "​";   // an empty title would show the URL instead
  $("#tab-prev-text").textContent = text;
}

// One loop drives every animation; each frame re-reads the title so {time} stays current.
// Firefox slows timers in background tabs to about once a second, so animations run
// slower there.
let titleTimer, titleFrame = 0;
function runTitle() {
  clearTimeout(titleTimer);
  const chars = tabTitleChars();
  const anim = lessMotion() ? "none" : S.tabAnim;
  const step = Math.max(40, Math.round(600 / S.tabSpeed));   // ms per frame
  let delay = 1000;
  if (anim === "typewriter") {
    const hold = Math.ceil(1800 / step);                     // pause on the full title
    const f = titleFrame % (chars.length + hold);
    showTitle(chars.slice(0, f).join("") + (f < chars.length ? "▍" : ""));
    delay = step;
  } else if (anim === "scroll") {
    const loop = [...chars, " ", "•", " "];
    const i = titleFrame % loop.length;
    showTitle([...loop.slice(i), ...loop.slice(0, i)].join(""));
    delay = Math.round(step * 1.5);
  } else if (anim === "cursor") {
    showTitle(chars.join("") + (titleFrame % 2 ? "" : " ▍"));
    delay = 530;
  } else {
    showTitle(chars.join(""));
  }
  titleFrame++;
  titleTimer = setTimeout(runTitle, delay);
}

function faviconHref() {
  if (S.tabIcon === "emoji" && S.tabEmoji.trim()) {
    const e = S.tabEmoji.trim().replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
    return "data:image/svg+xml," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text x="50" y="54" font-size="86" text-anchor="middle" dominant-baseline="middle">${e}</text></svg>`);
  }
  if (S.tabIcon === "image" && S.tabIconImg) return S.tabIconImg;
  return "icons/icon.svg";
}

// (boot.js already put up the last tab's icon: when it's still the right one, it's left alone, so
// Firefox doesn't load it a second time)
let shownFavicon = $('link[rel="icon"]')?.getAttribute("href") ?? null;
function applyTab() {
  const href = faviconHref();
  if (href !== shownFavicon) {
    // swapping the element (not just its href) makes every browser pick the change up
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = href;
    const old = $('link[rel="icon"]');
    if (old) old.replaceWith(link); else document.head.append(link);
    shownFavicon = href;
  }
  if ($("#tab-prev-icon").getAttribute("src") !== href) $("#tab-prev-icon").src = href;
  titleFrame = 0;
  runTitle();
}

// fill the tab font picker, each option written in its own style
for (const [key, [label]] of Object.entries(TAB_FONTS)) {
  $("#tab-font").add(new Option(styleText(label, key), key));
}

$("#tab-icon-file").addEventListener("change", async e => {
  const file = e.target.files[0];
  if (!file || !file.type.startsWith("image/")) return;
  try {
    S.tabIconImg = await fileToDataUrl(file, 64, "image/png");   // tiny, keeps transparency
    S.tabIcon = "image";
    save(); applyTab(); syncSegments();
  } catch (err) { alert(err.message); }
  e.target.value = "";
});
$("#tab-icon-apply").addEventListener("click", () => {
  const u = $("#tab-icon-url").value.trim();
  if (!/^https?:\/\//i.test(u)) return;
  const test = new Image();
  test.onload = () => { S.tabIconImg = u; S.tabIcon = "image"; $("#tab-icon-url").value = ""; save(); applyTab(); syncSegments(); };
  test.onerror = () => alert("Couldn't load that image.");
  test.src = u;
});


/* ---------------- media player (through the native helper) ---------------- */
// The helper (native/lumen_media.ps1) reads Windows' media controls, so it sees
// Spotify, Apple Music, browser tabs and anything else Windows can pause.
// Only the visible new tab keeps a connection open; see the visibility handler.
const MEDIA_HELPER = "lumen_media";
const media = {
  port: null,
  status: "off",   // off | permission | connecting | ok | missing | broken | reload | error
  error: "",
  state: null,     // last {sessions, current, at} from the helper
  art: {},         // session id -> data: URL or null
  colors: {},      // session id -> [tail, middle, head] from the cover
  pick: null,      // session the user switched to, if any
};

async function hasMediaPermission() {
  try { return await api.permissions.contains({ permissions: ["nativeMessaging"] }); }
  catch { return false; }
}
async function askMediaPermission() {
  try { return await api.permissions.request({ permissions: ["nativeMessaging"] }); }
  catch { return false; }
}

function setMediaStatus(status, error = "") {
  media.status = status;
  media.error = error;
  renderPlayer();
}

async function startMedia() {
  if (!S.showPlayer || S.zen || document.hidden || media.port) return;
  if (!(await hasMediaPermission())) return setMediaStatus("permission");
  if (!api.runtime.connectNative) {
    // the API can need a fresh page after the permission is granted; reload once
    if (!sessionStorage.getItem("lumen-media-reload")) {
      sessionStorage.setItem("lumen-media-reload", "1");
      location.reload();
    }
    return setMediaStatus("reload");
  }
  sessionStorage.removeItem("lumen-media-reload");
  if (media.port) return;   // another call connected while we were checking
  // (a quiet retry while it still needs setting up keeps its message, instead of flashing "Connecting…")
  if (!["missing", "broken", "error"].includes(media.status)) setMediaStatus("connecting");
  try {
    const port = api.runtime.connectNative(MEDIA_HELPER);
    media.port = port;
    port.onMessage.addListener(onMediaMessage);
    showCachedMedia();   // the helper takes a moment to start: show the last song meanwhile
    port.onDisconnect.addListener(p => {
      if (media.port !== port) return;
      media.port = null;
      media.state = null;
      const err = p.error?.message || api.runtime.lastError?.message || "";
      // "No such native application" = the helper was never installed (or registered for another copy);
      // anything else before its first word = it's installed but couldn't start (moved, deleted, blocked)
      setMediaStatus(/no such native/i.test(err) ? "missing" : media.everConnected ? "error" : "broken", err);
    });
  } catch (err) {
    media.port = null;
    setMediaStatus("missing", err.message);
  }
}

function stopMedia() {
  if (media.port) { media.port.disconnect(); media.port = null; }
  media.state = null;
  setMediaStatus("off");
}

// The last song, kept in Firefox's memory (storage.session: shared by every new tab, never written
// to disk, gone when Firefox closes). Starting the helper takes a second; a new tab shows this
// straight away and the helper's first report replaces it.
const mediaMemo = api.storage.session;
let memoTimer;
function rememberMedia() {
  if (!mediaMemo) return;
  clearTimeout(memoTimer);
  memoTimer = setTimeout(() => {
    const s = currentSession();
    if (!media.state || media.fromMemo) return;
    const art = s && s.id in media.art ? { [s.id]: media.art[s.id] } : {};   // just the cover on show
    mediaMemo.set({ media: { state: media.state, art, saved: Date.now() } }).catch(() => {});
  }, 400);
}
async function showCachedMedia() {
  if (!mediaMemo) return;
  let memo;
  try { memo = (await mediaMemo.get("media")).media; } catch { return; }
  // only if it's recent, and the helper hasn't already answered
  if (!memo?.state || Date.now() - memo.saved > 10 * 60000 || media.state || !media.port) return;
  media.state = memo.state;
  media.fromMemo = true;
  for (const [id, data] of Object.entries(memo.art || {})) {
    media.art[id] = data;
    if (data) artPalette(data).then(c => { if (media.art[id] === data) { media.colors[id] = c; renderPlayer(); } });
  }
  media.status = "ok";
  renderPlayer();
}

function onMediaMessage(msg) {
  if (msg.type === "state") {
    // something else started playing: follow it, rather than stay on the app you once switched to
    const was = new Set((media.state?.sessions || []).filter(s => s.status === "playing").map(s => s.id));
    if (media.pick && (msg.sessions || []).some(s => s.status === "playing" && !was.has(s.id) && s.id !== media.pick)) media.pick = null;
    media.state = msg;
    media.fromMemo = false;
    media.everConnected = true;
    if (media.status !== "ok") media.status = "ok";
    renderPlayer();
    rememberMedia();
  } else if (msg.type === "art") {
    const same = media.art[msg.id] === msg.data;   // the remembered cover, sent again
    media.art[msg.id] = msg.data;
    if (!same) {
      delete media.colors[msg.id];
      if (msg.data) artPalette(msg.data).then(c => { media.colors[msg.id] = c; renderPlayer(); });
    }
    renderPlayer();
    rememberMedia();
  } else if (msg.type === "viz") {
    if (msg.b) msg.b.forEach((v, i) => { if (i < VIZ_N) viz.target[i] = v / 100; });
    else viz.target.fill(0);
    viz.last = performance.now();
    vizKick();
  } else if (msg.type === "error") {
    setMediaStatus("error", msg.message);
  }
}

// The app you switched to, else whatever is playing (Windows' "current" one first: with a paused
// Spotify and a playing YouTube tab, Windows may still call Spotify current), else the current one.
function currentSession() {
  const st = media.state;
  if (!st?.sessions?.length) return null;
  const list = st.sessions, playing = s => s.status === "playing";
  return list.find(s => s.id === media.pick)
      || list.find(s => s.id === st.current && playing(s)) || list.find(playing)
      || list.find(s => s.id === st.current) || list[0];
}

function mediaCommand(cmd) {
  const s = currentSession();
  if (!media.port || !s) return;
  media.port.postMessage({ cmd, id: s.id });
  if (cmd === "toggle") {   // flip straight away; the helper confirms a moment later
    s.status = s.status === "playing" ? "paused" : "playing";
    s.position = playerPosition(s);
    media.state.at = Date.now();
    renderPlayer();
  }
}

// Three vivid, different colors from the cover (most colorful first) for the effects.
function artPalette(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      const size = 24, c = document.createElement("canvas");
      c.width = c.height = size;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(img, 0, 0, size, size);
      const px = g.getImageData(0, 0, size, size).data;
      const found = [];
      for (let i = 0; i < px.length; i += 4) {
        const r = px[i], gr = px[i + 1], b = px[i + 2];
        const { h, s, v } = hexToHsv("#" + [r, gr, b].map(x => x.toString(16).padStart(2, "0")).join(""));
        if (v > .25) found.push({ h, score: s * v + v * .15, hex: hsvToHex({ h, s: Math.max(s, .6), v: Math.max(v, .85) }) });
      }
      found.sort((a, b) => b.score - a.score);
      const picks = [];
      for (const f of found) {
        if (picks.every(p => Math.min(Math.abs(p.h - f.h), 360 - Math.abs(p.h - f.h)) > 35)) picks.push(f);
        if (picks.length === 3) break;
      }
      if (!picks.length) return resolve(null);
      while (picks.length < 3) picks.push(picks[picks.length - 1]);
      resolve([picks[2].hex, picks[1].hex, picks[0].hex]);   // tail, middle, head
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function playerPosition(s) {
  let pos = s.position || 0;
  if (s.status === "playing" && media.state) pos += (Date.now() - media.state.at) / 1000;
  return Math.min(pos, s.duration || pos);
}
const fmtTime = sec => {
  sec = Math.max(0, Math.floor(sec));
  return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
};

function updateProgress() {
  const s = currentSession();
  const bar = $("#pl-progress");
  if (media.status !== "ok" || !s || !(s.duration > 0)) { bar.classList.add("off"); return; }
  bar.classList.remove("off");
  const pos = playerPosition(s);
  const fill = $("#pl-fill"), pct = pos / s.duration * 100;
  if (pct < (parseFloat(fill.style.width) || 0) - 2) {   // went back (new song, seek): jump, don't sweep
    fill.style.transition = "none";
    fill.style.width = pct.toFixed(2) + "%";
    fill.offsetWidth;
    fill.style.transition = "";
  } else fill.style.width = pct.toFixed(2) + "%";
  $("#pl-pos").textContent = fmtTime(pos);
  $("#pl-dur").textContent = fmtTime(s.duration);
}
setInterval(() => { if (media.status === "ok" && !document.hidden) updateProgress(); }, 500);   // (a hidden tab catches up when shown)

const MEDIA_MESSAGES = {
  off:        ["Media player", ""],
  permission: ["Allow media access", "Click here to allow it"],
  connecting: ["Connecting…", ""],
  missing:    ["Set up the media player", "Click here: it takes 10 seconds"],
  broken:     ["Media helper didn't start", "Click here to set it up again"],
  reload:     ["Reload this tab", "to finish turning on the player"],
  error:      ["Media helper stopped", "Click here for help"],
};
const HELPER_STATUS = {
  off: "Off", permission: "Needs permission", connecting: "Connecting…", ok: "Connected",
  missing: "Not installed", broken: "Couldn't start", reload: "Reload the tab", error: "Stopped",
};

// A new song: the old title and artist slide away, the new ones rise in.
const plText = { key: null, put: null, timer: 0 };
function setPlayerText(key, title, sub) {
  const els = [$("#pl-title"), $("#pl-artist")];
  plText.put = () => { els[0].textContent = title; els[1].textContent = sub; };
  if (key === plText.key || plText.timer) { plText.key = key; if (!plText.timer) plText.put(); return; }
  const first = plText.key === null;
  plText.key = key;
  if (first || calm() || $("#player-wrap").classList.contains("hidden")) { plText.put(); return; }
  els.forEach(e => e.animate([{ opacity: 1 }, { opacity: 0, translate: "0 -5px" }],
                             { duration: 160, easing: "ease-in", fill: "forwards" }));
  plText.timer = setTimeout(() => {
    plText.timer = 0;
    plText.put();
    els.forEach((e, i) => {
      e.getAnimations().forEach(a => a.cancel());
      e.animate([{ opacity: 0, translate: "0 7px", filter: "blur(4px)" }, { opacity: 1, translate: "0 0", filter: "blur(0)" }],
                { duration: 480, delay: i * 60, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "backwards" });
    });
  }, 170);
}

// A new cover fades in over the old one (and the blurred backdrop follows).
function setPlayerArt(art, hadArt) {
  const img = $("#pl-art-img"), amb = $(".pl-ambient i");
  if (!art || img.getAttribute("src") === art) {
    if (!art) amb.style.backgroundImage = "";
    return;
  }
  const old = img.getAttribute("src");
  if (old && hadArt && !calm()) {
    const ghost = document.createElement("div");
    ghost.className = "pl-art-old";
    ghost.style.backgroundImage = `url("${old}")`;
    ghost.style.transform = getComputedStyle(img).transform;   // keeps a spinning record where it was
    img.after(ghost);
    ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, easing: "ease" }).finished.then(() => ghost.remove());
    const ambOld = amb.cloneNode();
    amb.after(ambOld);
    ambOld.animate([{ opacity: .65 }, { opacity: 0 }], { duration: 900, easing: "ease" }).finished.then(() => ambOld.remove());
    img.animate([{ scale: 1.08, filter: "blur(6px)" }, { scale: 1, filter: "blur(0)" }],
                { duration: 700, easing: "cubic-bezier(.2, .8, .2, 1)" });
  }
  img.src = art;
  amb.style.backgroundImage = `url("${art}")`;
}

/* ----- lyrics: the current line, from lrclib.net (free, no account) ----- */
const lyrics = { key: null, lines: null, shown: null, cache: new Map() };
function parseLrc(text) {
  const out = [];
  for (const line of (text || "").split(/\r?\n/)) {
    const tags = [...line.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]/g)];
    const words = line.replace(/\[[^\]]*\]/g, "").trim();
    for (const m of tags) out.push({ t: +m[1] * 60 + +m[2], text: words });
  }
  return out.sort((a, b) => a.t - b.t);
}
async function loadLyrics(s) {
  const key = [s.artist, s.title, s.album].join("|");
  if (lyrics.key === key) return;
  lyrics.key = key;
  lyrics.lines = lyrics.cache.get(key) ?? null;
  renderLyric();
  if (lyrics.cache.has(key) || !s.title || !s.artist) return;
  try {
    const u = new URL("https://lrclib.net/api/get");
    u.searchParams.set("artist_name", s.artist);
    u.searchParams.set("track_name", s.title);
    if (s.album) u.searchParams.set("album_name", s.album);
    if (s.duration > 0) u.searchParams.set("duration", Math.round(s.duration));
    let r = await fetch(u, { credentials: "omit" });
    let data = r.ok ? await r.json() : null;
    if (!data?.syncedLyrics && !data?.instrumental) {   // no exact match: search instead
      const q = new URL("https://lrclib.net/api/search");
      q.searchParams.set("artist_name", s.artist);
      q.searchParams.set("track_name", s.title);
      r = await fetch(q, { credentials: "omit" });
      data = r.ok ? (await r.json()).find(x => x.syncedLyrics) : null;
    }
    const lines = data?.instrumental ? [{ t: 0, text: "♪ Instrumental ♪" }] : parseLrc(data?.syncedLyrics);
    lyrics.cache.set(key, lines.length ? lines : null);
    if (lyrics.key === key) { lyrics.lines = lyrics.cache.get(key); renderLyric(); }
  } catch { lyrics.cache.set(key, null); }
}
function renderLyric() {
  const el = $("#pl-lyric");
  const s = S.playerLyrics && media.status === "ok" ? currentSession() : null;
  let text = "";
  if (s && lyrics.lines) {
    const pos = playerPosition(s) + .25;   // a hair early reads better
    for (const l of lyrics.lines) { if (l.t <= pos) text = l.text; else break; }
    text ||= "";
  }
  if (text === lyrics.shown) return;
  lyrics.shown = text;
  if (calm() || !el.textContent) { el.textContent = text; return; }
  el.animate([{ opacity: 1 }, { opacity: 0, translate: "0 -4px" }], { duration: 140, easing: "ease-in" }).finished.then(() => {
    el.textContent = lyrics.shown;
    el.animate([{ opacity: 0, translate: "0 5px" }, { opacity: 1, translate: "0 0" }], { duration: 320, easing: "cubic-bezier(.2, .8, .2, 1)" });
  });
}
setInterval(() => { if (S.playerLyrics && media.status === "ok" && !document.hidden) renderLyric(); }, 250);

function renderPlayer() {
  const wrap = $("#player-wrap");
  const ok = media.status === "ok";
  const s = ok ? currentSession() : null;
  const active = s && (s.status === "playing" || s.status === "paused");
  const art = s ? media.art[s.id] : null;

  wrap.classList.toggle("playing", s?.status === "playing");
  wrap.classList.toggle("pl-idle", S.playerAutoHide && !active);
  const hadArt = !wrap.classList.contains("no-art");
  wrap.classList.toggle("no-art", !art);

  if (s) {
    const title = s.title || "Unknown title", sub = s.artist || s.album || "";
    setPlayerText([s.id, title, sub].join("\n"), title, sub);
  } else if (ok) {
    setPlayerText("none", "Nothing playing", "Play something in Spotify or a browser tab");
  } else {
    const [title, sub] = MEDIA_MESSAGES[media.status] || MEDIA_MESSAGES.off;
    setPlayerText("status:" + media.status, title, sub || media.error);   // (an error's details show in Customise → Media)
  }

  setPlayerArt(art, hadArt);

  // effect colors from the cover (other choices come from CSS)
  const colors = S.playerColors === "cover" && s && media.colors[s.id];
  ["--b1", "--b2", "--b3"].forEach((v, i) => colors ? wrap.style.setProperty(v, colors[i]) : wrap.style.removeProperty(v));

  const sessions = (ok && media.state?.sessions) || [];
  const src = $("#pl-source");
  src.textContent = s ? s.app : "";
  src.classList.toggle("can-switch", sessions.length > 1);
  src.title = sessions.length > 1 ? "Switch to another app" : "";

  const toggle = $("#pl-toggle");
  toggle.classList.toggle("is-playing", s?.status === "playing");
  toggle.setAttribute("aria-label", s?.status === "playing" ? "Pause" : "Play");
  toggle.disabled = !s || s.canToggle === false;
  $("#pl-prev").disabled = !s || !s.canPrev;
  $("#pl-next").disabled = !s || !s.canNext;

  updateProgress();
  $("#pl-helper-status").textContent = HELPER_STATUS[media.status] || "";
  // no helper (or it stopped): the setup steps in Customise → Media, and the player itself leads there
  const needsSetup = ["missing", "broken", "error"].includes(media.status);
  $("#helper-setup").hidden = !needsSetup;
  $("#helper-error").hidden = !(media.status !== "missing" && media.error);
  $("#helper-error").textContent = media.error ? "What went wrong: " + media.error : "";
  wrap.classList.toggle("needs-setup", needsSetup || media.status === "permission");
  $("#player-wrap").classList.toggle("has-lyrics", !!S.playerLyrics);
  if (S.playerLyrics && s) loadLyrics(s); else renderLyric();
  syncViz();
}

function applyPlayer() {
  root.dataset.playerStyle = S.playerStyle;
  root.dataset.playerPos = S.playerPos;
  root.dataset.playerFx = S.playerFx;
  root.dataset.playerColors = S.playerColors;
  root.style.setProperty("--viz-o", S.vizOpacity / 100);
  root.style.setProperty("--pc1", S.playerC1);
  root.style.setProperty("--pc2", S.playerC2);
  root.style.setProperty("--pc3", S.playerC3);
  root.dataset.playerBg = S.playerBg;
  root.dataset.playerArt = S.playerArt ? "on" : "off";
  root.dataset.playerProgress = S.playerProgress ? "on" : "off";
  root.dataset.playerSource = S.playerSource ? "on" : "off";
  if (S.showPlayer && !S.zen) startMedia(); else if (media.port || media.status !== "off") stopMedia();
  renderPlayer();
}

$("#pl-toggle").addEventListener("click", () => mediaCommand("toggle"));
// helper setup: the player opens the steps; Copy puts the install command on the clipboard
function showHelperSetup() {
  togglePanel(true);
  $('.tabs button[data-tab="media"]').click();
  setTimeout(() => $("#helper-setup").scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "center" }), 60);
}
$("#player").addEventListener("click", async e => {
  if (!$("#player-wrap").classList.contains("needs-setup") || "arranging" in root.dataset || e.target.closest("button")) return;
  // no permission yet (settings brought over from elsewhere, or it was taken back): ask for it right here
  if (media.status === "permission") { if (await askMediaPermission()) startMedia(); return; }
  showHelperSetup();
});
// Copy buttons: data-copy names the element whose text goes on the clipboard
document.addEventListener("click", async e => {
  const btn = e.target.closest?.("[data-copy]");
  if (!btn) return;
  const src = document.getElementById(btn.dataset.copy);
  try {
    await navigator.clipboard.writeText(src.textContent);
    btn.textContent = "Copied";
    setTimeout(() => { btn.textContent = "Copy"; }, 1600);
  } catch {   // no clipboard: select it, ready for Ctrl+C
    getSelection().selectAllChildren(src);
  }
});
$("#helper-retry").addEventListener("click", () => { stopMedia(); startMedia(); });
// Coming back to Firefox after setting the helper up: try again by itself
let mediaRetryAt = 0;
addEventListener("focus", () => {
  if (!["missing", "broken", "error"].includes(media.status) || media.port || Date.now() - mediaRetryAt < 2000) return;
  mediaRetryAt = Date.now();
  startMedia();
});
$("#pl-next").addEventListener("click", () => mediaCommand("next"));
$("#pl-prev").addEventListener("click", () => mediaCommand("prev"));
$("#pl-source").addEventListener("click", () => {
  const list = media.state?.sessions || [];
  if (list.length < 2) return;
  const i = list.findIndex(s => s.id === currentSession()?.id);
  media.pick = list[(i + 1) % list.length].id;
  renderPlayer();
});

/* ---------------- audio visualiser ---------------- */
// The helper sends 48 band levels (low to high, 0-100) about 25 times a second
// while a visible tab asks for them. Bars ease toward them every frame.
const VIZ_N = 48;
const viz = { target: new Float32Array(VIZ_N), cur: new Float32Array(VIZ_N), last: 0, raf: 0, sent: null,
              colors: ["#ff4d6d", "#ffbe0b", "#3a86ff"], colorsAt: 0 };
const vizWanted = () => S.showPlayer && S.vizOn && !S.zen && !document.hidden;

function syncViz() {
  root.dataset.viz = S.showPlayer && S.vizOn && !S.zen ? S.vizPlace : "off";
  if (!media.port) { viz.sent = null; return; }
  const want = vizWanted();
  if (want !== viz.sent) { media.port.postMessage({ cmd: "viz", on: want }); viz.sent = want; }
  vizKick();
}
function vizKick() { if (!viz.raf) viz.raf = requestAnimationFrame(vizFrame); }

function vizFrame() {
  viz.raf = 0;
  const live = vizWanted() && performance.now() - viz.last < 500;
  let energy = 0;
  for (let i = 0; i < VIZ_N; i++) {
    const t = live ? viz.target[i] : 0, c = viz.cur[i];
    viz.cur[i] = c + (t - c) * (t > c ? .5 : .13);   // quick to rise, slow to fall
    energy += viz.cur[i];
  }
  drawViz();
  bgReact();
  if (live || energy > .02) viz.raf = requestAnimationFrame(vizFrame);
  else { viz.cur.fill(0); drawViz(); bgReact(); }
}

// The background moving with the music: a bass pulse, a glow with loudness, or colors that drift.
viz.hue = 0;
function bgReact() {
  const bg = $("#bg"), blur = S.bgBlur ? `blur(${S.bgBlur}px) ` : "";
  if (S.vizBg === "off" || root.dataset.viz === "off") {
    if ("react" in bg.dataset) { delete bg.dataset.react; bg.style.scale = ""; bg.style.filter = blur.trim(); }
    return;
  }
  let bass = 0, all = 0;
  for (let i = 0; i < VIZ_N; i++) { all += viz.cur[i]; if (i < 6) bass += viz.cur[i]; }
  bass /= 6; all /= VIZ_N;
  bg.dataset.react = "";
  if (S.vizBg === "pulse") {
    bg.style.scale = (1 + bass * .045).toFixed(4);
    bg.style.filter = blur + `brightness(${(1 + bass * .18).toFixed(3)})`;
  } else if (S.vizBg === "glow") {
    bg.style.scale = "";
    bg.style.filter = blur + `brightness(${(1 + all * .35).toFixed(3)}) saturate(${(1 + all * .7).toFixed(3)})`;
  } else {
    bg.style.scale = "";
    viz.hue = (viz.hue + all * 1.2) % 360;
    bg.style.filter = blur + `hue-rotate(${(viz.hue + bass * 35).toFixed(1)}deg)`;
  }
}

function fitCanvas(c) {
  const dpr = devicePixelRatio || 1;
  const w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  return dpr;
}
// the 48 bands, stretched or squeezed to however many bars are shown
function vizLevels(n) {
  const out = new Array(n);
  for (let j = 0; j < n; j++) {
    const x = j * (VIZ_N - 1) / Math.max(1, n - 1), i = Math.floor(x), f = x - i;
    out[j] = viz.cur[i] * (1 - f) + viz.cur[Math.min(i + 1, VIZ_N - 1)] * f;
  }
  return out;
}

function drawViz() {
  const page = $("#viz-page"), inPlayer = $(".pl-viz");
  const c = S.vizPlace === "player" ? inPlayer : page;
  for (const other of [page, inPlayer]) if (other !== c && other.width) other.getContext("2d").clearRect(0, 0, other.width, other.height);
  const dpr = fitCanvas(c), g = c.getContext("2d"), W = c.width, H = c.height;
  g.clearRect(0, 0, W, H);
  if (!W || !H || root.dataset.viz === "off" || S.vizPlace === "none") return;
  if (performance.now() - viz.colorsAt > 400) {   // the effect colors, which glide when the song changes
    const cs = getComputedStyle($("#player-wrap"));
    viz.colors = ["--b1", "--b2", "--b3"].map((v, i) => cs.getPropertyValue(v).trim() || viz.colors[i]);
    viz.colorsAt = performance.now();
  }
  const [c1, c2, c3] = viz.colors, lv = vizLevels(S.vizBars), n = lv.length, style = S.vizStyle;
  if (S.vizPlace === "ring") return drawRing(g, W, H, dpr, lv);

  const grad = g.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, c1); grad.addColorStop(.5, c2); grad.addColorStop(1, c3);
  g.fillStyle = g.strokeStyle = grad;
  const top = S.vizPlace === "top";
  const maxH = H * S.vizHeight / 100 * (S.vizPlace === "player" ? 1 : .4);
  const step = W / n, bw = Math.max(dpr, step * S.vizThick / 100), min = 2 * dpr;
  const mid = top ? maxH / 2 : H - maxH / 2;   // the centre line for "mirror"
  if (style === "wave") {
    const ys = lv.map(v => top ? v * maxH : H - v * maxH);
    g.beginPath();
    g.moveTo(0, top ? 0 : H);
    g.lineTo(0, ys[0]);
    for (let j = 0; j < n - 1; j++) {
      const x0 = (j + .5) * step, x1 = (j + 1.5) * step;
      g.quadraticCurveTo(x0, ys[j], (x0 + x1) / 2, (ys[j] + ys[j + 1]) / 2);
    }
    g.lineTo(W, ys[n - 1]);
    g.lineTo(W, top ? 0 : H);
    g.globalAlpha = .35; g.fill(); g.globalAlpha = 1;
    g.lineWidth = 2 * dpr; g.lineJoin = "round";
    g.beginPath(); g.moveTo(0, ys[0]);
    for (let j = 0; j < n - 1; j++) {
      const x0 = (j + .5) * step, x1 = (j + 1.5) * step;
      g.quadraticCurveTo(x0, ys[j], (x0 + x1) / 2, (ys[j] + ys[j + 1]) / 2);
    }
    g.lineTo(W, ys[n - 1]);
    g.stroke();
    return;
  }
  for (let j = 0; j < n; j++) {
    const x = j * step + (step - bw) / 2, h = Math.max(min, lv[j] * maxH);
    if (style === "dots") {
      const d = bw, gap = d * .35, count = Math.max(1, Math.round(h / (d + gap)));
      for (let k = 0; k < count; k++) {
        const y = top ? k * (d + gap) + d / 2 : H - k * (d + gap) - d / 2;
        g.beginPath(); g.arc(x + d / 2, y, d / 2, 0, Math.PI * 2); g.fill();
      }
    } else {
      const y = style === "mirror" ? mid - h / 2 : top ? 0 : H - h;
      g.beginPath(); g.roundRect(x, y, bw, h, Math.min(bw / 2, h / 2)); g.fill();
    }
  }
}

// Spokes round a circle in the middle of the screen, mirrored so the loop has no seam.
function drawRing(g, W, H, dpr, lv) {
  let cx = W / 2, cy = H / 2;
  const short = Math.min(W, H);
  // centred on the clock or the cover art instead, when they're on screen
  const around = S.vizCenter === "clock" ? $("#clock-card:not(.hidden)") || $("#greeting-card:not(.hidden)")
               : S.vizCenter === "player" ? ($("#player-wrap:not(.hidden) .pl-art")?.offsetWidth ? $(".pl-art") : $("#player")) : null;
  const box = around?.getBoundingClientRect();
  if (box?.width) { cx = (box.left + box.width / 2) * dpr; cy = (box.top + box.height / 2) * dpr; }
  const r0 = short * S.vizRingSize / 100;
  const len = short * .16 * S.vizHeight / 100;
  const vals = lv.concat(lv.slice().reverse());
  const n = vals.length, [c1, c2, c3] = viz.colors;
  const turn = performance.now() / 1000 * S.vizSpin * .1;   // radians; 10 = about a turn every 6 s
  const grad = g.createConicGradient(-Math.PI / 2 + turn, cx, cy);
  grad.addColorStop(0, c1); grad.addColorStop(.25, c2); grad.addColorStop(.5, c3); grad.addColorStop(.75, c2); grad.addColorStop(1, c1);
  g.fillStyle = g.strokeStyle = grad;
  g.lineCap = "round";
  g.lineWidth = Math.max(1.5 * dpr, Math.PI * 2 * r0 / n * S.vizThick / 100);
  if (S.vizStyle === "wave") {
    g.beginPath();
    for (let j = 0; j <= n; j++) {
      const a = j / n * Math.PI * 2 - Math.PI / 2 + turn, r = r0 + vals[j % n] * len;
      j ? g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    g.lineWidth = 2 * dpr; g.lineJoin = "round"; g.stroke();
    return;
  }
  for (let j = 0; j < n; j++) {
    const a = j / n * Math.PI * 2 - Math.PI / 2 + turn, cos = Math.cos(a), sin = Math.sin(a);
    const l = Math.max(dpr, vals[j] * len);
    if (S.vizStyle === "dots") {
      g.beginPath(); g.arc(cx + cos * (r0 + l), cy + sin * (r0 + l), g.lineWidth / 2, 0, Math.PI * 2); g.fill();
      continue;
    }
    const inner = S.vizStyle === "mirror" ? r0 - l / 2 : r0, outer = S.vizStyle === "mirror" ? r0 + l / 2 : r0 + l;
    g.beginPath();
    g.moveTo(cx + cos * inner, cy + sin * inner);
    g.lineTo(cx + cos * outer, cy + sin * outer);
    g.stroke();
  }
}
addEventListener("resize", () => { if (root.dataset.viz !== "off") drawViz(); });

// Only the tab you're looking at talks to the helper. A hidden new tab lets go
// after a minute, so a pile of background tabs doesn't keep helpers running.
let mediaIdleTimer;
document.addEventListener("visibilitychange", () => {
  clearTimeout(mediaIdleTimer);
  if (document.hidden) mediaIdleTimer = setTimeout(() => { if (document.hidden && media.port) stopMedia(); }, 60000);
  else if (S.showPlayer && !S.zen) startMedia();
  syncViz();   // levels only flow to the tab on screen
});

/* ---------------- weather (Open-Meteo, no API key) ---------------- */
const WX_TTL = 30 * 60 * 1000;
// Each icon is a list of SVG path strings (the sun also gets a circle).
const CLOUD_HI = "M7 15h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 8.2 3.5 3.5 0 0 0 7 15z";
const WX_ICONS = {
  sun:     ["M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"],
  moon:    ["M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"],
  partly:  ["M8 2.5V4M3.5 7.5H2M4.6 4.1l1 1M12.4 4.1l-1 1", "M5.4 10.6a3.5 3.5 0 0 1 6.2-3.6",
            "M9 20h8.5a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.4 13.9 3 3 0 0 0 9 20z"],
  cloud:   ["M7 19h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 12.2 3.5 3.5 0 0 0 7 19z"],
  fog:     ["M5 8h14M3 12h18M5 16h14M8 20h8"],
  rain:    [CLOUD_HI, "M8 18l-1 3M12 18l-1 3M16 18l-1 3"],
  snow:    [CLOUD_HI, "M8 18.5h.01M12 18.5h.01M16 18.5h.01M10 21h.01M14 21h.01"],
  thunder: [CLOUD_HI, "M13 15l-3 3.5h4L11 22"],
};
function wxInfo(code, isDay = 1) {
  const c = +code;
  if (c === 0) return [isDay ? "sun" : "moon", "Clear"];
  if (c === 1) return [isDay ? "sun" : "moon", "Mostly clear"];
  if (c === 2) return ["partly", "Partly cloudy"];
  if (c === 3) return ["cloud", "Overcast"];
  if (c === 45 || c === 48) return ["fog", "Fog"];
  if (c >= 51 && c <= 57) return ["rain", "Drizzle"];
  if (c === 61 || c === 80) return ["rain", "Light rain"];
  if (c === 63 || c === 81) return ["rain", "Rain"];
  if (c === 65 || c === 82) return ["rain", "Heavy rain"];
  if (c === 66 || c === 67) return ["rain", "Freezing rain"];
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return ["snow", c === 75 || c === 86 ? "Heavy snow" : "Snow"];
  if (c >= 95) return ["thunder", "Thunderstorm"];
  return ["cloud", "—"];
}
const SVG_NS = "http://www.w3.org/2000/svg";
function svgIcon(name) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("class", "ico");
  svg.setAttribute("viewBox", "0 0 24 24");
  if (name === "sun") {
    const c = document.createElementNS(SVG_NS, "circle");
    c.setAttribute("cx", "12"); c.setAttribute("cy", "12"); c.setAttribute("r", "4");
    svg.append(c);
  }
  for (const d of WX_ICONS[name]) {
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", d);
    svg.append(p);
  }
  return svg;
}

function weatherKey() {
  const l = S.weatherLoc;
  return l ? `${l.lat.toFixed(3)},${l.lon.toFixed(3)},${S.weatherUnit}` : "";
}

function renderWeatherMsg(msg) {
  $("#wx-icon").replaceChildren();
  $("#wx-temp").textContent = "";
  $("#wx-desc").textContent = msg;
  $("#wx-place").textContent = "";
  $("#wx-forecast").replaceChildren();
}

function renderWeather(data) {
  const cur = data.current;
  const [icon, label] = wxInfo(cur.weather_code, cur.is_day);
  $("#wx-icon").replaceChildren(svgIcon(icon));
  $("#wx-temp").textContent = Math.round(cur.temperature_2m) + "°";
  $("#wx-desc").textContent = `${label} · feels ${Math.round(cur.apparent_temperature)}°`;
  $("#wx-place").textContent = S.weatherLoc?.name ?? "";

  const f = $("#wx-forecast");
  if (!S.weatherForecast || !data.daily) { f.replaceChildren(); return; }
  const d = data.daily;
  f.replaceChildren(...d.time.slice(1, 4).map((t, i) => {
    const el = document.createElement("div");
    const day = document.createElement("span");
    day.textContent = new Date(t + "T12:00").toLocaleDateString([], { weekday: "short" });
    const ic = document.createElement("span");
    ic.append(svgIcon(wxInfo(d.weather_code[i + 1])[0]));
    const temps = document.createElement("span");
    const lo = document.createElement("span");
    lo.className = "lo";
    lo.textContent = ` ${Math.round(d.temperature_2m_min[i + 1])}°`;
    temps.append(Math.round(d.temperature_2m_max[i + 1]) + "°", lo);
    el.append(day, ic, temps);
    return el;
  }));
}

// Firefox 140+ asks the user to agree before an add-on sends location data.
async function hasLocationConsent() {
  try { return await api.permissions.contains({ data_collection: ["locationInfo"] }); }
  catch { return true; }  // older Firefox: no data-collection permissions to check
}
async function askLocationConsent() {
  try { return await api.permissions.request({ data_collection: ["locationInfo"] }); }
  catch { return true; }
}

let wxQueue, wxBusy = false;
function queueWeather(force = false) {
  clearTimeout(wxQueue);
  wxQueue = setTimeout(() => updateWeather(force), 250);
}
async function updateWeather(force = false) {
  if (!S.showWeather || S.zen || wxBusy) return;
  if (!S.weatherLoc) { renderWeatherMsg("Choose a location in Customise → Widgets"); return; }
  if (!(await hasLocationConsent())) { renderWeatherMsg("Turn weather on again to allow it"); return; }

  const key = weatherKey();
  const { weather } = await store.get("weather");
  const cached = weather?.key === key ? weather : null;
  if (cached) renderWeather(cached.data); else renderWeatherMsg("Loading weather…");
  if (cached && !force && Date.now() - cached.at < WX_TTL) return;

  wxBusy = true;
  try {
    const u = new URL("https://api.open-meteo.com/v1/forecast");
    u.search = new URLSearchParams({
      latitude: S.weatherLoc.lat, longitude: S.weatherLoc.lon,
      current: "temperature_2m,apparent_temperature,weather_code,is_day",
      daily: "weather_code,temperature_2m_max,temperature_2m_min",
      timezone: "auto", forecast_days: "4",
      temperature_unit: S.weatherUnit === "f" ? "fahrenheit" : "celsius",
    });
    const r = await fetch(u);
    if (!r.ok) throw new Error(r.status);
    const data = await r.json();
    if (weatherKey() !== key) return;          // location changed meanwhile
    await store.set({ weather: { key, at: Date.now(), data } });
    renderWeather(data);
  } catch {
    if (!cached) renderWeatherMsg("Weather unavailable right now");
  } finally {
    wxBusy = false;
  }
}
setInterval(() => updateWeather(), WX_TTL);

function setWeatherLoc(loc) {
  S.weatherLoc = loc;
  $("#wx-results").replaceChildren();
  $("#wx-city").value = "";
  save(); syncControls(); queueWeather(true);
}

function resultMsg(text) {
  const li = document.createElement("li");
  li.className = "msg";
  li.textContent = text;
  $("#wx-results").replaceChildren(li);
}

async function findCity() {
  const q = $("#wx-city").value.trim();
  if (!q) return;
  resultMsg("Searching…");
  try {
    const u = new URL("https://geocoding-api.open-meteo.com/v1/search");
    u.search = new URLSearchParams({ name: q, count: "6", format: "json" });
    const r = await fetch(u);
    const { results = [] } = await r.json();
    if (!results.length) return resultMsg("No places found");
    $("#wx-results").replaceChildren(...results.map(p => {
      const li = document.createElement("li");
      li.textContent = [p.name, p.admin1, p.country].filter(Boolean).join(", ");
      li.addEventListener("click", () => setWeatherLoc({ name: p.name, lat: p.latitude, lon: p.longitude }));
      return li;
    }));
  } catch { resultMsg("Couldn't search right now"); }
}
$("#wx-find").addEventListener("click", findCity);
$("#wx-city").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); findCity(); } });
$("#wx-geo").addEventListener("click", () => {
  if (!navigator.geolocation) return resultMsg("Location isn't available here");
  resultMsg("Finding you…");
  navigator.geolocation.getCurrentPosition(
    p => setWeatherLoc({ name: "My location", lat: p.coords.latitude, lon: p.coords.longitude }),
    () => resultMsg("Couldn't get your location. Search for your city instead."),
    { timeout: 10000, maximumAge: 3600000 },
  );
});

/* ---------------- search ---------------- */
/* ----- suggestions (off by default: what you type goes to the search engine) ----- */
const SUGGEST_HOSTS = ["https://duckduckgo.com/*", "https://suggestqueries.google.com/*", "https://search.brave.com/*", "https://ac.ecosia.org/*"];
GATES.searchSuggest = async () => {
  try { return await api.permissions.request({ origins: SUGGEST_HOSTS }); } catch { return false; }
};
// the engine's own suggestions where it has an open endpoint, DuckDuckGo's otherwise
function suggestUrl(q) {
  const e = encodeURIComponent(q), engine = S.engine;
  if (engine.includes("google.")) return "https://suggestqueries.google.com/complete/search?client=firefox&q=" + e;
  if (engine.includes("brave.com")) return "https://search.brave.com/api/suggest?q=" + e;
  if (engine.includes("ecosia.org")) return "https://ac.ecosia.org/autocomplete?type=list&q=" + e;
  return "https://duckduckgo.com/ac/?type=list&q=" + e;
}
const suggestBox = $("#suggest"), qInput = $("#q");
const sug = { list: [], active: -1, typed: "", timer: 0, ctrl: null };
function closeSuggest() {
  suggestBox.hidden = true;
  sug.list = []; sug.active = -1;
  $("#search-wrap").classList.remove("suggesting");
}
function renderSuggest() {
  if (!sug.list.length || document.activeElement !== qInput) return closeSuggest();
  const esc = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const typed = sug.typed.toLowerCase();
  suggestBox.innerHTML = sug.list.map((t, i) => {
    // what you typed stays plain, the rest is bold, like the big search engines do it
    const html = t.toLowerCase().startsWith(typed) ? esc(t.slice(0, typed.length)) + "<b>" + esc(t.slice(typed.length)) + "</b>" : esc(t);
    return `<li role="option" data-i="${i}"${i === sug.active ? ' class="active"' : ""}><svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>${html}</span></li>`;
  }).join("");
  const form = $("#search");
  Object.assign(suggestBox.style, { left: form.offsetLeft + "px", width: form.offsetWidth + "px", top: form.offsetTop + form.offsetHeight + 8 + "px" });
  suggestBox.hidden = false;
  $("#search-wrap").classList.add("suggesting");
}
async function fetchSuggest() {
  const q = qInput.value.trim();
  sug.typed = qInput.value;
  sug.ctrl?.abort();
  if (!S.searchSuggest || !q || /^https?:\/\//i.test(q)) return closeSuggest();
  sug.ctrl = new AbortController();
  try {
    const r = await fetch(suggestUrl(q), { signal: sug.ctrl.signal, credentials: "omit" });
    const data = await r.json();
    sug.list = (Array.isArray(data?.[1]) ? data[1] : []).filter(t => typeof t === "string" && t.toLowerCase() !== q.toLowerCase()).slice(0, 7);
    sug.active = -1;
    renderSuggest();
  } catch { /* offline, aborted or blocked: just no suggestions */ }
}
qInput.addEventListener("input", () => {
  clearTimeout(sug.timer);
  sug.timer = setTimeout(fetchSuggest, 120);
});
qInput.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (!suggestBox.hidden) { e.stopPropagation(); closeSuggest(); qInput.value = sug.typed; }
    else qInput.blur();   // lets the keyboard shortcuts work
    return;
  }
  if (suggestBox.hidden || !sug.list.length) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const n = sug.list.length;
    sug.active = e.key === "ArrowDown" ? (sug.active + 2) % (n + 1) - 1 : (sug.active + n + 1) % (n + 1) - 1;
    qInput.value = sug.active < 0 ? sug.typed : sug.list[sug.active];   // like the address bar: the input follows
    renderSuggest();
  } else if (e.key === "Tab" && sug.active >= 0) {
    e.preventDefault();
    sug.typed = qInput.value;
    fetchSuggest();
  }
});
qInput.addEventListener("blur", () => setTimeout(closeSuggest, 150));
suggestBox.addEventListener("mousedown", e => {
  const li = e.target.closest("li[data-i]");
  if (!li) return;
  e.preventDefault();
  qInput.value = sug.list[+li.dataset.i];
  closeSuggest();
  $("#search").requestSubmit();
});

$("#search").addEventListener("submit", e => {
  e.preventDefault();
  closeSuggest();
  const q = $("#q").value.trim();
  if (!q) return;
  const looksLikeUrl = /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(q) && !q.includes(" ");
  const url = /^https?:\/\//i.test(q) ? q : looksLikeUrl ? "https://" + q : S.engine + encodeURIComponent(q);
  if (S.searchNewTab) { window.open(url, "_blank", "noopener"); $("#q").value = ""; }
  else location.href = url;
});

/* Replace a list's rows only when what's in it changed, and never under the pointer: rebuilding a
   row between the press and the release swallows the click (that happens when clicking into the
   window fires a refresh), and it makes the hover flicker. A change that comes in while the pointer
   is on the list waits until it leaves. */
const listSigs = new WeakMap(), listWaiting = new WeakMap();
function updateList(list, sig, build, now = false) {
  if (!now && list.matches(":hover")) {
    if (!listWaiting.has(list)) list.addEventListener("pointerleave", () => {
      const [s, b] = listWaiting.get(list);
      listWaiting.delete(list);
      updateList(list, s, b);
    }, { once: true });
    listWaiting.set(list, [sig, build]);   // (the newest contents, when several changes come in)
    return;
  }
  if (listSigs.get(list) === sig) return;
  listSigs.set(list, sig);
  list.replaceChildren(...build());
}

/* ---------------- shortcuts ---------------- */
function hostOf(url) { try { return new URL(url).hostname; } catch { return ""; } }
function iconFor(url) { return `https://icons.duckduckgo.com/ip3/${hostOf(url)}.ico`; }
// Sites the icon service has no icon for, and when that was found out. The browser keeps the icons it
// got for a month, but not a "none": without this, every new tab asked again and showed the letter late.
const NO_ICON_KEY = "lumen-no-icon", NO_ICON_DAYS = 7;
const noIcon = (() => { try { return JSON.parse(localStorage.getItem(NO_ICON_KEY)) || {}; } catch { return {}; } })();
function iconEl(sc, cls) {
  const host = hostOf(sc.url);
  const letter = () => {
    const d = document.createElement("div");
    d.className = "letter";
    d.textContent = (sc.name[0] || "?").toUpperCase();
    return d;
  };
  if (Date.now() - (noIcon[host] || 0) < NO_ICON_DAYS * 864e5) return letter();
  const img = document.createElement("img");
  img.src = iconFor(sc.url);
  img.alt = "";
  img.decoding = "async";
  if (cls) img.className = cls;
  img.addEventListener("error", () => {
    img.replaceWith(letter());
    // remember it only if the service answered (offline, it's not the site's fault)
    fetch(img.src, { mode: "no-cors", credentials: "omit", cache: "force-cache" }).then(() => {
      noIcon[host] = Date.now();
      for (const [h, at] of Object.entries(noIcon)) if (Date.now() - at > NO_ICON_DAYS * 864e5) delete noIcon[h];
      try { localStorage.setItem(NO_ICON_KEY, JSON.stringify(noIcon)); } catch {}
    }, () => {});
  }, { once: true });
  return img;
}

// A shortcut is { name, url }; a folder is { name, folder: true, items: [shortcuts] }.
function shortcutTile(sc, i, dock) {
  const a = document.createElement("a");
  a.style.setProperty("--i", i);   // staggers the entrance animation
  a.className = dock ? "sc" : "sc glass";
  a.href = sc.url;
  a.title = sc.name;
  const span = document.createElement("span");
  span.textContent = sc.name;
  a.append(iconEl(sc), span);
  return a;
}
function folderTile(fd, i, dock) {
  const b = document.createElement("button");
  b.type = "button";
  b.style.setProperty("--i", i);
  b.className = (dock ? "sc" : "sc glass") + " sc-folder";
  b.title = fd.name;
  b.dataset.folder = i;
  const stack = document.createElement("div");
  stack.className = "sc-stack";
  stack.append(...fd.items.slice(0, 4).map(sc => iconEl(sc)));
  const span = document.createElement("span");
  span.textContent = fd.name;
  b.append(stack, span);
  b.addEventListener("click", () => openFolder(i, b));
  return b;
}

let topSitesList = [];   // filled by extras.js when "Most visited" is on
const shownShortcuts = () => {
  if (S.topSites === "off" || !topSitesList.length) return S.shortcuts;
  const have = new Set(S.shortcuts.flatMap(s => s.folder ? s.items : [s]).map(s => hostOf(s.url)));
  const extra = topSitesList.filter(t => S.topSites === "only" || !have.has(hostOf(t.url))).slice(0, S.topCount);
  return S.topSites === "only" ? extra : [...S.shortcuts, ...extra];
};
let renderedSc = "";
function renderShortcuts(force) {
  // rebuilding the tiles replays their entrance, so only do it when something about them changed
  const list = shownShortcuts();
  const sig = JSON.stringify([list, S.layout, S.canvasDock, S.showLabels]);
  if (!force && sig === renderedSc) return;
  renderedSc = sig;
  const dock = isDock();
  const wrap = $("#shortcuts");
  wrap.classList.toggle("glass", dock);        // dock = one glass bar, others = glass tiles
  wrap.style.setProperty("--n", Math.max(1, list.length));   // the orbit spaces them round a circle
  // folders keep their index in S.shortcuts; most-visited tiles come after and are never folders
  wrap.replaceChildren(...list.map((sc, i) => sc.folder ? folderTile(sc, i, dock) : shortcutTile(sc, i, dock)));
  if ("arranging" in root.dataset) setArranging(true);   // the tiles were rebuilt: keep the resize handle
  closeFolder();
  renderShortcutList();
}

/* the folder popup: the folder's shortcuts in a glass card next to its tile */
const folderPop = $("#folder-pop");
let openFolderIndex = null;
function openFolder(i, tile) {
  if (openFolderIndex === i) return closeFolder();
  const fd = S.shortcuts[i];
  if (!fd?.folder) return;
  openFolderIndex = i;
  $("#folder-title").textContent = fd.name;
  $("#folder-grid").replaceChildren(...(fd.items.length
    ? fd.items.map((sc, j) => shortcutTile(sc, j, true))
    : [Object.assign(document.createElement("p"), { className: "muted small", textContent: "Empty. Add shortcuts to it in Customise → Shortcuts." })]));
  folderPop.hidden = false;
  // under the tile, or above it when there's no room (the dock at the bottom)
  const r = tile.getBoundingClientRect(), pw = folderPop.offsetWidth, ph = folderPop.offsetHeight;
  const left = Math.min(Math.max(12, r.left + r.width / 2 - pw / 2), innerWidth - pw - 12);
  const below = r.bottom + 10 + ph < innerHeight;
  folderPop.style.left = left + "px";
  folderPop.style.top = (below ? r.bottom + 10 : Math.max(12, r.top - 10 - ph)) + "px";
  folderPop.style.transformOrigin = `${r.left + r.width / 2 - left}px ${below ? "0" : "100%"}`;
  folderPop.classList.remove("show");
  void folderPop.offsetWidth;
  folderPop.classList.add("show");
}
function closeFolder() {
  openFolderIndex = null;
  folderPop.hidden = true;
}
document.addEventListener("mousedown", e => {
  if (openFolderIndex !== null && !folderPop.contains(e.target) && !e.target.closest(".sc-folder")) closeFolder();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeFolder(); });
addEventListener("resize", closeFolder);

/* the list in settings: folders with their shortcuts under them, all draggable */
const at2 = path => path.length === 1 ? S.shortcuts[path[0]] : S.shortcuts[path[0]].items[path[1]];
function renderShortcutList() {
  const row = (sc, path) => {
    const li = document.createElement("li");
    li.draggable = true;
    li.dataset.path = path.join(".");
    if (path.length > 1) li.classList.add("child");
    if (sc.folder) {
      li.classList.add("folder");
      const ico = document.createElement("span");
      ico.className = "fold-ico";
      ico.textContent = "📁";
      const name = document.createElement("input");
      name.className = "fold-name";
      name.value = sc.name;
      name.setAttribute("aria-label", "Folder name");
      name.addEventListener("change", () => { sc.name = name.value.trim() || "Folder"; save(); renderShortcuts(); });
      li.append(ico, name);
    } else {
      const name = document.createElement("span");
      name.textContent = sc.name;
      name.title = sc.url;
      li.append(iconEl(sc), name);
    }
    if (path.length > 1) {
      const out = document.createElement("button");
      out.textContent = "⇱";
      out.title = "Take out of the folder";
      out.className = "out";
      out.addEventListener("click", () => moveShortcut(path, [S.shortcuts.length]));
      li.append(out);
    }
    const del = document.createElement("button");
    del.textContent = "✕";
    del.title = sc.folder ? "Remove folder (its shortcuts move out)" : "Remove";
    del.addEventListener("click", () => {
      if (path.length > 1) S.shortcuts[path[0]].items.splice(path[1], 1);
      else S.shortcuts.splice(path[0], 1, ...(sc.folder ? sc.items : []));
      save(); renderShortcuts();
    });
    li.append(del);
    return li;
  };
  const items = [];
  S.shortcuts.forEach((sc, i) => {
    items.push(row(sc, [i]));
    if (sc.folder) sc.items.forEach((c, j) => items.push(row(c, [i, j])));
  });
  $("#sc-list").replaceChildren(...items);
  // the "add to" picker
  const pick = $("#sc-folder"), keep = pick.value;
  pick.replaceChildren(new Option("Not in a folder", ""),
    ...S.shortcuts.map((sc, i) => sc.folder ? new Option("In " + sc.name, i) : null).filter(Boolean));
  pick.value = [...pick.options].some(o => o.value === keep) ? keep : "";
  pick.hidden = pick.options.length < 2;
}

// Move the item at path "from" to just before path "to" ([i] = top level, [i, j] = inside folder i).
// Dropping a shortcut on a folder puts it inside; folders never go inside folders.
function moveShortcut(from, to, intoFolder = false) {
  const item = at2(from);
  const target = to[0] < S.shortcuts.length ? at2(to) : null;
  const folderOf = to.length > 1 ? S.shortcuts[to[0]] : null;
  if (item.folder && (intoFolder || folderOf)) return;
  if (from.length > 1) S.shortcuts[from[0]].items.splice(from[1], 1); else S.shortcuts.splice(from[0], 1);
  if (intoFolder) target.items.push(item);
  else if (folderOf) { const list = folderOf.items; const k = list.indexOf(target); list.splice(k < 0 ? list.length : k, 0, item); }
  else { const k = target ? S.shortcuts.indexOf(target) : -1; S.shortcuts.splice(k < 0 ? S.shortcuts.length : k, 0, item); }
  save(); renderShortcuts();
}

let dragFrom = null;
const scList = $("#sc-list");
scList.addEventListener("dragstart", e => {
  const li = e.target.closest("li"); if (!li) return;
  dragFrom = li.dataset.path.split(".").map(Number); li.classList.add("dragging");
});
scList.addEventListener("dragover", e => {
  e.preventDefault();
  const li = e.target.closest("li");
  $$("li.drop-in", scList).forEach(x => x !== li && x.classList.remove("drop-in"));
  // hovering a folder with a shortcut: it'll go inside
  if (li?.classList.contains("folder") && dragFrom && !at2(dragFrom).folder) li.classList.add("drop-in");
});
scList.addEventListener("drop", e => {
  e.preventDefault();
  const li = e.target.closest("li"); if (!li || !dragFrom) return;
  const to = li.dataset.path.split(".").map(Number);
  if (to.join() !== dragFrom.join()) moveShortcut(dragFrom, to, li.classList.contains("folder") && !at2(dragFrom).folder);
  dragFrom = null;
});
scList.addEventListener("dragend", () => { dragFrom = null; renderShortcuts(true); });

$("#sc-add").addEventListener("submit", e => {
  e.preventDefault();
  let url = $("#sc-url").value.trim();
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  if (!hostOf(url)) return;
  const item = { name: $("#sc-name").value.trim(), url };
  const fd = $("#sc-folder").value === "" ? null : S.shortcuts[+$("#sc-folder").value];
  (fd?.folder ? fd.items : S.shortcuts).push(item);
  $("#sc-name").value = $("#sc-url").value = "";
  save(); renderShortcuts();
});
$("#sc-new-folder").addEventListener("click", () => {
  S.shortcuts.push({ name: "New folder", folder: true, items: [] });
  save(); renderShortcuts();
  const inputs = $$("#sc-list .fold-name");
  const last = inputs[inputs.length - 1];
  last?.focus(); last?.select();
});

/* ---------------- images ---------------- */
// Downscale big uploads so storage stays small and the tab opens fast.
function fileToDataUrl(file, max = 2560, type = "image/jpeg") {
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
      resolve(c.toDataURL(type, 0.9));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Not an image")); };
    img.src = url;
  });
}

function addImage(src) {
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  S.imageHistory.unshift({ id, src });
  for (const old of S.imageHistory.slice(12)) mediaDel(old.src);
  S.imageHistory = S.imageHistory.slice(0, 12);
  S.image = id;
  S.bgType = "image";
  save(); applyBackground(); syncControls();
}

async function handleFile(file) {
  if (file?.type.startsWith("video/")) return handleVideo(file);
  if (!file || !file.type.startsWith("image/")) return;
  try {
    // moving pictures stay as they are (a canvas would freeze them); stills are shrunk.
    // Either way the picture goes in IndexedDB, so the settings every new tab reads stay small.
    if (await isAnimated(file)) addImage(await mediaPut(file));
    else addImage(await mediaPut(dataUrlBlob(await fileToDataUrl(file))));
  } catch (err) { alert(err.message); }
}

// Photos used to be kept inside the settings as data: URLs, megabytes that every new tab had to
// read before it could show anything. Move them to IndexedDB (an export or import brings them back in).
async function moveImagesOut() {
  const inline = S.imageHistory.filter(i => i.src.startsWith("data:"));
  if (!inline.length) return;
  for (const img of inline) {
    try {
      const key = "img-" + img.id;   // (the same key from every tab, so two tabs doing this at once agree)
      await mediaTx("readwrite", s => s.put(dataUrlBlob(img.src), key));
      const now = S.imageHistory.find(i => i.id === img.id);
      if (now?.src === img.src) now.src = "idb:" + key;   // unless it changed meanwhile
    } catch { /* stays where it is: it still works */ }
  }
  save();
}
function dataUrlBlob(url) {
  const [head, data] = url.split(",", 2), type = head.slice(5).split(";")[0] || "application/octet-stream";
  const bin = head.endsWith(";base64") ? atob(data) : decodeURIComponent(data);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type });
}
const blobDataUrl = blob => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(r.result);
  r.onerror = () => reject(r.error);
  r.readAsDataURL(blob);
});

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

let thumbsStale = false;
function renderThumbs() {
  // (full-size photos: only drawn while the panel is open, so a new tab doesn't decode them all)
  thumbsStale = !panel.classList.contains("open");
  if (thumbsStale) return;
  $("#img-history").replaceChildren(...S.imageHistory.map(img => {
    const d = document.createElement("div");
    if (img.src.startsWith("idb:")) mediaUrl(img.src).then(u => { d.style.backgroundImage = `url("${u}")`; }).catch(() => {});
    else d.style.backgroundImage = `url("${img.src.replace(/"/g, "%22")}")`;
    d.classList.toggle("active", img.id === S.image);
    d.addEventListener("click", () => { S.image = img.id; S.bgType = "image"; save(); applyBackground(); syncControls(); });
    const x = document.createElement("button");
    x.textContent = "✕";
    x.addEventListener("click", ev => {
      ev.stopPropagation();
      S.imageHistory = S.imageHistory.filter(i => i.id !== img.id);
      mediaDel(img.src);
      if (S.image === img.id) S.image = S.imageHistory[0]?.id ?? null;
      save(); applyBackground(); syncControls();
    });
    d.append(x);
    return d;
  }));
}

/* ---------------- controls ---------------- */
// fill font pickers
for (const id of ["font", "clock-font"]) {
  const sel = document.getElementById(id);
  if (id === "clock-font") sel.add(new Option("Same as text", "same"));
  for (const [key, [label, stack]] of Object.entries(FONTS)) {
    const o = new Option(label, key);
    if (stack) o.style.fontFamily = stack;
    sel.add(o);
  }
}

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
  ["surface-alpha", "surfaceAlpha", applyGlass],
  ["edge-width", "edgeWidth", applyGlass],
  ["edge-color", "edgeColor", applyGlass],
  ["edge-alpha", "edgeAlpha", applyGlass],
  ["shadow", "shadow", applyGlass],
  ["surf-clock", "surfClock", applyGlass],
  ["arrange-snap", "arrangeSnap", () => {}],
  ["search-suggest", "searchSuggest", () => closeSuggest()],
  ["player-lyrics", "playerLyrics", () => renderPlayer()],
  ["surf-weather", "surfWeather", applyGlass],
  ["surf-search", "surfSearch", applyGlass],
  ["surf-player", "surfPlayer", applyGlass],
  ["surf-shortcuts", "surfShortcuts", applyGlass],
  ["orbit-size", "orbitSize", applyLayout],
  ["viz-on", "vizOn", applyPlayer],
  ["viz-bars", "vizBars", applyPlayer],
  ["viz-height", "vizHeight", applyPlayer],
  ["viz-opacity", "vizOpacity", applyPlayer],
  ["glass-alpha", "glassAlpha", applyGlass],
  ["glass-sat", "glassSat", applyGlass],
  ["glass-shine", "glassShine", applyGlass],
  ["glass-radius", "glassRadius", applyGlass],
  ["glass-tint", "glassTint", applyGlass],
  ["font", "font", applyLayout],
  ["clock-font", "clockFont", applyLayout],
  ["custom-font", "customFont", applyLayout],
  ["clock-size", "clockSize", applyLayout],
  ["clock-weight", "clockWeight", applyLayout],
  ["scale", "scale", applyLayout],
  ["v-pos", "vPos", applyLayout],
  ["gear-autohide", "gearAutoHide", applyLayout],
  ["zen", "zen", applyLayout],
  ["show-clock", "showClock", applyLayout],
  ["show-date", "showDate", applyLayout],
  ["clock-seconds", "clockSeconds", applyLayout],
  ["dial-size", "dialSize", applyLayout],
  ["dial-numbers", "dialNumbers", applyLayout],
  ["dial-ticks", "dialTicks", applyLayout],
  ["dial-face", "dialFace", applyLayout],
  ["dial-sweep", "dialSweep", applyLayout],
  ["dial-digital", "dialDigital", applyLayout],
  ["dial-accent", "dialAccent", applyLayout],
  ["viz-thick", "vizThick", applyPlayer],
  ["viz-ring-size", "vizRingSize", applyPlayer],
  ["viz-spin", "vizSpin", applyPlayer],
  ["radius-split", "radiusSplit", () => {
    if (S.radiusSplit) {   // start every widget from the shared radius
      for (const [key] of RADII) S[key] = S.glassRadius;
      S.radiusSearch = { pill: Math.round(S.searchHeight / 2), rounded: S.glassRadius, square: 8 }[S.searchShape] ?? 29;
      syncControls();
    }
    applyGlass();
  }],
  ["radius-clock", "radiusClock", applyGlass],
  ["radius-weather", "radiusWeather", applyGlass],
  ["radius-search", "radiusSearch", applyGlass],
  ["radius-player", "radiusPlayer", applyGlass],
  ["radius-shortcuts", "radiusShortcuts", applyGlass],
  ["show-greeting", "showGreeting", applyLayout],
  ["user-name", "userName", applyLayout],
  ["show-weather", "showWeather", applyLayout],
  ["wx-forecast-on", "weatherForecast", () => { applyLayout(); queueWeather(); }],
  ["show-search", "showSearch", applyLayout],
  ["engine", "engine", applyLayout],
  ["show-shortcuts", "showShortcuts", applyLayout],
  ["show-labels", "showLabels", applyLayout],
  ["show-player", "showPlayer", applyLayout],
  ["player-art", "playerArt", applyPlayer],
  ["player-progress", "playerProgress", applyPlayer],
  ["player-source", "playerSource", applyPlayer],
  ["player-autohide", "playerAutoHide", applyPlayer],
  ["player-c1", "playerC1", applyPlayer],
  ["player-c2", "playerC2", applyPlayer],
  ["player-c3", "playerC3", applyPlayer],
  ["tab-title", "tabTitle", applyTab],
  ["tab-font", "tabFont", applyTab],
  ["tab-anim", "tabAnim", applyTab],
  ["tab-speed", "tabSpeed", applyTab],
  ["tab-emoji", "tabEmoji", applyTab],
  ["search-placeholder", "searchPlaceholder", applyLayout],
  ["search-newtab", "searchNewTab", () => {}],
  ["search-focus", "searchFocus", () => {}],
  ["search-height", "searchHeight", applyLayout],
  ["search-width", "searchWidth", applyLayout],
  ["search-icon", "searchIcon", applyLayout],
  ["search-beam", "searchBeam", applyLayout],
  ["beam-strength", "beamStrength", applyLayout],
  ["beam-speed", "beamSpeed", applyLayout],
  ["beam-length", "beamLength", applyLayout],
  ["beam-width", "beamWidth", applyLayout],
  ["beam-glow", "beamGlow", applyLayout],
  ["beam-c1", "beamC1", applyLayout],
  ["beam-c2", "beamC2", applyLayout],
  ["beam-c3", "beamC3", applyLayout],
];

function wireBinding([id, key, fn]) {
  const el = document.getElementById(id);
  el.addEventListener("input", async () => {
    const value = el.type === "checkbox" ? el.checked : el.type === "range" ? +el.value : el.value;
    // weather sends the chosen location to Open-Meteo, so ask first
    if (key === "showWeather" && value && !(await askLocationConsent())) { el.checked = false; return; }
    // the player talks to a helper app on this PC, which needs its own permission
    if (key === "showPlayer" && value && !(await askMediaPermission())) { el.checked = false; return; }
    // anything else that needs a permission first
    if (GATES[key] && value === true && !(await GATES[key]())) { el.checked = false; return; }
    S[key] = value;
    showOutput(el);
    if (key === "bgColor") S.bgType = "color";
    if (key.startsWith("grad")) S.bgType = "gradient";
    fn(); save(); syncSegments();
  });
}
BINDINGS.forEach(wireBinding);
function addBindings(list) { for (const b of list) { BINDINGS.push(b); wireBinding(b); } }

function showOutput(el) {
  const out = el.parentElement.querySelector("output");
  if (out) out.textContent = el.value + (el.dataset.unit || "");
}

// segmented pickers: [container id, settings key, apply fn]
const SEGMENTS = [
  ["bg-type", "bgType", applyBackground],
  ["text-theme", "textTheme", applyGlass],
  ["surface", "surface", applyGlass],
  ["dock-pos", "dockPos", applyLayout],
  ["canvas-dock", "canvasDock", () => {
    // a box stretched for tiles would be the wrong shape for a dock, and the other way round
    if (S.boxes?.shortcuts) { S.boxes = { ...S.boxes }; delete S.boxes.shortcuts; save(); }
    applyLayout();
  }],
  ["sidebar-side", "sidebarSide", applyLayout],
  ["side-place", "sidePlace", applyLayout],
  ["viz-place", "vizPlace", applyPlayer],
  ["viz-center", "vizCenter", applyPlayer],
  ["clock-style", "clockStyle", applyLayout],
  ["clock-format", "clockFormat", () => { tick(); applyTab(); }],
  ["viz-style", "vizStyle", applyPlayer],
  ["viz-bg", "vizBg", () => { applyPlayer(); bgReact(); }],
  ["layout-pick", "layout", applyLayout],
  ["wx-unit", "weatherUnit", () => queueWeather()],
  ["sc-align", "shortcutAlign", applyLayout],
  ["search-style", "searchStyle", applyLayout],
  ["search-shape", "searchShape", applyLayout],
  ["beam-colors", "beamColors", applyLayout],
  ["beam-show", "beamShow", applyLayout],
  ["beam-count", "beamCount", applyLayout],
  ["beam-dir", "beamDir", applyLayout],
  ["tab-icon", "tabIcon", applyTab],
  ["player-style", "playerStyle", applyPlayer],
  ["player-pos", "playerPos", applyPlayer],
  ["player-fx", "playerFx", applyPlayer],
  ["player-colors", "playerColors", applyPlayer],
  ["player-bg", "playerBg", applyPlayer],
];
function wireSegment([id, key, fn]) {
  $$(`#${id} button`).forEach(b => b.addEventListener("click", () => {
    S[key] = b.dataset.v; save(); fn(); syncSegments();
  }));
}
SEGMENTS.forEach(wireSegment);
function addSegments(list) { for (const sg of list) { SEGMENTS.push(sg); wireSegment(sg); } }

function syncSegments() {
  for (const [id, key] of SEGMENTS) {
    $$(`#${id} button`).forEach(b => b.classList.toggle("active", b.dataset.v === S[key]));
  }
  $$("[data-show]").forEach(g => g.hidden = g.dataset.show !== S.bgType);
  $("#custom-font-row").hidden = S.font !== "custom" && S.clockFont !== "custom";
  $("#vpos-row").hidden = ["corners", "orbit", "split", "sidebar", "bento", "header", "lock", "bottom", "custom"].includes(S.layout);
  $("#dock-pos-row").hidden = S.layout !== "dock";
  $("#canvas-dock-row").hidden = S.layout !== "custom";
  $("#sidebar-side-row").hidden = S.layout !== "sidebar";
  $("#orbit-row").hidden = S.layout !== "orbit";
  $("#side-place-row").hidden = !RAIL_LAYOUTS.includes(S.layout);
  $("#layout-extra").hidden = !["dock", "custom", "sidebar", "orbit", ...RAIL_LAYOUTS].includes(S.layout);
  $("#glass-sec").hidden = !["glass", "frosted"].includes(S.surface);
  $("#shine-row").hidden = S.surface !== "glass";
  $("#solid-sec").hidden = S.surface !== "solid";
  $("#edge-sec").hidden = ["glass", "none"].includes(S.surface);
  $("#surface-hint").textContent = {
    glass:   "Blurred, glossy glass with a bright rim.",
    frosted: "Blurred glass without the shine, with a plain border.",
    solid:   "A flat fill in the tint color. Pick dark text for light fills.",
    outline: "Just a border, nothing behind the content.",
    none:    "No boxes at all: everything sits right on the background.",
  }[S.surface];
  $("#viz-opts").hidden = !S.vizOn;
  $("#viz-ring-opts").hidden = S.vizPlace !== "ring";
  $("#analog-opts").hidden = S.clockStyle !== "analog";
  $("#radius-opts").hidden = !S.radiusSplit;
  $("#wx-settings").hidden = !S.showWeather;
  $("#beam-opts").hidden = !S.searchBeam;
  $("#beam-custom").hidden = S.beamColors !== "custom";
  $("#tab-speed-row").hidden = S.tabAnim === "none";
  $("#player-opts").hidden = !S.showPlayer;
  $("#player-fx-colors").hidden = S.playerFx === "none" && !S.vizOn;
  $("#player-custom").hidden = S.playerColors !== "custom";
  renderOrderList();
  $("#tab-emoji-row").hidden = S.tabIcon !== "emoji";
  $("#tab-image-row").hidden = S.tabIcon !== "image";
  $("#wx-current").textContent = S.weatherLoc?.name ?? "not set";
  for (const fn of onSync) fn();
  refreshPills();
}

// Slide a pill under the active button of every visible segmented picker.
// A picker that was hidden gets its pill placed without sliding.
function refreshPills() {
  for (const seg of $$(".seg")) {
    let pill = seg.querySelector(":scope > .seg-pill");
    if (!pill) {
      pill = document.createElement("span");
      pill.className = "seg-pill";
      seg.prepend(pill);
    }
    const active = seg.querySelector(":scope > button.active");
    if (!active || !seg.offsetParent) { delete pill.dataset.shown; continue; }
    const instant = !pill.dataset.shown;
    if (instant) pill.style.transition = "none";
    pill.style.width = active.offsetWidth + "px";
    pill.style.height = active.offsetHeight + "px";
    pill.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
    if (instant) { pill.offsetWidth; pill.style.transition = ""; }
    pill.dataset.shown = "1";
  }
}

function syncControls() {
  syncPanelControls();
  syncSegments();
}
// the switches, sliders and pickers in the panel (nothing on the page depends on these)
function syncPanelControls() {
  controlsStale = false;
  for (const [id, key] of BINDINGS) {
    const el = document.getElementById(id);
    if (el.type === "checkbox") el.checked = !!S[key]; else el.value = S[key];
    showOutput(el);
  }
  renderThumbs();
  syncColorButtons();
}

/* ---------------- color wheel ---------------- */
// HSV: hue is the angle round the wheel, saturation the distance from the centre,
// value (brightness) the slider. One picker is shared and moved under the active row.
function hexToHsv(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  let h = 0;
  if (d) {
    h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h, s: max ? d / max : 0, v: max };
}
function hsvToHex({ h, s, v }) {
  const f = n => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
  return "#" + [f(5), f(3), f(1)].map(x => Math.round(x * 255).toString(16).padStart(2, "0")).join("");
}
const isHex = v => /^#[0-9a-f]{6}$/i.test(v);

const cp = { el: $("#cpick"), input: null, btn: null, hsv: { h: 0, s: 0, v: 1 } };
const cpWheel = $(".cp-wheel", cp.el), cpVal = $(".cp-val", cp.el), cpHex = $(".cp-hex", cp.el);

function cpRender() {
  const { h, s, v } = cp.hsv, hex = hsvToHex(cp.hsv), r = cpWheel.clientWidth / 2;
  const a = h * Math.PI / 180;
  const knob = $(".cp-knob", cp.el);
  knob.style.left = r + r * s * Math.sin(a) + "px";
  knob.style.top = r - r * s * Math.cos(a) + "px";
  knob.style.background = hex;
  $(".cp-dim", cp.el).style.opacity = 1 - v;
  cpVal.value = Math.round(v * 100);
  cp.el.style.setProperty("--cp-track", `linear-gradient(to right, #000, ${hsvToHex({ h, s, v: 1 })})`);
  $(".cp-prev", cp.el).style.background = hex;
  if (document.activeElement !== cpHex) cpHex.value = hex;
}
function cpCommit() {
  cp.input.value = hsvToHex(cp.hsv);
  cp.input.dispatchEvent(new Event("input"));
  syncColorButtons();
}
function cpLoad() {
  if (isHex(cp.input.value)) cp.hsv = hexToHsv(cp.input.value);
  cpRender();
}

function closePicker() {
  cp.el.hidden = true;
  cp.btn?.classList.remove("active");
  cp.input = cp.btn = null;
}
function openPicker(btn) {
  if (cp.btn === btn) return closePicker();
  cp.btn?.classList.remove("active");
  cp.btn = btn;
  cp.input = document.getElementById(btn.dataset.for);
  btn.classList.add("active");
  btn.closest(".row").after(cp.el);
  cp.el.hidden = false;
  cpLoad();
  cp.el.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

function syncColorButtons() {
  $$(".color-btn").forEach(b => b.style.background = document.getElementById(b.dataset.for).value);
  // something else (a preset, an import) changed the color being edited
  if (cp.input && cp.input.value.toLowerCase() !== hsvToHex(cp.hsv)) cpLoad();
}

$$(".color-btn").forEach(b => b.addEventListener("click", () => openPicker(b)));

function wheelPick(e) {
  const rect = cpWheel.getBoundingClientRect(), r = rect.width / 2;
  const dx = e.clientX - rect.left - r, dy = e.clientY - rect.top - r;
  cp.hsv.h = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
  cp.hsv.s = Math.min(1, Math.hypot(dx, dy) / r);
  if (cp.hsv.v < .05) cp.hsv.v = 1;   // picking a hue on a black wheel should show it
  cpRender(); cpCommit();
}
cpWheel.addEventListener("pointerdown", e => { cpWheel.setPointerCapture(e.pointerId); wheelPick(e); });
cpWheel.addEventListener("pointermove", e => { if (cpWheel.hasPointerCapture(e.pointerId)) wheelPick(e); });
cpVal.addEventListener("input", () => { cp.hsv.v = cpVal.value / 100; cpRender(); cpCommit(); });
cpHex.addEventListener("input", () => {
  const v = cpHex.value.trim().replace(/^#?/, "#");
  if (isHex(v)) { cp.hsv = hexToHsv(v.toLowerCase()); cpRender(); cpCommit(); }
});
cpHex.addEventListener("blur", cpRender);
$(".cp-presets", cp.el).append(...["#ffffff", "#f2f2f7", "#8e8e93", "#1c1c1e", "#ff3b30", "#ff9500",
  "#ffcc00", "#34c759", "#00c7be", "#007aff", "#5856d6", "#ff2d55"].map(c => {
  const b = document.createElement("button");
  b.type = "button"; b.style.background = c; b.title = c;
  b.addEventListener("click", () => { cp.hsv = hexToHsv(c); cpRender(); cpCommit(); });
  return b;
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
  if (!open) closePicker();
  if (open) syncIfStale();
  panel.classList.toggle("open", open);
  if (open && thumbsStale) renderThumbs();
  panel.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("panel-open", open);
}
$("#open-settings").addEventListener("click", () => togglePanel(!panel.classList.contains("open")));
$("#close-settings").addEventListener("click", () => togglePanel(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") togglePanel(false); });
document.addEventListener("mousedown", e => {
  if (panel.classList.contains("open") && !panel.contains(e.target) && !$("#open-settings").contains(e.target) && !e.target.closest("#toast")) togglePanel(false);
});

$$(".tabs button").forEach(b => b.addEventListener("click", () => {
  closePicker();
  $$(".tabs button").forEach(x => x.classList.toggle("active", x === b));
  $$(".tab-body").forEach(t => t.hidden = t.dataset.tab !== b.dataset.tab);
  refreshPills();
}));

/* ---------------- import / export / reset ---------------- */
$("#export").addEventListener("click", async () => {
  // the photos live in IndexedDB: put them in the file, so it works on another computer too
  claimCanvas();   // the arrangement as it is on screen now, with the window size it is for
  const out = structuredClone(S);
  for (const img of out.imageHistory) {
    if (!img.src.startsWith("idb:")) continue;
    try {
      const blob = await mediaTx("readonly", s => s.get(img.src.slice(4)));
      if (blob && blob.size < 25e6) img.src = await blobDataUrl(blob);
    } catch {}
  }
  const blob = new Blob([JSON.stringify(out, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "lumen-tab-settings.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$("#import").addEventListener("change", async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    S = { ...structuredClone(DEFAULTS), ...data };
    save(); applyAll();
    moveImagesOut();
  } catch { alert("That file isn't a valid settings export."); }
  e.target.value = "";
});
$("#reset").addEventListener("click", () => {
  if (!confirm("Reset everything to defaults? You can undo it straight after.")) return;
  const before = structuredClone(S);   // all of it, uploaded images too, for Undo
  S = { ...structuredClone(DEFAULTS), tourOffered: before.tourOffered };   // (no need to offer the tour again)
  save(); applyAll();
  showToast("Everything is back to the defaults", "Undo", () => {
    S = before;
    save(); applyAll();
    showToast("Your settings are back");
  });
  clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, 12000);   // a little longer than usual to change your mind
});

/* ---------------- toast ---------------- */
// A short message at the bottom, optionally with one action (like Undo).
let toastTimer;
function showToast(text, actionLabel, action) {
  const t = $("#toast");
  clearTimeout(toastTimer);
  $("#toast-text").textContent = text;
  const btn = $("#toast-action");
  btn.hidden = !action;
  btn.textContent = actionLabel || "";
  btn.onclick = () => { hideToast(); action(); };
  t.hidden = false;
  t.classList.remove("out");
  toastTimer = setTimeout(hideToast, 6000);
}
function hideToast() {
  const t = $("#toast");
  if (t.hidden) return;
  t.classList.add("out");
  setTimeout(() => { t.hidden = true; t.classList.remove("out"); }, 250);
}

/* ---------------- settings search ---------------- */
// Every row in the panel becomes a search entry: its label, hint, section, tab,
// and the words on its buttons and options (so "vinyl" finds the player style).
// Rows that only show once another setting is on point at that setting instead.
const REVEALED_BY = {   // hidden group -> the control that shows it
  "beam-opts": "search-beam", "beam-custom": "beam-colors", "player-opts": "show-player", "viz-opts": "viz-on",
  "viz-ring-opts": "viz-place", "analog-opts": "clock-style", "radius-opts": "radius-split", "wx-settings": "show-weather",
  "player-fx-colors": "player-fx", "player-custom": "player-colors", "tab-speed-row": "tab-anim",
  "tab-emoji-row": "tab-icon", "tab-image-row": "tab-icon", "custom-font-row": "font", "glass-sec": "surface",
  "shine-row": "surface", "solid-sec": "surface", "edge-sec": "surface", "layout-extra": "layout-pick",
  "dock-pos-row": "layout-pick", "canvas-dock-row": "layout-pick", "sidebar-side-row": "layout-pick", "orbit-row": "layout-pick", "side-place-row": "layout-pick", "vpos-row": "layout-pick",
};
const clean = t => t.replace(/\s+/g, " ").trim();
// the closest group around el that only shows after another setting -> that setting's id
function revealer(el) {
  for (let n = el; n && !n.classList?.contains("tab-body"); n = n.parentElement) if (REVEALED_BY[n.id]) return REVEALED_BY[n.id];
  return null;
}
// a control's name: its row label, or else its section title
function controlName(id) {
  const ctl = document.getElementById(id);
  const lbl = ctl?.closest(".row, .block.stack")?.querySelector(".lbl");
  if (lbl) return clean([...lbl.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(""));
  return ctl?.closest(".sec")?.querySelector("h3")?.textContent.trim() || "another setting";
}
let searchIndex = null;
function buildSearchIndex() {
  const out = [];
  for (const body of $$(".tab-body")) {
    const tab = $(`.tabs button[data-tab="${body.dataset.tab}"]`).textContent.trim();
    for (const sec of $$(".sec", body)) {
      const h3 = $("h3", sec)?.textContent.trim() || "";
      const shown = sec.dataset.show ? $(`#bg-type button[data-v="${sec.dataset.show}"]`)?.textContent.trim() : "";
      if (h3) out.push({ el: sec, label: h3, hint: "", path: tab, words: "", tab: body.dataset.tab, section: true,
                         needs: sec.dataset.show ? "bg-type" : null, needsLabel: shown });
      for (const row of $$(".row, .block.stack", sec)) {
        const lbl = $(".lbl", row);
        if (!lbl) continue;
        const label = clean([...lbl.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(""));
        if (!label) continue;
        const words = [...$$("button, option", row)].map(b => b.textContent).join(" ");
        out.push({ el: row, label, hint: clean($("small", lbl)?.textContent || ""), path: tab + " › " + h3, words: clean(words),
                   tab: body.dataset.tab, needs: revealer(row) || (sec.dataset.show ? "bg-type" : null), needsLabel: shown });
      }
      // pickers without a label of their own (player styles, layouts, surfaces...): each choice is an entry
      for (const btn of $$(".block > .seg > button, .sec > .seg > button, .layouts > button", sec)) {
        const label = clean(btn.textContent);
        if (!label) continue;
        out.push({ el: btn, label, hint: "", path: tab + " › " + h3, words: btn.title || "", tab: body.dataset.tab, choice: true,
                   needs: revealer(btn) || (sec.dataset.show ? "bg-type" : null), needsLabel: shown });
      }
    }
  }
  return out;
}

// Higher is better: label starts with it > a word in the label does > label has it > the rest has it.
function scoreEntry(e, q) {
  const label = e.label.toLowerCase(), rest = (e.hint + " " + e.words + " " + e.path).toLowerCase();
  let score = 0;
  for (const w of q.split(" ").filter(Boolean)) {
    if (label.startsWith(w)) score += 100;
    else if (label.split(/[\s&/-]+/).some(p => p.startsWith(w))) score += 70;
    else if (label.includes(w)) score += 50;
    else if (rest.includes(w)) score += 25;
    else if (fuzzy(label, w)) score += 12;
    else return 0;
  }
  return score - label.length * .1 - (e.section ? 0 : 1) - (e.choice ? 2 : 0);   // shorter, then sections, then rows win ties
}
const fuzzy = (text, w) => { let i = 0; for (const c of text) if (c === w[i]) i++; return w.length > 2 && i === w.length; };

const setQ = $("#set-q"), setResults = $("#set-results"), setGhost = $("#set-ghost");
let results = [], activeResult = 0;
function highlight(label, q) {
  const esc = t => t.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  const words = q.split(" ").filter(Boolean).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!words.length) return esc(label);
  return esc(label).replace(new RegExp("(" + words.join("|") + ")", "gi"), "<mark>$1</mark>");
}
function runSearch() {
  searchIndex ??= buildSearchIndex();
  const q = setQ.value.toLowerCase().replace(/\s+/g, " ").trimStart();
  if (!q.trim()) { closeResults(); return; }
  results = searchIndex.map(e => [scoreEntry(e, q.trim()), e]).filter(([sc]) => sc > 0)
    .sort((a, b) => b[0] - a[0]).slice(0, 8).map(([, e]) => e);
  activeResult = 0;
  setResults.innerHTML = results.length ? results.map((e, i) => {
    const note = e.needs ? ` · under ${neededLabel(e)}` : "";
    return `<li role="option" data-i="${i}"${i === 0 ? ' class="active"' : ""}><span class="t">${highlight(e.label, q.trim())}</span><span class="p">${e.path}${note}</span></li>`;
  }).join("") : '<li class="none">No settings match</li>';
  setResults.hidden = false;
  setQ.setAttribute("aria-expanded", "true");
  updateGhost();
}
// what turns this row on, in words
function neededLabel(e) {
  return e.needs === "bg-type" ? e.needsLabel : controlName(e.needs);
}
// inline autocomplete: the rest of the top match's label, greyed out after what you typed (Tab takes it)
function updateGhost() {
  const typed = setQ.value, top = results[activeResult];
  const fits = top && typed && top.label.toLowerCase().startsWith(typed.toLowerCase());
  setGhost.innerHTML = fits ? `<b>${typed.replace(/[&<>]/g, "")}</b>${top.label.slice(typed.length).replace(/[&<>]/g, "")}` : "";
}
function closeResults() {
  setResults.hidden = true;
  setQ.setAttribute("aria-expanded", "false");
  setGhost.textContent = "";
  results = [];
}
function setActive(i) {
  if (!results.length) return;
  activeResult = (i + results.length) % results.length;
  $$("li", setResults).forEach((li, j) => li.classList.toggle("active", j === activeResult));
  $("li.active", setResults)?.scrollIntoView({ block: "nearest" });
  updateGhost();
}
function goToResult(e) {
  if (!e) return;
  closeResults();
  setQ.value = "";
  $(`.tabs button[data-tab="${e.tab}"]`).click();
  // a row that's hidden until something else is switched on: show where that is instead
  requestAnimationFrame(() => {
    // follow "only shows after..." links until something is on screen (Ring size -> Place -> Visualiser -> ...)
    let target = e.el;
    for (let hops = 0; !target.offsetParent && hops < 5; hops++) {
      const id = target === e.el && e.needs === "bg-type" ? "bg-type" : revealer(target);
      const ctl = id && document.getElementById(id);
      if (!ctl) break;
      target = ctl.closest(".row, .block, .layouts") || ctl;
    }
    target.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "center" });
    target.classList.remove("found");
    void target.offsetWidth;
    target.classList.add("found");
    setTimeout(() => target.classList.remove("found"), 1900);
    const control = !e.el.offsetParent ? null : e.el.matches("button") ? e.el : $("input:not([type=hidden]), select, button", e.el);
    control?.focus({ preventScroll: true });
  });
}
setQ.addEventListener("input", runSearch);
setQ.addEventListener("focus", () => { if (setQ.value.trim()) runSearch(); });
setQ.addEventListener("keydown", e => {
  if (e.key === "ArrowDown") { e.preventDefault(); setActive(activeResult + 1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); setActive(activeResult - 1); }
  else if (e.key === "Enter") { e.preventDefault(); goToResult(results[activeResult]); }
  else if ((e.key === "Tab" || e.key === "ArrowRight") && setGhost.textContent && setQ.selectionStart === setQ.value.length) {
    e.preventDefault();   // take the suggestion
    setQ.value = results[activeResult].label;
    runSearch();
  } else if (e.key === "Escape") {
    e.stopPropagation();   // close the list, not the panel
    if (setQ.value) { setQ.value = ""; closeResults(); } else setQ.blur();
  }
});
setResults.addEventListener("mousedown", e => {
  const li = e.target.closest("li[data-i]");
  if (li) { e.preventDefault(); goToResult(results[+li.dataset.i]); }
});
setResults.addEventListener("mousemove", e => {
  const li = e.target.closest("li[data-i]");
  if (li && +li.dataset.i !== activeResult) setActive(+li.dataset.i);
});
setQ.addEventListener("blur", () => setTimeout(closeResults, 120));
// "/" or Ctrl+F jumps to the search while the panel is open
document.addEventListener("keydown", e => {
  if (!panel.classList.contains("open") || e.target === setQ) return;
  const typing = /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== "checkbox" && e.target.type !== "range";
  if ((e.key === "/" && !typing) || (e.key === "f" && (e.ctrlKey || e.metaKey))) { e.preventDefault(); setQ.focus(); setQ.select(); }
});

/* ---------------- boot ---------------- */
// keep multiple open tabs in sync
api.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  if (changes.settings && !panel.classList.contains("open") && JSON.stringify(changes.settings.newValue) !== lastWritten) {
    S = { ...structuredClone(DEFAULTS), ...changes.settings.newValue };
    applyAll();
  }
  if (changes.weather?.newValue?.key === weatherKey() && S.showWeather) {
    renderWeather(changes.weather.newValue.data);
  }
});

// wait for widgets.js and profiles.js too, so their hooks see the first layout
const domReady = new Promise(r => document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", r, { once: true }) : r());
Promise.all([load(), domReady]).then(() => {
  applyAll(false);   // what you see first; the (closed) settings panel is filled in just after
  // reveal the widgets with their entrance animation once everything is in place
  requestAnimationFrame(() => { root.dataset.ready = ""; });
  if (S.searchFocus) $("#q").focus();
  requestIdleCallback(() => { syncIfStale(); moveImagesOut(); writeBoot(); }, { timeout: 600 });
});
