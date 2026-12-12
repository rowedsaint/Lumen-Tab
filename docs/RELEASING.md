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
   - *Notes to reviewer*: paste the text from [amo/listing.md](amo/listing.md#notes-to-reviewer-only-mozilla-sees-these).
4. **Fill in the listing.** Every field is written out, ready to paste, in [amo/listing.md](amo/listing.md): name, add-on URL (`lumen-tab`, which the README badge links to), summary, description, categories, support links, license, privacy policy, screenshots with captions and the notes to reviewer. The screenshots, sized for AMO, are in [amo/screenshots/](amo/screenshots/).
5. **API key, for later versions.** At <https://addons.mozilla.org/developers/addon/api/key/> generate credentials. You get a *JWT issuer* (looks like `user:12345:67`) and a *JWT secret*. Treat the secret like a password: never put it in the repo or in a file inside it.
6. **Wait for review.** Listed add-ons are signed straight away and go through human review, usually within a few days. The `nativeMessaging` permission can make review take a little longer. You get an email when it's public or if the reviewer has questions.

## Every release

1. **Version.** Raise `version` in **both** `src/manifest.json` and `package.json` (for example 1.2.0 → 1.2.1). AMO never accepts the same version twice, even if you delete an upload.
2. **Changelog.** Add a section at the top of [CHANGELOG.md](../CHANGELOG.md).
3. **Check and build.**
   ```bash
   npm run lint
   npm run build            # the extension zip, for AMO
   npm run build:helper     # web-ext-artifacts/lumen-tab-helper.zip and get-helper.ps1, for GitHub
   ```
4. **Commit and tag.**
   ```bash
   git commit -am "release: 1.2.1"
   git tag v1.2.1
   git push && git push --tags
   ```
5. **GitHub release.** On GitHub go to **Releases → Draft a new release**, pick the tag, paste the changelog section, and attach **both** `lumen-tab-helper.zip` and `get-helper.ps1` under those exact names. The page's one-step setup command downloads the newest release's `get-helper.ps1`, which in turn downloads that release's `lumen-tab-helper.zip`, so **every release needs both files attached**, even if the helper didn't change.
6. **Upload to AMO.** Either from the terminal, with the key from the one-time steps (PowerShell):
   ```powershell
   $env:WEB_EXT_API_KEY = "user:12345:67"     # your JWT issuer
   $env:WEB_EXT_API_SECRET = "..."             # your JWT secret
   npm run sign
   ```
   This uploads `src/` as a new listed version and returns straight away; review happens in the background. Or by hand: open Lumen Tab on the developer hub → **Upload a New Version**, upload the extension zip and answer the source-code question the same way. Either way, add the changelog section as the release notes on the version page.

Firefox updates everyone's copy by itself once the new version is approved.

## Things to keep in mind

- **Never change the id** (`lumen-tab@rowedsaint` in `src/manifest.json`). AMO and everyone's saved settings are tied to it. The helper installer uses the same id when it runs from the helper zip, so keep `native/install.ps1` in step if it ever has to change.
- **New permissions** make Firefox ask users again when they update. Prefer `optional_permissions`, asked for when a feature is switched on, like the existing ones.
- **New online services** go in PRIVACY.md and the AMO privacy policy before you release.
- The media helper isn't signed or checked by Mozilla; it's ordinary PowerShell that people download from GitHub. Keep it readable, so anyone can check what it does.
