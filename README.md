<div align="center">

<img src="docs/lumen-tab-banner.svg" width="100%" alt="Lumen Tab: a liquid-glass new tab for Firefox">

**A calm, liquid-glass new tab for Firefox that you can shape down to the last pixel.**

[![Get it on Firefox Add-ons](https://img.shields.io/badge/Firefox_Add--ons-Get_Lumen_Tab-5b8cff?style=flat-square&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/lumen-tab/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-8e7cf0?style=flat-square)](src/manifest.json)
[![No tracking](https://img.shields.io/badge/tracking-none-c77de0?style=flat-square)](PRIVACY.md)
[![MIT license](https://img.shields.io/badge/license-MIT-ff7ac6?style=flat-square)](LICENSE)

[Examples](#-examples) · [Custom layout](#-custom-layout) · [Customise](#-customise) · [Install](#-install) · [Media player](#-media-player) · [Development](#-development) · [Privacy](#-privacy) · [License](#-license)

</div>

<br>

Lumen Tab replaces Firefox's new tab with a page where your clock, widgets, search bar and shortcuts float on glass, inspired by Apple's Liquid Glass. Pick one of thirteen arrangements, or place every widget yourself like icons on a phone's home screen.

No accounts. No analytics. No servers. Just HTML, CSS and vanilla JavaScript.

<br>

<img src="docs/cards/lumen-tab-intro.svg" width="100%" alt="Lumen Tab, a calm liquid-glass new tab. Place anything anywhere: a free canvas with a widget gallery, smart guides and easy resizing. Backgrounds that move: live scenes, videos and GIFs, or a photo, colour or gradient. Glass you can tune: frost, shine, tint, borders and corners, per widget if you like. Ten widgets: clock, weather, calendar, world clocks, timer, bookmarks and more. Now playing: what's playing on your PC, with lyrics and an audio visualiser. Private by default: everything stays in your browser, anything online is opt-in.">

<br>

## 🖼️ Examples

Every setup below was made from the settings panel, nothing else.

<img src="docs/cards/ex-custom-canvas.svg" width="100%" alt="Custom canvas: Lumen Tab on a dark aurora background with the clock top left, a calendar top right, a focus timer bottom left, world clocks bottom right and the search bar and shortcuts in the middle">

<p>
<img src="docs/cards/ex-arrange.svg" width="49%" alt="Arrange mode: dashed outlines and resize handles on every widget, a remove badge on each, and the widget gallery open below the Arrange bar">
<img src="docs/cards/ex-bento.svg" width="49%" alt="Bento: on a blue-to-purple gradient, a wide clock, the search bar and shortcuts, then a calendar, world clocks and a focus timer side by side">
</p>
<p>
<img src="docs/cards/ex-lock-screen.svg" width="49%" alt="Lock screen: a big clock on the left over a slowly moving green and blue waves scene">
<img src="docs/cards/ex-settings.svg" width="49%" alt="The Customise panel open on the Layout tab, showing all thirteen arrangements, next to the page">
</p>
<p>
<img src="docs/cards/ex-wallpaper-dock.svg" width="49%" alt="Wallpaper + dock: a blue wallpaper, a clock with seconds, weather with a 3-day forecast, and shortcuts in a dock">
<img src="docs/cards/ex-greeting-beam.svg" width="49%" alt="Greeting + beam: a purple background, a greeting instead of a clock, sharp glass corners and a coloured beam on the search bar">
</p>

<br>

## 🧩 Custom layout

The **Custom** arrangement is a free canvas, like a design tool or your phone's home screen. Every widget has its own spot, so moving or resizing one never pushes the others around.

1. Open **Arrange** (press <kbd>E</kbd>, or Customise → Layout → Arrange).
2. Press **+ Widgets** and click a widget to add it where there's room, or drag it to exactly where you want it.
3. Drag widgets around and resize them from the dots at their top right or bottom left corner. Press **Done** when you're happy.

Moving anything by hand switches to Custom, starting from exactly what was on screen, and <kbd>Ctrl</kbd> <kbd>Z</kbd> takes back any move or resize. Your Custom layout is kept when you try another arrangement, so you can always come back to it.

<details>
<summary><b>All Arrange controls</b></summary>
<br>

| In Arrange mode | |
|---|---|
| **Drag** a widget | Move it anywhere, over other widgets too. The one you moved or clicked last is on top |
| **Drag a corner dot** (top right or bottom left) | Outwards for wider or taller, diagonally to grow the contents too. The opposite corner stays put, and nothing blocks it |
| <kbd>Shift</kbd> while resizing | Keep the shape |
| **Double-click** a corner dot | Back to its normal size |
| <kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd> | Nudge the last widget you touched by 1 px (<kbd>Shift</kbd>: 10 px) |
| **⊖** | Take it off the page (with Undo) |
| **+ Widgets**, then a widget that's already on the page | Bring it to the front, for one hidden under others |
| <kbd>Ctrl</kbd> <kbd>Z</kbd> | Undo the last move, resize, nudge, size change or removal (<kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>Z</kbd> or <kbd>Ctrl</kbd> <kbd>Y</kbd> to redo) |
| <kbd>Alt</kbd> while dragging | Smart guides off for this drag |
| **Reset positions** | Start again from the Centered arrangement |

</details>

**Smart guides** line widgets up with each other's edges and middles, a tidy 24 px apart, with the middle of the screen, or with a margin in from each edge. Your arrangement is kept as one picture of the window you made it in: in a smaller or bigger window, or at another browser zoom, the same picture is scaled to fit and centred, so every widget stays exactly where you put it relative to the others. Widgets you put on top of each other stay that way.

<br>

## 🎛️ Customise

Everything lives in one panel behind the ⚙️ button, in eleven tabs: Themes, Background, Style, Layout, Time, Widgets, Search, Media, Shortcuts, Keys and General. Changes apply live and save automatically. Press <kbd>/</kbd> in the panel to search for any setting.

<details>
<summary><b>Themes and profiles</b></summary>

- **8 ready-made looks**: Lumen, Midnight, Pastel, Sunset, Neon, Forest, Mono and Paper. They change the background, glass and fonts, never your widgets
- **Profiles** keep whole setups under a name, like Work and Weekend
- **Day & night**: a day look and a night look that switch at the times you pick

</details>

<details>
<summary><b>Background</b></summary>

- **Live scenes**: Aurora, Blobs, Waves, Stars or Bokeh, with 6 palettes or your own colours
- **Video**: an MP4 or WebM that loops silently and pauses in background tabs
- **Image**: upload, drag in or paste a link; **GIFs and animated WebP/PNG/AVIF keep moving**
- **Colour** or **gradient**, with an optional slow drift
- **Blur** and **darken**, with a cross-fade when you switch

</details>

<details>
<summary><b>Layout and fonts</b></summary>

- **13 arrangements**: Centered, Left, Right, Corners, Dock, Orbit, Split, Sidebar, Bento, Header, Lock screen, Bottom and [Custom](#-custom-layout)
- **A dock on the Custom canvas**: show your shortcuts as a horizontal or vertical dock and put it anywhere
- **Fits on one screen**: with lots of widgets on, the small cards line up in columns beside the main one instead of making you scroll
- **Widget sizes** from 30% to 300%, each on its own
- **Your own order**, **vertical position** and overall size
- **11 font styles** plus any font on your computer, and a separate **clock font**

</details>

<details>
<summary><b>Glass</b></summary>

- **Surface**: Liquid glass, Matte, Solid, Outline or None, for everything or **per widget**
- **Frost**, **opacity**, **saturation**, **shine**, **tint** and **shadow**
- **Corner radius**, shared or **per widget**
- **Border** width, colour and opacity
- **Light or dark text**

</details>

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

<details>
<summary><b>Media player</b></summary>

What's playing on your PC: Spotify, Apple Music, YouTube in a tab and more ([setup](#-media-player)).
- **5 styles**: Card, Compact, Album, Vinyl or Minimal
- **Effects** in the cover art's colours
- **Synced lyrics** under the song name
- **Audio visualiser**: bars, wave or a **ring** around the clock or cover
- The **background can react** to the music

</details>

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
- Open tabs stay in sync
- **Animations**: Full, Reduced (nothing fades, glides or loops, and it's lighter on your PC), or Auto, which follows Windows' *Animation effects* switch

</details>

<br>

## 🚀 Install

### From Firefox Add-ons (recommended)

1. Open [Lumen Tab on Firefox Add-ons](https://addons.mozilla.org/firefox/addon/lumen-tab/) and click **Add to Firefox**.
2. Open a new tab. It offers a one-minute tour and lets you pick a look to start with (you can replay the tour any time from Customise → General).

It updates by itself. Lumen Tab needs Firefox 128 or newer. For the media player, also install the [helper](#-media-player).

### From source (for developers)

1. Download or clone this repo:
   ```bash
   git clone https://github.com/rowedsaint/Lumen-Tab.git
   ```
2. In Firefox, open `about:debugging` → **This Firefox** → **Load Temporary Add-on…**
3. Pick `src/manifest.json`.

> [!NOTE]
> Temporary add-ons are removed when Firefox restarts, and they keep their own settings, separate from the Add-ons version. To work on the code, see [Development](#-development).

<br>

## 🎵 Media player

The player shows and controls whatever Windows' own media controls see: Spotify, Apple Music, YouTube or SoundCloud in a browser tab, and other apps. A browser extension can't reach those apps by itself, so Lumen Tab comes with a small helper that runs on your PC. It uses Windows' built-in PowerShell, so there's nothing else to install.

1. In Lumen Tab, turn on **Customise → Widgets → Media player**. Firefox asks to let Lumen Tab talk to other programs on your computer; allow it.
2. Press <kbd>Windows</kbd> <kbd>R</kbd>, paste this and press <kbd>Enter</kbd> (the player shows the same command, with a Copy button):
   ```
   powershell -ExecutionPolicy Bypass -c "irm https://raw.githubusercontent.com/rowedsaint/Lumen-Tab/main/native/get-helper.ps1|iex"
   ```
   It downloads the helper from GitHub, puts it in `%LOCALAPPDATA%\Lumen Tab\helper` and registers it with Firefox. No admin rights needed.
3. Go back to Firefox: the player connects by itself. **Helper** in the player settings should say *Connected*.

Rather not paste a command? Download **[lumen-tab-helper.zip](https://github.com/rowedsaint/Lumen-Tab/releases/latest/download/lumen-tab-helper.zip)**, unzip it and double-click **Install.cmd**. Either way, the downloaded files can be deleted afterwards.

You don't have to remember this: while the helper is missing, the player says so, and clicking it opens these steps.

To remove it, run `uninstall.ps1` in `%LOCALAPPDATA%\Lumen Tab\helper` (right-click → *Run with PowerShell*).

**If the player still says it can't connect:** the message in Customise → Media says why. *Not installed* means Firefox can't find the helper: run the setup again. *Couldn't start* means it's registered but won't run, usually because the folder it was installed from was moved or deleted (older setups ran straight from the unzipped folder): run the setup again. The player needs Windows 10 (1809 or later) or Windows 11.

> [!NOTE]
> The helper is Windows-only for now. It only answers Lumen Tab, sends nothing over the network, and only runs while a new tab with the player is open. Running from the source code? Run the installer from the repo folder instead: it then uses the id in `src/manifest.json`, so it answers your copy (run it again if you change the id).
>
> The **visualiser** listens to what your PC is playing (Windows' loopback of the speaker output, not the microphone). Only while it's switched on and a new tab is on screen, the helper turns the sound into 48 volume levels and sends just those numbers to the page; no audio is kept or sent anywhere.

<br>

## 🛠️ Development

You'll need [Node.js](https://nodejs.org). The only dev dependency is Mozilla's [`web-ext`](https://github.com/mozilla/web-ext).

```bash
npm install        # install web-ext
npm start          # launch Firefox with Lumen Tab loaded, live-reloads on save
npm run lint       # check the extension for problems
npm run build      # package a .zip into web-ext-artifacts/
npm run build:helper  # pack the media helper into web-ext-artifacts/lumen-tab-helper.zip (Windows)
npm run sign       # upload a new version to Firefox Add-ons (needs an API key, see docs/RELEASING.md)
```

Publishing a new version is written down step by step in [docs/RELEASING.md](docs/RELEASING.md), and what changed in each version is in [CHANGELOG.md](CHANGELOG.md).

<details>
<summary><b>Project layout</b></summary>

```
src/
├── manifest.json    extension metadata and permissions
├── newtab.html      page layout and settings panel
├── style.css        the liquid-glass look, the panel and all animations
├── newtab.js        the core: settings, layout, arranging, search, shortcuts, player
├── canvas.js        the Custom arrangement and the widget gallery
├── tour.js          the quick tour for first-timers
├── widgets.js       calendar, world clocks, timer, recently closed, keyboard shortcuts
├── extras.js        day & night looks, bookmarks, most visited
├── motion.js        video, animated image and live-scene backgrounds
├── profiles.js      ready-made looks and saved profiles
└── icons/icon.svg
native/
├── lumen_media.ps1     the media helper (reads Windows' media controls)
├── LumenAudio.cs       sound levels for the visualiser (compiled by the helper)
├── lumen_media.bat     how Firefox starts it
├── install.ps1         registers the helper with Firefox
├── uninstall.ps1
└── build-helper.ps1    packs the helper zip for a release
docs/
├── lumen-tab-banner.svg   the header image above
├── social-preview.svg     the picture GitHub shows when the repo link is shared (+ .png)
├── cards/           the cards in this README
├── make-cards.js    draws the cards (node docs/make-cards.js)
├── screenshots/     the examples above
├── amo/             the Firefox Add-ons listing text and screenshots
└── RELEASING.md     how to publish a new version
PRIVACY.md           the privacy policy (also on Firefox Add-ons)
CHANGELOG.md         what changed in each version
CONTRIBUTING.md      how to help, and how to make your own copy
```

</details>

### Making your own copy

Lumen Tab is open source under the [MIT license](LICENSE), so you're welcome to fork it. To install your fork permanently or publish it, first give it its own `id` in `src/manifest.json` (Firefox Add-ons only accepts each id once), plus its own name and icon if you share it, so people don't mistake it for the official Lumen Tab. Then run `npm run build` and upload the zip at [addons.mozilla.org/developers](https://addons.mozilla.org/developers/): **On your own** gives you a signed `.xpi` just for you, **On this site** lists it publicly. More in [CONTRIBUTING.md](CONTRIBUTING.md#making-your-own-copy).

<br>

## 🔒 Privacy

Lumen Tab collects **nothing**. Everything online is **off by default** and asks first. The full [privacy policy](PRIVACY.md) is the same one shown on Firefox Add-ons.

- Settings and uploaded images live only in your browser via `browser.storage.local`; videos and animated images are kept in the browser's IndexedDB. They are not part of an export.
- Network requests: shortcut icons (from DuckDuckGo's icon service) and any image link you paste yourself, for a background or a tab icon.

<details>
<summary><b>What each optional feature sends, and the permissions it asks for</b></summary>
<br>

- **Weather is off by default.** Turning it on asks your permission first (Firefox 140 and newer). The city name you search for and the location you pick are sent to [Open-Meteo](https://open-meteo.com) (no account, no API key), and forecasts are cached for 30 minutes.
- **The media player is off by default.** Its helper runs only on your PC and talks only to Lumen Tab; song details and cover art never leave your computer. The last song shown is kept in Firefox's memory (not on disk, cleared when Firefox closes) so the next new tab can show it straight away. The visualiser's sound code is compiled once into `%LOCALAPPDATA%\Lumen Tab` so it starts faster; `uninstall.ps1` removes it. The visualiser hears your speaker output, not your microphone, and only turns it into volume levels for the page.
- **Lyrics are off by default.** When on, the song title, artist and album are sent to [LRCLIB](https://lrclib.net) (free, no account) to find the words.
- **Search suggestions are off by default.** When on, what you type in the search bar is sent to your search engine as you type (DuckDuckGo for engines without a suggestion service). Firefox first asks to let Lumen Tab reach the four suggestion services (DuckDuckGo, Google, Brave, Ecosia); only the one for your engine is used.
- **Bookmarks, most visited sites and recently closed tabs are off by default.** Firefox asks before Lumen Tab can read them, and they stay on your computer.
- Permissions: `storage` and `unlimitedStorage` (so your background images fit). Everything else is optional and asked for only when you turn the feature on: location sharing for weather, `nativeMessaging` for the media player, `sessions` and `tabs` for recently closed tabs, `bookmarks` and `topSites` for those widgets, and access to the suggestion services for search suggestions.

</details>

<br>

## 🤝 Contributing

Ideas, bug reports and pull requests are very welcome. Found a bug or want a feature? [Open an issue](https://github.com/rowedsaint/Lumen-Tab/issues). Want to change the code? [CONTRIBUTING.md](CONTRIBUTING.md) explains how.

<br>

## 📄 License

[MIT](LICENSE): use it, change it, share it. Please give a fork its own name, so it isn't mistaken for the official Lumen Tab.

---

<div align="center">
<sub>Made with ❄️ for people who open a lot of tabs.</sub><br>
<sub>Parts of the code and docs were written with the help of AI (Claude).</sub>
</div>
