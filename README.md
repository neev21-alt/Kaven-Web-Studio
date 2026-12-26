# Kaven Web Studio Portfolio

**Tech stack:** React 19 / Vite 6 SPA (single-page application)

**Running locally:**
```
npm install
npm run dev     # starts Vite dev server at http://localhost:5176
npm run build   # builds for production into dist/
```

**Prices and config:** Edit `src/data/site.js` - the `pricing` and `process` sections control all displayed prices and steps. The `launchOffer` and `pricing.tiers` objects control the pricing table. The `LAUNCH_SPOTS_LEFT = 2` constant limits launch spots.

**Build & deploy:**
```
npm run build    # Vite builds to dist/
```
The site is a React 19 / Vite 6 SPA with client routing via `useState` + `popstate` (`/privacy`). CSS custom properties include `--ink`, `--cream`, `--teal`, `--amber`, etc.

**Sections (redesign branch `redesign`):**
- Header, Hero, Marquee, Selected Work, Services (bento grid), Process (scroll line), Pricing (tabs), More Services (compact tiles), About, FAQ (accordion), Contact / Final CTA band, Footer.// Force Vercel redeploy 1798277907
