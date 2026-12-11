<div align="center">

<img src="src/icons/icon.svg" width="96" alt="Frosted icon">

# Frosted

**A calm, liquid-glass new tab for Firefox that you can shape down to the last pixel.**

[![Firefox 115+](https://img.shields.io/badge/Firefox-115%2B-FF7139?logo=firefoxbrowser&logoColor=white)](https://www.mozilla.org/firefox/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-6E56CF)](src/manifest.json)
[![No tracking](https://img.shields.io/badge/tracking-none-2EA043)](#-privacy)
[![Zero dependencies](https://img.shields.io/badge/runtime_deps-0-0A84FF)](package.json)

[Features](#-features) · [Install](#-install) · [See-through mode](#-see-through-mode) · [Development](#-development) · [Privacy](#-privacy) · [Contributing](#-contributing)

</div>

---

Frosted replaces Firefox's new tab with a page where everything (clock, search bar, shortcuts, settings) floats on frosted, see-through glass inspired by Apple's Liquid Glass. Pick a background, tune the glass, and make it feel like *yours*.

No accounts. No analytics. No servers. Just HTML, CSS and vanilla JavaScript.

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🎨 Backgrounds
- **Solid colours** with a picker and handpicked presets
- **Gradients** with custom angle that can slowly drift
- **Your own images**: upload, drag in, or paste a link
- **See-through**: your actual desktop behind the glass ([how](#-see-through-mode))
- Background blur and darken controls

</td>
<td width="50%" valign="top">

### 🧊 The glass
- **Frost**: how much the glass blurs what's behind it
- **Transparency**: from crystal clear to milky
- **Saturation**: make colours behind the glass pop
- **Shine**: the glossy highlight on every edge
- **Corner radius** and **tint** to match your style

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🧩 Widgets
- **Clock** with date, seconds and 12/24-hour options
- **Weather** with current conditions and a 3-day forecast
- A personal **greeting**, with your name if you like
- **Search** with DuckDuckGo, Google, Bing, Brave, Startpage, Ecosia or Kagi
- **Shortcuts** you can add, reorder and show with or without labels
- **Focus mode** hides everything for a pure background

</td>
<td width="50%" valign="top">

### ⚙️ Make it yours
- **Four layouts**: Centered, Left, Corners and Dock
- **11 font styles** plus any font installed on your computer
- Separate clock font, size and weight
- Widget size and vertical position
- Auto-hiding settings button
- **Export / import** your whole setup as JSON

</td>
</tr>
</table>

## 🚀 Install

### From source (temporary)

1. Download or clone this repo:
   ```bash
   git clone https://github.com/rowedsaint/Lumen-Tab.git
   ```
2. In Firefox, open `about:debugging` → **This Firefox** → **Load Temporary Add-on…**
3. Pick `src/manifest.json`. Open a new tab and enjoy.

> [!NOTE]
> Temporary add-ons are removed when Firefox restarts. For a permanent install, build and sign your own copy (see [Building a signed copy](#building-a-signed-copy)). Frosted needs Firefox 128 or newer.

## 🪟 See-through mode

Pick **Background → See-through** and Frosted makes the whole tab transparent, so the glass floats over whatever the window lets through. With Firefox's Mica backdrop on Windows 11, that's a frosted view of your desktop.

A web page can't do this on its own, because Firefox paints an opaque layer behind every tab. You need to switch that off once:

1. Open `about:config` and accept the warning.
2. Set `browser.tabs.allow_transparent_browser` to `true`.
3. Set `widget.windows.mica` to `true` (Windows 11) for the blurred desktop backdrop.
4. Restart Firefox.

**Still seeing a solid colour?** Some Firefox versions also need a small user stylesheet:

1. In `about:config`, set `toolkit.legacyUserProfileCustomizations.stylesheets` to `true`.
2. Open `about:profiles`, click **Open Folder** next to *Root Directory* of your profile, and create a `chrome` folder there.
3. Inside it, create `userChrome.css` with:
   ```css
   :root {
     --tabpanel-background-color: transparent !important;
     background: transparent !important;
   }
   #browser, #tabbrowser-tabpanels, .browserContainer {
     background: transparent !important;
   }
   ```
4. Restart Firefox.

> [!WARNING]
> These are unofficial Firefox settings and they can change between versions. Firefox 148 shipped with a bug that broke transparency ([bug 2011219](https://bugzilla.mozilla.org/show_bug.cgi?id=2011219)); update Firefox if it doesn't work. Results on macOS and Linux depend on your system.

## 🛠️ Development

You'll need [Node.js](https://nodejs.org). The only dev dependency is Mozilla's [`web-ext`](https://github.com/mozilla/web-ext).

```bash
npm install        # install web-ext
npm start          # launch Firefox with Frosted loaded, live-reloads on save
npm run lint       # check the extension for problems
npm run build      # package a .zip into web-ext-artifacts/
```

### Project layout

```
src/
├── manifest.json    extension metadata and permissions
├── newtab.html      page layout and settings panel
├── style.css        the liquid-glass look
├── newtab.js        all the logic
└── icons/icon.svg
```

### Building a signed copy

1. Change the `id` in `src/manifest.json` from `frosted@example.com` to something unique, like `frosted@yourname`.
2. Run `npm run build`.
3. Upload the zip from `web-ext-artifacts/` at [addons.mozilla.org/developers](https://addons.mozilla.org/developers/). Choose **On your own** to get a signed `.xpi` just for you, or **On this site** to list it publicly.

## 🔒 Privacy

Frosted collects **nothing**.

- Settings and uploaded images live only in your browser via `browser.storage.local`.
- Network requests: shortcut icons (from DuckDuckGo's icon service) and any image link you paste yourself.
- **Weather is off by default.** If you turn it on, Firefox asks your permission first. Only the location you pick is sent to [Open-Meteo](https://open-meteo.com) (no account, no API key), and results are cached for 30 minutes.
- Permissions: `storage` and `unlimitedStorage` (so your background images fit), plus optional location sharing for weather.

## 🤝 Contributing

Ideas, bug reports and pull requests are very welcome.

1. Fork the repo and create a branch: `git checkout -b my-idea`
2. Run `npm start` and make your changes
3. Run `npm run lint` before committing
4. Open a pull request describing what you changed and why

Found a bug or want a feature? [Open an issue](https://github.com/rowedsaint/Lumen-Tab/issues).

---

<div align="center">
<sub>Made with ❄️ for people who open a lot of tabs.</sub>
</div>
