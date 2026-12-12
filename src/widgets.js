"use strict";
// Extra widgets: calendar, world clocks, timer / Pomodoro / countdown, recently
// closed tabs, plus keyboard shortcuts. Loaded after newtab.js and uses its
// helpers ($, S, save, addBindings, addSegments, onLayout, onSync, GATES...).

/* ---------------- calendar ---------------- */
let calOffset = 0;   // months away from this one, while browsing with the arrows

function isoWeek(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  return Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
}

function renderCalendar() {
  if (!S.showCalendar) return;
  const today = new Date();
  const first = new Date(today.getFullYear(), today.getMonth() + calOffset, 1);
  $("#cal-title").textContent = first.toLocaleDateString([], { month: "long", year: "numeric" });
  $("#cal-title").title = calOffset ? "Back to today" : "";
  const startDay = S.calWeekStart === "sun" ? 0 : 1;
  const lead = (first.getDay() - startDay + 7) % 7;
  const grid = $("#cal-grid");
  grid.classList.toggle("weeks", S.calWeekNums);
  const cells = [];
  if (S.calWeekNums) cells.push('<span class="wk"></span>');
  for (let i = 0; i < 7; i++) {   // weekday initials, in your language
    const d = new Date(2024, 0, 7 + startDay + i);   // 7 Jan 2024 was a Sunday
    cells.push(`<span class="dow">${d.toLocaleDateString([], { weekday: "narrow" })}</span>`);
  }
  const start = new Date(first);
  start.setDate(1 - lead);
  for (let w = 0; w < 6; w++) {
    const rowStart = new Date(start);
    rowStart.setDate(start.getDate() + w * 7);
    if (w > 3 && rowStart.getMonth() !== first.getMonth()) break;   // only as many weeks as the month needs
    if (S.calWeekNums) {
      const thu = new Date(rowStart); thu.setDate(rowStart.getDate() + ((4 - rowStart.getDay() + 7) % 7));
      cells.push(`<span class="wk">${isoWeek(thu)}</span>`);
    }
    for (let i = 0; i < 7; i++) {
      const d = new Date(rowStart);
      d.setDate(rowStart.getDate() + i);
      const cls = [d.getMonth() !== first.getMonth() && "out", d.toDateString() === today.toDateString() && "today",
                   (d.getDay() === 0 || d.getDay() === 6) && "we"].filter(Boolean).join(" ");
      cells.push(`<span class="${cls}">${d.getDate()}</span>`);
    }
  }
  grid.innerHTML = cells.join("");
}
$("#cal-prev").addEventListener("click", () => { calOffset--; renderCalendar(); });
$("#cal-next").addEventListener("click", () => { calOffset++; renderCalendar(); });
$("#cal-title").addEventListener("click", () => { calOffset = 0; renderCalendar(); });

/* ---------------- world clocks ---------------- */
const ALL_ZONES = (() => { try { return Intl.supportedValuesOf("timeZone"); } catch { return []; } })();
const cityOf = tz => tz.split("/").pop().replace(/_/g, " ");
// "amsterdam", "New York", "Asia/Tokyo" -> a real time zone, or null
function findZone(text) {
  const t = text.trim().toLowerCase().replace(/\s+/g, "_");
  if (!t) return null;
  return ALL_ZONES.find(z => z.toLowerCase() === t) || ALL_ZONES.find(z => z.toLowerCase().endsWith("/" + t))
      || ALL_ZONES.find(z => cityOf(z).toLowerCase().replace(/ /g, "_").startsWith(t)) || null;
}
$("#tz-list").replaceChildren(...ALL_ZONES.map(z => new Option(z, cityOf(z))));

function zoneOffsetMinutes(tz, at) {   // minutes ahead of UTC
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric",
  }).formatToParts(at).map(p => [p.type, p.value]));
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
  return Math.round((asUtc - Math.floor(at.getTime() / 60000) * 60000) / 60000);   // whole minutes, so seconds never round it off
}
function renderWorldclocks() {
  if (!S.showWorldclock) return;
  const now = new Date(), here = -now.getTimezoneOffset(), h12 = S.clockFormat !== "24";
  const rows = S.worldClocks.map(c => {
    let time = "", diff = "", day = "";
    try {
      time = now.toLocaleTimeString([], { timeZone: c.tz, hour: h12 ? "numeric" : "2-digit", minute: "2-digit", hour12: h12 });
      const off = zoneOffsetMinutes(c.tz, now) - here;
      const dayDiff = Math.round((new Date(now.toLocaleString("en-US", { timeZone: c.tz })).setHours(0, 0, 0, 0)
                      - new Date(now).setHours(0, 0, 0, 0)) / 864e5);
      day = dayDiff > 0 ? "Tomorrow" : dayDiff < 0 ? "Yesterday" : "Today";
      diff = off === 0 ? "" : (off > 0 ? "+" : "−") + Math.floor(Math.abs(off) / 60) + (Math.abs(off) % 60 ? ":" + String(Math.abs(off) % 60).padStart(2, "0") : "") + "h";
    } catch { time = "?"; }
    const esc = t => t.replace(/[&<>]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[ch]);
    return `<li><span class="wc-name">${esc(c.label || cityOf(c.tz))}<small>${day}${diff ? ", " + diff : ""}</small></span><span class="wc-time">${time}</span></li>`;
  });
  $("#wc-list").innerHTML = rows.join("") || '<li class="muted small">Add cities in Customise → Widgets</li>';
}
function renderZoneSettings() {
  $("#wc-zones").replaceChildren(...S.worldClocks.map((c, i) => {
    const li = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = c.label || cityOf(c.tz);
    const tz = document.createElement("small");
    tz.textContent = c.tz;
    const del = document.createElement("button");
    del.textContent = "✕";
    del.title = "Remove";
    del.addEventListener("click", () => { S.worldClocks.splice(i, 1); save(); renderZoneSettings(); renderWorldclocks(); });
    li.append(name, tz, del);
    return li;
  }));
}
$("#wc-add").addEventListener("submit", e => {
  e.preventDefault();
  const zone = findZone($("#wc-zone").value);
  $("#wc-zone").setCustomValidity(zone ? "" : "No time zone found for that city. Try a big city nearby, or a zone like Europe/Paris.");
  if (!zone) { $("#wc-zone").reportValidity(); return; }
  S.worldClocks.push({ tz: zone, label: $("#wc-label").value.trim() || cityOf(zone) });
  $("#wc-zone").value = $("#wc-label").value = "";
  save(); renderZoneSettings(); renderWorldclocks();
});
$("#wc-zone").addEventListener("input", () => $("#wc-zone").setCustomValidity(""));

/* ---------------- timer, Pomodoro, countdown ---------------- */
const tr = () => S.timerRun;   // { endAt, left, phase, done } — saved, so every tab agrees
function phaseLength(phase = tr().phase) {
  if (S.timerMode === "timer") return S.timerMinutes * 60000;
  if (phase === "break") return S.pomoBreak * 60000;
  if (phase === "long") return S.pomoLong * 60000;
  return S.pomoFocus * 60000;
}
const remaining = () => tr().endAt ? tr().endAt - Date.now() : tr().left ?? phaseLength();
const fmtLeft = ms => {
  const t = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, sec = t % 60;
  return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(sec).padStart(2, "0");
};

function chime() {
  if (!S.timerSound) return;
  try {
    const ac = new AudioContext();
    [[880, 0], [1175, .18], [1568, .36]].forEach(([hz, at]) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine"; o.frequency.value = hz;
      g.gain.setValueAtTime(0, ac.currentTime + at);
      g.gain.linearRampToValueAtTime(.18, ac.currentTime + at + .02);
      g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + at + .9);
      o.connect(g).connect(ac.destination);
      o.start(ac.currentTime + at); o.stop(ac.currentTime + at + 1);
    });
    setTimeout(() => ac.close(), 2000);
  } catch { /* no audio: fine */ }
}

function nextPhase() {
  const r = tr();
  if (r.phase === "focus") { r.done++; r.phase = r.done % 4 === 0 ? "long" : "break"; }
  else r.phase = "focus";
}
function timerToggle() {
  const r = tr();
  if (r.endAt) { r.left = r.endAt - Date.now(); r.endAt = null; }
  else { r.endAt = Date.now() + (r.left ?? phaseLength()); r.left = null; }
  save(); renderTimer();
}
function timerReset() {
  S.timerRun = { endAt: null, left: null, phase: "focus", done: S.timerMode === "pomodoro" ? tr().done : 0 };
  save(); renderTimer();
}
function timerSkip() {
  const running = !!tr().endAt;
  nextPhase();
  tr().left = null;
  tr().endAt = running ? Date.now() + phaseLength() : null;
  save(); renderTimer();
}

const PHASE_NAMES = { focus: "Focus", break: "Break", long: "Long break" };
function renderTimer() {
  if (!S.showTimer) return;
  const box = $("#timer"), mode = S.timerMode;
  box.dataset.mode = mode;
  if (mode === "countdown") {
    const to = S.countdownTo ? new Date(S.countdownTo) : null;
    $("#tm-label").textContent = S.countdownLabel || (to ? to.toLocaleDateString([], { day: "numeric", month: "long", year: "numeric" }) : "Countdown");
    if (!to || isNaN(to)) { $("#tm-time").textContent = "–"; $("#tm-sub").textContent = "Pick a date in Customise → Widgets"; return; }
    const ms = to - Date.now();
    if (ms <= 0) { $("#tm-time").textContent = "🎉"; $("#tm-sub").textContent = "It's here"; return; }
    const d = Math.floor(ms / 864e5);
    $("#tm-time").textContent = d >= 1 ? d + (d === 1 ? " day" : " days") : fmtLeft(ms);
    $("#tm-sub").textContent = d >= 1 ? `${Math.floor(ms / 36e5) % 24}h ${Math.floor(ms / 6e4) % 60}m` : "to go";
    $("#tm-fill").style.width = "0";
    return;
  }
  const r = tr(), left = remaining(), total = phaseLength();
  $("#tm-label").textContent = mode === "pomodoro" ? PHASE_NAMES[r.phase] : "Timer";
  $("#tm-time").textContent = fmtLeft(left);
  $("#tm-sub").textContent = mode === "pomodoro" ? "" : r.endAt || r.left != null ? "" : `${S.timerMinutes} min`;
  $("#tm-fill").style.width = Math.min(100, Math.max(0, (1 - left / total) * 100)).toFixed(2) + "%";
  const toggle = $("#tm-toggle");
  toggle.classList.toggle("is-playing", !!r.endAt);
  toggle.setAttribute("aria-label", r.endAt ? "Pause" : "Start");
  box.classList.toggle("running", !!r.endAt);
  box.dataset.phase = mode === "pomodoro" ? r.phase : "";
  $("#tm-dots").innerHTML = mode === "pomodoro"
    ? Array.from({ length: 4 }, (_, i) => `<i class="${i < r.done % 4 || (r.done && r.done % 4 === 0 && r.phase === "long") ? "on" : ""}"></i>`).join("")
    : "";
}
// The tab you're looking at notices when time's up; it chimes and (Pomodoro) starts the next phase.
function timerCheck() {
  const r = tr();
  if (!S.showTimer || S.timerMode === "countdown" || !r.endAt || r.endAt > Date.now() || document.hidden) return;
  const late = Date.now() - r.endAt > 10000;
  if (!late) chime();
  if (S.timerMode === "pomodoro") { nextPhase(); r.endAt = Date.now() + phaseLength(); }
  else { r.endAt = null; r.left = null; }
  save();
  $("#timer").animate([{ scale: 1 }, { scale: 1.04 }, { scale: 1 }], { duration: 600, easing: "ease-in-out" });
}
$("#tm-toggle").addEventListener("click", timerToggle);
$("#tm-reset").addEventListener("click", timerReset);
$("#tm-skip").addEventListener("click", timerSkip);

/* ---------------- recently closed tabs ---------------- */
GATES.showRecent = async () => {
  try { return await api.permissions.request({ permissions: ["sessions", "tabs"] }); } catch { return false; }
};
let recentWired = false;
const noteRow = text => Object.assign(document.createElement("li"), { className: "muted small", textContent: text });
async function renderRecent() {
  if (!S.showRecent) return;
  const list = $("#recent-list");
  if (!api.sessions) {   // the API can need a fresh page after the permission is granted
    updateList(list, "reload", () => [noteRow("Reload this tab to finish turning this on")]);
    return;
  }
  if (!recentWired) { api.sessions.onChanged.addListener(renderRecent); recentWired = true; }
  let items = [];
  try { items = await api.sessions.getRecentlyClosed({ maxResults: 25 }); } catch { /* ignore */ }
  const own = location.href.split("#")[0];
  const shown = items.filter(({ tab }) => !tab || (tab.url && !/^about:(newtab|home|blank)/.test(tab.url) && !tab.url.startsWith(own))).slice(0, S.recentCount);
  // (rebuilt only when the list really changed: see updateList)
  const sig = JSON.stringify(shown.map(({ tab, window: win }) => tab ? [tab.sessionId, tab.url, tab.title, tab.favIconUrl] : [win.sessionId, win.tabs?.length]));
  updateList(list, sig, () => shown.length ? shown.map(recentRow) : [noteRow("Nothing closed yet")]);
}
function recentRow({ tab, window: win }) {
  const li = document.createElement("li");
  const row = document.createElement("a");   // a real link: middle-click and Ctrl+click open it in a new tab
  row.className = "rc-row";
  row.href = tab ? tab.url : "#";
  const img = document.createElement("img");
  img.alt = "";
  if (tab) {
    img.src = tab.favIconUrl && !tab.favIconUrl.startsWith("chrome:") ? tab.favIconUrl : iconFor(tab.url);
    img.addEventListener("error", () => { img.src = "icons/icon.svg"; }, { once: true });
  } else img.src = "icons/icon.svg";
  const text = document.createElement("span");
  const name = document.createElement("span");   // (its own element, so a long title ends in …)
  name.className = "rc-title";
  name.textContent = tab ? (tab.title || tab.url) : `Window · ${win.tabs?.length || 0} tabs`;
  const host = document.createElement("small");
  host.textContent = tab ? hostOf(tab.url) || "" : "";
  text.append(name, host);
  row.append(img, text);
  row.title = tab ? `Reopen ${tab.url}` : "Reopen this window";
  row.addEventListener("click", e => {
    if (!tab) { e.preventDefault(); reopenClosed(win, null); return; }
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;   // the browser opens the link itself
    e.preventDefault();
    reopenClosed(tab, tab.url);
  });
  li.append(row);
  return li;
}

// Bring a closed tab back with Firefox's own restore (its history comes back too), and make sure you
// see it: Firefox may put it back in another window. If it can't be restored (the list was out of
// date), the page opens in this tab instead.
async function reopenClosed(item, url) {
  try {
    const back = await api.sessions.restore(item.sessionId);
    const tab = back?.tab;
    if (!tab) return;   // a whole window: Firefox opens and focuses it
    await api.tabs.update(tab.id, { active: true });
    await api.windows?.update(tab.windowId, { focused: true });
  } catch {
    if (url) location.assign(url);
  }
}

/* ---------------- keyboard shortcuts ---------------- */
// [action, what it does, default key]. Your own keys live in S.keymap.
const ACTIONS = [
  ["search", "Search the web", "/"],
  ["settings", "Open or close Customise", ","],
  ["arrange", "Arrange widgets", "e"],
  ["zen", "Focus mode", "z"],
  ["shortcuts", "Open shortcut 1 – 9", "1"],
  ["play", "Play / pause", "k"],
  ["prev", "Previous song", "j"],
  ["next", "Next song", "l"],
  ["timer", "Start or pause the timer", "t"],
  ["timerReset", "Reset the timer", "r"],
  ["background", "Next background from your history", "b"],
  ["help", "Show these keys", "?"],
];
const keyFor = action => S.keymap?.[action] ?? ACTIONS.find(a => a[0] === action)[2];
const keyLabel = (k, action) => !k ? "Off" : action === "shortcuts" ? "1 – 9" : k === " " ? "Space" : k.length === 1 ? k.toUpperCase() : k;
function renderKeysHelp() {
  $("#keys-list").innerHTML = "";
  for (const [action, what] of ACTIONS) {
    const k = keyFor(action);
    if (!k) continue;
    const li = document.createElement("li");
    li.innerHTML = "<span></span><kbd></kbd>";
    li.firstChild.textContent = what;
    li.lastChild.textContent = keyLabel(k, action);
    $("#keys-list").append(li);
  }
  $("#keys-list").insertAdjacentHTML("beforeend", "<li><span>Leave the search box</span><kbd>Esc</kbd></li>" +
    "<li><span>Undo a move or resize</span><kbd>Ctrl Z</kbd></li><li><span>Redo it</span><kbd>Ctrl Shift Z</kbd></li>");
}
function toggleKeysHelp(show = $("#keys-help").hidden) {
  if (show) renderKeysHelp();
  $("#keys-help").hidden = !show;
}

// the list in Customise: click a key, press the new one
let capturing = null;   // { action, button }
function renderKeymap() {
  $("#keymap").replaceChildren(...ACTIONS.map(([action, what]) => {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.textContent = what;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "kbd-btn";
    btn.dataset.action = action;
    const k = keyFor(action);
    btn.textContent = keyLabel(k, action);
    btn.classList.toggle("off", !k);
    btn.classList.toggle("changed", action in (S.keymap || {}));
    btn.title = action === "shortcuts" ? "Press any key to turn 1 – 9 on, Backspace to turn them off" : "Click, then press a key";
    btn.addEventListener("click", () => startCapture(action, btn));
    li.append(label, btn);
    return li;
  }));
}
function startCapture(action, btn) {
  stopCapture();
  capturing = { action, btn };
  btn.classList.add("listening");
  btn.textContent = "Press a key…";
}
function stopCapture() {
  if (!capturing) return;
  capturing = null;
  renderKeymap();
}
const RESERVED = ["Escape", "Tab", "Enter", "Shift", "Control", "Alt", "Meta", "AltGraph", "CapsLock", "ContextMenu", "OS"];
window.addEventListener("keydown", e => {
  if (!capturing) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  const { action } = capturing;
  if (e.key === "Escape") return stopCapture();
  if (RESERVED.includes(e.key) || e.ctrlKey || e.metaKey || e.altKey) return;   // keep listening
  S.keymap = { ...S.keymap };
  if (e.key === "Backspace" || e.key === "Delete") S.keymap[action] = "";
  else if (action === "shortcuts") S.keymap[action] = "1";   // the digits themselves can't move, only switch on/off
  else {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (/^[1-9]$/.test(k) && keyFor("shortcuts")) { flashKey(capturing.btn, "1 – 9 open shortcuts"); return; }
    // a key already in use swaps places, so nothing ends up with two jobs
    const other = ACTIONS.find(([a]) => a !== action && a !== "shortcuts" && keyFor(a) === k);
    if (other) S.keymap[other[0]] = keyFor(action);
    S.keymap[action] = k;
  }
  for (const [a, , def] of ACTIONS) if (S.keymap[a] === def) delete S.keymap[a];   // back to the default: forget it
  save();
  stopCapture();
}, true);
function flashKey(btn, text) {
  btn.textContent = text;
  btn.classList.add("clash");
  setTimeout(() => { btn.classList.remove("clash"); if (capturing?.btn === btn) btn.textContent = "Press a key…"; }, 1200);
}
document.addEventListener("pointerdown", e => { if (capturing && e.target !== capturing.btn) stopCapture(); });
$("#keymap-reset").addEventListener("click", () => { S.keymap = {}; save(); renderKeymap(); });

function nextBackground() {
  const pics = S.imageHistory;
  if (S.bgType === "video" && S.videoHistory.length > 1) {
    const i = S.videoHistory.findIndex(v => v.id === S.video);
    S.video = S.videoHistory[(i + 1) % S.videoHistory.length].id;
  } else if (S.bgType === "live") {
    const scenes = ["aurora", "blobs", "waves", "stars", "bokeh"];
    S.liveScene = scenes[(scenes.indexOf(S.liveScene) + 1) % scenes.length];
  } else if (pics.length) {
    const i = S.bgType === "image" ? pics.findIndex(p => p.id === S.image) : -1;
    S.image = pics[(i + 1) % pics.length].id;
    S.bgType = "image";
  } else return;
  save(); applyBackground(); syncControls();
}
$("#keys-help").addEventListener("mousedown", e => { if (e.target.id === "keys-help") toggleKeysHelp(false); });
$("#keys-show").addEventListener("click", () => { togglePanel(false); toggleKeysHelp(true); });

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !$("#keys-help").hidden) { toggleKeysHelp(false); return; }
  if (!S.keysOn || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  const t = e.target;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) return;
  const panelOpen = panel.classList.contains("open");
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (keyFor("settings") && key === keyFor("settings")) { e.preventDefault(); togglePanel(!panelOpen); return; }
  if (panelOpen || "arranging" in root.dataset && key !== keyFor("arrange")) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const is = action => keyFor(action) && k === keyFor(action) && action !== "shortcuts";
  if (is("search") && S.showSearch && !S.zen) { e.preventDefault(); $("#q").focus(); }
  else if (is("arrange")) setArranging(!("arranging" in root.dataset));
  else if (is("zen")) { S.zen = !S.zen; save(); applyLayout(); syncControls(); }
  else if (is("help")) toggleKeysHelp();
  else if (is("play")) mediaCommand("toggle");
  else if (is("prev")) mediaCommand("prev");
  else if (is("next")) mediaCommand("next");
  else if (is("timer") && S.showTimer && S.timerMode !== "countdown") timerToggle();
  else if (is("timerReset") && S.showTimer) timerReset();
  else if (is("background")) nextBackground();
  else if (/^[1-9]$/.test(k) && keyFor("shortcuts") && S.showShortcuts) {
    const tile = $$("#shortcuts > .sc")[+k - 1];
    if (tile?.classList.contains("sc-folder")) tile.click();
    else if (tile) location.href = tile.href;
  }
});

/* ---------------- settings & hooks ---------------- */
addBindings([
  ["show-calendar", "showCalendar", applyLayout],
  ["cal-weeknums", "calWeekNums", renderCalendar],
  ["show-worldclock", "showWorldclock", applyLayout],
  ["show-timer", "showTimer", applyLayout],
  ["timer-minutes", "timerMinutes", () => { if (S.timerMode === "timer" && !tr().endAt) tr().left = null; renderTimer(); }],
  ["pomo-focus", "pomoFocus", renderTimer],
  ["pomo-break", "pomoBreak", renderTimer],
  ["pomo-long", "pomoLong", renderTimer],
  ["countdown-to", "countdownTo", renderTimer],
  ["countdown-label", "countdownLabel", renderTimer],
  ["timer-sound", "timerSound", () => {}],
  ["show-recent", "showRecent", applyLayout],
  ["recent-count", "recentCount", renderRecent],
  ["keys-on", "keysOn", () => {}],
]);
addSegments([
  ["cal-week-start", "calWeekStart", renderCalendar],
  ["timer-mode", "timerMode", () => { S.timerRun = { endAt: null, left: null, phase: "focus", done: 0 }; renderTimer(); }],
]);

onLayout.push(() => { renderCalendar(); renderWorldclocks(); renderTimer(); renderRecent(); });
onSync.push(() => {
  $("#cal-opts").hidden = !S.showCalendar;
  $("#wc-opts").hidden = !S.showWorldclock;
  $("#timer-opts").hidden = !S.showTimer;
  $("#recent-opts").hidden = !S.showRecent;
  $("#keymap-group").hidden = !S.keysOn;
  if (!capturing) renderKeymap();
  $("#timer-only").hidden = S.timerMode !== "timer";
  $("#pomo-only").hidden = S.timerMode !== "pomodoro";
  $("#countdown-only").hidden = S.timerMode !== "countdown";
  renderZoneSettings();
});

// clocks and timers move on every second; the calendar rolls over at midnight
let lastDay = new Date().toDateString();
setInterval(() => {
  if (document.hidden) return;
  renderWorldclocks();
  timerCheck();
  renderTimer();
  if (new Date().toDateString() !== lastDay) { lastDay = new Date().toDateString(); calOffset = 0; renderCalendar(); }
}, 1000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) { renderRecent(); timerCheck(); } });
