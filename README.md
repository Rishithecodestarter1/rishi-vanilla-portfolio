# Rishi Vanilla Portfolio

A recruiter-friendly static portfolio for **Rishi Nandan Choudhary**, built with only HTML5, CSS3, Vanilla JavaScript, Git, and static deployment.

Live demo: `https://Rishithecodestarter1.github.io/rishi-vanilla-portfolio/`

![Portfolio preview](assets/images/site-preview.png)

## Features

- Semantic HTML sections for hero, about, skills, services, certifications, projects, contact, and footer
- Light/dark theme toggle with localStorage
- Mobile menu with Escape key support
- Data-driven skills, services, certifications, and project cards
- Project category filters and live search
- Contact form validation with Formspree-ready setup and mailto fallback
- Copy email button
- Active navigation link on scroll
- Back-to-top button
- SEO metadata, Open Graph, Twitter card, JSON-LD, robots, and sitemap
- No React, Vite, Tailwind, Bootstrap, jQuery, TypeScript, or build step

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Git and GitHub
- GitHub Pages, Netlify, or Vercel static hosting

## Folder Structure

```text
rishi-vanilla-portfolio/
├── index.html
├── README.md
├── LICENSE
├── .gitignore
├── robots.txt
├── sitemap.xml
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── responsive.css
│   └── styles.css
├── js/
│   ├── data.js
│   ├── main.js
│   ├── theme.js
│   ├── menu.js
│   ├── projects.js
│   ├── contact.js
│   └── utils.js
├── assets/
│   ├── images/
│   │   ├── profile.jpeg
│   │   ├── site-preview.png
│   │   └── projects/
│   ├── icons/
│   │   └── favicon.svg
│   └── certificates/
└── docs/
    ├── PROJECT_NOTES.md
    └── DEPLOYMENT_GUIDE.md
```

## Run Locally

Option 1: open `index.html` directly in a browser.

Option 2: use the VS Code Live Server extension.

Option 3: use Python:

```bash
python -m http.server 5173
```

Then open:

```text
http://localhost:5173
```

## Customize Projects

Edit `js/data.js`.

Each project has a title, category, status, description, tech stack, GitHub link, live demo value, and learning points. Keep `liveDemo` empty if the project is not deployed yet.

## Connect Formspree

Open `js/contact.js` and replace:

```js
const FORMSPREE_ENDPOINT = "";
```

with your Formspree endpoint. If it stays empty, the form opens a prefilled email draft.

## Deployment

GitHub Pages, Netlify, and Vercel steps are in [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md).

## Learning Notes

This project is intentionally simple and readable. It shows the fundamentals behind modern frontend work: semantic HTML, clean CSS, DOM rendering, event handling, form validation, accessibility, and static deployment.

## Future Improvements

- Add real project screenshots after each project has a polished deployed version
- Add a connected Formspree endpoint
- Add Lighthouse screenshots to the README
- Add a small changelog for future portfolio updates

## Interview Talking Points

- The site does not need a build tool because it is a static website.
- Repeated sections are rendered from `js/data.js`, which makes updates safer.
- The contact form is honest: it opens email unless a real static form endpoint is connected.
- Theme preference is saved in localStorage and restored after refresh.
