# Changelog

All notable changes to Lumen Tab. Versions match `version` in `src/manifest.json`.

## Unreleased

### Changed
- **Free arrangement (Custom):** widgets can now be dragged and resized over each other; nothing blocks or pushes them any more. The one you moved, resized or clicked last is on top. Widgets you put on top of each other stay that way. A click without moving no longer counts as a move, and dragging is smoother (one update per frame). A widget hidden under others can be brought to the front from **+ Widgets**.
- **Media helper setup:** one command in Windows' Run box (Win + R) sets it up, or double-click Install.cmd in the helper zip. The helper is now installed to `%LOCALAPPDATA%\Lumen Tab\helper`, so it keeps working after the downloaded folder is moved or deleted. The player reconnects by itself when you come back to Firefox.
- The player follows whatever is playing: a paused app that Windows still calls "current" no longer hides a playing browser tab.
- **Faster new tabs:** background photos are kept in IndexedDB instead of inside the settings (moved over automatically; exports still include them), the tab's title, icon and background appear straight away from a small copy of the last tab, the settings panel is filled in after the page is up, and shortcuts for sites without an icon show their letter at once.

### Fixed
- Custom: resizing the window or zooming the browser no longer moves widgets around. The arrangement is one picture of the window you made it in, shown scaled to fit (widgets and gaps alike) and centred in any other window or zoom, so everything stays exactly where you put it. The same goes for settings imported from someone with another screen size, and for saved setups. Only widgets the page placed by itself, which you haven't touched yet, may still step aside while their contents load.
- Custom: the search bar and the media player sit in rows wider than what you see, and those invisible rows took clicks. Once the player or search bar had been brought to the front (picked in Arrange, for example), its row covered the widgets beside it, so Bookmarks or Recently closed next to it stopped reacting. Only the visible search bar and player take clicks now.
- Arrange: what a press grabs is worked out from where the widgets are on screen, not from whichever element happens to be on top. An invisible box (a wide row, a stretched card, anything left over) can no longer block moving, resizing or removing, and the handles and ⊖ belong to the widget in front. Pressing a widget brings it to the front, so its handles and ⊖ are always free after; one hidden completely can be brought forward from the + Widgets gallery. The highlight and cursor follow the same rule, so they show what a press will do.
- Arrange: letting go of a widget outside the window (dragging toward the tab bar, for example) or switching away mid-drag could leave the move or resize stuck, so nothing could be moved afterwards. Every new press now ends one left over, and a move or resize ends by itself once no button is held.
- Recently closed: clicks could get lost, because the list was rebuilt under the pointer (for example when clicking into the window from another app). The list and Bookmarks now change only when their contents change, and never while the pointer is on them. Clicking a closed tab brings it back with its history and switches to it, even in another window; if it can't be restored, it opens in the new tab instead. Middle-click or Ctrl+click opens it in a new tab.
- Recently closed and Bookmarks have a clear, soft highlight on the row you're pointing at, and long titles end in "…".
- The tab icon no longer shows the default Lumen Tab icon before your own: the page has no icon until your saved one is put up.
- Opening a new tab in Custom could save spots for widgets that were switched off (the page was laid out once before the settings were applied).
- An installed but broken media helper said "not found"; it now says it couldn't start, and why.
- With the media permission missing, clicking the player now asks for it.

## 1.2.0 (12 December 2026)

The first version on Firefox Add-ons.

### Added
- A quick tour the first time you open a new tab, with four looks to start from. Replay it any time from Customise → General.
- Setting up the media helper from inside the page: when it's missing, click the player for the steps, a Copy button for the command and a Try again button.
- Undo after Reset (Customise → Reset), for 12 seconds.
- Ctrl+Z and Ctrl+Shift+Z (or Ctrl+Y) undo and redo moving, resizing and removing widgets while arranging.
- Resize handles on two corners (top right and bottom left).
- Horizontal and vertical shortcut docks in the Custom layout.
- An Animations setting: Full, Reduced or Auto (follows Windows).

### Changed
- The media helper is now `lumen_media`; run the installer once more if you set it up before.
- New extension id (`lumen-tab@rowedsaint`). If you loaded an earlier copy from source, export your settings first: a new id starts with fresh settings.
- The media player shows the last song straight away and connects faster.
- The media helper is a separate download from the [releases page](https://github.com/rowedsaint/Lumen-Tab/releases).

### Fixed
- The search bar beam.
- The search bar twitching while resizing.
- Text getting selected while dragging widgets.

## 1.1.0 (11 December 2026)

- Free-canvas Custom layout with a widget gallery, smart guides and resizing.
- New widgets: calendar, world clocks, timer, bookmarks, most visited, recently closed.
- Video, animated image and live-scene backgrounds.
- Tab title and icon, font styles, search bar customisation and the beam effect.

## 1.0.0 (11 December 2026)

- First version.
