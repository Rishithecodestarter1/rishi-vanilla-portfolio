# Testing Checklist

Date: 2026-07-07

## Passed

- `index.html` serves successfully from a local static server.
- JavaScript files pass `node --check`.
- Browser render check shows 7 project cards, 5 certification cards, 6 service cards, and 5 skill groups.
- Project filter buttons render for All, Full Stack, Backend, Frontend, QA, and Planned.
- Project search input renders with the requested placeholder.
- Resume, profile image, preview image, favicon, certificate files, `robots.txt`, and `sitemap.xml` return HTTP 200.
- Theme toggle changes visible theme state and stays after reload.
- Contact form fields have required validation attributes and `aria-describedby` error links.
- No fake live demo anchors are rendered.
- No horizontal overflow detected in browser check.
- Browser console shows no warnings or errors.

## Notes

- Python is not installed as a usable command on this machine, so local testing used a temporary Node static server outside the portfolio repo.
- Port `5173` was occupied by another local project, so the vanilla portfolio was tested at `http://127.0.0.1:5180/`.
