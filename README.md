# Vikas Pawar portfolio

A responsive static portfolio for UX design and independent games. No build step or runtime dependencies.

## Preview

Run `python3 -m http.server 4173 --directory dist` and open http://127.0.0.1:4173/.

## Featured new game

Edit `dist/featured-game.json` to configure the reserved top feature:

- `title`, `description`, `status`: visible copy.
- `artwork`: root-relative image path (for example `/assets/new-game.jpg`) or an HTTPS image URL.
- `artworkAlt`: a useful description of the artwork.
- `playUrl`: the game's root-relative or HTTPS destination.

While `artwork` and `playUrl` are null, the page shows the coming-soon artwork area and a disabled Play Now button. Adding a play URL activates the CTA. Add final artwork to `dist/assets/` and update both values when the game is ready.

## Design in Action: Fix It Up! case study

`dist/design-in-action/fix-it-up/` holds the case study page (`index.html`, `case-study.css`, `case-study.js`, `media/`) and two playable Pocket Console prototypes built from the Fix It Up! game's Git history:

- `original/`: the first commit, `a520814` (1 Dec 2026).
- `refined/`: commit `f5457a0` (15 Dec 2026).
- `shared/`: three.js and fonts used by both.

Rebuild the prototypes with `python3 tools/fix-it-up-prototypes/build.py`. It needs the game at `../fix-it-up`, reads each version with `git archive`, and never changes the game's folder or history. The script's header lists the small prototype patch. Each prototype loads only when its Try button is pressed. A prototype is paused while it is off screen or the other one is in use.

For local preview of both prototypes, run `python3 tools/serve.py 4174`. Python's default `http.server` drops connections when about 50 modules are requested at once.

## Content and shared UI

- `dist/index.html`: introduction, selected projects, career timeline and contact.
- `dist/games.json`: complete library, filters, links and optional release status.
- `dist/style.css`: portfolio design, responsive rules and light/dark themes.
- `dist/site-ui.js` and `dist/theme.js`: shared theme controls.
- `dist/privacy/index.html` and `dist/privacy.css`: policy and matching page chrome.

Career history is based on the résumé supplied by Vikas. The privacy-policy article, existing store links and Apple editorial labels are preserved. Public contact remains pawar.vikas036@gmail.com.

Advertising text is served from `dist/ads.txt` and `dist/app-ads.txt`. Update the CAS portion of both from its official provider list while retaining the separate publisher entries.

Canonical URLs, sitemap and robots settings use https://www.vikaspawar.online/. Deploy `dist/` to the static host. Sites identity is in `.openai/hosting.json`.
