# Ember & Bone

A live-fire steakhouse website — built as a premium template demo, then deployed to GitHub Pages.

**Live:** https://subhranshu28-tech.github.io/restaurant-demo/

## What it is

A six-page restaurant site with a deliberate art direction: charcoal and brass, a Fraunces serif for display type, hairline rules, and photography carrying the weight. No UI kit, no CSS framework — a small token layer and hand-written CSS.

### Pages

| Route | What's there |
| --- | --- |
| `/` | Cinematic hero, marquee, story teaser, three signature cuts, menu preview, CTA band, hours + location |
| `/menu` | Tabbed menu (six sections) with a dietary filter that dims non-matching dishes and reports a live count |
| `/story` | Chef, philosophy, timeline |
| `/gallery` | Mixed-size grid with keyboard-accessible lightbox |
| `/reserve` | Validated booking form with success state + house rules |
| `/contact` | Address, transport, accessibility, private dining |
| `404` | Custom not-found |

### Stack

- **Next.js 15** (App Router) + **TypeScript**
- `output: "export"` — fully static, so it runs on GitHub Pages
- CSS custom properties + a single global stylesheet (`app/globals.css`)
- Zero runtime dependencies beyond React

### Notable details

- `data-reveal` + one `IntersectionObserver` handles all scroll reveals; disabled under `prefers-reduced-motion`
- Menu filter uses `aria-pressed` and `aria-live` for the count
- `Restaurant` JSON-LD, per-page metadata, `sitemap.xml`, `robots.txt`
- All asset URLs go through `lib/asset.ts` so `basePath` works on project Pages
- Skip link, visible focus rings, one `<h1>` per page, alt text on every image

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
```

Build the static export:

```bash
npm run build        # writes ./out
```

To preview the export the way Pages serves it:

```bash
npx serve out
```

## Deploying

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the export and publishes `out/` to GitHub Pages.

If you rename the repo, update `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL` in the workflow (and `basePath` follows automatically).

## Content

Everything editable lives in `lib/`:

- `lib/site.ts` — name, address, hours, phone, social links
- `lib/menu.ts` — sections, dishes, prices, dietary tags
- `lib/gallery.ts` — image paths, alt text, captions

Swap the images in `public/images/` and the site rebrands without touching CSS.

## Photography

Stock photography from [Unsplash](https://unsplash.com) under the Unsplash License, used here as placeholder imagery for a fictional restaurant. Source photo IDs:

```
photo-1558030006-450675393462   hero
photo-1517248135467-4c7edcad34c4   room
photo-1529692236671-f1f6cf9683ba   grill
photo-1583394293214-28ded15ee548   chef
photo-1600891964092-4316c288032e   cut-ribeye
photo-1544025162-d76694265947   cut-shortrib
photo-1432139555190-58524dae6a55   cut-thick
photo-1552566626-52f8b828add9   pass
photo-1577219491135-ce391730fb2c   plating
photo-1514933651103-005eec06c04b   bar
photo-1414235077428-338989a2e8c0   table
```

Replace these with the restaurant's own photography before any real use.

## Licence

Code: MIT. Copy, brand and photography are fictional — do not reuse as a real restaurant.
