# Super Scout Study Guides

Static site: plain HTML, CSS and JavaScript. No build step, no accounts, no tracking.

## Files
- `index.html` - home page (merit badge cards with filters and search, Ranks section, counselor/about info)
- `american-business.html` - American Business merit badge guide (2023 requirements)
- `rank-scout.html` through `rank-eagle.html` - rank guides, Scout to Eagle (2024 rank requirements, still current as checked Dec 23, 2026)
- `tools/` - source text for the rank guides and the script that builds them
- `assets/style.css` - shared styles
- `assets/app.js` - filters, search, and the progress tracker (saved in the visitor's browser only)

## Merit badge guides (counselor badges)
Communication, Cooking and Sustainability (and later badges) are built from text files in `tools/badges/`. Edit the text file, then run `python3 tools/build_badges.py tools/badges .` from the repository folder. Markup notes are at the top of `tools/build_badges.py`.

## Adding a new badge guide by hand
1. Copy `american-business.html` to a new file, set `data-guide` on `<body>` to a new unique name.
2. Replace the content; keep each tracked item as `<details class="part" id="part-KEY">` with a matching `<input type="checkbox" data-track="KEY">`.
3. On `index.html`, change that badge card from "Planned" to a link to the new page.

## Editing a rank guide
Edit the text file in `tools/ranks/`, then run `python3 tools/build_ranks.py tools/ranks .` from the repository folder. The script rewrites the `rank-*.html` pages. Markup notes are at the top of `tools/build_ranks.py`.

## Hosting plan
Private GitHub repository, deployed free by Cloudflare Pages (auto-deploys on every push).
