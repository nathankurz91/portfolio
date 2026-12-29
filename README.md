# Personal Portfolio Site

A clean, responsive, domain-ready static portfolio site built with plain HTML, CSS, and JavaScript — no build tools or frameworks required.

## Structure

- `index.html` — Semantic page markup (SEO & print-ready)
- `styles.css` — Warm editorial design system with a subtle royal blue accent (nodding to the Jiu-Jitsu blue belt), light/dark theme toggle, and responsive breakpoints
- `script.js` — Config hydration, interactive AT&T focus tabs, scrollspy nav, mobile menu, and print-to-PDF support
- `site-config.js` — **Single file to customize** your remaining optional fields (graduation year, date ranges, GitHub link, domain status)
- `assets/` — Editorial still-life and macro fabric detail images

## Quick Customization

Open `site-config.js` to fill in any optional details whenever you're ready:

- `graduationYear`
- `attDates`, `breckenridgeDates`, & `armyDates` (optional)
- `githubUrl` (email is intentionally omitted for privacy)

## Preview Locally

You can open `index.html` directly in a browser or serve it with Python:

```bash
python3 -m http.server 8080
```

## Hosting Before & After Buying a Domain

Because this is pure static HTML/CSS/JS, hosting is free on any static host and easy to point to a custom domain later:

- **Netlify Drop / Netlify** — Drag the folder in, get a free temporary URL, and connect your domain later under *Domain management*.
- **Cloudflare Pages** — Push to a Git repo (or upload), then attach your domain with automatic HTTPS.
- **GitHub Pages** — Push to a GitHub repository, enable Pages in *Settings → Pages*, and add a custom domain whenever you register one.
