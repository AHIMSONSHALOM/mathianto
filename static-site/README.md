# Antony Mathivanan R — Portfolio (Static HTML/CSS/JS)

A plain HTML, CSS, and JavaScript version of the portfolio. No build step, no
framework, no backend — just static files you can host anywhere.

## Pages
- `index.html` — Home
- `about.html`, `skills.html`, `resume.html`, `articles.html`,
  `projects.html`, `certificates.html`, `contact.html`
- `styles.css` — all styling
- `app.js` — shared nav, scroll progress, role rotator, modals
- `assets/` — profile image, resume, articles & certificate files

## Run locally
Open `index.html` directly, or serve the folder:
```bash
cd static-site
python3 -m http.server 8080
# visit http://localhost:8080
```

## Host it (free options)
- **GitHub Pages**: push the contents of `static-site/` to a repo and enable Pages.
- **Netlify / Vercel / Cloudflare Pages**: drag-and-drop the `static-site/` folder
  (set the publish directory to `static-site` if deploying the whole repo).
- **Render**: create a *Static Site*, set the publish directory to `static-site`
  (no build command needed).

## Notes
- The contact form opens the visitor's email app (mailto). No server required.
