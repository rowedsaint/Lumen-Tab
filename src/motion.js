/* Moving backgrounds: videos, animated images kept as they are, and live scenes drawn on a canvas.
   Loaded after newtab.js and shares its globals (S, $, save, applyBackground, onBackground …). */

/* ---------------- media store ----------------
   Videos and animated images are too big for the settings, so they live in IndexedDB
   and settings only keep an "idb:<key>" reference. */
const mediaDb = new Promise((resolve, reject) => {
  const req = indexedDB.open("frosted-media", 1);
  req.onupgradeneeded = () => req.result.createObjectStore("files");
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});
function mediaTx(mode, fn) {
  return mediaDb.then(db => new Promise((resolve, reject) => {
    const tx = db.transaction("files", mode), req = fn(tx.objectStore("files"));
    tx.oncomplete = () => resolve(req?.result);
    tx.onerror = () => reject(tx.error);
  }));
}
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
async function mediaPut(blob) {
  const key = newId();
  await mediaTx("readwrite", s => s.put(blob, key));
  return "idb:" + key;
}
const mediaUrls = new Map();
async function mediaUrl(src) {
  if (!src.startsWith("idb:")) return src;
  if (!mediaUrls.has(src)) {
    const blob = await mediaTx("readonly", s => s.get(src.slice(4)));
    if (!blob) throw new Error("missing");
    mediaUrls.set(src, URL.createObjectURL(blob));
  }
  return mediaUrls.get(src);
}
function mediaDel(src) {
  if (!src?.startsWith("idb:")) return;
  if (mediaUrls.has(src)) { URL.revokeObjectURL(mediaUrls.get(src)); mediaUrls.delete(src); }
  mediaTx("readwrite", s => s.delete(src.slice(4))).catch(() => {});
}

/* ---------------- animated images ---------------- */
// GIF, APNG, animated WebP and AVIF sequences would freeze if we shrank them on a canvas.
async function isAnimated(file) {
  if (file.type === "image/gif") return true;
  const head = new Uint8Array(await file.slice(0, 65536).arrayBuffer());
  const text = String.fromCharCode(...head.subarray(0, 4096));
  if (file.type === "image/png") return text.includes("acTL");
  if (file.type === "image/webp") return text.includes("ANIM");
  if (file.type === "image/avif") return text.slice(0, 64).includes("avis");
  return false;
}

/* ---------------- video ---------------- */
const VIDEO_MAX = 500 * 1024 * 1024;
let bgVideo = null;
function videoEl() {
  if (!bgVideo) {
    bgVideo = document.createElement("video");
    bgVideo.id = "bg-video";
    Object.assign(bgVideo, { muted: true, loop: true, playsInline: true, defaultMuted: true });
    bgVideo.setAttribute("muted", "");
    bgVideo.addEventListener("error", () => { if (bgVideo.getAttribute("src")) bgVideo.hidden = true; });
    bgVideo.addEventListener("loadeddata", () => { bgVideo.hidden = false; });
    $("#bg").append(bgVideo);
  }
  return bgVideo;
}
const reduceMotion = () => lessMotion();   // General → Animations, or the system setting
function playVideo() {
  if (!bgVideo || S.bgType !== "video" || document.hidden || reduceMotion()) return;
  bgVideo.play().catch(() => {});
}
async function showVideo() {
  const item = S.videoHistory.find(v => v.id === S.video);
  const v = videoEl();
  if (!item) { v.hidden = true; v.removeAttribute("src"); v.load(); return; }
  if (v.dataset.item !== item.id) {
    v.dataset.item = item.id;
    try { v.src = await mediaUrl(item.src); } catch { v.hidden = true; return; }
  }
  v.playbackRate = S.videoSpeed / 100;
  playVideo();
}
function hideVideo() {
  if (!bgVideo) return;
  bgVideo.pause();
  bgVideo.removeAttribute("src");
  delete bgVideo.dataset.item;
  bgVideo.load();
  bgVideo.hidden = true;
}

// a small still from the video for its thumbnail
function videoPoster(url) {
  return new Promise(resolve => {
    const v = document.createElement("video");
    v.muted = true; v.preload = "auto"; v.crossOrigin = "anonymous";
    const done = src => { v.removeAttribute("src"); v.load(); resolve(src); };
    v.addEventListener("loadeddata", () => { v.currentTime = Math.min(1, (v.duration || 2) / 3); }, { once: true });
    v.addEventListener("seeked", () => {
      try {
        const c = document.createElement("canvas"), k = 320 / Math.max(v.videoWidth, 1);
        c.width = 320; c.height = Math.round(v.videoHeight * k) || 180;
        c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        done(c.toDataURL("image/jpeg", .7));
      } catch { done(""); }   // another site's video without CORS: no picture, that's fine
    }, { once: true });
    v.addEventListener("error", () => done(null), { once: true });
    v.src = url;
  });
}
async function addVideo(src, name) {
  const poster = await videoPoster(await mediaUrl(src));
  if (poster === null) { mediaDel(src); alert("Firefox can't play that video. MP4 (H.264) and WebM work best."); return; }
  const id = newId();
  S.videoHistory.unshift({ id, src, name, poster });
  for (const old of S.videoHistory.slice(8)) mediaDel(old.src);
  S.videoHistory = S.videoHistory.slice(0, 8);
  S.video = id;
  S.bgType = "video";
  save(); applyBackground(); syncControls();
}
async function handleVideo(file) {
  if (!file?.type.startsWith("video/")) return;
  if (file.size > VIDEO_MAX) { alert("That video is over 500 MB. Try a shorter or smaller one."); return; }
  try { await addVideo(await mediaPut(file), file.name); } catch { alert("Couldn't save that video."); }
}
$("#vid-file").addEventListener("change", e => { handleVideo(e.target.files[0]); e.target.value = ""; });
const vdz = $("#vid-drop");
["dragenter", "dragover"].forEach(t => vdz.addEventListener(t, e => { e.preventDefault(); vdz.classList.add("over"); }));
["dragleave", "drop"].forEach(t => vdz.addEventListener(t, e => { e.preventDefault(); vdz.classList.remove("over"); }));
vdz.addEventListener("drop", e => handleVideo(e.dataTransfer.files[0]));
$("#vid-url-apply").addEventListener("click", () => {
  const u = $("#vid-url").value.trim();
  if (!/^https?:\/\//i.test(u)) return;
  if (/youtube\.com|youtu\.be|vimeo\.com|tiktok\.com/i.test(u)) {
    alert("That's a video page, not a video file. Use a link that ends in .mp4 or .webm, or download the video and drop it in.");
    return;
  }
  $("#vid-url").value = "";
  addVideo(u, u.split("/").pop().split("?")[0] || "Video");
});
function renderVideoThumbs() {
  $("#vid-history").replaceChildren(...S.videoHistory.map(item => {
    const d = document.createElement("div");
    if (item.poster) d.style.backgroundImage = `url("${item.poster}")`;
    d.classList.add("vid-thumb");
    d.title = item.name || "";
    d.classList.toggle("active", item.id === S.video);
    d.addEventListener("click", () => { S.video = item.id; S.bgType = "video"; save(); applyBackground(); syncControls(); });
    const x = document.createElement("button");
    x.textContent = "✕";
    x.title = "Remove";
    x.addEventListener("click", ev => {
      ev.stopPropagation();
      S.videoHistory = S.videoHistory.filter(v => v.id !== item.id);
      mediaDel(item.src);
      if (S.video === item.id) S.video = S.videoHistory[0]?.id ?? null;
      save(); applyBackground(); syncControls();
    });
    d.append(x);
    return d;
  }));
}

/* ---------------- live scenes ---------------- */
const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const rgba = (h, a) => `rgb(${hexRgb(h).join(" ")} / ${a})`;
const rand = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(42);   // the same scene every time

// each scene: res = canvas pixels per screen pixel (soft scenes are drawn small and scaled up), draw(ctx, w, h, t, colours)
const SCENES = {
  aurora: {
    res: 1 / 6,
    draw(ctx, w, h, t, [base, ...c]) {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.filter = `blur(${Math.max(2, h / 40)}px)`;   // soft curtains, not ribbons
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = rgba(c[i % 3], .42);
        ctx.lineWidth = h * (.16 + .05 * Math.sin(t * .3 + i));
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += 4) {
          const y = h * (.3 + i * .09) + Math.sin(x / w * 5 + t * .35 + i * 1.7) * h * .1 + Math.sin(x / w * 11 - t * .22 + i) * h * .04;
          x < -19 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.filter = "none";
    },
  },
  blobs: {
    res: 1 / 8,
    init() { return Array.from({ length: 6 }, (_, i) => ({ a: rand() * 6.3, b: rand() * 6.3, sa: .1 + rand() * .15, sb: .08 + rand() * .15, r: .45 + rand() * .3, c: i % 3 })); },
    draw(ctx, w, h, t, [base, ...c], blobs) {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
      const m = Math.max(w, h);
      for (const b of blobs) {
        const x = w * (.5 + .42 * Math.sin(b.a + t * b.sa)), y = h * (.5 + .42 * Math.cos(b.b + t * b.sb));
        const g = ctx.createRadialGradient(x, y, 0, x, y, m * b.r);
        g.addColorStop(0, rgba(c[b.c], .85));
        g.addColorStop(1, rgba(c[b.c], 0));
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
    },
  },
  waves: {
    res: 1 / 2,
    draw(ctx, w, h, t, [base, ...c]) {
      ctx.globalCompositeOperation = "source-over";
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, base); sky.addColorStop(1, rgba(c[0], .55));
      ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 5; i++) {
        const top = h * (.52 + i * .09), amp = h * (.035 + i * .006), k = (1.6 + i * .4) * Math.PI * 2 / w;
        ctx.fillStyle = rgba(c[i % 3], .28 + i * .1);
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w + 8; x += 8) ctx.lineTo(x, top + Math.sin(x * k + t * (.5 + i * .18) + i * 2) * amp + Math.sin(x * k * .5 - t * .3) * amp * .6);
        ctx.lineTo(w, h);
        ctx.fill();
      }
    },
  },
  stars: {
    res: 1,
    init() { return Array.from({ length: 320 }, () => ({ x: rand() * 2 - 1, y: rand() * 2 - 1, z: rand(), c: Math.floor(rand() * 3) })); },
    draw(ctx, w, h, t, [base, ...c], stars, dt) {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
      const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * .6);
      glow.addColorStop(0, rgba(c[1], .18)); glow.addColorStop(1, rgba(c[1], 0));
      ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
      const f = Math.max(w, h) * .5;
      for (const s of stars) {
        s.z -= dt * .045;
        if (s.z <= .02) { s.z = 1; s.x = rand() * 2 - 1; s.y = rand() * 2 - 1; }
        const x = w / 2 + s.x / s.z * f * .5, y = h / 2 + s.y / s.z * f * .5;
        if (x < 0 || x > w || y < 0 || y > h) continue;
        const near = 1 - s.z;
        ctx.fillStyle = s.c ? rgba(c[s.c], .5 + near * .5) : `rgb(255 255 255 / ${.4 + near * .6})`;
        ctx.beginPath();
        ctx.arc(x, y, .4 + near * 1.8, 0, 6.3);
        ctx.fill();
      }
    },
  },
  bokeh: {
    res: 1 / 2,
    init() { return Array.from({ length: 34 }, (_, i) => ({ x: rand(), y: rand(), r: .02 + rand() * .07, s: .01 + rand() * .025, p: rand() * 6.3, c: i % 3, a: .18 + rand() * .3 })); },
    draw(ctx, w, h, t, [base, ...c], dots, dt) {
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, base); g.addColorStop(1, rgba(c[2], .35));
      ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const m = Math.min(w, h);
      for (const d of dots) {
        d.y -= d.s * dt;
        if (d.y < -.15) { d.y = 1.15; d.x = rand(); }
        const x = (d.x + Math.sin(t * .3 + d.p) * .03) * w, y = d.y * h, r = d.r * m;
        const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
        rg.addColorStop(0, rgba(c[d.c], d.a));
        rg.addColorStop(.7, rgba(c[d.c], d.a * .8));
        rg.addColorStop(1, rgba(c[d.c], 0));
        ctx.fillStyle = rg;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.3); ctx.fill();
      }
    },
  },
};
const LIVE_PALETTES = [
  ["Northern", "#050b18", "#2cf6b3", "#3a7bff", "#b44cff"],
  ["Sunset", "#1a0b1e", "#ff7a59", "#ff3d7f", "#ffc65c"],
  ["Ocean", "#04121f", "#00c2ff", "#1e6bff", "#6ef3d6"],
  ["Candy", "#1b1030", "#ff8ad8", "#8f7bff", "#5ce1ff"],
  ["Forest", "#07140e", "#3ddc84", "#b6f36a", "#1f9d7a"],
  ["Ember", "#120806", "#ff4d1a", "#ffb347", "#ff2d55"],
];

let live = null;   // { canvas, ctx, scene, state, t, last, raf }
function liveCanvas() {
  if (!live) {
    const canvas = document.createElement("canvas");
    canvas.id = "bg-live";
    $("#bg").append(canvas);
    live = { canvas, ctx: canvas.getContext("2d"), scene: null, state: null, t: 0, last: 0, raf: 0 };
  }
  return live;
}
function sizeLive() {
  if (!live?.scene) return;
  const r = SCENES[live.scene].res, bg = $("#bg").getBoundingClientRect();
  live.canvas.width = Math.max(2, Math.round(bg.width * r));
  live.canvas.height = Math.max(2, Math.round(bg.height * r));
}
function liveFrame(now) {
  live.raf = 0;
  if (S.bgType !== "live" || document.hidden) return;
  const dt = Math.min(.1, (now - (live.last || now)) / 1000) * S.liveSpeed / 100;
  if (now - live.last < 32 && live.last) { live.raf = requestAnimationFrame(liveFrame); return; }   // ~30 fps is plenty
  live.last = now;
  live.t += dt;
  const { canvas, ctx } = live;
  SCENES[live.scene].draw(ctx, canvas.width, canvas.height, live.t, [S.liveBase, S.liveA, S.liveB, S.liveC], live.state, dt);
  if (!reduceMotion()) live.raf = requestAnimationFrame(liveFrame);
}
function startLive() {
  const l = liveCanvas();
  const scene = SCENES[S.liveScene] ? S.liveScene : "aurora";
  if (l.scene !== scene) { l.scene = scene; l.state = SCENES[scene].init?.() ?? null; sizeLive(); }
  l.canvas.hidden = false;
  l.last = 0;
  if (!l.raf) l.raf = requestAnimationFrame(liveFrame);
}
function stopLive() {
  if (!live) return;
  cancelAnimationFrame(live.raf);
  live.raf = 0;
  live.canvas.hidden = true;
}
addEventListener("resize", () => { if (S.bgType === "live") { sizeLive(); live.last = 0; if (!live.raf) live.raf = requestAnimationFrame(liveFrame); } });

$("#live-swatches").append(...LIVE_PALETTES.map(([name, base, a, b, c]) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.title = name;
  btn.style.background = `radial-gradient(circle at 30% 30%, ${a}, transparent 60%), radial-gradient(circle at 75% 70%, ${b}, transparent 60%), radial-gradient(circle at 70% 20%, ${c}, transparent 50%), ${base}`;
  btn.addEventListener("click", () => {
    Object.assign(S, { liveBase: base, liveA: a, liveB: b, liveC: c, bgType: "live" });
    save(); applyBackground(); syncControls();
  });
  return btn;
}));

/* ---------------- wiring ---------------- */
onBackground.push(() => {
  root.dataset.motion = S.bgType;
  if (S.bgType === "video") showVideo(); else hideVideo();
  if (S.bgType === "live") startLive(); else stopLive();
});
onSync.push(renderVideoThumbs);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { bgVideo?.pause(); return; }
  playVideo();
  if (S.bgType === "live" && live && !live.raf) { live.last = 0; live.raf = requestAnimationFrame(liveFrame); }
});
addBindings([
  ["video-speed", "videoSpeed", () => { if (bgVideo) bgVideo.playbackRate = S.videoSpeed / 100; }],
  ["live-speed", "liveSpeed", () => {}],
  ["live-base", "liveBase", applyBackground],
  ["live-a", "liveA", applyBackground],
  ["live-b", "liveB", applyBackground],
  ["live-c", "liveC", applyBackground],
]);
addSegments([["live-scene", "liveScene", applyBackground]]);

/* ---------------- General → Animations ---------------- */
// Reduced: CSS motion off (see :root[data-reduce] in style.css), the live scene holds one frame,
// a background video waits on its first frame, and the analog second hand ticks instead of sweeping.
let motionShown = null;
function applyMotion() {
  const less = lessMotion();
  if (less === motionShown) return;   // (runs on every settings sync: only act on a real change)
  motionShown = less;
  if (less) root.dataset.reduce = ""; else delete root.dataset.reduce;
  if (less) bgVideo?.pause(); else playVideo();
  if (S.bgType === "live" && live) { cancelAnimationFrame(live.raf); live.last = 0; live.raf = requestAnimationFrame(liveFrame); }   // one more frame (or keep going)
  applyTab();   // the tab title's animation
  if (!sweepRaf) sweep();
}
addSegments([["animations", "animations", applyMotion]]);
systemReduce.addEventListener("change", applyMotion);   // Windows' "Animation effects" switched while the tab is open
onSync.push(applyMotion);   // on start (before the page is revealed), when another tab changes it, or on import
