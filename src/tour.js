/* A quick tour for first-timers: the page dims, a spotlight moves from one thing to the next, and a small
   card says what it is and how to change it. Offered once on the first open; Customise → General has
   "Start tour" to see it again. Steps whose widget is switched off are skipped.
   Loaded last; shares newtab.js's globals (and keyFor/keyLabel from widgets.js). */

// a key in the text: [[K]] marks it, and it's drawn as a key cap
const tourKey = action => `[[${keyLabel(keyFor(action), action)}]]`;
const tourHasKey = action => !!keyFor(action);
const tourShown = sel => { const el = $(sel); return el && !el.closest(".hidden") && el.getBoundingClientRect().width > 0 ? el : null; };

// target: what to light up (a function, so it's looked up when the step shows); panel: open Customise for it
const TOUR_STEPS = [
  { title: "Welcome to Lumen Tab", looks: ["frosted", "midnight", "sunset", "paper"],
    text: () => "First, pick a look to start with (there are more in Customise → Themes). Then a quick look around: use [[→]] or [[Enter]] to go on, [[←]] to go back, [[Esc]] to stop." },
  { target: () => tourShown("#search"), title: "Search",
    text: () => (tourHasKey("search") ? `Press ${tourKey("search")} from anywhere on the page to start typing. ` : "")
      + "Pick the engine, the bar's shape and a glowing beam in Customise → Search." },
  { target: () => tourShown("#shortcuts"), title: "Your shortcuts",
    text: () => (tourHasKey("shortcuts") ? "Press [[1]] to [[9]] to open one. " : "")
      + "Add sites, drag to reorder and group them into folders in Customise → Shortcuts." },
  { target: () => tourShown("#clock-card") || tourShown("#greeting-card"), title: "Clock and greeting",
    text: () => "Make it an analog dial, add seconds, or greet you by name in Customise → Time." },
  { target: () => tourShown("#open-settings"), title: "Customise",
    text: () => "Everything lives behind this button" + (tourHasKey("settings") ? ` (or press ${tourKey("settings")})` : "")
      + ". Inside, press [[/]] to search for any setting." },
  { target: () => $(".tabs"), panel: true, title: "Make it yours",
    text: () => "Themes and profiles, moving backgrounds (live scenes, videos, GIFs), the glass itself, layouts, widgets and more. Changes show straight away and save themselves." },
  { title: "Move anything",
    text: () => (tourHasKey("arrange") ? `Press ${tourKey("arrange")} to arrange. ` : "Choose Customise → Layout → Arrange. ")
      + "Drag a widget anywhere, resize it from its corner dots, and add more with + Widgets. [[Ctrl]] [[Z]] undoes a move.",
    extra: ["Try it now", () => { endTour(); setArranging(true); }] },
  { title: "That's it",
    text: () => (tourHasKey("help") ? `Press ${tourKey("help")} to see every key. ` : "")
      + "You can take this tour again from Customise → General." },
];

let tour = null;      // { i, steps, step } while it runs
let tourEls = null;   // its overlay, built the first time

function buildTour() {
  const wrap = document.createElement("div");
  wrap.id = "tour";
  wrap.innerHTML = `
    <div class="tour-spot"></div>
    <div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-title">
      <div class="tour-count"></div>
      <h3 id="tour-title"></h3>
      <p class="tour-text"></p>
      <div class="tour-looks" hidden></div>
      <div class="tour-btns">
        <button type="button" class="btn tour-skip">Skip tour</button>
        <span class="tour-gap"></span>
        <button type="button" class="btn tour-extra" hidden></button>
        <button type="button" class="btn tour-back">Back</button>
        <button type="button" class="btn primary tour-next">Next</button>
      </div>
    </div>`;
  // the tour's own clicks shouldn't close the Customise panel it opened
  wrap.addEventListener("mousedown", e => e.stopPropagation());
  wrap.querySelector(".tour-skip").addEventListener("click", endTour);
  wrap.querySelector(".tour-back").addEventListener("click", () => goTour(-1));
  wrap.querySelector(".tour-next").addEventListener("click", () => goTour(1));
  wrap.querySelector(".tour-extra").addEventListener("click", () => tour?.step.extra?.[1]());
  document.body.append(wrap);
  return { wrap, spot: wrap.querySelector(".tour-spot"), card: wrap.querySelector(".tour-card") };
}

// the steps that make sense right now (a switched-off widget has nothing to point at)
const liveSteps = () => TOUR_STEPS.filter(s => !s.target || s.panel || s.target());

function startTour() {
  closeTourOffer();
  if ("arranging" in root.dataset) setArranging(false);
  togglePanel(false);
  S.tourOffered = true; save();
  tourEls ||= buildTour();
  tour = { i: 0, steps: liveSteps(), els: tourEls };
  tour.els.wrap.hidden = false;
  requestAnimationFrame(() => tour?.els.wrap.classList.add("on"));
  showTourStep();
}
function endTour() {
  if (!tour) return;
  if (tour.step?.panel) togglePanel(false);
  const { wrap } = tour.els;
  wrap.classList.remove("on");
  setTimeout(() => { if (!tour) wrap.hidden = true; }, calm() ? 0 : 250);
  tour = null;
}
function goTour(d) {
  if (!tour) return;
  const i = tour.i + d;
  if (i < 0) return;
  if (i >= tour.steps.length) return endTour();
  if (tour.step?.panel && !tour.steps[i].panel) togglePanel(false);
  tour.i = i;
  showTourStep();
}

function showTourStep() {
  const step = tour.step = tour.steps[tour.i], { card } = tour.els, last = tour.i === tour.steps.length - 1;
  card.querySelector(".tour-count").textContent = `${tour.i + 1} of ${tour.steps.length}`;
  card.querySelector("#tour-title").textContent = step.title;
  // plain text, with each [[key]] as a <kbd> (built as nodes, so nothing in it is read as HTML)
  card.querySelector(".tour-text").replaceChildren(...step.text().split(/(\[\[.+?\]\])/).map(part =>
    part.startsWith("[[") ? Object.assign(document.createElement("kbd"), { textContent: part.slice(2, -2) }) : part));
  card.querySelector(".tour-back").hidden = tour.i === 0;
  card.querySelector(".tour-skip").hidden = last;
  card.querySelector(".tour-next").textContent = last ? "Done" : tour.i === 0 ? "Show me" : "Next";
  renderTourLooks(step);
  const extra = card.querySelector(".tour-extra");
  extra.hidden = !step.extra;
  if (step.extra) extra.textContent = step.extra[0];
  if (step.panel) {   // open Customise on the Themes tab, then light up its tabs once it has slid in
    togglePanel(true);
    $('.tabs button[data-tab="themes"]')?.click();
    placeTour();
    setTimeout(placeTour, calm() ? 0 : 420);
  } else placeTour();
  card.querySelector(".tour-next").focus({ preventScroll: true });
}

// a few ready-made looks to start from: click one and the page behind changes straight away
function renderTourLooks(step) {
  const box = tour.els.card.querySelector(".tour-looks");
  box.hidden = !step.looks;
  if (!step.looks) return;
  box.replaceChildren(...step.looks.map(id => PRESETS.find(p => p.id === id)).filter(Boolean).map(p => {
    const look = presetLook(p), b = document.createElement("button");
    b.type = "button";
    b.className = "tour-look" + (tour.look === p.id ? " active" : "");
    b.style.setProperty("--p-bg", look.bg);
    b.style.setProperty("--p-card", look.card);
    b.style.setProperty("--p-edge", look.edge);
    b.style.setProperty("--p-fg", look.fg);
    b.innerHTML = '<span class="p-scene"><i class="p-clock">9:41</i><i class="p-bar"></i></span><span class="p-name"></span>';
    b.querySelector(".p-name").textContent = p.name;
    b.setAttribute("aria-pressed", String(tour.look === p.id));
    b.addEventListener("click", () => {
      tour.look = p.id;
      applyPreset(p, true);
      renderTourLooks(step);
      placeTour();
    });
    return b;
  }));
}

// spotlight round the target (or none: the card sits in the middle), card beside it where there's room
function placeTour() {
  if (!tour) return;
  const { spot, card } = tour.els, el = tour.step.target?.(), pad = 10, M = 16;
  const W = innerWidth, H = innerHeight, cw = card.offsetWidth, ch = card.offsetHeight;
  if (!el) {
    spot.classList.add("none");
    Object.assign(spot.style, { left: W / 2 + "px", top: H / 2 + "px", width: "0px", height: "0px" });
    card.style.left = (W - cw) / 2 + "px";
    card.style.top = (H - ch) / 2 + "px";
    return;
  }
  spot.classList.remove("none");
  const r = el.getBoundingClientRect();
  const box = { left: r.left - pad, top: r.top - pad, width: r.width + pad * 2, height: r.height + pad * 2 };
  Object.assign(spot.style, { left: box.left + "px", top: box.top + "px", width: box.width + "px", height: box.height + "px" });
  spot.style.borderRadius = Math.min(28, parseFloat(getComputedStyle(el).borderTopLeftRadius) + pad || 18) + "px";
  // below, else above, else to the side that has more room
  let x = r.left + r.width / 2 - cw / 2, y;
  if (box.top + box.height + 14 + ch <= H - M) y = box.top + box.height + 14;
  else if (box.top - 14 - ch >= M) y = box.top - 14 - ch;
  else {
    y = r.top + r.height / 2 - ch / 2;
    x = r.left > W - r.right ? box.left - 14 - cw : box.left + box.width + 14;
  }
  card.style.left = Math.min(Math.max(M, x), W - cw - M) + "px";
  card.style.top = Math.min(Math.max(M, y), H - ch - M) + "px";
}
addEventListener("resize", placeTour);

// while the tour is up its keys come first, and the page's own shortcuts stay quiet
addEventListener("keydown", e => {
  if (!tour) return;
  if (e.key === "Tab") return;   // move between the card's buttons
  if (e.key === "Escape") endTour();
  else if (e.key === "ArrowRight" || (e.key === "Enter" && !e.target.closest?.("button"))) goTour(1);
  else if (e.key === "ArrowLeft") goTour(-1);
  else if (e.key === "Enter" || e.key === " ") return;   // a focused button: let it click
  e.preventDefault();
  e.stopImmediatePropagation();
}, true);

/* ---------------- the first-open offer ---------------- */
let tourOfferEl = null;
function closeTourOffer() {
  if (!tourOfferEl) return;
  const o = tourOfferEl;
  tourOfferEl = null;
  o.classList.remove("on");
  setTimeout(() => o.remove(), calm() ? 0 : 300);
}
function offerTour() {
  if (S.tourOffered || tour || tourOfferEl || S.zen) return;
  tourOfferEl = document.createElement("div");
  tourOfferEl.id = "tour-offer";
  tourOfferEl.className = "tour-offer";
  tourOfferEl.setAttribute("role", "dialog");
  tourOfferEl.setAttribute("aria-label", "Take a quick tour");
  tourOfferEl.innerHTML = `<div><b>New here?</b><span>Take a one-minute tour of Lumen Tab.</span></div>
    <button type="button" class="btn tour-no">No thanks</button><button type="button" class="btn primary tour-yes">Show me around</button>`;
  tourOfferEl.querySelector(".tour-yes").addEventListener("click", startTour);
  tourOfferEl.querySelector(".tour-no").addEventListener("click", () => {
    S.tourOffered = true; save();
    closeTourOffer();
    showToast("You can take the tour any time from Customise → General");
  });
  document.body.append(tourOfferEl);
  requestAnimationFrame(() => requestAnimationFrame(() => tourOfferEl?.classList.add("on")));
}
// The first sync runs once the saved settings are in, so a returning visitor is never asked again;
// the offer then waits for the page to settle in. A later sync closes it if another tab answered it.
let tourChecked = false;
onSync.push(() => {
  if (S.tourOffered) return closeTourOffer();
  if (!tourChecked) { tourChecked = true; setTimeout(offerTour, 1200); }
});

$("#tour-start").addEventListener("click", () => setTimeout(startTour));
