# Rishi Vanilla Portfolio

Personal software engineering portfolio for **Rishi Nandan Choudhary**, built with semantic HTML5, modular Vanilla CSS, Vanilla JavaScript modules, and GitHub Pages.

Live site: `https://rishithecodestarter1.github.io/rishi-vanilla-portfolio/`

![Portfolio preview](assets/images/site-preview.png)

## Highlights

- Editorial single-page layout with Hero, Selected Projects, Engineering Focus, About, Training & Credentials, and Contact sections
- Clean off-white paper daylight mode (`#FAF9F6`) with slate dark mode (`#111315`) persisted in `localStorage`
- Inline crisp vector SVG icons, monospace metadata labels, and expandable engineering notes (`Details ->`)
- Filterable and searchable project catalog rendered from `js/data.js`
- Accessible mobile navigation drawer with `Escape` key closing and keyboard focus management
- Honest contact workflow: validates input client-side, copies direct email cleanly, or opens a prefilled mail draft unless Formspree is configured
- Zero frontend frameworks, icon CDNs, or bundler runtime dependencies

## Tech Stack

- HTML5 (semantic landmarks + Open Graph / JSON-LD metadata)
- CSS3 (`variables.css`, `base.css`, `layout.css`, `components.css`, `responsive.css`)
- Vanilla JavaScript (modular files under `js/`)
- GitHub Pages (with `.nojekyll` and `sitemap.xml`)

## Folder Structure

```text
rishi-vanilla-portfolio/
|-- index.html
|-- README.md
|-- LICENSE
|-- .gitignore
|-- .nojekyll
|-- robots.txt
|-- sitemap.xml
|-- css/
|   |-- variables.css
|   |-- base.css
|   |-- layout.css
|   |-- components.css
|   |-- responsive.css
|   `-- styles.css
|-- js/
|   |-- data.js
|   |-- main.js
|   |-- theme.js
|   |-- menu.js
|   |-- projects.js
|   |-- contact.js
|   `-- utils.js
|-- assets/
|   |-- images/
|   |-- icons/
|   `-- certificates/
`-- docs/
    |-- PROJECT_NOTES.md
    `-- DEPLOYMENT_GUIDE.md
```

## Run Locally

Open `index.html` with VS Code Live Server or serve the root directory statically:

```bash
python -m http.server 5173
```

Then visit `http://localhost:5173`.

## Customize Content

Edit `js/data.js` to update profile metadata, project entries, focus areas, and credentials. Keep `liveDemo` empty unless a genuine deployed URL exists.

## Deployment Notes

GitHub Pages, Netlify, and Vercel static deployment steps are documented in [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md).
