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

## Content and shared UI

- `dist/index.html`: introduction, selected projects, career timeline and contact.
- `dist/games.json`: complete library, filters, links and optional release status.
- `dist/style.css`: portfolio design, responsive rules and light/dark themes.
- `dist/site-ui.js` and `dist/theme.js`: shared theme controls.
- `dist/privacy/index.html` and `dist/privacy.css`: policy and matching page chrome.

Career history is based on the résumé supplied by Vikas. The privacy-policy article, existing store links and Apple editorial labels are preserved. Public contact remains vikaspawargames@gmail.com.

Advertising text is served from `dist/ads.txt` and `dist/app-ads.txt`. Update the CAS portion of both from its official provider list while retaining the separate publisher entries.

Canonical URLs, sitemap and robots settings use https://www.vikaspawar.online/. Deploy `dist/` to the static host. Sites identity is in `.openai/hosting.json`.
