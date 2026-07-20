# Horizon Forge Systems — Homepage

Marketing homepage for **Horizon Forge Systems** (horizonforgesystems.com), a systems studio for small businesses, clinics, nonprofits, and ministries. Single-page site built from the design handoff: dark video hero, auto-looping before/after "forge" demo, offering cards, five-step process rail, portfolio, and a free systems-audit form.

## Stack

- [Vite](https://vite.dev/) + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `src/styles/hfs_brand_tokens.css`)
- `lucide-react` icons
- Inter + Noto Sans Mono self-hosted via `@fontsource` (no external font CDN)

## Development

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build locally
```

## Deployment

Pushes to `main` deploy automatically to GitHub Pages via `.github/workflows/deploy.yml`. One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**. The site is served at `https://shadowblade1015.github.io/HorizonForgeSystem/` (the Vite `base` in `vite.config.ts` matches this path).

## Notes

- The audit form validates client-side and shows the success state; it is not wired to a backend yet.
- Brand tokens (Ember Copper `#B94214`, Forge Charcoal `#15191D`, etc.) are CSS variables — use them instead of raw hexes.
