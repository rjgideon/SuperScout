# Super Scout Study Guides

Static site: plain HTML, CSS and JavaScript. No accounts, no tracking. GitHub Pages serves the `main` branch.

## How it fits together
- `tools/ranks/*.txt` and `tools/badges/*.txt` - the text of every guide
- `tools/index.html` - home page template
- `tools/build.py` - builds every page from those files. Run `python3 tools/build.py` from the repository folder after any change. Don't edit the `.html` files in the main folder by hand; the next build replaces them.
- `assets/style.css`, `assets/app.js` - shared styles, home page filters and the progress tracker (saved in the visitor's browser only)
- `assets/play/play.js`, `assets/play/play.css` - the engine behind the activities (sorting, matching, ordering, stories, spot-the-hazard, hands-on simulations, quizzes, custom labs)
- `assets/play/think.js` - four more activity kinds, for choices with trade-offs: `SS.pack` (choose what to bring within limits, then live with it), `SS.decide` (a story where each choice moves meters), `SS.place` (put things where they fit, by rules), `SS.detect` (gather clues, then judge). Start an activity file that uses them with `// needs: think.js`. Notes on each are in the file
- `assets/play/<guide>.js` - the activities themselves
- `tools/topics.txt`, `tools/catalog.py`, `assets/activities.js`, `assets/activities.css` - topics, times, search and filters on the Activities page (see below)
- `assets/fig/*.svg` - the pictures. The builder copies each one into its page, so they use the site font and can be swiped on a phone. `tools/figures/*.py` drew the first versions, and some have been corrected by hand since, so edit the SVG and rebuild.
- Knot pictures: the four knot figures are 3D renders. `tools/figures/knots3d/README.md` says how to render them again.
- UK pictures: `assets/fig/uk-*.svg`. `tools/figures/uk.py` draws the UK-only ones (grid references, OS map colours, grid and magnetic north, 999, Green Cross Code, distress signal, Naismith, food temperatures, fire triangle, cycling arm signals), `tools/figures/uk_float.js` draws Float to Live, `tools/figures/uk_explorers.py` draws the Explorer ones (Experience Principles, FAST, anaphylaxis, boat lights and rules of the road, Mayday call, Terrain Zero to Two, cave formation, pacing, care labels, flaps and slats, gas turbine, top-award expeditions, leadership styles, I do we do you do), and `tools/figures/uk_copies.py` makes UK copies of US pictures with UK words (reef knot, 999, trousers, the Plough). Run that again after changing a US picture it copies: it stops if a swap no longer fits. Use a US picture as it is in a UK guide only if it has no US words, units or spelling.
- Fingerprints, archery and leather: `tools/figures/fingerprinting.py` traces the fingerprint patterns (cores and deltas) and also writes `assets/play/fp-prints.js`, the ridge data the Fingerprinting activities use, so run it again after changing a pattern. `tools/figures/archery.py` and `tools/figures/leatherwork.py` draw the bows, arrow, target faces and hide.
- Rifle: `tools/figures/rifle.py` labels the single-shot bolt-action .22 and the break-barrel air rifle that `tools/figures/guns3d/rifle.py` renders in Blender, and draws the two kinds of cartridge.
- Wood carving: `tools/figures/woodcarving.py` draws the five carving tools.
- Kayaks and canoes: `tools/figures/kayaking.py` and `canoeing.py` draw the kayak parts and designs, and the canoe and paddle parts.
- Fishing: `tools/figures/fishing.py` draws the fishhook and the spinning outfit; `tools/figures/fishing3d/` renders the reels, lures and improved clinch knot steps in Blender (see its README).
- Cameras: `tools/figures/photography.py` draws the three exposure scales.
- Shotguns: `tools/figures/shotgun.py` draws the shell and gauges and labels the pump shotgun that `tools/figures/guns3d/` renders in Blender (see its README).
- Art: the Art guide draws its pictures in its activities (`assets/play/art-badge.js`): the paint-mixing palette and the painted scenes for placing a subject.
- Space: `tools/figures/space.py` draws the model rocket cut open; `assets/play/space-exploration.js` draws the same rocket in grays for Inside a model rocket, and Newton's cannon.
- Chess: `assets/play/chess.js` has a tappable board, the piece rules (checked against the python-chess library) and a king and pawn ending solved in the browser. Opening and trap lines are stored as moves with their squares; check any new line with chess software before adding it.
- Ropes and plants: draw knots with `A.rope`, `A.ropeLine` and `A.ropeTip` in `assets/play/art.js` (lowest piece first, so overs and unders are real), and square or granny knots with `A.twoCrossings`. `assets/play/plants.js` draws the plants to know by sight (`A.plant('ivy')`, `oak`, `sumac`, `stag`, `creeper`). The First Class badge picture comes from the 1911 handbook, which is out of copyright; don't swap in today's artwork.
- People: every person on the site comes from `assets/play/art.js`, in one simple storybook style. `A.who(i, {...})` picks one of ten people (hair, head covering, skin tone, glasses, hearing aid), and `A.doll`, `A.mug` (head and shoulders), `A.seated` (wheelchair), `A.sitting`, `A.kneeling`, `A.down` and others draw them. Someone wearing a hijab always gets long sleeves and long pants. Where a grip matters, use the realistic hands (`A.hand`, `A.handAt`, `A.reach`) in a close-up.
- Backdrops: `tools/figures/scene.js` has the painted sky, hills, trees, water and boards used to draw the still pictures. No page loads it. In the activities, `paint()` in `play.js` turns the flat sky, water, ground and wall colors into soft gradients.

## Leader training (ILST)
`tools/training/*.txt` holds facilitator guides for leadership courses. `tools/training/ilst.txt` builds `training-ilst.html`, listed under Leader training on the home page and in the menu. It uses the same markup as a guide, with `@course` in place of `@rank` or `@badge`:
- Sections are the course's parts (0 is getting ready, then one per official module), and items are lessons. `@todo` is the lesson's aim and `@discuss` is a question to ask the group.
- Each lesson gives the big idea, original activities and a question to talk over. Summarize the official syllabus; never copy its text or pictures.
- **Don't reuse official activities or games** (US or UK), here or in any guide, unless a requirement asks a Scout to demonstrate that particular skill. Write new ones that are fun with a purpose.
- `@version` names the edition of the official syllabus the page follows. Today that's the ILST Facilitator Guide, No. 512-505, 2016 printing, posted on scouting.org in July 2018. When Scouting America posts a new one, check every session and change `@version` and `@checked`.
- If a course item ever gets an `@show` box, the builder fills in `COURSE_RULE` in `tools/build.py`.
- The activities are in `assets/play/ilst.js`. ILST also reuses `r-jobs` from Star.

## Editing a guide
Markup notes are at the top of `tools/build.py`. The builder keeps page order and headings the same everywhere: ranks come before merit badges, and every guide runs requirements, More help, Sources, Progress tracker.

`@checked December 24, 2026` in a guide sets the date its Sources section shows. Change it when you check the guide again. When a requirement changes, fix the `@todo` line, `@notice` and `@version` too.

## Look and layout
The styles follow the design guidance in Impeccable (github.com/pbakaus/impeccable, read December 26, 2026). Keep to these when adding a page or a box:
- **Sizes and colors** are named at the top of `assets/style.css`. Reuse them: 14 for tags, 16 for secondary text, 18 for reading, 20 and up for titles. Reading text stops at `--measure`, about 72 characters a line.
- **No small label above a heading,** and no all-caps labels. Put that line under the heading, or leave it out.
- **Boxes have a full border or a plain tint,** never a thick stripe down one side.
- **Anything that opens with a tap** (`details.part`, `details.more`, `details.check`, the contents bar) uses the one arrow, `--go`. Icons are drawn, not typed characters like + or arrows.
- **Contents:** each guide starts with its list of requirements. On a computer it's a side column. Under 980px it's a bar that stays at the top, names the requirement on screen and shows progress (`assets/app.js`). `--bar` is its height, so anything else that sticks to the top sits under it.
- **Phones:** tap areas are at least 44px tall, tags go under a title and never beside it, and the menu is one row that slides sideways.
- **Right and wrong** in an activity always show a check or a cross as well as a color.

## Long guides: a short version first
First Aid opens every requirement with a short version and keeps the rest behind a tap. To do the same in another guide, add one `@more label` line inside an item. What's above it stays in view, and what's below it, with the item's sources, goes behind a bar that shows the label.
- **In view:** the signs, the steps in order, the activity, when to call 911 and what never to do. Write those last two as `!911 for ...` and `!never ...` lines, which print as "Call 911 for ..." and "Never ..." in their own boxes. All the steps for anything life-threatening stay in view.
- **Behind the tap:** prevention, reasons, variations, where sources differ, sources. Say in the label what's there, and start it with "Prevention" where the requirement asks for that.
- Move words, don't write them twice, so the two parts can't disagree.
- One `@more` in a guide also puts its "Do it for real" lists, activities list, sources list and per-item sources behind taps. In an `@show` list, a `!never` line stays in view, so use it for practice safety ("never push on a real person's chest").
- `assets/app.js` opens the taps for printing, for links that point inside them, and for the "Show all the detail" button. Printing still covers only the requirements the reader has opened.

## Adding an activity
1. Add it to a file in `assets/play/` with `SS.add('some-id', SS.sort({ title: '...', ... }))`. The first property must be `title`.
2. Put `!play some-id` on a line of its own in the guide's text file.
3. Add a line to `tools/topics.txt` with its topics, like `some-id: knots camping`. The build stops if you forget.
4. Build. The activity is listed at the top of its guide and on `activities.html` by itself, with its time.

## Topics and times on the Activities page
`activities.html` can be searched and filtered by topic and time. `assets/activities.js` runs the filters, and `activities()` in `tools/build.py` writes the page. The filters are kept in the page address after the `#`, so a leader can share a link like `activities.html#topic=knots&time=4-6`. Nothing is saved, and browsers don't send that part of an address to the site.
- **Topics** are in `tools/topics.txt`: the list of topics, then one line per activity. Pick the topics a Scout would look under, whichever guide the activity is in.
- **Times** are estimates that `tools/catalog.py` works out: one minute to get going, plus a minute for every 140 words a Scout reads in one full play-through, and never less than two. Nobody has timed Scouts yet. If they turn out faster or slower, change `WPM` there. For an activity with a clock or drawing in it, set the minutes in `tools/topics.txt`.
- **Search** covers titles, topics, guide names, introductions, the patients or parts inside an activity, and words it uses often.

## Requirements that say show or demonstrate
Scouting America's Guide to Advancement (topic 5.0.8.0, for ranks and merit badges) says demonstrate means to physically do the activity. An activity on a screen can prepare a Scout but never stands in for that. So every item that asks a Scout to show, demonstrate, tie, build or otherwise do something gets:
1. `@todo` with the official verb kept (show, demonstrate, explain, discuss).
2. Where it helps, an activity that rehearses the real steps in order.
   Rehearsals live in `practice*.js` (`SS.rehearse`) and first aid patients in `firstaid.js` and `firstaid-more.js` (`SS.cases`, played by `SS.sim`). One activity can cover several items: put `!play` in the first and a line like `**Rehearse it:** the **Seizure** patient in [They won't answer](#play-fm-out).` in the others.
   In-water rescue holds, escapes and dives are left to the counselor on purpose. `practice-water.js` covers only order, words, distance and decisions.
3. An `@show` block: a line `@show`, then `- ` lines (or `1. ` lines) saying what the Scout physically does and how to rehearse it. The builder adds the "Do it for real" box, the rule line and a "Hands-on" tag. `@showrule text` replaces the rule line for a requirement that says "demonstrate or simulate" (First Aid 7f).

## Facts and sources
Give each checked fact a source with `@src Title | https://...` under its item. The builder shows it there and again in the guide's Sources section.

## Sheets (logs, rosters, menus and plans)
`sheets/` holds printable pages a Scout can fill in on screen. They cover requirements that ask for a log, roster, menu, budget or written plan.
- `tools/sheet_list.py` - every sheet: the requirement it serves, what it asks and its fields
- `tools/sheets.py` - builds the pages in `sheets/`. Run `python3 tools/sheets.py` after `tools/build.py`, so links to new guides work
- `sheets/sheet.js` - saves entries in the visitor's browser only, adds up totals, clears, and saves or opens a backup file. It makes no network requests
- `sheets/sheet.css` - screen and print styles (US Letter)

Link a sheet from a guide with a line under `@todo`: `> **Sheet to print or fill in:** [Name](sheets/its-id.html). This site never receives or stores what you type. It's saved only in your own browser, so save a backup file too.` Keep that privacy note on every sheet and sheet link, and keep it true: sheets must not send entries anywhere. Never promise that entries stay until they're cleared. Safari deletes what a site saved after 7 days without a click, tap or typing on it (https://webkit.org/tracking-prevention/), and that covers sheets, stars, checkmarks and drawings. Don't rename field keys on a live sheet, or Scouts lose what they saved.

## Printed pages

Every printed page carries one small gray line: Super Scout Study Guides, the site address, and "Free to share, not for sale". Chrome and Edge repeat it in the bottom margin (`@page` in `assets/style.css`). Safari and Firefox can't do that yet, so there guides print it at the start and end, and sheets print it top right on the first page and on pages that open with a heading. Change the text in `assets/style.css`, `sheets/sheet.css`, `tools/sheets.py` and `foot()` in `tools/build.py` together.

The small-screen rules in `sheets/sheet.css` are for screens only (`@media screen and (max-width:700px)`). Without `screen`, phones print one box per row, and a two-page sheet becomes eighteen. Long logs can use `T(..., grid=True)` to stay a table on phones too. Keep sheets to two printed pages where the requirement allows it. All 50 do now. A sheet may print fewer blank rows than it once did: `sheets/sheet.js` brings back any row that holds saved entries, so lowering a row count is safe, but never rename a field key.

Printing from an iPhone, measured from a real print preview (December 24, 2026): Safari lays the page out 590px wide and about 808px tall, then enlarges it, so everything prints about 18% bigger than on a computer. `sheet.css` sets `zoom:.82` for iPhones and iPads to undo that. Safari also cuts through grid and flex blocks at a page edge unless they say `break-inside:avoid`, and it doesn't keep a heading with what follows. `tools/sheets.py` therefore wraps each heading and its table in a `.sec` block, prints each line of fields as its own block, and has `FLOW()` for tables longer than a page.

## UK Scouts section (uk/)
A separate set of guides for UK Scouts activity and staged badges, in British English, built by `python3 tools/uk/build_uk.py` (run it after `tools/build.py`).
- `tools/uk/badges/*.txt` - one file per badge, same markup as the US guides, plus `@icon` (our own 24 x 24 line icon) and `@staged 3-4` for staged badges
- `tools/uk/index.html` - the UK home page; `assets/play/uk/*.js` - UK activities, ids start `uk-`
- Younger sections: a badge file with `@uksection squirrels|beavers|cubs` (key starts with the section, e.g. `beavers-cook`) goes on that section's page (uk/squirrels.html, uk/beavers.html, uk/cubs.html), needs `@grownup` lines (a box for the adult helping) and gets the larger, picture-first look from `assets/young.css`. Activity ids start `uk-sq-`, `uk-bv-` or `uk-cb-`; put emoji pictures in `<span class="pic">`
- The builder swaps US wording (counselor, merit badge, 911) for UK wording and stops if any is left. `!911` lines print "Call 999"
- UK Activities page (uk/activities.html) has the same search and filters as the US one, plus a section filter (Squirrels, Beavers, Cubs, Scouts). Stage 1 and 2 guides of staged badges count for every section. Topics are in `tools/uk/topics.txt`: one line per guide under `[Guides]`, and a line under `[Activities]` only for an activity that needs other topics than its guide. A new UK guide needs a `[Guides]` line, or the build stops and says which. Time chips are "About 2 min" and "3 min or more", since nearly every UK activity is a quick one. American spellings typed in the search are swapped for British ones (`SPELL` in `tools/uk/build_uk.py`).
- Requirements are always in our own words, with a link to the official scouts.org.uk page. No Scout Association text, badge art or logos. The site says on every page that it's unofficial and not endorsed by The Scout Association or Scouting America
- The same privacy rules apply: nothing a Scout does is sent anywhere, and never promise that ticks stay
