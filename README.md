<div align="center">

<img src="docs/banner.svg" width="100%" alt="Frosted: a liquid-glass new tab for Firefox">

**A calm, liquid-glass new tab for Firefox that you can shape down to the last pixel.**

[![Firefox 128+](https://img.shields.io/badge/Firefox-128%2B-5b8cff?style=flat-square&logo=firefoxbrowser&logoColor=white)](https://www.mozilla.org/firefox/)
[![Manifest V3](https://img.shields.io/badge/Manifest-V3-8e7cf0?style=flat-square)](src/manifest.json)
[![No tracking](https://img.shields.io/badge/tracking-none-c77de0?style=flat-square)](#-privacy)
[![Zero dependencies](https://img.shields.io/badge/runtime_deps-0-ff7ac6?style=flat-square)](package.json)

[Examples](#-examples) · [Customise](#-customise) · [Install](#-install) · [Development](#-development) · [Privacy](#-privacy) · [Contributing](#-contributing)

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

Everything lives in one panel behind the ⚙️ button, laid out like a Firefox menu. Changes apply live and save automatically.

<table>
<tr>
<td width="50%" valign="top">

### 🎨 Background
- **Colour**: any shade from the colour wheel, or one of 12 presets
- **Gradient**: two colours and an angle, with an optional slow drift; 12 presets
- **Image**: upload, drag in, or paste a link. Your last 12 are kept, and big photos are scaled down so tabs open fast
- **Blur** and **darken** the background
- Backgrounds cross-fade when you switch

</td>
<td width="50%" valign="top">

### 🧊 Glass
- **Frost**: how much the glass blurs what's behind it
- **Opacity**: from crystal clear to milky
- **Saturation**: make colours behind the glass pop
- **Shine**: the glossy highlight on every edge
- **Corner radius** and **tint**
- **Light or dark text**

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 📐 Layout
- **Four arrangements**: Centered, Left, Corners and Dock
- **11 font styles**, plus any font installed on your computer
- Separate **clock font, size and weight**
- **Widget size** and **vertical position**
- Hide the settings button until you hover it

</td>
<td width="50%" valign="top">

### 🧩 Widgets
- **Clock** with date, seconds and 12/24-hour time
- **Greeting** with your name. It gets its own card when the clock is off
- **Weather**: search for a city or use your location, °C or °F, 3-day forecast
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
<td colspan="2" valign="top">

### ⚙️ And also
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
├── newtab.js        all the logic, including the colour wheel
└── icons/icon.svg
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

- Settings and uploaded images live only in your browser via `browser.storage.local`.
- Network requests: shortcut icons (from DuckDuckGo's icon service) and any image link you paste yourself, for a background or a tab icon.
- **Weather is off by default.** Turning it on asks your permission first (Firefox 140 and newer). The city name you search for and the location you pick are sent to [Open-Meteo](https://open-meteo.com) (no account, no API key), and forecasts are cached for 30 minutes.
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
<sub>Made with ❄️ for people who open a lot of tabs.</sub><br>
<sub>Parts of the code and docs were written with the help of AI (Claude).</sub>
</div>
