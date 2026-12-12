# Releasing Lumen Tab

How to put a new version on [Firefox Add-ons](https://addons.mozilla.org) (AMO) and GitHub. The first release has a few one-time steps; after that it's the short list at the end.

## One time: set up the listing

1. **Make a developer account.** Sign in at <https://addons.mozilla.org/developers/> with a Mozilla account, then accept the developer agreement. Turn on two-step sign-in when it asks; you need it to upload.
2. **Build the extension.** In the repo folder:
   ```bash
   npm install
   npm run lint     # must show 0 errors
   npm run build    # makes web-ext-artifacts/lumen_tab_glass_new_tab-1.2.0.zip
   ```
3. **Submit it.** On the developer hub choose **Submit a New Add-on**, then **On this site** (listed publicly), and upload the zip.
   - *Source code:* AMO asks whether you used tools that minify, bundle or transform the code. Answer **No**: the zip has the same files as `src/` in this repo.
   - *Notes to reviewer* (optional but helpful), for example:
     > Plain JavaScript, no build step: the code is the same as on https://github.com/rowedsaint/Lumen-Tab (src/). `nativeMessaging` is optional and only used for the media player, which talks to a helper the user installs separately (native/ in the repo). The innerHTML warnings are fixed markup or text escaped before use.
4. **Fill in the listing.**
   - *Name:* Lumen Tab – Glass New Tab
   - *Add-on URL (slug):* `lumen-tab`, so the page is `addons.mozilla.org/firefox/addon/lumen-tab/`, which the README badge links to. If that slug is taken, change the link in README.md.
   - *Summary* (max 250 characters), for example: *A calm, liquid-glass new tab you can shape down to the last pixel: themes, a free canvas, weather, calendar, timers and a media player. No accounts, no tracking.*
   - *Categories:* Appearance, Tabs.
   - *License:* MIT.
   - *Privacy policy:* yes, paste the text of [PRIVACY.md](../PRIVACY.md).
   - *Homepage:* https://github.com/rowedsaint/Lumen-Tab. *Support site:* the Issues page.
   - *Screenshots:* the PNGs in `docs/screenshots/` work (1280×800 is ideal).
5. **Wait for review.** Listed add-ons are signed straight away and go through human review, usually within a few days. The `nativeMessaging` permission can make review take a little longer. You get an email when it's public or if the reviewer has questions.

## Every release

1. **Version.** Raise `version` in **both** `src/manifest.json` and `package.json` (for example 1.2.0 → 1.2.1). AMO never accepts the same version twice, even if you delete an upload.
2. **Changelog.** Add a section at the top of [CHANGELOG.md](../CHANGELOG.md).
3. **Check and build.**
   ```bash
   npm run lint
   npm run build            # the extension zip, for AMO
   npm run build:helper     # web-ext-artifacts/lumen-tab-helper.zip, for GitHub
   ```
4. **Commit and tag.**
   ```bash
   git commit -am "release: 1.2.1"
   git tag v1.2.1
   git push && git push --tags
   ```
5. **GitHub release.** On GitHub go to **Releases → Draft a new release**, pick the tag, paste the changelog section, and attach `lumen-tab-helper.zip` under that exact name. The page's *Download the helper* link always points to the newest release's `lumen-tab-helper.zip`, so **every release needs the file attached**, even if the helper didn't change.
6. **Upload to AMO.** Open Lumen Tab on the developer hub → **Upload a New Version**, upload the extension zip, answer the source-code question the same way, and paste the changelog section as the release notes.

Firefox updates everyone's copy by itself once the new version is approved.

## Things to keep in mind

- **Never change the id** (`lumen-tab@rowedsaint` in `src/manifest.json`). AMO and everyone's saved settings are tied to it. The helper installer uses the same id when it runs from the helper zip, so keep `native/install.ps1` in step if it ever has to change.
- **New permissions** make Firefox ask users again when they update. Prefer `optional_permissions`, asked for when a feature is switched on, like the existing ones.
- **New online services** go in PRIVACY.md and the AMO privacy policy before you release.
- The media helper isn't signed or checked by Mozilla; it's ordinary PowerShell that people download from GitHub. Keep it readable, so anyone can check what it does.
