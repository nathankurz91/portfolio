# Nathan Kurz — Personal Portfolio

A clean, responsive static portfolio site live at **https://nathankurz.dev/**, hosted on **Cloudflare Pages** with zero build tools or frameworks required.

## Structure

- `index.html` — Semantic page markup (SEO & print-ready)
- `styles.css` — Warm editorial design system with a subtle royal blue accent (nodding to the Jiu-Jitsu blue belt), light/dark theme toggle, and responsive breakpoints
- `script.js` — Config hydration, interactive AT&T focus tabs, scrollspy nav, mobile menu, and print-to-PDF support
- `site-config.js` — **Single file to customize** remaining optional fields (graduation year, date ranges, etc.)
- `assets/` — Editorial still-life and macro fabric detail images

## Quick Customization

Open `site-config.js` to fill in any optional details whenever you're ready:

- `graduationYear`
- `attDates`, `breckenridgeDates`, & `armyDates` (optional)
- Email is intentionally omitted for privacy

## Preview Locally

You can open `index.html` directly in a browser or serve it with Python:

```bash
python3 -m http.server 8080
```

## Hosting & Deploys

This repository is connected to **Cloudflare Pages** with `nathankurz.dev` (and `www.nathankurz.dev`) attached over HTTPS:

- **Framework preset:** None
- **Build command:** *(empty)*
- **Build output directory:** `/`
- **Auto-deploy:** Every push to `main` automatically deploys to `https://nathankurz.dev/`.
