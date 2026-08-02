# Beautyfi — Next.js

Next.js 15 (App Router) + TypeScript + Framer Motion + next-themes.
No Tailwind: the design system lives in `app/globals.css` as CSS custom
properties, so the light/dark palettes are two token blocks rather than
hundreds of utility classes.

## Run it

```bash
npm install
npm run dev
```

## Where things are

| Path | What it holds |
|---|---|
| `app/globals.css` | The whole design system. Tokens at the top: 4 radii, an 8px spacing scale, and the light + `[data-theme="dark"]` palettes. |
| `lib/site.ts` | Address, phone, hours, rating, Cal.com link. Change copy here, not in components. |
| `lib/treatments.ts` | Treatment groups and their price rows. |
| `lib/motion.ts` | Framer Motion variants — 0.6–0.9s, shared easing, 80ms stagger. |
| `components/` | One component per section. |
| `public/logo.png` | Shellie's mark, alpha-trimmed. Used as a **CSS mask**, so it recolours per theme instead of disappearing on light backgrounds. |
| `public/images/` | Drop real photos here. |

## Adding real photos

Save as `public/images/hero-salon.jpg`, `shellie-working.jpg`,
`detail-nails.jpg`. `components/Frame.tsx` shows the SVG artwork until a
file exists, then swaps to `next/image`. For the gallery, add `src` values
in `components/Gallery.tsx`.

## Theming

`next-themes` is configured with `attribute="data-theme"`, which matches the
`[data-theme="dark"]` block in the CSS. It injects its own blocking script,
so dark mode never flashes white on load. Dark uses the original Beautyfi
palette (`#241019` / `#2f1720` / `#f7ece2` with rose and gold accents).

The SVG artwork is themed too: its gradient stops carry classes that read
from CSS variables, so the panels shift to plum-and-rose instead of glowing
white on a dark page. Same for the Google Map, via `--map-filter`.

## Booking

Every booking control is `components/BookButton.tsx`, pointed at
`site.calLink`. Update that one value to change every button.

## Notes

- Ambient CSS animations (3D card drift, CTA shine, loader shimmer, map pin
  pulse) stay in CSS; Framer Motion handles the intro sequence and scroll
  reveals. Mixing them is deliberate — CSS is cheaper for infinite loops.
- `prefers-reduced-motion` is respected throughout.
