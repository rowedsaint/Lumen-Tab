"use strict";

const api = globalThis.browser ?? globalThis.chrome;
const store = api.storage.local;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const DEFAULTS = {
  bgType: "gradient",     // color | gradient | image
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

  layout: "center",       // center | left | corners | dock
  font: "system",
  clockFont: "same",
  customFont: "",
  clockSize: 84,
  clockWeight: 600,
  scale: 100,
  vPos: 26,
  gearAutoHide: false,

  tabTitle: "",            // empty = "New Tab"; may use {time} {date} {greeting}
  tabFont: "normal",       // key of TAB_FONTS
  tabAnim: "none",         // none | typewriter | scroll | cursor
  tabSpeed: 5,
  tabIcon: "default",      // default | emoji | image
  tabEmoji: "✨",
  tabIconImg: null,        // data: URL (uploaded) or https URL

  zen: false,
  showClock: true,
  showDate: true,
  clockSeconds: false,
  clock24: true,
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

// Lay a copy of the current background over the new one and fade it out.
// Skipped while a slider or the color wheel is being dragged (changes < 400ms apart).
let lastBgChange = 0;
function crossfadeBackground(bg) {
  const now = Date.now(), quiet = now - lastBgChange > 400;
  lastBgChange = now;
  if (!quiet || !("ready" in root.dataset) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (getComputedStyle(bg).display === "none") return;
  const old = bg.cloneNode(false);
  old.removeAttribute("id");
  old.className = "bg-old" + (bg.classList.contains("animate") ? " animate" : "");
  old.style.backgroundPosition = getComputedStyle(bg).backgroundPosition;
  old.addEventListener("animationend", () => old.remove());
  bg.after(old);
}

function applyBackground() {
  const bg = $("#bg");
  crossfadeBackground(bg);
  if (!["color", "gradient", "image"].includes(S.bgType)) S.bgType = "gradient";  // e.g. the old see-through mode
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

function fontStack(key) {
  if (key === "custom") {
    const name = S.customFont.replace(/["'\\;{}<>]/g, "").trim();
    return name ? `"${name}", ${SYSTEM_STACK}` : SYSTEM_STACK;
  }
  return (FONTS[key] || FONTS.system)[1];
}

let renderedLayout = null;
function applyLayout() {
  root.dataset.layout = S.layout;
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
  root.style.setProperty("--scale", S.scale / 100);
  root.style.setProperty("--v-pos", S.vPos + "vh");

  const visible = { clock: S.showClock, greeting: !S.showClock && S.showGreeting, weather: S.showWeather, search: S.showSearch, shortcuts: S.showShortcuts };
  for (const [name, on] of Object.entries(visible)) {
    $(`[data-widget="${name}"]`).classList.toggle("hidden", S.zen || !on);
  }
  $("#date").hidden = !S.showDate;

  if (renderedLayout !== S.layout) renderShortcuts();
  tick();
  queueWeather();
}

function applyAll() {
  applyBackground();
  applyGlass();
  applyLayout();
  renderShortcuts();
  applyTab();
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
  const greeting = S.showGreeting ? greetingFor(now) + (S.userName ? `, ${S.userName}` : "") : "";
  // With the clock hidden, the greeting gets its own card instead
  $("#greeting").textContent = S.showClock ? greeting : "";
  $("#greeting-card").textContent = S.showClock ? "" : greeting;
}
setInterval(tick, 1000);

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
    .replace(/\{time\}/gi, now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: !S.clock24 }))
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
  const anim = matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : S.tabAnim;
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

let shownFavicon = null;
function applyTab() {
  const href = faviconHref();
  if (href !== shownFavicon) {
    // swapping the element (not just its href) makes every browser pick the change up
    const link = document.createElement("link");
    link.rel = "icon";
    link.href = href;
    $('link[rel="icon"]').replaceWith(link);
    $("#tab-prev-icon").src = href;
    shownFavicon = href;
  }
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
$("#search").addEventListener("submit", e => {
  e.preventDefault();
  const q = $("#q").value.trim();
  if (!q) return;
  const looksLikeUrl = /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(q) && !q.includes(" ");
  const url = /^https?:\/\//i.test(q) ? q : looksLikeUrl ? "https://" + q : S.engine + encodeURIComponent(q);
  if (S.searchNewTab) { window.open(url, "_blank", "noopener"); $("#q").value = ""; }
  else location.href = url;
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
  const dock = S.layout === "dock";
  renderedLayout = S.layout;
  const wrap = $("#shortcuts");
  wrap.classList.toggle("glass", dock);        // dock = one glass bar, others = glass tiles
  wrap.replaceChildren(...S.shortcuts.map((sc, i) => {
    const a = document.createElement("a");
    a.style.setProperty("--i", i);   // staggers the entrance animation
    a.className = dock ? "sc" : "sc glass";
    a.href = sc.url;
    a.title = sc.name;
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
  ["clock-24", "clock24", applyLayout],
  ["show-greeting", "showGreeting", applyLayout],
  ["user-name", "userName", applyLayout],
  ["show-weather", "showWeather", applyLayout],
  ["wx-forecast-on", "weatherForecast", () => { applyLayout(); queueWeather(); }],
  ["show-search", "showSearch", applyLayout],
  ["engine", "engine", applyLayout],
  ["show-shortcuts", "showShortcuts", applyLayout],
  ["show-labels", "showLabels", applyLayout],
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

for (const [id, key, fn] of BINDINGS) {
  const el = document.getElementById(id);
  el.addEventListener("input", async () => {
    const value = el.type === "checkbox" ? el.checked : el.type === "range" ? +el.value : el.value;
    // weather sends the chosen location to Open-Meteo, so ask first
    if (key === "showWeather" && value && !(await askLocationConsent())) { el.checked = false; return; }
    S[key] = value;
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

// segmented pickers: [container id, settings key, apply fn]
const SEGMENTS = [
  ["bg-type", "bgType", applyBackground],
  ["text-theme", "textTheme", applyGlass],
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
];
for (const [id, key, fn] of SEGMENTS) {
  $$(`#${id} button`).forEach(b => b.addEventListener("click", () => {
    S[key] = b.dataset.v; save(); fn(); syncSegments();
  }));
}

function syncSegments() {
  for (const [id, key] of SEGMENTS) {
    $$(`#${id} button`).forEach(b => b.classList.toggle("active", b.dataset.v === S[key]));
  }
  $$("[data-show]").forEach(g => g.hidden = g.dataset.show !== S.bgType);
  $("#custom-font-row").hidden = S.font !== "custom" && S.clockFont !== "custom";
  $("#vpos-row").hidden = S.layout === "corners";
  $("#wx-settings").hidden = !S.showWeather;
  $("#beam-opts").hidden = !S.searchBeam;
  $("#beam-custom").hidden = S.beamColors !== "custom";
  $("#tab-speed-row").hidden = S.tabAnim === "none";
  $("#tab-emoji-row").hidden = S.tabIcon !== "emoji";
  $("#tab-image-row").hidden = S.tabIcon !== "image";
  $("#wx-current").textContent = S.weatherLoc?.name ?? "not set";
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
    pill.style.transform = "translateX(" + active.offsetLeft + "px)";
    if (instant) { pill.offsetWidth; pill.style.transition = ""; }
    pill.dataset.shown = "1";
  }
}

function syncControls() {
  for (const [id, key] of BINDINGS) {
    const el = document.getElementById(id);
    if (el.type === "checkbox") el.checked = !!S[key]; else el.value = S[key];
    showOutput(el);
  }
  syncSegments();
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
  panel.classList.toggle("open", open);
  panel.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("panel-open", open);
}
$("#open-settings").addEventListener("click", () => togglePanel(!panel.classList.contains("open")));
$("#close-settings").addEventListener("click", () => togglePanel(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") togglePanel(false); });
document.addEventListener("mousedown", e => {
  if (panel.classList.contains("open") && !panel.contains(e.target) && !$("#open-settings").contains(e.target)) togglePanel(false);
});

$$(".tabs button").forEach(b => b.addEventListener("click", () => {
  closePicker();
  $$(".tabs button").forEach(x => x.classList.toggle("active", x === b));
  $$(".tab-body").forEach(t => t.hidden = t.dataset.tab !== b.dataset.tab);
  refreshPills();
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
  if (area !== "local") return;
  if (changes.settings && !panel.classList.contains("open")) {
    S = { ...structuredClone(DEFAULTS), ...changes.settings.newValue };
    applyAll();
  }
  if (changes.weather?.newValue?.key === weatherKey() && S.showWeather) {
    renderWeather(changes.weather.newValue.data);
  }
});

load().then(() => {
  applyAll();
  // reveal the widgets with their entrance animation once everything is in place
  requestAnimationFrame(() => { root.dataset.ready = ""; });
  if (S.searchFocus) $("#q").focus();
});
