# Super Scout Merit Badge Guides

Static site: plain HTML, CSS and JavaScript. No build step, no accounts, no tracking.

## Files
- `index.html` - home page (merit badge cards with filters and search, Ranks section, counselor/about info)
- `american-business.html` - American Business merit badge guide (2023 requirements)
- `assets/style.css` - shared styles
- `assets/app.js` - filters, search, and the progress tracker (saved in the visitor's browser only)

## Adding a new badge guide
1. Copy `american-business.html` to a new file, set `data-guide` on `<body>` to a new unique name.
2. Replace the content; keep each tracked item as `<details class="part" id="part-KEY">` with a matching `<input type="checkbox" data-track="KEY">`.
3. On `index.html`, change that badge card from "Planned" to a link to the new page.

## Hosting plan
Private GitHub repository, deployed free by Cloudflare Pages (auto-deploys on every push).
