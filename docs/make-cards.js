// Draws the README cards in docs/cards/. Run: node docs/make-cards.js
// Example cards embed their screenshot from docs/screenshots/, so rerun this after changing one.
const fs = require("fs");
const path = require("path");
const out = process.argv[2] || path.join(__dirname, "cards");
const shots = path.join(__dirname, "screenshots");
fs.mkdirSync(out, { recursive: true });

const FONT = "'Segoe UI Variable Text','Segoe UI',-apple-system,BlinkMacSystemFont,Inter,Roboto,'Helvetica Neue',Arial,sans-serif";
const C = { card: "#161b22", edge: "#262c36", pill: "#262c36", pillText: "#9198a1", title: "#f0f6fc", text: "#9198a1" };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function pill(x, y, label, fs = 14) {
  const h = fs * 2.15;
  const w = Math.round(label.length * fs * 0.78 + fs * 2);
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${C.pill}"/>
  <text x="${x + w / 2}" y="${y + h / 2 + fs * 0.36}" text-anchor="middle" font-size="${fs}" letter-spacing="1.6" fill="${C.pillText}">${esc(label.toUpperCase())}</text>`;
}

function svg(w, h, body, defs = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>${defs}</defs>
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="26" fill="${C.card}" stroke="${C.edge}" stroke-width="1.5"/>
  <g font-family="${FONT}">
  ${body}
  </g>
</svg>
`;
}

// Intro card: pill, title, description, then a grid of features (title + one line each).
function intro({ file, pillText, title, desc, features }) {
  const W = 1080, P = 50, cols = 3, rowH = 92;
  let b = pill(P, 50, pillText);
  b += `\n  <text x="${P}" y="132" font-size="32" fill="${C.title}">${esc(title)}</text>`;
  b += `\n  <text x="${P}" y="170" font-size="19" fill="${C.text}">${esc(desc)}</text>`;
  const top = 236, colW = (W - P * 2) / cols;
  features.forEach(([t, d], i) => {
    const x = P + (i % cols) * colW, y = top + Math.floor(i / cols) * rowH;
    b += `\n  <text x="${x}" y="${y}" font-size="20" fill="${C.title}">${esc(t)}</text>`;
    d.forEach((l, j) => { b += `\n  <text x="${x}" y="${y + 28 + j * 22}" font-size="16" fill="${C.text}">${esc(l)}</text>`; });
  });
  const H = top + Math.ceil(features.length / cols) * rowH + 10;
  fs.writeFileSync(path.join(out, file), svg(W, H, b));
}

// Example card: pill, title, up to two lines of text, then the screenshot.
function example({ file, shot, pillText, title, desc, wide }) {
  const W = wide ? 1080 : 640, P = wide ? 40 : 28;
  const fs1 = wide ? 30 : 30, fs2 = wide ? 19 : 20, pillFs = wide ? 14 : 15;
  let b = pill(P, P, pillText, pillFs);
  let y = P + pillFs * 2.15 + 48;
  b += `\n  <text x="${P}" y="${y}" font-size="${fs1}" fill="${C.title}">${esc(title)}</text>`;
  y += 34;
  const lines = wide ? [desc.join(" · ")] : desc;
  for (let i = 0; i < (wide ? 1 : 2); i++) {
    if (lines[i]) b += `\n  <text x="${P}" y="${y}" font-size="${fs2}" fill="${C.text}">${esc(lines[i])}</text>`;
    y += 28;
  }
  const iw = W - P * 2, ih = Math.round(iw * 9 / 16), iy = y + 4;
  const data = fs.readFileSync(path.join(shots, shot)).toString("base64");
  const defs = `<clipPath id="shot"><rect x="${P}" y="${iy}" width="${iw}" height="${ih}" rx="14"/></clipPath>`;
  b += `\n  <image x="${P}" y="${iy}" width="${iw}" height="${ih}" preserveAspectRatio="xMidYMid slice" clip-path="url(#shot)" href="data:image/jpeg;base64,${data}" xlink:href="data:image/jpeg;base64,${data}"/>`;
  b += `\n  <rect x="${P}" y="${iy}" width="${iw}" height="${ih}" rx="14" fill="none" stroke="#ffffff" stroke-opacity=".08"/>`;
  fs.writeFileSync(path.join(out, file), svg(W, iy + ih + P, b, defs));
}

intro({ file: "lumen-tab-intro.svg", pillText: "Firefox new tab", title: "Lumen Tab",
  desc: "a calm, liquid-glass new tab that you can shape down to the last pixel.",
  features: [
    ["Place anything anywhere", ["A free canvas with a widget gallery,", "smart guides and easy resizing."]],
    ["Backgrounds that move", ["Live scenes, videos and GIFs, or a", "photo, colour or gradient."]],
    ["Glass you can tune", ["Frost, shine, tint, borders and corners,", "per widget if you like."]],
    ["Ten widgets", ["Clock, weather, calendar, world clocks,", "timer, bookmarks and more."]],
    ["Now playing", ["What's playing on your PC, with lyrics", "and an audio visualiser."]],
    ["Private by default", ["Everything stays in your browser.", "Anything online is opt-in."]],
  ] });

example({ file: "ex-custom-canvas.svg", shot: "custom-canvas.jpg", wide: true, pillText: "Custom layout", title: "Custom canvas",
  desc: ["Aurora live scene", "every widget placed by hand", "clock, calendar, timer and world clocks in the corners"] });
example({ file: "ex-arrange.svg", shot: "arrange-gallery.jpg", pillText: "Arrange", title: "Arrange mode",
  desc: ["Widget gallery · ⊖ to remove", "Drag the corner to resize"] });
example({ file: "ex-bento.svg", shot: "bento.jpg", pillText: "Layout", title: "Bento",
  desc: ["A dashboard where every row", "fills edge to edge"] });
example({ file: "ex-lock-screen.svg", shot: "lock-screen.jpg", pillText: "Layout", title: "Lock screen",
  desc: ["Waves live scene", "A big clock in the corner"] });
example({ file: "ex-settings.svg", shot: "settings-panel.jpg", pillText: "Customise", title: "The Customise panel",
  desc: ["Eleven tabs · searchable", "Every change shows live"] });
example({ file: "ex-wallpaper-dock.svg", shot: "wallpaper-dock-weather.jpg", pillText: "Background", title: "Wallpaper + dock",
  desc: ["Your own image · Dock layout", "Weather with a 3-day forecast"] });
example({ file: "ex-greeting-beam.svg", shot: "greeting-beam.jpg", pillText: "Search", title: "Greeting + beam",
  desc: ["Greeting on its own · sharp corners", "A beam round the search bar"] });

console.log("written to", out);
