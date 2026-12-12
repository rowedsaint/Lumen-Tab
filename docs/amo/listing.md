# Firefox Add-ons listing

Ready-to-paste text for each field of the Lumen Tab listing on addons.mozilla.org. Copy everything **between** the lines into the matching box. If you change the listing on AMO, update it here too, so the next person finds the current text.

## Name

```
Lumen Tab – Glass New Tab
```

## Add-on URL

```
lumen-tab
```

## Summary (max 250 characters)

```
A calm, liquid-glass new tab you can shape down to the last pixel: themes, a free canvas for your widgets, weather, calendar, timers and a media player. No accounts, no tracking, nothing online unless you turn it on.
```

## Description

```
Lumen Tab replaces Firefox's new tab with a page where your clock, widgets, search bar and shortcuts float on frosted glass. Pick one of thirteen arrangements, or place every widget yourself, like icons on a phone's home screen.

The first time you open a new tab, a one-minute tour shows you around and lets you pick a look to start with.

<b>Place anything anywhere</b>
• A free canvas with a widget gallery, smart guides and resizing from the corners
• Undo and redo with Ctrl+Z while you arrange
• Or choose a ready-made layout: Centered, Bento, Lock screen, Dock and more

<b>Backgrounds that move</b>
• Live scenes, videos and GIFs, or a photo, colour or gradient
• Day and night looks that switch by themselves

<b>Glass you can tune</b>
• Frost, shine, tint, borders and corners, for every widget or just one
• Themes, fonts, your own tab title and tab icon

<b>Widgets</b>
• Clock, weather, calendar, world clocks, focus timer, bookmarks, most visited and recently closed tabs
• A media player for what's playing on your PC, with lyrics and an audio visualiser (Windows, needs a small free helper: https://github.com/rowedsaint/Lumen-Tab#-media-player)

<b>Private by default</b>
• No accounts, no analytics, no ads
• Settings and images stay in your browser
• Weather, search suggestions and lyrics are off until you turn them on, and Firefox asks first
• Fewer animations with one switch, or automatically when Windows' animations are off

Lumen Tab is open source (MIT): https://github.com/rowedsaint/Lumen-Tab
```

## Categories

- Appearance
- Tabs

## Support

- **Support website:** `https://github.com/rowedsaint/Lumen-Tab/issues`
- **Homepage:** `https://github.com/rowedsaint/Lumen-Tab`
- **Support email:** leave empty, or use an address you don't mind being public.

## License

MIT License

## Privacy policy

Tick *This add-on has a privacy policy* and paste the whole text of [PRIVACY.md](../../PRIVACY.md).

## Screenshots

Upload the files in [screenshots/](screenshots/) in this order, with these captions:

1. `1-custom-canvas.jpg`: Place every widget yourself on a free canvas
2. `2-arrange-gallery.jpg`: Add widgets from the gallery and resize them from the corners
3. `3-settings-panel.jpg`: Thirteen arrangements and everything else in one panel
4. `4-bento.jpg`: Bento: clock, search, shortcuts, calendar, world clocks and a timer
5. `5-lock-screen.jpg`: Lock screen, over a moving live scene
6. `6-wallpaper-dock-weather.jpg`: Your own wallpaper, weather and a shortcut dock
7. `7-greeting-beam.jpg`: A personal greeting and the search bar's light beam

## Notes to reviewer (only Mozilla sees these)

```
Plain HTML, CSS and JavaScript with no build step, no bundler and no minification: the uploaded files are the same as src/ in https://github.com/rowedsaint/Lumen-Tab.

Everything beyond storage is optional and requested only when the user turns the feature on:
- nativeMessaging: only for the media player. It talks to "lumen_media", a PowerShell helper the user downloads and installs themselves from GitHub (native/ in the repo). It reads Windows' media controls and, for the visualiser, speaker loudness levels. It makes no network requests.
- sessions + tabs: recently closed tabs widget. bookmarks / topSites: those widgets.
- Host access to duckduckgo.com, suggestqueries.google.com, search.brave.com and ac.ecosia.org: search suggestions, off by default.
- Weather uses Open-Meteo, lyrics use LRCLIB, both off by default. data_collection_permissions lists locationInfo and searchTerms as optional.

The innerHTML warnings from the linter are fixed markup, numbers the code makes itself, or text escaped before it is inserted.

To test the media player without the helper, open a new tab, Customise > Widgets > Media player: it shows the setup steps.
```

## Version notes (release notes for 1.2.0)

```
First version on Firefox Add-ons: a quick tour with a look picker, in-page setup for the media helper, Undo after Reset, Ctrl+Z while arranging, corner resizing, horizontal and vertical docks in the Custom layout, and a Reduced animations setting.
```
