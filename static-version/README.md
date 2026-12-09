# Kiln & Crema: coffee landing page (concept)

A portfolio landing page for a **fictional** specialty coffee roaster. It is a concept project, not a real business. Built with plain HTML, CSS and a little JavaScript, with no build step.

**Highlights**
- Warm editorial style: Fraunces headlines, DM Sans body text, subtle grain, asymmetric layouts.
- An accessible "Choose your roast" tab selector (Light / Medium / Dark) with arrow-key, Home and End support. Each roast changes the panel colors and shows origin, tasting notes and best brew method.
- Staggered load animation and gentle scroll reveals. `prefers-reduced-motion` is respected, and all content stays visible if JavaScript is off.
- Original SVG illustration. No stock photos, fake reviews or real contact details.

## Open it locally

No install needed. Double-click `index.html`, or serve the folder:

```
python -m http.server 8000
```

then visit http://localhost:8000. The Google Fonts load from the internet; offline, the page falls back to Georgia and system fonts.

## Deploy for free

All three options host static files at no cost. Check each service's current terms first.

- **Netlify:** sign in, choose "Add new site" then "Deploy manually", and drag this folder in.
- **Vercel:** install the CLI (`npm i -g vercel`) and run `vercel` inside this folder, or import a Git repository in the dashboard. No build command is needed.
- **GitHub Pages:** push this folder to a repository, open Settings, then Pages, and pick the branch (and the folder holding `index.html`).

## Before showing it to clients

- Replace `[Your Name]` in the footer with your name.
- Keep the "fictional brand" footer note so nobody mistakes it for a real business.
