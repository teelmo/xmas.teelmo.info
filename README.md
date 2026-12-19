# xmas.teelmo.info

A single-page Christmas joke site: Coca-Cola-Santa colours (Coke red, cream, gold) with Finnish touches – red-ochre cottages with candles in the windows, himmeli straw mobiles, a lit joulukuusi and greetings from Korvatunturi. Snow falls, Santa's sleigh and reindeer (Rudolph leading) fly across the sky, and in the middle is a card with a joke: the question is always visible, the punchline is a wrapped present you open yourself.

**Live**: https://xmas.teelmo.info

## Editing the jokes

All jokes live in `src/jsx/jokes.js` as `{ question, punchline }` objects. The pager, counter and numbered dots adapt to however many there are (designed for 20–24). The first nineteen are the real ones; the rest are placeholders to be replaced.

## Using it

- Swipe/drag the card, use the arrow buttons or the left/right arrow keys to move between jokes
- Click the present to open the punchline
- The numbered dots jump to a joke (jokes you have visited are filled in); "Surprise me" picks a random one
- `prefers-reduced-motion` is respected: snow is a still frame, the sleigh is parked, transitions are instant

## Tech stack

- [Vite](https://vitejs.dev/) + React 19
- [Biome](https://biomejs.dev/) for formatting/linting (CSS formatting is off so the hand-kept style – nested, alphabetical, no blank lines between rules – is preserved)
- [@teelmo/web-styles](https://github.com/teelmo/web-tools) for the shared CSS reset/basics
- Fonts (Fraunces, Mr Dafoe) self-hosted through `@fontsource`
- Snowfall is a `<canvas>`; everything else (scenery, sleigh, himmeli) is inline SVG, coloured through the CSS design tokens in `src/styles/styles.css`

## Development

```
npm install
npm start
```

Opens at http://localhost:8080.

## Build

```
npm run build
```

## Deploy

```
npm run push            # push to GitHub
npm run sync-gh-pages   # publish dist/ to the gh-pages branch
npm run sync-prod       # pull the latest commit on the teelmo.info server
```

Like the other teelmo.info sites, `sync-prod` pulls the repo on the server (`/var/www/xmas.teelmo.info`), which serves `dist/` as-is, so `dist/` is committed.
