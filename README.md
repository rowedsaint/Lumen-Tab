<div align="center">

<img src="docs/banner.svg" width="100%" alt="Frosted: a liquid-glass new tab for Firefox">

**A calm, liquid-glass new tab for Firefox that you can shape down to the last pixel.**

[![Firefox 128+](https://img.shields.io/badge/Firefox-128%2B-5b8cff?style=flat-square&logo=firefoxbrowser&logoColor=white)](https://www.mozilla.org/firefox/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-8e7cf0?style=flat-square)](src/manifest.json)
[![No tracking](https://img.shields.io/badge/tracking-none-c77de0?style=flat-square)](#-privacy)
[![Zero dependencies](https://img.shields.io/badge/runtime_deps-0-ff7ac6?style=flat-square)](package.json)

[Examples](#-examples) · [Custom layout](#-custom-layout) · [Customise](#-customise) · [Install](#-install) · [Media player](#-media-player) · [Development](#-development) · [Privacy](#-privacy)

</div>

<br>

Frosted replaces Firefox's new tab with a page where your clock, widgets, search bar and shortcuts float on frosted glass, inspired by Apple's Liquid Glass. Pick one of thirteen arrangements, or place every widget yourself like icons on a phone's home screen.

No accounts. No analytics. No servers. Just HTML, CSS and vanilla JavaScript.

<br>

<img src="docs/cards/overview.svg" width="100%" alt="Frosted: 13 arrangements, 10 widgets, 8 ready-made looks, 0 trackers. Firefox 128+, Manifest V3, no runtime dependencies.">

<p>
<img src="docs/cards/hl-canvas.svg" width="49%" alt="Place anything anywhere: a free canvas with a widget gallery, smart guides and one-handle resizing.">
<img src="docs/cards/hl-backgrounds.svg" width="49%" alt="Backgrounds that move: live scenes, videos and GIFs, or a photo, colour or gradient.">
<img src="docs/cards/hl-glass.svg" width="49%" alt="Glass you can tune: frost, shine, tint, borders and corner radii, per widget if you like.">
<img src="docs/cards/hl-widgets.svg" width="49%" alt="Ten widgets: clock, weather, calendar, world clocks, timer, bookmarks and more.">
<img src="docs/cards/hl-media.svg" width="49%" alt="Now playing: what's playing on your PC, with lyrics and an audio visualiser.">
<img src="docs/cards/hl-privacy.svg" width="49%" alt="Private by default: everything stays in your browser, anything online is opt-in.">
</p>

<br>

## 🖼️ Examples

Every setup below was made from the settings panel, nothing else.

<img src="docs/screenshots/custom-canvas.jpg" width="100%" alt="Frosted on a dark aurora background with the clock top left, a calendar top right, a focus timer bottom left, world clocks bottom right and the search bar and shortcuts in the middle">
<p align="center"><b>Custom canvas</b><br><sub>Aurora live scene · every widget placed by hand · clock, calendar, timer and world clocks in the corners</sub></p>

<br>

<table>
<tr>
<td width="50%" valign="top">
<img src="docs/screenshots/arrange-gallery.jpg" alt="Arrange mode: dashed outlines and resize handles on every widget, a remove badge on each, and the widget gallery open below the Arrange bar">
<p align="center"><b>Arrange mode</b><br><sub>Widget gallery · ⊖ to remove · drag the corner to resize</sub></p>
</td>
<td width="50%" valign="top">
<img src="docs/screenshots/bento.jpg" alt="The Bento arrangement on a blue-to-purple gradient: a wide clock, the search bar and shortcuts, then a calendar, world clocks and a focus timer side by side">
<p align="center"><b>Bento</b><br><sub>A dashboard where every row fills edge to edge</sub></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src="docs/screenshots/lock-screen.jpg" alt="The Lock screen arrangement: a big clock on the left over a slowly moving green and blue waves scene">
<p align="center"><b>Lock screen</b><br><sub>Waves live scene · a big clock in the corner</sub></p>
</td>
<td width="50%" valign="top">
<img src="docs/screenshots/settings-panel.jpg" alt="The Customise panel open on the Layout tab, showing all thirteen arrangements, next to the page">
<p align="center"><b>The Customise panel</b><br><sub>Eleven tabs · searchable · every change shows live</sub></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<img src="docs/screenshots/wallpaper-dock-weather.jpg" alt="Frosted with a blue wallpaper, a clock with seconds, weather with a 3-day forecast, and shortcuts in a dock">
<p align="center"><b>Wallpaper + dock</b><br><sub>Your own image · weather with forecast · Dock layout</sub></p>
</td>
<td width="50%" valign="top">
<img src="docs/screenshots/greeting-beam.jpg" alt="Frosted with a purple background, a greeting instead of a clock, sharp glass corners and a coloured beam on the search bar">
<p align="center"><b>Greeting + beam</b><br><sub>Greeting on its own · sharp corners · search beam</sub></p>
</td>
</tr>
</table>

<br>

## 🧩 Custom layout

The **Custom** arrangement is a free canvas, like a design tool or your phone's home screen. Every widget has its own spot, so moving or resizing one never pushes the others around.

1. Open **Arrange** (press <kbd>E</kbd>, or Customise → Layout → Arrange).
2. Press **+ Widgets** and click a widget to add it where there's room, or drag it to exactly where you want it.
3. Drag widgets around and resize them from their corner. Press **Done** when you're happy.

Moving anything by hand switches to Custom, starting from exactly what was on screen, and you can Undo. Your Custom layout is kept when you try another arrangement, so you can always come back to it.

<details>
<summary><b>All Arrange controls</b></summary>
<br>

| In Arrange mode | |
|---|---|
| **Drag** a widget | Move it. Drop it on another and it slides to the nearest clear spot |
| **Drag the corner** | Sideways for wider, down for taller, diagonally to grow the contents too |
| <kbd>Shift</kbd> while resizing | Keep the shape |
| **Double-click** the corner | Back to its normal size |
| <kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd> | Nudge the last widget you touched by 1 px (<kbd>Shift</kbd>: 10 px) |
| **⊖** | Take it off the page (with Undo) |
| <kbd>Alt</kbd> while dragging | Smart guides off for this drag |
| **Reset positions** | Start again from the Centered arrangement |

</details>

**Smart guides** line widgets up with each other's edges and middles, a tidy 24 px apart, with the middle of the screen, or with a margin in from each edge. Spots are kept relative to the screen, so a widget in a corner stays in that corner on any window size, and on a smaller window widgets make room for each other instead of piling up.

<br>

## 🎛️ Customise

Everything lives in one panel behind the ⚙️ button, in eleven tabs: Themes, Background, Style, Layout, Time, Widgets, Search, Media, Shortcuts, Keys and General. Changes apply live and save automatically. Press <kbd>/</kbd> in the panel to search for any setting.

Open any card's list to see everything it covers.

<img src="docs/cards/themes.svg" width="100%" alt="Themes and profiles: 8 ready-made looks, 2 looks a day, unlimited saved profiles, JSON export and import.">

<details>
<summary><b>Themes and profiles</b></summary>

- **8 ready-made looks**: Frosted, Midnight, Pastel, Sunset, Neon, Forest, Mono and Paper. They change the background, glass and fonts, never your widgets
- **Profiles** keep whole setups under a name, like Work and Weekend
- **Day & night**: a day look and a night look that switch at the times you pick

</details>
<br>

<img src="docs/cards/background.svg" width="100%" alt="Backgrounds that move: 5 live scenes, 6 scene palettes, 5 background types, GIF and animated WebP, PNG and AVIF.">

<details>
<summary><b>Background</b></summary>

- **Live scenes**: Aurora, Blobs, Waves, Stars or Bokeh, with 6 palettes or your own colours
- **Video**: an MP4 or WebM that loops silently and pauses in background tabs
- **Image**: upload, drag in or paste a link; **GIFs and animated WebP/PNG/AVIF keep moving**
- **Colour** or **gradient**, with an optional slow drift
- **Blur** and **darken**, with a cross-fade when you switch

</details>
<br>

<img src="docs/cards/layout.svg" width="100%" alt="Layout and fonts: 13 arrangements, 30 to 300% size per widget, 11 font styles, fits on one screen.">

<details>
<summary><b>Layout and fonts</b></summary>

- **13 arrangements**: Centered, Left, Right, Corners, Dock, Orbit, Split, Sidebar, Bento, Header, Lock screen, Bottom and [Custom](#-custom-layout)
- **Fits on one screen**: with lots of widgets on, the small cards line up in columns beside the main one instead of making you scroll
- **Widget sizes** from 30% to 300%, each on its own
- **Your own order**, **vertical position** and overall size
- **11 font styles** plus any font on your computer, and a separate **clock font**

</details>
<br>

<img src="docs/cards/glass.svg" width="100%" alt="Glass: 5 surface styles, 6 glass sliders, 3 border controls, 2 text colours.">

<details>
<summary><b>Glass</b></summary>

- **Surface**: Liquid glass, Frosted, Solid, Outline or None, for everything or **per widget**
- **Frost**, **opacity**, **saturation**, **shine**, **tint** and **shadow**
- **Corner radius**, shared or **per widget**
- **Border** width, colour and opacity
- **Light or dark text**

</details>
<br>

<img src="docs/cards/widgets.svg" width="100%" alt="Widgets: 10 widgets, 2 clock faces, 3 timer modes, 3-day weather forecast.">

<details>
<summary><b>Widgets</b></summary>

- **Clock**: digital, or an **analog dial** with numbers, ticks and a sweeping second hand
- **Greeting** with your name
- **Weather**: a city or your location, with a 3-day forecast
- **Calendar**, with week numbers if you like
- **World clocks**, showing when it's already tomorrow there
- **Timer**: plain, **Pomodoro**, or a **countdown** to a date
- **Recently closed tabs**, **bookmarks** and **most visited** sites
- **Focus mode** hides everything but the background

</details>
<br>

<img src="docs/cards/search.svg" width="100%" alt="Search and shortcuts: 7 search engines, 3 styles, 3 shapes, keys 1 to 9 open a shortcut.">

<details>
<summary><b>Search and shortcuts</b></summary>

**Search**
- **DuckDuckGo, Google, Bing, Brave, Startpage, Ecosia or Kagi**
- **Style** (Glass, Outline, Minimal) and **shape** (Pill, Rounded, Square)
- **Suggestions** as you type (off by default)
- A **beam** that travels round the edge: colours, speed, length and glow

**Shortcuts**
- Drag to reorder, **folders**, labels and alignment
- Icons are fetched for you

</details>
<br>

<img src="docs/cards/media.svg" width="100%" alt="Media player: 5 player styles, 3 visualiser shapes, 48 volume levels and no audio sent, live synced lyrics.">

<details>
<summary><b>Media player</b></summary>

What's playing on your PC: Spotify, Apple Music, YouTube in a tab and more ([setup](#-media-player)).
- **5 styles**: Card, Compact, Album, Vinyl or Minimal
- **Effects** in the cover art's colours
- **Synced lyrics** under the song name
- **Audio visualiser**: bars, wave or a **ring** around the clock or cover
- The **background can react** to the music

</details>
<br>

<img src="docs/cards/keyboard.svg" width="100%" alt="Keyboard and more: press ? to see every key, all keys rebindable, live tab title and icon, settings sync across open tabs.">

<details>
<summary><b>Keyboard and more</b></summary>
<br>

Every key can be **rebound** or turned off in the Keys tab. Press <kbd>?</kbd> to see them all.

| | |
|---|---|
| <kbd>/</kbd> search · <kbd>,</kbd> settings | <kbd>E</kbd> arrange · <kbd>Z</kbd> focus mode |
| <kbd>1</kbd>–<kbd>9</kbd> open a shortcut | <kbd>B</kbd> next background |
| <kbd>K</kbd> play/pause · <kbd>J</kbd> <kbd>L</kbd> skip | <kbd>T</kbd> timer · <kbd>R</kbd> reset it |

**And also**
- Your own **tab title** (with live time and greeting) and **tab icon**
- **Export / import** your setup as JSON
- Open tabs stay in sync, and animations respect reduced motion

</details>

<br>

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

<br>

## 🎵 Media player

The player shows and controls whatever Windows' own media controls see: Spotify, Apple Music, YouTube or SoundCloud in a browser tab, and other apps. A browser extension can't reach those apps by itself, so Frosted comes with a small helper that runs on your PC. It uses Windows' built-in PowerShell, so there's nothing else to install.

1. Run this once from the repo folder:
   ```powershell
   powershell -ExecutionPolicy Bypass -File native\install.ps1
   ```
2. In Frosted, turn on **Customise → Widgets → Media player**. Firefox asks to let Frosted talk to other programs on your computer; allow it.
3. Play something. **Helper** in the player settings should say *Connected*.

To remove it, run `native\uninstall.ps1` the same way. If you move the repo folder, run the installer again.

> [!NOTE]
> The helper is Windows-only for now. It only answers this extension (the id in `src/manifest.json`; if you change it, run the installer again), sends nothing over the network, and only runs while a new tab with the player is open.
>
> The **visualiser** listens to what your PC is playing (Windows' loopback of the speaker output, not the microphone). Only while it's switched on and a new tab is on screen, the helper turns the sound into 48 volume levels and sends just those numbers to the page; no audio is kept or sent anywhere.

<br>

## 🛠️ Development

You'll need [Node.js](https://nodejs.org). The only dev dependency is Mozilla's [`web-ext`](https://github.com/mozilla/web-ext).

```bash
npm install        # install web-ext
npm start          # launch Firefox with Frosted loaded, live-reloads on save
npm run lint       # check the extension for problems
npm run build      # package a .zip into web-ext-artifacts/
```

<details>
<summary><b>Project layout</b></summary>

```
src/
├── manifest.json    extension metadata and permissions
├── newtab.html      page layout and settings panel
├── style.css        the liquid-glass look, the panel and all animations
├── newtab.js        the core: settings, layout, arranging, search, shortcuts, player
├── canvas.js        the Custom arrangement and the widget gallery
├── widgets.js       calendar, world clocks, timer, recently closed, keyboard shortcuts
├── extras.js        day & night looks, bookmarks, most visited
├── motion.js        video, animated image and live-scene backgrounds
├── profiles.js      ready-made looks and saved profiles
└── icons/icon.svg
native/
├── frosted_media.ps1   the media helper (reads Windows' media controls)
├── FrostedAudio.cs     sound levels for the visualiser (compiled by the helper)
├── frosted_media.bat   how Firefox starts it
├── install.ps1         registers the helper with Firefox
└── uninstall.ps1
docs/
├── banner.svg       the header image above
├── cards/           the cards in this README
├── make-cards.js    draws the cards (node docs/make-cards.js)
└── screenshots/     the examples above
```

</details>

### Building a signed copy

1. Change the `id` in `src/manifest.json` from `frosted@example.com` to something unique, like `frosted@yourname`.
2. Run `npm run build`.
3. Upload the zip from `web-ext-artifacts/` at [addons.mozilla.org/developers](https://addons.mozilla.org/developers/). Choose **On your own** to get a signed `.xpi` just for you, or **On this site** to list it publicly.

<br>

## 🔒 Privacy

Frosted collects **nothing**. Everything online is **off by default** and asks first.

- Settings and uploaded images live only in your browser via `browser.storage.local`; videos and animated images are kept in the browser's IndexedDB. They are not part of an export.
- Network requests: shortcut icons (from DuckDuckGo's icon service) and any image link you paste yourself, for a background or a tab icon.

<details>
<summary><b>What each optional feature sends, and the permissions it asks for</b></summary>
<br>

- **Weather is off by default.** Turning it on asks your permission first (Firefox 140 and newer). The city name you search for and the location you pick are sent to [Open-Meteo](https://open-meteo.com) (no account, no API key), and forecasts are cached for 30 minutes.
- **The media player is off by default.** Its helper runs only on your PC and talks only to Frosted; song details and cover art never leave your computer. The visualiser hears your speaker output, not your microphone, and only turns it into volume levels for the page.
- **Lyrics are off by default.** When on, the song title, artist and album are sent to [LRCLIB](https://lrclib.net) (free, no account) to find the words.
- **Search suggestions are off by default.** When on, what you type in the search bar is sent to your search engine as you type (DuckDuckGo for engines without a suggestion service). Firefox first asks to let Frosted reach the four suggestion services (DuckDuckGo, Google, Brave, Ecosia); only the one for your engine is used.
- **Bookmarks, most visited sites and recently closed tabs are off by default.** Firefox asks before Frosted can read them, and they stay on your computer.
- Permissions: `storage` and `unlimitedStorage` (so your background images fit). Everything else is optional and asked for only when you turn the feature on: location sharing for weather, `nativeMessaging` for the media player, `sessions` and `tabs` for recently closed tabs, `bookmarks` and `topSites` for those widgets, and access to the suggestion services for search suggestions.

</details>

<br>

## 🤝 Contributing

Ideas, bug reports and pull requests are very welcome.

1. Fork the repo and create a branch: `git checkout -b my-idea`
2. Run `npm start` and make your changes
3. Run `npm run lint` before committing
4. Open a pull request describing what you changed and why

Found a bug or want a feature? [Open an issue](https://github.com/rowedsaint/Lumen-Tab/issues).

---

<div align="center">
<sub>Made with ❄️ for people who open a lot of tabs.</sub><br>
<sub>Parts of the code and docs were written with the help of AI (Claude).</sub>
</div>
