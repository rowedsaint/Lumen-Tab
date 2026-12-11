# Frosted – Glass New Tab

Frosted is a Firefox extension that turns your new tab into a calm, glass-like space you can make entirely your own.

Every element (the clock, search bar, shortcuts and settings) floats on frosted, see-through glass inspired by Apple's Liquid Glass. You can tune how much it blurs, how clear it is, how much it shines and how rounded it looks.

## Features

**Your background, your way**
- Solid colours with a picker and handpicked presets
- Smooth gradients that can slowly drift
- Your own images, uploaded, dragged in or linked, with your recent ones saved

**Make it yours**
- Clock with 12/24-hour and seconds options
- A personal greeting
- Search with DuckDuckGo, Google, Bing, Startpage or Ecosia
- Shortcuts you can add and drag to reorder
- Font, size and position controls
- Export and import your setup

No accounts, no tracking. Everything stays in your Firefox browser.

## Project structure

```
frosted/
├── src/                 the extension itself
│   ├── manifest.json    extension settings (name, permissions, id)
│   ├── newtab.html      page layout and settings panel
│   ├── style.css        liquid-glass styles
│   ├── newtab.js        all the logic
│   └── icons/icon.svg
├── package.json         run/build scripts
└── README.md
```

## Development

You need [Node.js](https://nodejs.org) installed.

```bash
npm install        # installs web-ext (Mozilla's extension tool)
npm start          # opens Firefox with the extension loaded; reloads when you save a file
npm run lint       # checks the extension for problems
npm run build      # makes a .zip in web-ext-artifacts/ ready to upload
```

**Without Node:** in Firefox go to `about:debugging` → *This Firefox* → **Load Temporary Add-on…** and pick `src/manifest.json`. It stays until you restart Firefox.

## Publishing

1. Change the `id` in `src/manifest.json` from `frosted@example.com` to something unique, like `frosted@yourname`.
2. Run `npm run build`.
3. Upload the zip from `web-ext-artifacts/` at [addons.mozilla.org/developers](https://addons.mozilla.org/developers/). Choose *On this site* to list it publicly, or *On your own* to get a signed file just for you.

## Privacy

Settings and uploaded images are stored locally with `browser.storage.local`. The only network requests are the shortcut icons, which load from DuckDuckGo's icon service, and any image link you paste yourself.
