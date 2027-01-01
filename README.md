# Miti Games site

Static site served by GitHub Pages at https://mitalnasit46.github.io/. No build step: edit the files and commit.

```
index.html          studio home: hero + one game card per game
404.html            not-found page
assets/site.css     shared styles; one .theme-<slug> colour block per game
assets/site.js      scroll reveal and the arrow strip
assets/fonts/       Nunito (SIL Open Font License, see OFL.txt)
<slug>/index.html   one page per game, same sections in the same order
<slug>/media/       icon.webp, icon-512.png, favicon-48.png, apple-touch-icon.png,
                    share.png (1200x630), shot-1..8.webp (540x960)
app-ads.txt         AdMob seller declaration; keep it at the root
sitemap.xml, robots.txt
```

## Adding a game

1. Copy `arroway/` to `<slug>/`, then replace the media with the same file names and rewrite the text.
2. Add a `.theme-<slug>` block to `assets/site.css` with the game's colours, and set `<body class="theme-<slug>">`.
3. Add an `<article class="game-card theme-<slug>">` to the shelf in `index.html`, and add the game to the menu and every footer. Games are always listed A to Z.
4. Add the page to `sitemap.xml`.
5. Put the game's privacy policy at `/<slug>/privacy/`. Arroway's stays at `/arroway-privacy/` (its own repo), because the app and Play Console already link there.
6. If the game shows ads from a new AdMob account, add that line to `app-ads.txt`.

When a game goes live, swap its "Coming soon to Google Play" span for a link to
`https://play.google.com/store/apps/details?id=<package>`.
