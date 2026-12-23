# Super Scout Study Guides

Static site: plain HTML, CSS and JavaScript. No accounts, no tracking. GitHub Pages serves the `main` branch.

## How it fits together
- `tools/ranks/*.txt` and `tools/badges/*.txt` - the text of every guide
- `tools/index.html` - home page template
- `tools/build.py` - builds every page from those files. Run `python3 tools/build.py` from the repository folder after any change. Don't edit the `.html` files in the main folder by hand; the next build replaces them.
- `assets/style.css`, `assets/app.js` - shared styles, home page filters and the progress tracker (saved in the visitor's browser only)
- `assets/play/play.js`, `assets/play/play.css` - the engine behind the activities (sorting, matching, ordering, stories, spot-the-hazard, hands-on simulations, quizzes, custom labs)
- `assets/play/<guide>.js` - the activities themselves
- `assets/fig/*.svg` - the pictures. The builder copies each one into its page, so they use the site font and can be swiped on a phone. `tools/figures/*.py` drew the first versions, and some have been corrected by hand since, so edit the SVG and rebuild.

## Editing a guide
Markup notes are at the top of `tools/build.py`. The builder keeps page order and headings the same everywhere: ranks come before merit badges, and every guide runs requirements, More help, Sources, Progress tracker.

## Adding an activity
1. Add it to a file in `assets/play/` with `SS.add('some-id', SS.sort({ title: '...', ... }))`. The first property must be `title`.
2. Put `!play some-id` on a line of its own in the guide's text file.
3. Build. The activity is listed at the top of its guide and on `activities.html` by itself.

## Facts and sources
Give each checked fact a source with `@src Title | https://...` under its item. The builder shows it there and again in the guide's Sources section.
