// Draws the README cards in docs/cards/. Run: node docs/make-cards.js
const fs = require("fs");
const path = require("path");
const out = process.argv[2] || path.join(__dirname, "cards");
fs.mkdirSync(out, { recursive: true });

const FONT = "'Segoe UI Variable Text','Segoe UI',-apple-system,BlinkMacSystemFont,Inter,Roboto,'Helvetica Neue',Arial,sans-serif";
const C = { card: "#161b22", edge: "#262c36", pill: "#262c36", pillText: "#9198a1", title: "#f0f6fc", text: "#9198a1", num: "#f0f6fc", foot: "#6e7681" };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function pill(x, y, label, size) {
  const fs = size === "s" ? 13 : 14;
  const w = Math.round(label.length * fs * 0.78 + 28);
  const h = size === "s" ? 28 : 30;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${C.pill}"/>
  <text x="${x + w / 2}" y="${y + h / 2 + fs * 0.36}" text-anchor="middle" font-size="${fs}" letter-spacing="1.6" fill="${C.pillText}">${esc(label.toUpperCase())}</text>`;
}

function frame(w, h, body, accent) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${accent[0]}"/><stop offset="1" stop-color="${accent[1]}"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="26" fill="${C.card}" stroke="${C.edge}" stroke-width="1.5"/>
  <rect x="40" y="1" width="${Math.min(160, w / 4)}" height="3" rx="1.5" fill="url(#accent)" opacity=".9"/>
  <g font-family="${FONT}">
  ${body}
  </g>
</svg>
`;
}

// Big card: pill, title, description, a row of stats, footer.
function big({ file, pillText, title, desc, stats, foot, accent }) {
  const W = 1080, H = 380;
  const lines = Array.isArray(desc) ? desc : [desc];
  let y = 50;
  let b = pill(50, y, pillText);
  y += 82;
  b += `\n  <text x="50" y="${y}" font-size="32" fill="${C.title}">${esc(title)}</text>`;
  y += 40;
  for (const l of lines) { b += `\n  <text x="50" y="${y}" font-size="19" fill="${C.text}">${esc(l)}</text>`; y += 28; }
  const sy = 262, colW = (W - 100) / 4;
  stats.forEach(([n, label], i) => {
    const x = 50 + i * colW;
    b += `\n  <text x="${x}" y="${sy}" font-size="36" fill="${C.num}">${esc(n)}</text>`;
    b += `\n  <text x="${x}" y="${sy + 30}" font-size="17" fill="${C.text}">${esc(label)}</text>`;
  });
  b += `\n  <text x="50" y="${H - 38}" font-size="15" fill="${C.foot}">${esc(foot)}</text>`;
  fs.writeFileSync(path.join(out, file), frame(W, H, b, accent));
}

// Small card: pill, title, two lines.
function small({ file, pillText, title, desc, accent }) {
  const W = 530, H = 210;
  let b = pill(36, 34, pillText, "s");
  b += `\n  <text x="36" y="112" font-size="26" fill="${C.title}">${esc(title)}</text>`;
  desc.forEach((l, i) => { b += `\n  <text x="36" y="${146 + i * 25}" font-size="17" fill="${C.text}">${esc(l)}</text>`; });
  const svg = frame(W, H, b, accent).replace('width="160"', 'width="110"').replace('x="40" y="1"', 'x="36" y="1"');
  fs.writeFileSync(path.join(out, file), svg);
}

const A = {
  blue: ["#5b8cff", "#8e7cf0"], violet: ["#8e7cf0", "#c77de0"], pink: ["#c77de0", "#ff7ac6"],
  sky: ["#4fc3f7", "#5b8cff"], mint: ["#3ddc97", "#4fc3f7"], sun: ["#ffbe0b", "#ff7ac6"], full: ["#5b8cff", "#ff7ac6"],
};

big({ file: "overview.svg", pillText: "Firefox new tab", title: "Frosted",
  desc: "a calm, liquid-glass new tab that you can shape down to the last pixel.",
  stats: [["13", "arrangements"], ["10", "widgets"], ["8", "ready-made looks"], ["0", "trackers"]],
  foot: "firefox 128+ · manifest v3 · no runtime dependencies", accent: A.full });

small({ file: "hl-canvas.svg", pillText: "Layout", title: "Place anything anywhere",
  desc: ["A free canvas with a widget gallery,", "smart guides and one-handle resizing."], accent: A.blue });
small({ file: "hl-backgrounds.svg", pillText: "Background", title: "Backgrounds that move",
  desc: ["Live scenes, videos and GIFs, or a photo,", "colour or gradient."], accent: A.sky });
small({ file: "hl-glass.svg", pillText: "Style", title: "Glass you can tune",
  desc: ["Frost, shine, tint, borders and corner", "radii, per widget if you like."], accent: A.violet });
small({ file: "hl-widgets.svg", pillText: "Widgets", title: "Ten widgets",
  desc: ["Clock, weather, calendar, world clocks,", "timer, bookmarks and more."], accent: A.mint });
small({ file: "hl-media.svg", pillText: "Media", title: "Now playing",
  desc: ["What's playing on your PC, with lyrics", "and an audio visualiser."], accent: A.pink });
small({ file: "hl-privacy.svg", pillText: "Privacy", title: "Private by default",
  desc: ["Everything stays in your browser.", "Anything online is opt-in."], accent: A.sun });

big({ file: "themes.svg", pillText: "Themes", title: "Themes and profiles",
  desc: "whole looks in one click, and whole setups saved under a name.",
  stats: [["8", "ready-made looks"], ["2", "looks a day (day & night)"], ["∞", "saved profiles"], ["json", "export / import"]],
  foot: "customise → themes", accent: A.violet });
big({ file: "background.svg", pillText: "Background", title: "Backgrounds that move",
  desc: "live scenes, video, animated images, photos, colours and gradients.",
  stats: [["5", "live scenes"], ["6", "scene palettes"], ["5", "background types"], ["gif", "and animated webp/png/avif"]],
  foot: "customise → background", accent: A.sky });
big({ file: "layout.svg", pillText: "Layout", title: "Layout and fonts",
  desc: "thirteen arrangements, or a free canvas you arrange yourself.",
  stats: [["13", "arrangements"], ["30–300%", "size per widget"], ["11", "font styles"], ["1", "screen, no scrolling"]],
  foot: "customise → layout", accent: A.blue });
big({ file: "glass.svg", pillText: "Style", title: "Glass",
  desc: "tune the frosted surface for everything at once, or widget by widget.",
  stats: [["5", "surface styles"], ["6", "glass sliders"], ["3", "border controls"], ["2", "text colours"]],
  foot: "customise → style", accent: A.violet });
big({ file: "widgets.svg", pillText: "Widgets", title: "Widgets",
  desc: "the things you glance at, each one optional and resizable.",
  stats: [["10", "widgets"], ["2", "clock faces"], ["3", "timer modes"], ["3-day", "weather forecast"]],
  foot: "customise → time · customise → widgets", accent: A.mint });
big({ file: "search.svg", pillText: "Search", title: "Search and shortcuts",
  desc: "your engine of choice, in a bar styled your way, above your favourite sites.",
  stats: [["7", "search engines"], ["3", "styles"], ["3", "shapes"], ["1–9", "keys open a shortcut"]],
  foot: "customise → search · customise → shortcuts", accent: A.sky });
big({ file: "media.svg", pillText: "Media", title: "Media player",
  desc: "what's playing on your PC: Spotify, Apple Music, YouTube in a tab and more.",
  stats: [["5", "player styles"], ["3", "visualiser shapes"], ["48", "volume levels, no audio"], ["live", "synced lyrics"]],
  foot: "customise → media · needs the windows helper", accent: A.pink });
big({ file: "keyboard.svg", pillText: "Keys", title: "Keyboard and more",
  desc: "every shortcut can be rebound or turned off, plus a few extras.",
  stats: [["?", "shows every key"], ["all", "keys rebindable"], ["live", "tab title & icon"], ["sync", "across open tabs"]],
  foot: "customise → keys · customise → general", accent: A.sun });

console.log("written to", out);
