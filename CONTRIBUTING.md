# Contributing to Lumen Tab

Ideas, bug reports and pull requests are very welcome.

## Reporting a bug or asking for a feature

[Open an issue](https://github.com/rowedsaint/Lumen-Tab/issues). For a bug, say which Firefox version you use, what you did and what happened. A screenshot helps a lot.

For a bigger change, please open an issue first, so we can agree on it before you spend time on it.

## Making a change

You'll need [Node.js](https://nodejs.org) and Firefox 128 or newer.

1. Fork the repo and create a branch: `git checkout -b my-idea`
2. `npm install`, then `npm start` to open Firefox with Lumen Tab loaded. It reloads when you save.
3. Run `npm run lint` before committing. It should show no errors.
4. Open a pull request saying what you changed and why.

Please keep to the way the project is built:

- Plain HTML, CSS and JavaScript: no frameworks, no build step, no minified code. Mozilla's reviewers read the same files that are in this repo.
- No new runtime dependencies.
- Anything that goes online stays off by default and asks first. If your change contacts a new service, add it to [PRIVACY.md](PRIVACY.md).
- New settings get a sensible default, so nothing changes for people who don't touch them.

## Making your own copy

You're free to fork Lumen Tab under the [MIT license](LICENSE). If you publish your fork, please:

- give it a different name and icon, so people don't mistake it for the official Lumen Tab
- change the `id` in `src/manifest.json`, because Firefox Add-ons won't accept a second add-on with the same id
- run `native\install.ps1` again after changing the id, so the media helper answers your copy
