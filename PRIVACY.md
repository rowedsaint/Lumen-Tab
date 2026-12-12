# Lumen Tab privacy policy

*Last updated: 12 December 2026*

Lumen Tab is a new tab page for Firefox. It has no accounts, no analytics, no ads and no server of its own. The developer never receives any of your data.

## What stays on your computer

- **Your settings, images, videos and profiles** are saved in your browser's own storage (`storage.local`, IndexedDB, and a small copy of the tab's title, icon and background in `localStorage` so a new tab opens instantly). They never leave your computer unless you export them yourself.
- **Bookmarks, most visited sites and recently closed tabs** are read only when you turn those widgets on, after Firefox asks you. They are shown on the page and not sent anywhere.
- **The media helper** (optional, Windows only) is a small program you install yourself. It reads what Windows' media controls show (song title, artist, cover art) and, if you turn on the visualiser, the volume of your speaker output (never the microphone). It passes this only to Lumen Tab and never connects to the internet. The last song shown is kept in Firefox's memory until Firefox closes.

## What is sent to other services

Everything on this list is something you turn on or type in yourself. Each service gets only what it needs to answer.

| Feature | Off by default? | What is sent | Sent to |
| --- | --- | --- | --- |
| Shortcut icons | Shown for your shortcuts | The website address of each shortcut | DuckDuckGo's icon service (`icons.duckduckgo.com`) |
| Weather | Yes, and Firefox asks first | The city name you search for, then the coordinates of the place you pick, or of where you are if you press *Use my current location* | [Open-Meteo](https://open-meteo.com) |
| Search suggestions | Yes, and Firefox asks first | What you type in the search bar, as you type | The suggestion service of your chosen engine (DuckDuckGo, Google, Brave or Ecosia) |
| Lyrics | Yes | The song title, artist and album | [LRCLIB](https://lrclib.net) |
| Searching | — | What you search for, when you press Enter | The search engine you chose, exactly as if you searched there yourself |
| Image links | — | A request for the picture | The website of any image link you paste for a background or tab icon |

These services have their own privacy policies. Lumen Tab doesn't add any identifier, cookie or tracking code to these requests.

## Permissions

Lumen Tab always has `storage` and `unlimitedStorage` (so large background images fit). Everything else is asked for only when you turn on the feature that needs it, and you can take it back in Firefox's add-on settings:

- location sharing, for weather
- `nativeMessaging`, to talk to the media helper
- `sessions` and `tabs`, for recently closed tabs
- `bookmarks` and `topSites`, for those widgets
- access to the four suggestion services, for search suggestions

## Removing your data

Removing Lumen Tab from Firefox deletes everything it stored. The media helper is installed in `%LOCALAPPDATA%\Lumen Tab\helper`; to remove it, run `uninstall.ps1` from there (or from the helper zip). It deletes the helper, its registration with Firefox and the visualiser's cache in `%LOCALAPPDATA%\Lumen Tab`.

## Questions

Lumen Tab is open source, so you can check all of this in the code: <https://github.com/rowedsaint/Lumen-Tab>. Questions are welcome as an [issue](https://github.com/rowedsaint/Lumen-Tab/issues).
