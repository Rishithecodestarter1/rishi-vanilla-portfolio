# Rishi Vanilla Portfolio

A recruiter-friendly static portfolio for **Rishi Nandan Choudhary**, built with only HTML5, CSS3, Vanilla JavaScript, Git, and static deployment.

Live demo: `https://rishithecodestarter1.github.io/rishi-vanilla-portfolio/`

![Portfolio preview](assets/images/site-preview.png)

## Features

- One-page portfolio with hero, about, skills, services, certifications, projects, contact, and footer sections
- Visual style based on the original `portfolio-submission` design: blue/white palette, soft cards, rounded profile image panels, and clean section spacing
- Light/dark theme toggle with localStorage
- Accessible mobile menu with Escape key support
- Data-driven skills, services, certifications, and project cards
- Project category filters and live search
- Contact form validation with Formspree-ready setup and mailto fallback
- Copy email button, active navigation link on scroll, and back-to-top button
- SEO metadata, Open Graph, Twitter card, JSON-LD, robots, and sitemap
- No React, Vite, Tailwind, Bootstrap, jQuery, TypeScript, CDN icon library, or build step

## Source Assets And Privacy

The public assets come from the safe old portfolio folder, `portfolio-submission`:

- `profile.jpeg`
- `resume.pdf`
- Degree certificate
- Four training/certificate images

Private files outside `portfolio-submission` are intentionally excluded. The portfolio uses city-level location only and does not publish a full residential address.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Git and GitHub
- GitHub Pages, Netlify, or Vercel static hosting

## Folder Structure

```text
rishi-vanilla-portfolio/
|-- index.html
|-- README.md
|-- LICENSE
|-- .gitignore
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

Open `index.html` directly, use VS Code Live Server, or run any static server from the project root.

```bash
python -m http.server 5173
```

Then open `http://localhost:5173`.

## Customize Content

Edit `js/data.js` to update profile details, skills, services, certifications, and projects. Keep `liveDemo` empty unless a real deployed project URL exists.

## Connect Formspree

Open `js/contact.js` and replace:

```js
const FORMSPREE_ENDPOINT = "";
```

with your Formspree endpoint. If it stays empty, the form opens a prefilled email draft.

## Deployment

GitHub Pages, Netlify, and Vercel steps are in [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md).

## Interview Talking Points

- The site does not need a build tool because it is a static website.
- Repeated sections are rendered from `js/data.js`, which makes updates safer.
- The visual design follows the older portfolio while the interactions are implemented with cleaner vanilla JavaScript.
- The contact form is honest: it opens email unless a real static form endpoint is connected.
- Theme preference is saved in localStorage and restored after refresh.
