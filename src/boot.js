/* Runs first, before the page draws anything: puts back what the last new tab looked like (the tab's
   title and icon, and the background: its colour, gradient or a tiny copy of the photo), so a new tab
   opens looking right at once instead of after the settings have been read. newtab.js keeps the copy
   up to date (see "quick start" there) and takes the stand-ins away once the real thing is drawn.
   The page has no icon of its own: this adds the only one, so Firefox never shows the default first. */
{   // (a block: nothing here becomes a global the other scripts could trip over)
  let b = null;
  try { b = JSON.parse(localStorage.getItem("lumen-boot")); } catch { /* an unreadable copy: start plain */ }
  const bootIcon = document.createElement("link");
  bootIcon.rel = "icon";
  bootIcon.href = b?.icon || "icons/icon.svg";
  document.head.append(bootIcon);
  if (b) {
    const r = document.documentElement.style;
    if (b.color) r.setProperty("--boot-color", b.color);
    if (b.img) r.setProperty("--boot-img", b.img);
    if (b.blur) r.setProperty("--boot-blur", b.blur);
    if (b.dim) r.setProperty("--boot-dim", b.dim);
    if (b.title) document.title = b.title;
  }
}
