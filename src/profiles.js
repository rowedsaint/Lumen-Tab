"use strict";
// Themes: ready-made looks (presets) and your own saved setups (profiles).
// Loaded after newtab.js and uses its helpers.

// A preset only changes how things look, never your shortcuts, widgets or layout.
const LOOK_KEYS = [
  "bgType", "bgColor", "gradA", "gradB", "gradAngle", "gradAnimate", "bgBlur", "bgDim",
  "glassBlur", "glassAlpha", "glassSat", "glassShine", "glassRadius", "glassTint", "textTheme",
  "surface", "surfaceAlpha", "edgeWidth", "edgeColor", "edgeAlpha", "shadow",
  "font", "clockFont", "clockWeight", "beamColors", "playerColors",
];
const PRESETS = [
  { id: "frosted", name: "Lumen", v: {} },   // (the id stays: saved setups point at it)
  { id: "midnight", name: "Midnight", v: { gradA: "#0f2027", gradB: "#2c5364", gradAngle: 160, glassAlpha: 10, glassTint: "#9fc6ff", glassShine: 40, beamColors: "ocean", playerColors: "ocean" } },
  { id: "pastel", name: "Pastel", v: { gradA: "#fbc2eb", gradB: "#a6c1ee", glassAlpha: 26, glassShine: 80, glassRadius: 28, font: "rounded", textTheme: "dark", beamColors: "sunset" } },
  { id: "sunset", name: "Sunset", v: { gradA: "#ff9966", gradB: "#ff5e62", gradAngle: 160, glassTint: "#fff2e0", glassAlpha: 16, beamColors: "sunset", playerColors: "sunset" } },
  { id: "neon", name: "Neon", v: { gradA: "#8e2de2", gradB: "#4a00e0", glassSat: 260, glassShine: 90, glassAlpha: 12, font: "geometric", beamColors: "colorful" } },
  { id: "forest", name: "Forest", v: { gradA: "#134e5e", gradB: "#71b280", surface: "frosted", glassAlpha: 14, edgeAlpha: 25, font: "humanist" } },
  { id: "mono", name: "Mono", v: { bgType: "color", bgColor: "#111111", surface: "outline", edgeAlpha: 28, edgeWidth: 1, font: "mono", clockWeight: 400, beamColors: "mono", playerColors: "mono", shadow: 0 } },
  { id: "paper", name: "Paper", v: { bgType: "color", bgColor: "#e9e4da", surface: "solid", glassTint: "#fbf8f2", surfaceAlpha: 90, textTheme: "dark", shadow: 30, glassRadius: 12, font: "serif", edgeWidth: 0, beamColors: "mono" } },
];

// what the whole page will look like, for the little preview tiles
function presetLook(p) {
  const v = { ...Object.fromEntries(LOOK_KEYS.map(k => [k, DEFAULTS[k]])), ...p.v };
  const bg = v.bgType === "color" ? v.bgColor : `linear-gradient(${v.gradAngle}deg, ${v.gradA}, ${v.gradB})`;
  const alpha = v.surface === "solid" ? v.surfaceAlpha / 100 : v.surface === "outline" ? 0 : v.glassAlpha / 100 + .08;
  const edge = v.surface === "glass" ? "rgb(255 255 255 / .55)" : v.surface === "outline" || v.edgeWidth ? `rgb(${hexToRgb(v.edgeColor)} / ${v.edgeAlpha / 100})` : "transparent";
  return { bg, card: `rgb(${hexToRgb(v.glassTint)} / ${alpha})`, edge, fg: v.textTheme === "dark" ? "#111" : "#fff" };
}

function renderPresets() {
  $("#preset-grid").replaceChildren(...PRESETS.map(p => {
    const look = presetLook(p);
    const b = document.createElement("button");
    b.type = "button";
    b.className = "preset";
    b.style.setProperty("--p-bg", look.bg);
    b.style.setProperty("--p-card", look.card);
    b.style.setProperty("--p-edge", look.edge);
    b.style.setProperty("--p-fg", look.fg);
    b.innerHTML = '<span class="p-scene"><i class="p-clock">9:41</i><i class="p-bar"></i></span>';
    const name = document.createElement("span");
    name.className = "p-name";
    name.textContent = p.name;
    b.append(name);
    b.addEventListener("click", () => applyPreset(p));
    return b;
  }));
}

// keep a copy so any switch can be undone (but never undo away an uploaded image)
function snapshot() { const c = structuredClone(S); delete c.imageHistory; return c; }
function restore(snap, label) {
  S = { ...structuredClone(DEFAULTS), ...snap, imageHistory: S.imageHistory, profiles: S.profiles };
  save(); applyAll();
  showToast(label);
}

function applyPreset(p, quiet) {   // quiet: no Undo toast (the tour's own picker)
  const before = snapshot();
  for (const k of LOOK_KEYS) S[k] = structuredClone(DEFAULTS[k]);
  Object.assign(S, structuredClone(p.v));
  for (const k of ["surfClock", "surfWeather", "surfSearch", "surfPlayer", "surfShortcuts"]) S[k] = "";
  save(); applyAll();
  if (!quiet) showToast(`${p.name} look applied`, "Undo", () => restore(before, "Back to how it was"));
}

/* ---------------- profiles ---------------- */
// A profile is everything (look, layout, widgets, shortcuts), minus uploaded images and other profiles.
function profileSettings() {
  claimCanvas();   // the arrangement as it is on screen now, with the window size it is for
  const c = structuredClone(S);
  delete c.profiles; delete c.imageHistory; delete c.videoHistory; delete c.timerRun;
  return c;
}
function applyProfile(p) {
  const before = snapshot();
  S = { ...structuredClone(DEFAULTS), ...structuredClone(p.settings),
        imageHistory: S.imageHistory, videoHistory: S.videoHistory, profiles: S.profiles, timerRun: S.timerRun };
  if (S.image && !S.imageHistory.some(i => i.id === S.image)) S.image = null;   // its photo was removed since
  save(); applyAll();
  showToast(`Switched to ${p.name}`, "Undo", () => restore(before, "Back to how it was"));
}
function renderProfiles() {
  const list = $("#profile-list");
  list.replaceChildren(...S.profiles.map(p => {
    const li = document.createElement("li");
    const look = presetLook({ v: Object.fromEntries(LOOK_KEYS.map(k => [k, p.settings[k] ?? DEFAULTS[k]])) });
    const sw = document.createElement("span");
    sw.className = "pf-swatch";
    sw.style.background = look.bg;
    const text = document.createElement("span");
    text.className = "pf-text";
    text.textContent = p.name;
    const when = document.createElement("small");
    when.textContent = "Saved " + new Date(p.at).toLocaleDateString([], { day: "numeric", month: "short" });
    text.append(when);
    const use = document.createElement("button");
    use.className = "btn";
    use.textContent = "Use";
    use.addEventListener("click", () => applyProfile(p));
    const upd = document.createElement("button");
    upd.className = "icon-btn";
    upd.textContent = "⟳";
    upd.title = "Save the current setup into this profile";
    upd.addEventListener("click", () => {
      p.settings = profileSettings(); p.at = Date.now();
      save(); renderProfiles();
      showToast(`${p.name} updated`);
    });
    const del = document.createElement("button");
    del.className = "icon-btn del";
    del.textContent = "✕";
    del.title = "Delete";
    del.addEventListener("click", () => {
      const i = S.profiles.indexOf(p);
      S.profiles.splice(i, 1);
      save(); renderProfiles();
      showToast(`${p.name} deleted`, "Undo", () => { S.profiles.splice(i, 0, p); save(); renderProfiles(); });
    });
    li.append(sw, text, use, upd, del);
    return li;
  }));
  $("#profile-empty").hidden = S.profiles.length > 0;
}
$("#profile-add").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#profile-name").value.trim();
  if (!name) return;
  const existing = S.profiles.find(p => p.name.toLowerCase() === name.toLowerCase());
  if (existing) { existing.settings = profileSettings(); existing.at = Date.now(); }
  else S.profiles.push({ id: Date.now().toString(36), name, at: Date.now(), settings: profileSettings() });
  $("#profile-name").value = "";
  save(); renderProfiles();
  showToast(existing ? `${existing.name} updated` : `Saved “${name}”`);
});

renderPresets();
onSync.push(renderProfiles);
