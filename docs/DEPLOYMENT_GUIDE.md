# Deployment Guide

## GitHub Pages

This project is published from the public repository:

```text
https://github.com/Rishithecodestarter1/rishi-vanilla-portfolio
```

Live URL:

```text
https://rishithecodestarter1.github.io/rishi-vanilla-portfolio/
```

For a fresh setup, configure GitHub Pages like this:

1. Open the GitHub repository.
2. Go to Settings.
3. Go to Pages.
4. Source: Deploy from a branch.
5. Branch: `main`.
6. Folder: `/root`.
7. Save.
8. Wait for the GitHub Pages URL.

Push updates to `main`; GitHub Pages will publish the static files from the repository root.

## Netlify

1. Go to Netlify.
2. Add new site.
3. Import from GitHub.
4. Select `rishi-vanilla-portfolio`.
5. Build command: leave empty.
6. Publish directory: `.`
7. Deploy.

## Vercel

1. Go to Vercel.
2. Add New Project.
3. Import the GitHub repository.
4. Framework preset: Other.
5. Build command: leave empty.
6. Output directory: `.`
7. Deploy.

## After Deployment

- Open the live link.
- Test navigation, theme toggle, filters, search, certificate links, resume link, and contact fallback.
- Update project live demo links in `js/data.js` only after each demo is real.
- Keep public assets limited to the safe `portfolio-submission` files and do not upload unrelated private documents.
