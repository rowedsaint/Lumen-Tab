<div align="center">

<img src="docs/banner.svg" width="100%" alt="Frosted: a liquid-glass new tab for Firefox">

**A calm, liquid-glass new tab for Firefox that you can shape down to the last pixel.**

[![Firefox 128+](https://img.shields.io/badge/Firefox-128%2B-5b8cff?style=flat-square&logo=firefoxbrowser&logoColor=white)](https://www.mozilla.org/firefox/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-8e7cf0?style=flat-square)](src/manifest.json)
[![No tracking](https://img.shields.io/badge/tracking-none-c77de0?style=flat-square)](#-privacy)
[![Zero dependencies](https://img.shields.io/badge/runtime_deps-0-ff7ac6?style=flat-square)](package.json)

[Examples](#-examples) · [Customise](#-customise) · [Install](#-install) · [Media player](#-media-player) · [Development](#-development) · [Privacy](#-privacy) · [Contributing](#-contributing)

</div>

---

Frosted replaces Firefox's new tab with a page where the clock, weather, search bar and shortcuts float on frosted glass, inspired by Apple's Liquid Glass. Pick a background, tune the glass, and make it feel like *yours*.

No accounts. No analytics. No servers. Just HTML, CSS and vanilla JavaScript.

## 🖼️ Examples

Three setups made entirely from the settings panel.

<table>
<tr>
<td colspan="2">
<img src="docs/screenshots/wallpaper-dock-weather.jpg" alt="Frosted with a blue wallpaper, a clock with seconds, weather with a 3-day forecast, and shortcuts in a dock">
<p align="center"><b>Wallpaper + dock</b><br><sub>Your own image · clock with seconds · weather with 3-day forecast · Dock layout</sub></p>
</td>
</tr>
<tr>
<td width="50%">
<img src="docs/screenshots/pastel-gradient.jpg" alt="Frosted with a soft pink gradient, a centred clock card, a pill search bar and labelled shortcut tiles">
<p align="center"><b>Pastel gradient</b><br><sub>Gradient background · Centered layout · labelled shortcuts</sub></p>
</td>
<td width="50%">
<img src="docs/screenshots/greeting-beam.jpg" alt="Frosted with a purple background, a greeting instead of a clock, sharp glass corners and a coloured beam on the search bar">
<p align="center"><b>Greeting + beam</b><br><sub>Purple background · clock off, greeting on its own · small corner radius · search beam</sub></p>
</td>
</tr>
</table>

## 🎛️ Customise

Everything lives in one panel behind the ⚙️ button, in ten sections: Themes, Background, Style, Layout, Time, Widgets, Search, Media, Shortcuts and General. Changes apply live and save automatically. Type in the search box at the top (or press `/`) to jump to any setting.

### 🎭 Themes and profiles
- **8 ready-made looks**: Frosted, Midnight, Pastel, Sunset, Neon, Forest, Mono and Paper. A look changes the background, glass and fonts, and leaves your widgets and layout alone. Undo is one click away
- **Profiles** save your whole setup under a name (say, Work and Weekend), so you can switch between them in one click

<table>
<tr>
<td width="50%" valign="top">

### 🎨 Background
- **Colour**: any shade from the colour wheel, or one of 12 presets
- **Gradient**: two colours and an angle, with an optional slow drift; 12 presets
- **Image**: upload, drag in, or paste a link. Your last 12 are kept, and big photos are scaled down so tabs open fast. **GIFs and animated WebP, PNG or AVIF keep moving**
- **Video**: drop in an MP4 or WebM, or link to one. It loops silently, with adjustable speed, and pauses while the tab is in the background
- **Day & night**: a day look and a night look (background and text colour) that switch at the times you pick
- **Live scenes** drawn by Frosted itself: Aurora, Blobs, Waves, Stars or Bokeh, with 6 colour palettes, your own colours and speed
- **Blur** and **darken** the background
- Backgrounds cross-fade when you switch

</td>
<td width="50%" valign="top">

### 🧊 Glass
- **Surface**: Liquid glass, Frosted, Solid, Outline, or None at all
- **Per widget**: give any widget its own surface, or take it out of its container
- **Frost**: how much the glass blurs what's behind it
- **Opacity**: from crystal clear to milky
- **Saturation**: make colours behind the glass pop
- **Shine**: the glossy highlight on every edge
- **Corner radius**, one for everything or **separate per widget**, plus **tint** and **shadow**
- **Border** width, colour and opacity, and **fill opacity** for Solid
- **Light or dark text**

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📐 Layout
- **Thirteen arrangements**: Centered, Left, Right, Corners, Dock, Orbit (shortcuts in a circle), Split, Sidebar, Bento (a dashboard grid that fills every row), Header (clock, search and weather along the top), Lock screen (a big clock in the corner), Bottom and Custom
- **Custom**: a free canvas, like a design tool or a phone's home screen. Every widget has its own spot, so moving or stretching one never pushes the others around. Moving or resizing anything by hand switches to Custom, starting from exactly what was on screen (with Undo). Your Custom layout is kept when you try another arrangement, so you can come back to it
- **Add widgets** from the **+ Widgets** gallery in Arrange mode: click one to drop it in a spot with room around it, or drag it right where you want it. The ⊖ badge on each widget takes it off the page (with Undo). A widget dropped on top of another slides to the nearest clear spot
- Custom spots are kept relative to the screen, so widgets at an edge stay at that edge on any window size, and on a smaller window they make room for each other instead of piling up
- **Dock** at the bottom, top, left or right; **sidebar** on either side
- **Fits on one screen**: with lots of widgets on, the small cards (weather, calendar, clocks, timer, recently closed) line up in columns beside the main one instead of making you scroll. Choose Auto, always Beside, or Below
- **Your own order**: drag widgets into place, e.g. the search bar at the bottom
- **Arrange freely**: drag any widget anywhere on the page. **Smart guides** snap it to other widgets' edges and middles, beside another widget with a tidy 24 px gap, the middle of the screen and a margin in from each edge, with alignment lines like a photo editor (can be turned off). The **arrow keys** nudge the widget you last touched by 1 px (Shift: 10 px)
- **Reset positions** puts everything back where the Centered arrangement has it, with Undo. The Arrange bar moves to the bottom of the screen when widgets sit under it at the top
- **Resize any widget** in Arrange mode with one corner handle that goes any way: sideways makes it wider or narrower, down makes it taller, and diagonally out grows the whole widget, contents too. Squeeze it smaller than its contents and they shrink to fit. Shift keeps the shape, double-click resets it. Contents zoom from 30% to 300% (also in Layout → Widget sizes). It grows from its top left corner, edges snap to other widgets with guide lines, and it stops growing before it would cover another one
- Cards **stretch smoothly** when their contents change size, like a new lyric line or the timer switching mode
- **Reset layout** back to the default template in one click
- **11 font styles**, plus any font installed on your computer
- Separate **clock font, size and weight**
- **Widget size** and **vertical position**
- Hide the settings button until you hover it

</td>
<td width="50%" valign="top">

### 🧩 Widgets
- **Clock**: digital (24-hour, 12-hour or with AM/PM) or an **analog dial** with your choice of numbers (none, 12·3·6·9, all, Roman), ticks, face, size, a sweeping second hand and its colour
- **Greeting** with your name. It gets its own card when the clock is off
- **Weather**: search for a city or use your location, °C or °F, 3-day forecast
- **Calendar**: this month with today marked, Monday or Sunday first, optional week numbers
- **World clocks**: any cities, with their offset from you and whether it is already tomorrow there
- **Timer**: a plain timer, **Pomodoro** (focus, short and long breaks, with a soft chime), or a **countdown** to a date
- **Recently closed tabs**: click one to bring it back
- **Bookmarks**: any folder of your Firefox bookmarks, with sub-folders you can open
- **Focus mode** hides everything but the background

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🔎 Search bar
- **DuckDuckGo, Google, Bing, Brave, Startpage, Ecosia or Kagi**
- **Style**: Glass, Outline or Minimal
- **Shape**: Pill, Rounded or Square
- **Height**, **width**, **placeholder** and **icon**
- **Suggestions** as you type, from your search engine (off by default)
- Open results in a new tab, focus on open

</td>
<td width="50%" valign="top">

### ✨ Beam
A glow that travels around the search bar's edge.
- **Colours**: Colorful, Mono, Ocean, Sunset, or your own tail, middle and head colours
- **Show** always, only while typing, or on hover
- **One or two beams**, clockwise or reverse
- **Speed**, **length**, **thickness**, **strength** and **glow**

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🔗 Shortcuts
- Add, remove and **drag to reorder**
- **Folders**: drop a shortcut on a folder to put it inside; the folder opens as a little popup
- **Most visited**: fill in with the sites you open most, after your own shortcuts or instead of them
- Show or hide **labels**
- **Align** left, centre or right
- Icons are fetched automatically

</td>
<td width="50%" valign="top">

### 🏷️ Browser tab
- Your own **tab title**, with live `{time}`, `{date}` and `{greeting}`
- **Letter styles** like 𝐁𝐨𝐥𝐝, 𝓢𝓬𝓻𝓲𝓹𝓽, 𝕲𝖔𝖙𝖍𝖎𝖈, Ⓑⓤⓑⓑⓛⓔⓢ and ꜱᴍᴀʟʟ ᴄᴀᴘꜱ
- **Animations**: typewriter, scrolling or a blinking cursor
- **Tab icon**: the default, any emoji, or your own image

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🎵 Media player
What's playing on your PC: Spotify, Apple Music, YouTube in a tab, and more ([setup](#-media-player)).
- **Styles**: Card, Compact, Album, Vinyl (spins while playing) or Minimal
- **Effects**: Glow, Pulse or Beam, cross-fading when you switch
- **Effect colours** from the cover art, a preset, or your own three
- Songs change smoothly: the cover, title and colours blend into the next
- **Audio visualiser**: Bars, Mirror, Wave or Dots, in the player, along the top or bottom, or as a **ring** around the middle, the clock or the cover, with its own size, thickness and spin
- Cover art behind the glass, in the page or pinned to a corner
- **Synced lyrics**: the current line under the song name
- The **background can react** to the music: pulse, glow or shift colour
- Play/pause, skip, progress, and switching between apps

</td>
<td width="50%" valign="top">

### ⚙️ And also
- **Keyboard shortcuts**, in their own Keys tab, that you can **rebind** or turn off one by one (press `?` to see them): search, settings, arrange, focus mode, shortcuts 1–9, media keys, timer start and reset, and next background
- **Export / import** your whole setup as JSON, or reset it
- Open tabs stay in sync when you change something
- Smooth, eased animations that switch off if your system asks for reduced motion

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

> [!TIP]
> Press <kbd>/</kbd> in the settings panel to **search settings**: type a few letters, use the arrows, and <kbd>Enter</kbd> jumps straight to it. <kbd>Tab</kbd> completes the suggestion.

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
├── style.css        the liquid-glass look, the panel and all animations
├── newtab.js        the core: settings, layout, search, shortcuts, player
├── widgets.js       calendar, world clocks, timer, recently closed, keyboard shortcuts
├── profiles.js      ready-made looks and saved profiles
├── motion.js        video, animated image and live-scene backgrounds
├── extras.js        day & night looks, bookmarks, most visited
├── canvas.js        the Custom arrangement (a free canvas) and the widget gallery
└── icons/icon.svg
native/
├── frosted_media.ps1   the media helper (reads Windows' media controls)
├── FrostedAudio.cs     sound levels for the visualiser (compiled by the helper)
├── frosted_media.bat   how Firefox starts it
├── install.ps1         registers the helper with Firefox
└── uninstall.ps1
docs/
├── banner.svg       the header image above
└── screenshots/     the examples above
```

### Building a signed copy

1. Change the `id` in `src/manifest.json` from `frosted@example.com` to something unique, like `frosted@yourname`.
2. Run `npm run build`.
3. Upload the zip from `web-ext-artifacts/` at [addons.mozilla.org/developers](https://addons.mozilla.org/developers/). Choose **On your own** to get a signed `.xpi` just for you, or **On this site** to list it publicly.

## 🔒 Privacy

Frosted collects **nothing**.

- Settings and uploaded images live only in your browser via `browser.storage.local`; videos and animated images are kept in the browser's IndexedDB. They are not part of an export.
- Network requests: shortcut icons (from DuckDuckGo's icon service) and any image link you paste yourself, for a background or a tab icon.
- **Weather is off by default.** Turning it on asks your permission first (Firefox 140 and newer). The city name you search for and the location you pick are sent to [Open-Meteo](https://open-meteo.com) (no account, no API key), and forecasts are cached for 30 minutes.
- **The media player is off by default.** Its helper runs only on your PC and talks only to Frosted; song details and cover art never leave your computer. The visualiser hears your speaker output, not your microphone, and only turns it into volume levels for the page.
- **Lyrics are off by default.** When on, the song title, artist and album are sent to [LRCLIB](https://lrclib.net) (free, no account) to find the words.
- **Search suggestions are off by default.** When on, what you type in the search bar is sent to your search engine as you type (DuckDuckGo for engines without a suggestion service). Firefox first asks to let Frosted reach the four suggestion services (DuckDuckGo, Google, Brave, Ecosia); only the one for your engine is used.
- **Bookmarks and most visited sites are off by default.** Firefox asks before Frosted can read them; they stay on your computer.
- **Recently closed tabs are off by default.** Firefox asks to let Frosted see your tabs; their titles and addresses stay on your computer.
- Permissions: `storage` and `unlimitedStorage` (so your background images fit), plus two optional ones you're asked about only when you turn the feature on: location sharing for weather, `nativeMessaging` for the media player, `sessions` and `tabs` for recently closed tabs, `bookmarks` and `topSites` for those widgets, and access to the suggestion services for search suggestions.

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
