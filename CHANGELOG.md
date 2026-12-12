# Changelog

All notable changes to Lumen Tab. Versions match `version` in `src/manifest.json`.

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
- Renamed from Frosted to **Lumen Tab**. The media helper is now `lumen_media`; run the installer once more if you set it up before.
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

- First version, called Frosted.
