# QA report: Kiln & Crema (React version)

Tested in the built-in browser pane against the Vite dev server, at 375px and about 1024px wide. Date: 2026-12-10.

## Passed
- Production build succeeds (`npm run build`).
- No console errors or warnings from the app.
- No horizontal overflow at 375px (the tasting-note strip scrolls inside its own clipped container).
- Landmarks: one header, nav, main and footer. One h1, h2 per section, h3 inside. No duplicate IDs.
- Text contrast: a scripted check of every visible text element against its background found nothing under 4.5:1.
- Touch targets: no link or button smaller than 24px; tabs are 44px tall.
- Roast tabs: real ArrowRight key presses move focus and selection, wrap around, and swap the panel. Only one panel is shown at a time. Focus ring is visible.
- The animated headings (ReactBits BlurText, SplitText) keep a screen-reader text copy, and the visual copy is `aria-hidden`.
- No fake reviews, ratings, awards, real addresses, phone numbers or data-collecting forms. Address and hours are marked as placeholders. Footer says it is a fictional concept.

## Issues found and fixed
| # | Issue | Fix |
|---|-------|-----|
| 1 | Words in the animated section headings had a wide gap ("Choose  your  roast"). | Removed the extra flex gap in `index.css`. |
| 2 | The h1 text read as "takesits time." because the two lines had no space between them. | Added a space between the two `SplitText` lines in `Hero.jsx`. |
| 3 | On mobile the step numerals had different widths, so "Source", "Roast" and "Rest" did not line up. | Fixed-width numeral column; all three titles now start at the same x. |
| 4 | Grain overlay looked muddy on the dark sections. | Lowered `Noise` opacity from 0.07 to 0.04. |

## Not fully checked
- `prefers-reduced-motion`: handled in code (CSS, the ReactBits components and Reveal), but not tested with the OS setting switched on.
- Animation timing: the browser pane was hidden while I tested, which slows animations, so I confirmed they finish but could not judge their speed.
- Only tested in one browser engine. Not tried in Safari, Firefox or on a real phone.
- The page needs JavaScript. Without it only a short `noscript` message shows (the earlier plain-HTML version in `static-version/` works without JS).
- Roast panel colors were set from your spec; I checked them by eye at desktop width only.
