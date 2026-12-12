# Firefox Add-ons listing

The text of the Lumen Tab listing on addons.mozilla.org, field by field, as it was entered for 1.2.0. Copy what's inside each grey block into the matching box. If you change the listing on AMO, change it here too, so this stays the current version.

Most fields are on the add-on's **Edit Product Page** (Developer Hub → My Add-ons → Lumen Tab).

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

AMO's description box takes a limited set of Markdown: bold, italic, links, lists and quotes, but no headings or HTML. That's why the section titles are bold lines.

```
**Make every new tab feel calm.**

Lumen Tab replaces Firefox's new tab with a page of glass: your clock, widgets, search bar and shortcuts float over a background you choose. Keep it minimal, or shape it down to the last pixel. A one-minute tour shows you around the first time.

**Place anything anywhere**

- Drag widgets wherever you like on a **free canvas**, with smart guides that snap things into line
- Resize from the corners, and undo any move with **Ctrl+Z**
- Prefer something ready-made? Pick from **13 layouts** like Bento, Dock and Lock screen

**Backgrounds that move**

- **Live animated scenes**, videos and GIFs, or your own photo, a colour or a gradient
- Day and night looks that switch by themselves

**Glass, your way**

- Tune the **frost, shine, tint, borders and corners**, for every widget or just one
- Themes, fonts, your own tab title and icon

**Everything at a glance**

- Clock, weather, calendar, world clocks and a focus timer
- Bookmarks, most visited sites and recently closed tabs
- A **media player** for what's playing on your PC, with lyrics and a live visualiser _(Windows, with a small free helper)_

**Private by design**

- No accounts, no ads, no analytics
- Your settings and images **never leave your browser**
- Weather, search suggestions and lyrics stay **off until you switch them on**
- Fewer animations with one switch, for comfort or a lighter load on your PC

> Lumen Tab is free and open source. Found a bug or have an idea? [Come say hi on GitHub](https://github.com/rowedsaint/Lumen-Tab).
```

## Categories

- Appearance
- Tabs

## Tags (Additional Details)

AMO only offers tags from a fixed list. Pick any of these it shows: **productivity**, **tab**, **privacy**.

## Homepage (Additional Details)

```
https://github.com/rowedsaint/Lumen-Tab
```

## Support

- **Support website:** `https://github.com/rowedsaint/Lumen-Tab/issues`
- **Support email:** left empty, so no address is public.

## License

MIT License

## Developer comments (Technical Details)

Shown on the public listing page, under the description.

```
The media player is optional and needs a small free helper on Windows, because Firefox extensions can't see other apps by themselves. Open a new tab, go to Customise → Media, and follow the steps there (copy one command into Windows' Run box, done). The helper never connects to the internet.

Found a bug or have an idea? Please open an issue on GitHub instead of leaving it in a review, so I can reply and fix it.
```

## Icon (Images)

Upload [icon-128.png](icon-128.png). AMO can't use the extension's SVG icon for the listing, so it needs this PNG copy of `src/icons/icon.svg`.

## Screenshots (Images)

Upload the files in [screenshots/](screenshots/) in this order, with these captions. Some are cropped to AMO's 1.6:1 shape; the ones with widgets at the edges are left whole.

1. `1-custom-canvas.jpg`: Place every widget yourself on a free canvas
2. `2-arrange-gallery.jpg`: Add widgets from the gallery and resize them from the corners
3. `3-settings-panel.jpg`: Thirteen arrangements and everything else in one panel
4. `4-bento.jpg`: Bento: clock, search, shortcuts, calendar, world clocks and a timer
5. `5-lock-screen.jpg`: Lock screen, over a moving live scene
6. `6-wallpaper-dock-weather.jpg`: Your own wallpaper, weather and a shortcut dock
7. `7-greeting-beam.jpg`: A personal greeting and the search bar's light beam

## Privacy policy

Tick *This add-on has a privacy policy*. AMO's privacy box doesn't show Markdown, so paste a plain-text version of [PRIVACY.md](../../PRIVACY.md): no table or `**`, section titles in capitals, and each table row as a bullet ("Shortcut icons: the website address of each shortcut is sent to DuckDuckGo's icon service..."). Keep the content the same as PRIVACY.md.

## Notes to reviewer (only Mozilla sees these)

Asked when uploading a version.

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

## Source code question

"Do you need to submit source code?" → **No**. The zip is the readable code from `src/`.

## Version notes (release notes for 1.2.0)

```
First version on Firefox Add-ons: a quick tour with a look picker, in-page setup for the media helper, Undo after Reset, Ctrl+Z while arranging, corner resizing, horizontal and vertical docks in the Custom layout, and a Reduced animations setting.
```
