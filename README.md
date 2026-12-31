# Home Command Center website

The project website at <https://home-command-center.github.io/>. The app itself is in
[Home-Command-Center](https://github.com/Home-Command-Center/Home-Command-Center).

It is one plain page with no build step: `index.html`, `styles.css` and `site.js`.
GitHub Pages publishes the `main` branch as it is.

- **See it locally:** `python3 -m http.server 8000 --bind 127.0.0.1`, then open
  <http://127.0.0.1:8000>.
- **Check it:** `node --test test/site.test.mjs`. GitHub runs the same check on every pull
  request and every change to `main`. A direct push to `main` is published even if the
  check fails, so use a pull request.
- **Colours** match the six themes in the app's `src/themes.ts`.
- **Screenshots** show the sample family from the demo. Never use a real household.
- **Claims** must match the app's `docs/FEATURES.md`.

The website is under the AGPL-3.0 licence. The fonts have their own licences in `fonts/`.
