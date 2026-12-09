# Kiln & Crema: coffee landing page (concept)

A portfolio landing page for a **fictional** specialty coffee roaster. It is a concept project, not a real business. Built with React and Vite, using animated components from [React Bits](https://reactbits.dev).

**Highlights**
- Warm editorial style: Fraunces headlines, DM Sans body text, subtle grain, asymmetric layouts.
- Accessible "Choose your roast" tabs (Light / Medium / Dark) with arrow-key, Home and End support. Each roast changes the panel colors and shows origin, tasting notes and brew method.
- React Bits components used: `SplitText` (hero headline), `BlurText` (section headings), `Magnet` (hero button), `SpotlightCard` (visit card), `Noise` (grain). They live in `src/components/reactbits/`.
- Motion respects `prefers-reduced-motion`. Original SVG illustration, no stock photos, no fake reviews or real contact details.

## Run it locally

Needs Node 20 or newer.

```
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). To make a production build: `npm run build`, then `npm run preview`.

## Deploy for free

`npm run build` creates a static `dist/` folder.

- **Netlify:** import the repository (build command `npm run build`, publish folder `dist`), or drag the `dist` folder into "Deploy manually".
- **Vercel:** import the repository; it detects Vite. Or run `npx vercel` in this folder.
- **GitHub Pages:** the build uses relative paths, so you can publish the contents of `dist/` from a branch, or use a GitHub Actions workflow that runs the build.

## Before showing it to clients
- The footer credit (name and link) is in `src/components/Footer.jsx`.
- Keep the "fictional brand" footer note.

## Other files
- `QA-REPORT.md`: the QA pass on this version, with what was fixed and what was not checked.
- `static-version/`: the earlier plain HTML/CSS/JS version.
