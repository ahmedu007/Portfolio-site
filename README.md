# Umair Ahmed — Portfolio

Personal portfolio for Umair Ahmed ([umair.dev](https://umair.dev)), Senior Mobile Application Engineer at Hive, building React Native apps and React web apps.

## Features

- **Dark design with a visitor-chosen accent** — five accent colours (coral by default), picked from the header, mobile menu, command palette or the phone demo, and remembered between visits.
- **Live component playground** — an interactive design-system concept in a phone frame: accent, corner radius, density, button variants and dark/light preview with a live token readout.
- **Command palette** — ⌘K / Ctrl+K to jump around the site and switch accent.
- **Selected work, experience, skills and colleague recommendations.**
- **Contact** — visible email address with copy button; the form posts to Web3Forms (free tier) and lands in Umair's inbox, with a honeypot for bots and a plain-HTML fallback if JavaScript is off.
- **Console greeting** — a styled hello for anyone who opens devtools, pointing them at PageSpeed Insights.

## Structure

Static site, no build step:

- `index.html` — page markup (the small inline script restores the saved accent before first paint)
- `styles.css` — all styling
- `script.js` — accent picker, component playground, command palette, menu and form
- `llms.txt`, `ai-catalog.json`, `robots.txt`, `sitemap.xml`, `og-image.png` — metadata

## Deployment

Pushing to `master` triggers the GitHub Actions workflow, which copies the root site files into `public/` and deploys to Firebase Hosting (project `umair-dev-site`).
