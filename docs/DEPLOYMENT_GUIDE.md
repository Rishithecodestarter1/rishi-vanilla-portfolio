# Deployment Guide

## GitHub Pages

Create a public repository:

```text
rishi-vanilla-portfolio
```

Commands:

```bash
git init
git add .
git commit -m "chore: initialize vanilla portfolio"
git branch -M main
git remote add origin https://github.com/Rishithecodestarter1/rishi-vanilla-portfolio.git
git push -u origin main
```

Then:

1. Open the GitHub repository.
2. Go to Settings.
3. Go to Pages.
4. Source: Deploy from a branch.
5. Branch: `main`.
6. Folder: `/root`.
7. Save.
8. Wait for the GitHub Pages URL.

Expected URL:

```text
https://Rishithecodestarter1.github.io/rishi-vanilla-portfolio/
```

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
