# TechServices Website

Static company website for **TechServices** — software development and consulting for mobile fieldwork reporting and building management / engineering team integrations. Designed for zero-build hosting on **GitHub Pages**.

## Files

- `index.html` — Semantic HTML5 landing page
- `styles.css` — Responsive layout with automatic & toggleable light/dark themes
- `script.js` — Progressive-enhancement mobile nav, theme persistence, and email copy button
- `favicon.svg` — Vector logo & favicon
- `.nojekyll` — Disables Jekyll processing on GitHub Pages

## Customize Before Publishing

1. Replace `contact@techservices.example` in `index.html` (both the `mailto:` link, `data-email` attribute, and visible text) with your real business email address.
2. Optionally add a `CNAME` file containing your custom domain (e.g., `techservices.com`) if you connect a custom domain to GitHub Pages.

## Local Preview

Open `index.html` directly in a browser, or serve the folder with Python:

```sh
python -m http.server 8000
```

## Deploy to GitHub Pages

1. Create a GitHub repository (for example, `techservices-website` or `<username>.github.io`).
2. Push this folder's contents to the `main` branch.
3. In the repository on GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
