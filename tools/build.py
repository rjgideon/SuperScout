#!/usr/bin/env python3
"""Build every page of the Super Scout site from the text files in tools/.

Run from the repository folder:  python3 tools/build.py

Sources
  tools/ranks/*.txt    one file per rank (file names set the order)
  tools/badges/*.txt   one file per merit badge guide
  tools/training/*.txt one file per leader training course (ILST); page training-<key>.html, listed under Leader training
  tools/index.html     home page template ({{HEAD}}, {{RANKS}}, {{BADGES}} and so on are filled in)
  tools/topics.txt     topics for each activity; tools/catalog.py works out the times
  assets/play/*.js     the activities; "!play id" in a text file puts one on the page

Page order is the same everywhere: ranks come before merit badges in menus, lists and footers. On a guide:
title band, notice, activities list, requirements, More help, Sources, Progress tracker, next and previous links.

Markup
  @rank key | Title | lead            or    @badge key | Title | lead    or    @course key | Title | lead
  @tags Tag one ; Tag two             (ranks and courses)
  A course is a facilitator guide: sections are its parts, items are its sessions, @todo is the session's aim,
  @discuss is a question to ask the group, and @version and @official describe the official syllabus it follows.
  Hands-on items in a course get a "Do it for real" box that says the games happen in person (COURSE_RULE).
  @version text, @eagle yes|no, @official url, @checked date, @group words for the home page filters   (badges)
  @card one line for the home page card
  @notice extra sentence for the notice (may repeat)
  @intro paragraph (may repeat)       @introhtml raw HTML after the intro (may repeat)
  @introplay id                       an activity above the requirements
  @section id | Heading | short description
  @item key | Title        @todo what to do
  @discuss text            @q question      @a answer (may repeat)
  @show                    then '- ' lines, or '1. ' lines when order matters: the "Do it for real" box, for every item
                           that says show, demonstrate, tie, build or the like. Say what the Scout physically does and
                           how to rehearse it. The builder adds the rule line (activities are practice, never a stand-in).
                           In a guide that uses @more, the list goes behind a tap, so put a safety rule for practice on a
                           '!never ' line, which stays in view
  @showrule text           replaces that rule line, for the rare requirement that says "demonstrate or simulate"
  @more label              for long guides: the body lines above it are "The short version", always in view. The body lines
                           below it, and the item's sources, go behind a tap that shows the label. Name what is there
                           ("Prevention, and why it works"). Never put behind it: when to call 911, what never to do, or
                           the steps for anything life-threatening. In a guide that uses it, items without it keep their
                           whole body in view and only their sources go behind a tap. @more before the first @section
                           does the same for the @intro lines after it
  @src Title | url         a source for this item; it is listed under the item and again under Sources
  @source Title | url | what it was used for     a source for the whole guide
  @after                   the lines that follow go under More help
  !dig Title ... !enddig   an "Investigate" box for requirements that ask a Scout to find, list, research or create
                           something: guide them to the answer instead of giving it. Inside: '? question' (what to ask
                           yourself), 'search: phrase ; phrase' (search words to try), 'look: text' (where to look),
                           'example: text' (one worked example, never the whole answer), 'table: Col | Col ; rows'
                           (a fill-in table that saves on the Scout's device and prints), or plain lines
Body lines: '## h3', '- bullet', '1. step', '| a | b |' table rows (first row = header), '> note', plain paragraph,
  '!911 text' and '!never text' (bold lines that read "Call 911 ..." and "Never ..."), '!play id', '!html <raw html>' for one line, or '!htmlblock' ... '!endhtml' for several lines.
Inline: **bold**, [text](url)
"""
import hashlib, html, json, os, re, subprocess, sys

import catalog

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, 'tools')
PLAY = os.path.join(ROOT, 'assets', 'play')
SITE = 'Super Scout'
# "Demonstrate" is defined in the Guide to Advancement, topic 5.0.8.0, for ranks and merit badges. Topic 4.2.0.0 (ranks)
# and 7.0.3.2 (merit badges) say a Scout must do what "show" and "demonstrate" ask.
GTA = 'https://filestore.scouting.org/filestore/pdf/gta-section-5.pdf'
KINDS = {'sort': 'Sort it', 'sequence': 'Put it in order', 'match': 'Match it', 'words': 'Fill the gaps', 'spot': 'Spot it',
         'story': 'Choose your path', 'sim': 'Simulation', 'quiz': 'Quick quiz', 'custom': 'Try it',
         'pack': 'Plan it, then live with it', 'decide': 'You decide', 'place': 'Build the plan', 'detect': 'Investigate'}

# 24 x 24 line icons for the round emblems
ICON = {
 'american-business': '<path d="M4 9.5L5.5 4h13L20 9.5M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12.5V20h13v-7.5M9.5 20v-4.5h5V20"/>',
 'artificial-intelligence': '<rect x="6" y="6" width="12" height="12" rx="2.5"/><path d="M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3M12 9.2l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9z"/>',
 'automotive-maintenance': '<path d="M3.5 16v-3.2l2-1.3L7.5 7h9l2 4.5 2 1.3V16M3.5 16h17M5.5 11.5h13"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',
 'communication': '<path d="M4 5h11v8H9l-3.5 3v-3H4zM17.5 9H20v7.5h-1.5V19l-3-2.5H11"/>',
 'cooking': '<path d="M4 10h14v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM18 11.5h3M8 7c-1-1.3 1-2 0-3.5M12 7c-1-1.3 1-2 0-3.5"/>',
 'cybersecurity': '<path d="M12 3l7.5 3v5.5c0 4.5-3 7.7-7.5 9.5-4.5-1.800-7.5-5-7.5-9.5V6z"/><rect x="9" y="11" width="6" height="4.5" rx="1"/><path d="M10.3 11V9.7a1.7 1.7 0 0 1 3.400 0V11"/>',
 'digital-technology': '<rect x="3" y="5" width="13" height="10" rx="1.5"/><path d="M7 19h6M10 15v4"/><rect x="17.5" y="9" width="4" height="10" rx="1"/>',
 'electricity': '<path d="M13.5 2.5L5.5 13.5h5.5l-1.5 8 8.5-11.5h-6z"/>',
 'electronics': '<path d="M2.5 12h4M17.5 12h4M6.5 6.5v11l9-5.5zM15.5 6.5v11M17 4.5l2-2M20 6.5l2-2"/>',
 'home-repairs': '<path d="M3.5 11.5L12 4l8.5 7.5M6 10v10h12V10M10 20l0-3.5 4-4a2 2 0 1 0-2.3-2.3"/>',
 'orienteering': '<circle cx="12" cy="12" r="9"/><path d="M15.800 8.200l-2.3 5.3-5.3 2.3 2.3-5.3zM12 3v1.800M12 19.200V21M3 12h1.800M19.200 12H21"/>',
 'programming': '<path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5M13.5 5l-3 14"/>',
 'public-speaking': '<rect x="9" y="3" width="6" height="10" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8.5 21h7"/>',
 'sustainability': '<path d="M5 19C4 10 9.5 4.5 20 4.5 20.5 14.5 15 19.5 7.5 18M4 21.5C6.5 15.5 10 12 15 9.5"/>',
 'welding': '<path d="M4 9a8 8 0 0 1 16 0v5l-3 5.5H7L4 14z"/><rect x="7" y="8.5" width="10" height="4.5" rx="1"/>',
 'wilderness-survival': '<path d="M12 4L3 19.5h18zM12 4l4 15.5M12 10.5l-3 9M12 2.5V4"/>',
 'personal-management': '<path d="M4 7h15v12H4zM4 7l11-3v3M15 12h5v3.5h-5z"/>',
 'entrepreneurship': '<path d="M9 17.5h6M10 20.5h4M12 3a6 6 0 0 0-3.5 10.900V15h7v-1.100A6 6 0 0 0 12 3z"/>',
 'citizenship-in-the-nation': '<path d="M5 21V3.5M5 4.5c5-2.5 8 2.5 14 0v9c-6 2.5-9-2.5-14 0"/>',
 'camping': '<path d="M12 4.5L3 19.5h18zM12 11l-4 8.5M12 11l4 8.5"/>',
 'first-aid': '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M8.5 7.5V5.500h7v2M12 10.500v6M9 13.500h6"/>',
 'citizenship-in-the-community': '<path d="M3 20.500h18M5 20.500V10l7-5.500 7 5.500v10.500M9.500 20.500V15h5v5.500M12 4.500V2.500M9 11h6"/>',
 'citizenship-in-the-world': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.200 2.600 4.500 5.600 4.500 9S15.200 18.400 12 21c-3.200-2.600-4.500-5.600-4.500-9S8.800 5.600 12 3z"/>',
 'personal-fitness': '<path d="M2.500 12.500h4l2-5 3.500 10 3-8 1.500 3h5"/>',
 'emergency-preparedness': '<path d="M6 18v-5.500a6 6 0 0 1 12 0V18M4 18h16v2.500H4zM12 6.500V3M5 7L3 5M19 7l2-2M12 10.500v4"/>',
 'lifesaving': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.800"/><path d="M9.300 9.300L5.600 5.600M14.700 9.300l3.700-3.700M9.300 14.700l-3.700 3.700M14.700 14.700l3.700 3.700"/>',
 'environmental-science': '<path d="M9.500 3h5M10.500 3v6L5 18.500A1.700 1.700 0 0 0 6.500 21h11a1.700 1.700 0 0 0 1.500-2.500L13.500 9V3M7.800 14.500h8.400"/>',
 'swimming': '<circle cx="17" cy="8" r="2"/><path d="M4 13.500l6-6 5 5M2.500 16.500c1.600-1.400 3.200-1.400 4.800 0s3.200 1.400 4.700 0 3.200-1.400 4.800 0 3.200 1.400 4.700 0M2.500 20.500c1.600-1.400 3.200-1.400 4.800 0s3.200 1.400 4.700 0 3.200-1.400 4.800 0 3.200 1.400 4.700 0"/>',
 'hiking': '<path d="M7 3h6v8.500l5.500 2.500a3 3 0 0 1 2 2.800V18H7zM7 18v2.500h13.500V18M13 6.500h-2.500M13 9.500h-2.500"/>',
 'cycling': '<circle cx="6" cy="16" r="3.800"/><circle cx="18" cy="16" r="3.800"/><path d="M6 16l3.500-7h6L18 16M9.500 9l3 7H6M12.500 16l3-7M8 6.500h3M15.500 9l-.8-3h2.300"/>',
 'family-life': '<circle cx="8" cy="7" r="2.800"/><circle cx="16.500" cy="8" r="2.300"/><circle cx="12.300" cy="14" r="1.900"/><path d="M3 20v-3.500a5 5 0 0 1 5-5M21 20v-3.500a4.500 4.500 0 0 0-4.500-4.500M8.800 21v-.8a3.500 3.500 0 0 1 7 0v.8"/>',
 'fingerprinting': '<path d="M7 19.5c-1.500-2-2.500-4.500-2.500-7.500a7.500 7.500 0 0 1 15 0c0 3-1 5.500-2 7.500M9.500 20.500C8.500 18.500 8 15.500 8 12a4 4 0 0 1 8 0c0 3.500-.5 6.500-1.500 8.500M12 12v8.500"/>',
 'archery': '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.500"/><path d="M12 12l8.500-8.500M17 3.500h3.500V7"/>',
 'chess': '<path d="M7 20.500h11M8.500 20.500c0-4 1.500-6 4-8-1.500.200-3.500 1.200-4.500 2.200-1.200.900-2.800.200-2.500-1.300C6 10 8.500 7 11 5.500L12 3l1.500 2c4.500 1.300 6.500 6 6.500 11v4.500"/><circle cx="11.500" cy="8.500" r=".900"/>',
 'leatherwork': '<path d="M6 4.500h12l1.500 3v12.500H4.500V7.500z"/><path d="M7.500 8v9.500M16.500 8v9.500" stroke-dasharray="1.500 2"/><circle cx="12" cy="12.500" r="2"/>',
 'rifle-shooting': '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.500"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>',
 'wood-carving': '<path d="M4 20l9-9M13 11l2.500-6.500 3.500 3.500L12.500 10.500"/><path d="M14 20h6M15.500 17.500q2-2 4 0"/>',
 'kayaking': '<path d="M3 15q9 4 18 0q-9-2-18 0z"/><path d="M5 5l14 14M3.500 3.500l2.500.500-.500 2.500zM20.500 20.500l-2.500-.500.500-2.500z"/>',
 'fishing': '<path d="M15 3v10a4 4 0 0 1-8 0v-1.500"/><path d="M7 11.500l-2 2.500 2.500.500"/><circle cx="15" cy="2.500" r="1"/>',
 'photography': '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7l1.500-2.500h5L16 7"/><circle cx="12" cy="13" r="3.500"/>',
 'shotgun-shooting': '<circle cx="12" cy="12" r="3"/><path d="M4 18L9.500 14.500M14.500 9.500L20 6"/><path d="M3 9l2-1M4 5l2 1M19 16l2 1M18 20l1-2"/>',
 'art': '<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 2-2s-1-1.500-1-2.500 1-1.500 2-1.500h2a4 4 0 0 0 4-4c0-4.500-4-8-9-8z"/><circle cx="7.500" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.500" r="1"/>',
 'space-exploration': '<path d="M12 2c3 2.500 4 6 4 10l-1.500 5h-5L8 12c0-4 1-7.500 4-10z"/><circle cx="12" cy="9" r="1.800"/><path d="M8 13l-3 4h4M16 13l3 4h-4M10.500 19.500L12 22l1.500-2.500"/>',
 'canoeing': '<path d="M2 13q10 5 20 0q-10-2-20 0z"/><path d="M15 3l-4 14"/><path d="M10.5 18.500l-1 2.500 2.500-1z"/>',
 'activities': '<path d="M8 5.5v13l11-6.5z"/>',
 'ilst': '<circle cx="12" cy="6.500" r="2.500"/><circle cx="5.500" cy="9.500" r="2"/><circle cx="18.500" cy="9.500" r="2"/><path d="M8 20.500V17a4 4 0 0 1 8 0v3.500M2.500 19.500v-2a3 3 0 0 1 4.600-2.500M21.500 19.500v-2a3 3 0 0 0-4.600-2.500"/>',
}
PLANNED = [('Entrepreneurship', 'entrepreneurship', 'business')]
GROUPS = [('business', 'Business and careers'), ('citizenship', 'Citizenship'), ('life', 'Life skills'), ('outdoors', 'Outdoors'), ('stem', 'STEM')]
LOGO = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16 8 13.5 13.5 8 16 10.5 10.5 16 8" fill="#F2C14E" stroke="#F2C14E"/></svg>'
RANK_PAGE = 'https://www.scouting.org/programs/scouts-bsa/advancement-and-awards/'
COURSE_RULE = ('These games are played in the room, with your troop. The activity on screen is a warm-up for the Scouts, never a stand-in. '
               'Run it with the people who will lead together.')
RANK_NOTICE = ('Checked December 23, 2026: the current rank requirements took effect January 1, 2024. Scouting America\'s January 1, 2026 updates changed merit badges, not ranks. '
               'On February 27, 2026, Scouting America discontinued the Citizenship in Society merit badge, so Eagle now needs 13 Eagle-required badges and 8 electives.')


def emblem(key, num=None):
    if num:
        return '<span class="emblem" aria-hidden="true"><b>%s</b></span>' % num
    return '<span class="emblem" aria-hidden="true"><svg viewBox="0 0 24 24">%s</svg></span>' % ICON[key]


# ---------- activities ----------
def load_games():
    """Find SS.add('id', SS.kind({ title: '...' in assets/play/*.js."""
    games, needs = {}, {}
    pat = re.compile(r"""SS\.add\(["']([^"']+)["'],\s*SS\.(\w+)\(\{\s*title:\s*(?:'((?:[^'\\]|\\.)*)'|"([^"]*)")(?:,\s*kind:\s*["']([^"']*)["'])?""")
    for f in sorted(os.listdir(PLAY)):
        if not f.endswith('.js') or f == 'play.js':
            continue
        src = open(os.path.join(PLAY, f), encoding='utf-8').read()
        m = re.match(r'// needs: (.+)', src)
        needs[f] = m.group(1).split() if m else []
        found = pat.findall(src)
        if len(found) != len(re.findall(r"SS\.add\([\"']", src)):
            sys.exit('%s: every activity must start SS.add(\'id\', SS.kind({ title: \'...\'  (found %d of %d)' % (f, len(found), len(re.findall(r"SS\.add\([\"']", src))))
        for gid, kind, t1, t2, custom in found:
            title = t1 or t2
            if gid in games:
                sys.exit('activity id used twice: ' + gid)
            games[gid] = {'title': title.replace("\\'", "'"), 'kind': custom or KINDS.get(kind, 'Try it'), 'file': f}
    return games, needs


GAMES, NEEDS = load_games()
TOPICS, INFO = catalog.load({f: open(os.path.join(PLAY, f), encoding='utf-8').read() for f in NEEDS}, os.path.join(TOOLS, 'topics.txt'))
TIMES = [('', 'Any time'), ('2-3', '2 to 3 min'), ('4-6', '4 to 6 min'), ('7-10', '7 to 10 min'), ('11-99', 'Over 10 min')]  # filters on the Activities page


def play_tag(gid, used):
    if gid not in GAMES:
        sys.exit('unknown activity: ' + gid)
    used.append(gid)
    g = GAMES[gid]
    return ('<section data-play="%s" id="play-%s"><p class="notice"><strong>Activity: %s.</strong> Turn on JavaScript to play it.</p></section>'
            % (gid, gid, html.escape(g['title'], quote=False)))


def scripts(used):
    if not used:
        return ''
    files = []
    for gid in used:
        f = GAMES[gid]['file']
        for x in NEEDS[f] + [f]:
            if x not in files:
                files.append(x)
    return ''.join('<script src="assets/play/%s" defer></script>\n' % f for f in ['play.js'] + files)


# ---------- text markup ----------
def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<![\w*])\*([A-Za-z][^*]{0,60}?)\*(?![\w*])', r'<em>\1</em>', s)
    return re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', lambda m: '<a href="%s">%s</a>' % (m.group(2).replace('"', '%22'), m.group(1)), s)


DIG_ICON = ('<svg class="dig-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"'
            ' stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>')


def dig(lines, used):
    """The Investigate box: questions, search words, where to look, one example and a fill-in table."""
    title, rest = lines[0], lines[1:]
    qs, tries, out, plain = [], [], [], []
    for ln in rest:
        ln = ln.strip()
        if not ln: continue
        if ln.startswith('? '): qs.append(ln[2:])
        elif ln.startswith('search: '): tries += [x.strip() for x in ln[8:].split(';') if x.strip()]
        elif ln.startswith('look: '): out.append(('look', ln[6:]))
        elif ln.startswith('example: '): out.append(('example', ln[9:]))
        elif ln.startswith('table: '): out.append(('table', ln[7:]))
        else: out.append(('p', ln))
    h = ['<div class="dig">', '<p class="dig-head">%s<span><strong>Investigate:</strong> %s</span></p>' % (DIG_ICON, inline(title))]
    for kind, val in out:
        if kind == 'p': h.append('<p>%s</p>' % inline(val))
    if qs:
        h.append('<p class="dig-sub">Ask yourself:</p><ul class="dig-qs">%s</ul>' % ''.join('<li>%s</li>' % inline(q) for q in qs))
    if tries:
        h.append('<p><strong>Try searching:</strong> %s</p>' % ', '.join('<span class="dig-try">%s</span>' % inline(t) for t in tries))
    for kind, val in out:
        if kind == 'look': h.append('<p><strong>Where to look:</strong> %s</p>' % inline(val))
        elif kind == 'example': h.append('<p class="dig-ex"><strong>One to get you started:</strong> %s</p>' % inline(val))
    for kind, val in out:
        if kind != 'table': continue
        cols, _, n = val.rpartition(';')
        cols = [c.strip() for c in cols.split('|')]
        key = re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-')[:40]   # from the title, so saved notes survive edits elsewhere
        rows = ''.join('<tr>%s</tr>' % ''.join(
            '<td><input type="text" data-dig="%s-%d-%d" aria-label="%s, row %d"></td>' % (key, r, c, html.escape(cols[c]), r + 1)
            for c in range(len(cols))) for r in range(int(n)))
        h.append('<div class="table-box"><table class="dig-table">\n<thead><tr>%s</tr></thead>\n<tbody>%s</tbody></table></div>'
                 % (''.join('<th>%s</th>' % inline(c) for c in cols), rows))
        h.append('<p class="dig-save">What you type here stays on this device only. Print the page, or copy it into your notebook, to share with your counselor.</p>')
    h.append('</div>')
    return '\n'.join(h)


def body(lines, used):
    out, ul, ol, tbl, raw = [], [], [], [], None
    digging = None

    def flush():
        for lst, tag in ((ul, 'ul'), (ol, 'ol')):
            if lst:
                out.append('<%s>\n%s\n</%s>' % (tag, '\n'.join('<li>%s</li>' % inline(x) for x in lst), tag)); lst.clear()
        if tbl:
            h = '<div class="table-box"><table>\n<thead><tr>' + ''.join('<th>%s</th>' % inline(c) for c in tbl[0]) + '</tr></thead>\n<tbody>\n'
            h += '\n'.join('<tr>' + ''.join('<td>%s</td>' % inline(c) for c in r) + '</tr>' for r in tbl[1:])
            out.append(h + '\n</tbody></table></div>'); tbl.clear()

    for ln in lines:
        ln = ln.rstrip()
        if digging is not None:
            if ln.strip() == '!enddig':
                out.append(dig(digging, used)); digging = None
            else:
                digging.append(ln)
        elif raw is not None:
            if ln.strip() == '!endhtml':
                out.append('\n'.join(raw)); raw = None
            else:
                raw.append(ln)
        elif not ln.strip():
            flush()
        elif ln == '!htmlblock':
            flush(); raw = []
        elif ln.startswith('!dig '):
            flush(); digging = [ln[5:].strip()]
        elif ln.startswith('!html '):
            flush(); out.append(ln[6:])
        elif ln.startswith('!911 ') or ln.startswith('!never '):
            word, _, rest = ln[1:].partition(' ')
            flush(); out.append('<p class="%s"><strong>%s</strong> %s</p>' % (('call911', 'Call 911', inline(rest)) if word == '911' else ('never', 'Never', inline(rest))))
        elif ln.startswith('!play '):
            flush(); out.append(play_tag(ln[6:].strip(), used))
        elif ln.startswith('## '):
            flush(); out.append('<h3>%s</h3>' % inline(ln[3:]))
        elif ln.startswith('- '):
            if tbl or ol: flush()
            ul.append(ln[2:])
        elif re.match(r'\d+\. ', ln):
            if tbl or ul: flush()
            ol.append(ln.split('. ', 1)[1])
        elif ln.startswith('|'):
            if ul or ol: flush()
            tbl.append([c.strip() for c in ln.strip()[1:-1].split('|')])
        elif ln.startswith('> '):
            flush(); out.append('<p class="notice">%s</p>' % inline(ln[2:]))
        else:
            flush(); out.append('<p>%s</p>' % inline(ln))
    flush()
    return '\n'.join(out)


def parse(path):
    r = {'intro': [], 'top': [], 'sections': [], 'after': [], 'notice': [], 'tags': [], 'sources': [], 'eagle': False, 'intromore': [], 'introlabel': '', 'version': '', 'official': RANK_PAGE, 'group': '', 'card': '', 'checked': 'December 23, 2026'}
    cur = mode = None
    for raw in open(path, encoding='utf-8'):
        ln = raw.rstrip('\n')
        if ln.startswith('@'):
            tag, _, val = ln.partition(' ')
            val = val.strip()
            if tag in ('@badge', '@rank', '@course'):
                r['kind'] = tag[1:]
                r['key'], r['title'], r['lead'] = [x.strip() for x in val.split('|', 2)]
            elif tag == '@tags': r['tags'] = [x.strip() for x in val.split(';') if x.strip()]
            elif tag in ('@version', '@official', '@group', '@card', '@checked'): r[tag[1:]] = val
            elif tag == '@eagle': r['eagle'] = val == 'yes'
            elif tag in ('@intro', '@notice'): r['intromore' if tag == '@intro' and r['introlabel'] else tag[1:]].append(val)
            elif tag == '@more' and cur is None: r['introlabel'] = val
            elif tag == '@more': cur['more'] = val; mode = 'morebody'
            elif tag == '@introhtml': r['top'].append('!html ' + val)
            elif tag == '@introplay': r['top'].append('!play ' + val)
            elif tag == '@source': r['sources'].append([x.strip() for x in val.split('|')])
            elif tag == '@section':
                sid, head, short = [x.strip() for x in val.split('|', 2)]
                r['sections'].append({'id': sid, 'head': head, 'short': short, 'items': []}); mode = None
            elif tag == '@item':
                k, t = [x.strip() for x in val.split('|', 1)]
                cur = {'key': k, 'title': t, 'todo': '', 'body': [], 'more': '', 'morebody': [], 'discuss': '', 'show': [], 'showrule': '', 'q': '', 'a': [], 'src': []}
                r['sections'][-1]['items'].append(cur); mode = 'body'
            elif tag in ('@todo', '@discuss', '@q', '@showrule'): cur[tag[1:]] = val
            elif tag == '@show': mode = 'show'
            elif tag == '@a': cur['a'].append(val)
            elif tag == '@src': cur['src'].append([x.strip() for x in val.split('|')])
            elif tag == '@after': mode = 'after'
            else: sys.exit('unknown tag %s in %s' % (tag, path))
        elif mode == 'show' and re.match(r'(- |\d+\. |!never )', ln): cur['show'].append(ln)
        elif mode == 'show' and ln.strip(): sys.exit('only list lines can follow @show in %s: %r' % (path, ln))
        elif mode == 'show': pass
        elif mode in ('body', 'morebody'): cur[mode].append(ln)
        elif mode == 'after': r['after'].append(ln)
        elif ln.strip(): sys.exit('stray line in %s: %r' % (path, ln))
    return r



# ---------- finishing touches on every page ----------
def inline_figs(page):
    """Put each figure's SVG in the page itself, so it uses the site's font and can be swiped on a phone."""
    seen = {}

    def one(m):
        name, alt = m.group(1), m.group(2)
        svg = open(os.path.join(ROOT, 'assets', 'fig', name + '.svg'), encoding='utf-8').read().strip()
        svg = re.sub(r'<title>.*?</title>', '', svg, count=1, flags=re.S)
        seen[name] = seen.get(name, 0) + 1
        pre = 'f-%s%s-' % (name, seen[name] if seen[name] > 1 else '')
        svg = re.sub(r'\bid="([^"]+)"', lambda i: 'id="%s%s"' % (pre, i.group(1)), svg)
        svg = re.sub(r'url\(#([^)]+)\)', lambda i: 'url(#%s%s)' % (pre, i.group(1)), svg)
        svg = re.sub(r'href="#([^"]+)"', lambda i: 'href="#%s%s"' % (pre, i.group(1)), svg)
        svg = re.sub(r'aria-label="[^"]*"', 'aria-label="%s"' % alt, svg, count=1)
        # pictures a figure links to (the 3D knot renders) sit beside it in assets/fig
        svg = re.sub(r'(<image\b[^>]*\bhref=")(?!#|data:|https?:|/)([^"]+)"', r'\1assets/fig/\2"', svg)
        w = int(re.search(r'viewBox="0 0 (\d+)', svg).group(1))
        return '<div class="fig-box%s">%s</div>' % (' small' if w < 560 else '', svg)
    return re.sub(r'<img src="assets/fig/([\w-]+)\.svg" alt="([^"]*)"[^>]*>', one, page)


def stamp(page):
    """Add a short version to our own css and js links, so browsers never mix old files with a new page."""
    def one(m):
        data = open(os.path.join(ROOT, m.group(1)), 'rb').read()
        return m.group(0)[:-1] + '?v=' + hashlib.md5(data).hexdigest()[:8] + '"'
    return re.sub(r'(?:href|src)="(assets/[\w./-]+\.(?:css|js))"', one, page)


# ---------- shared page parts ----------
def head(title, desc, guide='', here='', home=False):
    b = '' if home else 'index.html'
    nav = [('ranks', b + '#ranks', 'Ranks'), ('badges', b + '#badges', 'Merit badges'), ('training', b + '#training', 'Training'), ('activities', 'activities.html', 'Activities'),
           ('sheets', 'sheets/index.html', 'Sheets'),
           ('counselors', b + '#counselors', 'For counselors'), ('about', b + '#about', 'About')]
    links = '\n'.join('<a href="%s"%s>%s</a>' % (u, ' aria-current="true"' if k == here else '', t) for k, u, t in nav)
    return '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%s</title>
<meta name="description" content="%s">
<meta name="theme-color" content="#1F4D3A">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bitter:wght@600;700&family=Source+Sans+3:wght@400;600;700&display=swap">
<link rel="stylesheet" href="assets/style.css">
<link rel="stylesheet" href="assets/play/play.css">
</head>
<body%s>
<a class="skip" href="#main">Skip to content</a>
<div class="draft-banner" role="note"><strong>Draft:</strong> this site is still being written and refined. Check each requirement against the official Scouting America page and your troop leader or counselor.</div>
<header class="site-header">
<div class="wrap">
<a class="brand" href="index.html">
%s
Super Scout Study Guides</a>
<nav class="site-nav" aria-label="Main">
%s
</nav>
</div>
</header>
''' % (html.escape(title, quote=False), html.escape(desc), ' data-guide="%s"' % guide if guide else '', LOGO, links)


def foot(js='', home=False):
    b = '' if home else 'index.html'
    return '''
<footer class="site-footer">
<div class="wrap">
<p>Independent study guides. Not affiliated with or endorsed by Scouting America. Always use the official requirements and follow the guidance of your troop leaders and counselors.<br>Super Scout Study Guides, rjgideon.github.io/SuperScout. <a href="%s#sharing">Free to share, not for sale</a>.</p>
<nav aria-label="Footer"><a href="%s#ranks">Ranks</a><a href="%s#badges">Merit badges</a><a href="%s#training">Training</a><a href="activities.html">Activities</a><a href="sheets/index.html">Sheets</a><a href="%s#counselors">For counselors</a><a href="%s#about">About</a></nav>
</div>
</footer>
<script>if(window.CSSMarginRule)document.documentElement.classList.add('margin-line')</script>
<script src="assets/app.js"></script>
%s</body>
</html>
''' % (b, b, b, b, b, b, js)


def src_links(lst):
    return '; '.join('<a href="%s">%s</a>' % (html.escape(x[1]), inline(x[0])) for x in lst)


def more(label, inner, mid=''):
    """Detail behind a tap. app.js opens it for printing, for links into it and for the "Show all the detail" button."""
    return '<details class="more"%s>\n<summary><span>%s</span></summary>\n<div class="more-body">\n%s\n</div>\n</details>' % (' id="more-%s"' % mid if mid else '', inline(label), inner)


def do_real(it, rank, plays, brief=False):
    """The "Do it for real" box: what the Scout physically does for this item."""
    first = 'The activit%s here %s practice, not a stand-in.' % (('y', 'is') if plays == 1 else ('ies', 'are')) if plays else 'Reading about it is only the start.'
    ask = 'Ask your leader who can test you and how they want to see it.' if rank else 'Ask your counselor how they want to see it. In person is best.'
    if brief:
        rule = inline(it['showrule']) or ('%s<a href="%s">You have to physically do this one yourself</a>. Ask your %s how they want to see it.'
                                          % ('The activity is practice. ' if plays else '', GTA, 'leader' if rank else 'counselor'))
        return ('<div class="do-real">\n<h3>Do it for real</h3>\n<p>%s</p>\n%s\n%s\n</div>'
                % (rule, body([x for x in it['show'] if x.startswith('!')], []), more('How to practice it', body([x for x in it['show'] if not x.startswith('!')], []))))
    if it['showrule']:
        return '<div class="do-real">\n<h3>Do it for real</h3>\n<p>%s</p>\n%s\n</div>' % (inline(it['showrule']), body(it['show'], []))
    return ('<div class="do-real">\n<h3>Do it for real</h3>\n<p>%s <a href="%s">Scouting America\'s rules</a> say you have to physically do this one yourself. %s</p>\n%s\n</div>'
            % (first, GTA, ask, body(it['show'], [])))


def guide(r, prev, nxt, num=None):
    rank, course = r['kind'] == 'rank', r['kind'] == 'course'
    used = []
    n = sum(len(s['items']) for s in r['sections'])
    signer = 'A leader has signed off' if rank else 'We have run lesson' if course else 'My counselor has signed off'
    word = 'lesson' if course else 'requirement'
    noun = 'rank' if rank else 'merit badge'
    top = body(r['top'], used)
    brief = any(it['more'] for s in r['sections'] for it in s['items'])
    secs = []
    for s in r['sections']:
        o = ['\n<h2 id="req-%s"><span class="reqno"><span class="sr-only">%s </span>%s</span> <span>%s</span></h2>\n<p class="short">%s</p>' % (s['id'], 'Part' if course else 'Requirement', s['id'], inline(s['head']), inline(s['short']))]
        for it in s['items']:
            k, before = it['key'], len(used)
            inner = body(it['body'], used)
            if it['more']:
                inner = '<h3 class="quick">The short version</h3>\n' + inner
            rest = body(it['morebody'], used)
            mark = '<span class="play-mark">%s</span>' % ('Activity' if len(used) - before == 1 else '%d activities' % (len(used) - before)) if len(used) > before else ''
            if it['show']:
                mark = '<span class="real-mark">Hands-on</span> ' + mark
            o.append('\n<details class="part" id="part-%s">\n<summary><span class="itemno">%s</span> <span class="part-head"><span class="part-title">%s</span> <span class="marks">%s<span class="done-mark">Done</span></span></span></summary>\n<div class="part-body">' % (k, k, inline(it['title']), mark))
            if it['todo']:
                o.append('<p class="todo">%s: %s</p>' % ('The aim' if course else 'What you need to do', inline(it['todo'])))
            o.append(inner)
            src = '<p class="src">Checked against: %s</p>' % src_links(it['src']) if it['src'] else ''
            if it['more']:
                o.append(more(it['more'], rest + '\n' + src, k))
            if it['show']:
                if course and not it['showrule']:
                    it['showrule'] = COURSE_RULE
                o.append(do_real(it, rank, len(used) - before, brief))
            if it['discuss']:
                o.append('<p class="discuss"><strong>%s</strong> %s</p>' % ('Ask the group' if course else 'Be ready to discuss', inline(it['discuss'])))
            if it['q']:
                o.append('<details class="check"><summary>Check yourself: %s</summary>\n%s</details>' % (inline(it['q']), '\n'.join('<p>%s</p>' % inline(a) for a in it['a'])))
            if src and not it['more']:
                o.append(more('Where this came from', src) if brief else src)
            o.append('<label class="markdone"><input type="checkbox" data-track="%s"> %s %s</label>\n</div>\n</details>' % (k, signer, k))
        secs.append('\n'.join(o))
    after = body(r['after'], used)
    r['used'], r['n'] = used, n

    h1 = r['title']
    if course:
        o = [head('%s Facilitator Guide | %s' % (r['title'], SITE),
                  'Original activities and discussion questions for every lesson of %s, for youth trainers and adult leaders in a Scouts BSA troop.' % r['title'],
                  'training-' + r['key'], 'training')]
    else:
        o = [head('%s %s Study Guide | %s' % (r['title'], 'Rank' if rank else 'Merit Badge', SITE),
                  'A plain-language study guide for the %s %s in Scouts BSA, with hands-on activities, self-checks and a progress tracker.' % (r['title'], noun),
                  ('rank-' if rank else '') + r['key'], 'ranks' if rank else 'badges')]
    o.append('<main id="main">\n<div class="guide-head">\n<div class="wrap">')
    o.append('<p class="crumbs"><a href="index.html">Home</a> <span aria-hidden="true">›</span> <a href="index.html#%s">%s</a> <span aria-hidden="true">›</span> %s</p>' % (('ranks', 'Ranks') if rank else ('training', 'Leader training') if course else ('badges', 'Merit badges')) .__add__((h1,)))
    o.append('<div class="guide-title">%s<h1>%s</h1></div>\n<p class="lead">%s</p>\n<p class="version">%s</p>\n<div class="meta">' % (
        emblem(r['key'], num), h1, inline(r['lead']), 'Follows the 2024 requirements (still current, checked Dec 23, 2026)' if rank else inline(r['version'])))
    if rank or course:
        for t in r['tags']:
            o.append('<span class="tag tag-plain">%s</span>' % inline(t))
    else:
        o.append('<span class="tag %s">%s</span>' % (('tag-eagle', 'Eagle-required') if r['eagle'] else ('tag-plain', 'Not Eagle-required')))
    o.append('<a class="btn btn-outline btn-small" href="%s">%s</a>\n</div>\n</div>\n</div>\n<div class="wrap guide-main">' % (r['official'], 'Official facilitator guide (PDF)' if course else 'Official requirements'))
    srcs, seen = [], set()
    for x in [i for s in r['sections'] for it in s['items'] for i in it['src']] + r['sources']:
        if x[1] not in seen:
            seen.add(x[1]); srcs.append(x)
    # contents: app.js keeps the bar's label on the requirement being read (phones) and marks it in the list
    o.append('<div class="layout">\n<nav class="toc" aria-label="On this page"><details open>\n<summary><span class="toc-now" data-toc-now>Jump to a %s</span><span class="toc-count" data-progress-text>0 of %d done</span></summary>\n<div class="toc-body">\n<h2>Jump to</h2>\n<ol>' % (word, n))
    for s in r['sections']:
        o.append('<li><a href="#req-%s"><b>%s</b> <span>%s</span></a></li>' % (s['id'], s['id'], inline(s['head'])))
    o.append('</ol>\n<ul>%s%s<li><a href="#tracker">Progress tracker</a></li></ul>' % ('<li><a href="#more">More help</a></li>' if after else '', '<li><a href="#sources">Sources</a></li>' if srcs else ''))
    bar = '<p class="progress-label">Your progress: <span data-progress-text>0 of %d done</span></p>\n<div class="bar" aria-hidden="true"><span data-progress-bar></span></div>' % n
    o.append('<div class="progress-box">\n%s\n</div>\n</div>\n</details></nav>\n<script>if(matchMedia("(max-width:979px)").matches)document.querySelector(".toc details").open=false</script>\n\n<div class="content">' % bar)
    who = ('Use the Scouts BSA Handbook or Scouting America\'s website for the exact wording, and work with your troop leaders, who sign off each requirement.' if rank
           else 'Always work from the official requirements and with a registered merit badge counselor.')
    extra = ' '.join(([RANK_NOTICE] if rank else []) + [inline(x) for x in r['notice']])
    if course:
        o.append('<p class="notice"><strong>This is a helper for the course, not the official syllabus.</strong> It sums up Scouting America\'s facilitator guide and adds activities for the Scouts. '
                 'Download the <a href="%s">official facilitator guide</a> and run the course with your Scoutmaster. %s</p>' % (r['official'], extra))
    else:
        o.append('<p class="notice"><strong>This is a study guide, not the official requirements.</strong> The requirements here are summarized. %s %s</p>' % (who, extra))
    for p in r['intro']:
        o.append('<p>%s</p>' % inline(p))
    if r['introlabel']:
        o.append(more(r['introlabel'], '\n'.join('<p>%s</p>' % inline(p) for p in r['intromore'])))
    if brief:
        o.append('<p class="more-all">Each requirement opens with a short version. Tap the bar under it for the rest. <button class="btn btn-outline btn-small" type="button" id="more-all" hidden>Show all the detail</button></p>')
    if used:
        o.append('<nav class="handson" aria-labelledby="handson-h">\n<h2 id="handson-h">Activities in this guide</h2>\n<p>Play these to learn the material. Your best stars save on this device.</p>\n%s\n</nav>' %
                 (more('See all %d activities' % len(used), '<ul>%s</ul>') if brief else '<ul>%s</ul>') % ''.join('<li><a href="#play-%s">%s</a></li>' % (g, html.escape(GAMES[g]['title'], quote=False)) for g in used))
    if top:
        o.append(top)
    o.extend(secs)
    if after:
        o.append('\n<h2 id="more">More help</h2>\n' + after)
    if srcs:
        o.append('\n<h2 id="sources">Sources</h2>\n<p class="short">The facts in this guide were checked against these pages on %s. If you find something wrong, tell your %s and go by the official source.</p>' % (r['checked'], 'Scoutmaster' if course else 'counselor or leader'))
        lst = ['<ul class="sources">']
        lst.append('<li><a href="%s">Scouting America: %s</a></li>' % (r['official'], 'official facilitator guide' if course else 'official requirements'))
        for x in srcs:
            lst.append('<li><a href="%s">%s</a>%s</li>' % (html.escape(x[1]), inline(x[0]), ': ' + inline(x[2]) if len(x) > 2 else ''))
        lst = '\n'.join(lst + ['</ul>'])
        o.append(more('See all %d sources' % (len(srcs) + 1), lst) if brief else lst)
    rec = 'your handbook and Scoutbook' if rank else 'Scoutbook and your blue card'
    if course:
        o.append('\n<h2 id="tracker">Lesson tracker</h2>\n<p class="short">Tick each lesson once your troop has run it. Checkmarks save on this device and browser only, and browsers can erase them. '
                 'Ask your Scoutmaster how your troop records who has finished the course.</p>')
    else:
        o.append('\n<h2 id="tracker">Progress tracker</h2>\n<p class="short">Tick each requirement once your %s signs it off. Checkmarks save on this device and browser only, and browsers can erase them, so %s stay the official record.</p>' % ('leader' if rank else 'counselor', rec))
    o.append(bar + '\n<div class="table-box" style="margin-top:16px"><table class="tracker">\n<thead><tr><th>%s</th><th>Topic</th><th>Done</th></tr></thead>\n<tbody>' % ('Part' if course else 'Req.'))
    for s in r['sections']:
        for it in s['items']:
            o.append('<tr><td>%s</td><td><a href="#part-%s">%s</a></td><td><label><input type="checkbox" data-track="%s" aria-label="%s done"></label></td></tr>' % (it['key'], it['key'], inline(it['title']), it['key'], it['key']))
    o.append('</tbody></table></div>\n<button class="btn btn-outline btn-small" type="button" id="reset-progress">Clear my checkmarks</button>')
    nav = []
    if prev: nav.append('<a class="btn btn-outline btn-small" href="%s">Previous: %s</a>' % (prev['file'], prev['title']))
    if nxt: nav.append('<a class="btn btn-small" href="%s">Next: %s</a>' % (nxt['file'], nxt['title']))
    nav.append('<a class="btn btn-outline btn-small" href="index.html#%s">All %s</a>' % (('ranks', 'ranks') if rank else ('training', 'leader training') if course else ('badges', 'merit badges')))
    o.append('<nav class="pager" aria-label="More guides">%s</nav>\n</div>\n</div>\n</div>\n</main>' % ''.join(nav))
    o.append(foot(scripts(used)))
    return '\n'.join(o)


def plural(n, w, ws=None):
    return '%d %s' % (n, w if n == 1 else ws or w + 's')


def card(r, num=None):
    rank = r['kind'] == 'rank' or r['kind'] == 'course'
    tags = '' if rank else '<div class="tags">%s%s</div>\n' % (
        ''.join('<span class="tag">%s</span>' % t for g, t in GROUPS if g in r['group'].split()), '<span class="tag tag-eagle">Eagle-required</span>' if r['eagle'] else '')
    facts = plural(r['n'], 'lesson') if r['kind'] == 'course' else plural(len(r['sections']), 'requirement')
    facts += (' · ' + plural(len(r['used']), 'activity', 'activities') if r['used'] else '')
    data = '' if rank else ' data-card data-name="%s" data-tags="%s"' % (r['title'], r['group'] + (' eagle' if r['eagle'] else ''))
    return '<article class="card"%s>\n<div class="card-top">%s<h3><a class="card-link" href="%s">%s</a></h3></div>\n%s<p>%s</p>\n<p class="facts">%s</p>\n</article>' % (
        data, emblem(r['key'], num), r['file'], r['title'], tags, inline(r['card'] or r['lead']), facts)


def planned(p):
    name, key, group = p
    tags = ''.join('<span class="tag">%s</span>' % t for g, t in GROUPS if g in group.split()) + ('<span class="tag tag-eagle">Eagle-required</span>' if 'eagle' in group.split() else '')
    return '<article class="card planned" data-card data-name="%s" data-tags="%s">\n<div class="card-top">%s<h3>%s</h3></div>\n<div class="tags">%s</div>\n<p>Guide planned</p>\n</article>' % (name, group, emblem(key), name, tags)


def finder(data, topic_list, times, extra='', placeholder='Search, like bowline or tent', topic_word='Pick a topic', spell=None):
    """The search box and filters that sit on top of an Activities page (assets/activities.js runs them), and their data.
    data: {activity id: {'t' title, 'k' kind, 'm' minutes, 'p' topics, 'w' words, 'o' words it uses a lot, 'g' [[page, guide]], 's' sections (optional)}}.
    extra: more filter rows to put first (the UK page adds its sections). spell: {typed word: word the guides use}."""
    def chips(attr, opts):
        return '\n'.join('<li><button class="chip" type="button" data-%s="%s" aria-pressed="%s">%s</button></li>' % (attr, k, 'false' if k else 'true', n) for k, n in opts)
    topics = [('', 'All topics')] + [t[:2] for t in topic_list]
    return '''<section class="section finder" id="find" hidden><div class="wrap">
<h2>What can I do today?</h2>
<form class="search" role="search">
<label class="sr-only" for="act-search">Search activities</label>
<input id="act-search" type="search" placeholder="%s" autocomplete="off">
<button class="btn" type="submit">Search</button>
</form>
%s<p class="find-label" id="find-time">How much time do you have?</p>
<ul class="chips" aria-labelledby="find-time">
%s
</ul>
<p class="find-label" id="find-topic">%s</p>
<ul class="chips topic-chips" aria-labelledby="find-topic">
%s
</ul>
<select class="topic-select" id="act-topic" aria-labelledby="find-topic">
%s
</select>
<p class="find-status"><strong id="act-count" role="status"></strong> <button class="btn btn-outline btn-small" type="button" id="act-clear" hidden>Clear filters</button></p>
<div id="act-results" hidden></div>
<p class="find-note">Times are estimates from how much there is to read and do in each activity.</p>
</div></section>
<script type="application/json" id="act-data">%s</script>''' % (placeholder, extra, chips('time', times), topic_word, chips('topic', topics), '\n'.join('<option value="%s">%s</option>' % x for x in topics),
                      json.dumps(dict({'activities': data, 'topics': {k: n + ' ' + more for k, n, more in topic_list}}, **({'spell': spell} if spell else {})), ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c'))


def activities(ranks, badges, training=()):
    """activities.html: the finder (assets/activities.js runs it), then every activity by guide."""
    data = {}
    for r in list(ranks) + list(badges) + list(training):
        for g in r['used']:
            data.setdefault(g, {'t': GAMES[g]['title'], 'k': GAMES[g]['kind'], 'm': INFO[g]['min'], 'p': INFO[g]['topics'], 'w': INFO[g]['words'], 'o': INFO[g]['often'], 'g': []})['g'].append([r['file'], r['title']])
    total = len(data)

    o = [head('Activities | ' + SITE, 'Find a hands-on activity by topic or by how much time you have: simulations, sorting games, puzzles and labs for Scouts.', '', 'activities').replace('</head>', '<link rel="stylesheet" href="assets/activities.css">\n</head>')]
    o.append('<main id="main" data-activities>\n<div class="guide-head"><div class="wrap">\n<p class="crumbs"><a href="index.html">Home</a> <span aria-hidden="true">›</span> Activities</p>')
    o.append('<div class="guide-title">%s<h1>Activities</h1></div>\n<p class="lead">Simulations, puzzles, labs and games from every guide. Each one is worth up to three stars, saved on this device only.</p>\n<p class="meta"><span class="tag">%d activities</span> <span class="tag tag-eagle" data-star-total>0 of %d stars</span></p>\n</div></div>' % (emblem('activities'), total, total * 3))
    o.append(finder(data, TOPICS, TIMES))
    for hd, gid, lst in (('Ranks', 'ranks', ranks), ('Merit badges', 'badges', badges), ('Leader training', 'training', training)):
        o.append('<section id="%s" class="section by-guide%s"><div class="wrap">\n<h2>%s</h2>\n<div class="act-groups">' % (gid, ' band' if gid in ('ranks', 'training') else '', hd))
        for i, r in enumerate(lst):
            if r['used']:
                o.append('<div class="act"><div class="card-top">%s<h3><a href="%s">%s</a></h3></div>\n<ul>%s</ul></div>' % (
                    emblem(r['key'], i + 1 if gid == 'ranks' else None), r['file'], r['title'],
                    ''.join('<li><a href="%s#play-%s">%s</a><span class="act-kind">About %d min · %s</span><span class="act-stars" data-stars="%s"></span></li>' % (r['file'], g, html.escape(GAMES[g]['title'], quote=False), INFO[g]['min'], GAMES[g]['kind'], g) for g in r['used'])))
        o.append('</div></div></section>')
    o.append('</main>' + foot('<script src="assets/play/play.js"></script>\n<script src="assets/activities.js"></script>\n'))
    return '\n'.join(o)


def main():
    def load(d):
        return [parse(os.path.join(TOOLS, d, f)) for f in sorted(os.listdir(os.path.join(TOOLS, d))) if f.endswith('.txt')]
    ranks, badges, training = load('ranks'), sorted(load('badges'), key=lambda r: r['title']), load('training')
    for r in ranks: r['file'] = 'rank-%s.html' % r['key']
    for r in badges: r['file'] = r['key'] + '.html'
    for r in training: r['file'] = 'training-%s.html' % r['key']
    for lst in (ranks, badges, training):
        for i, r in enumerate(lst):
            page = guide(r, lst[i - 1] if i else None, lst[i + 1] if i + 1 < len(lst) else None, i + 1 if lst is ranks else None)
            open(os.path.join(ROOT, r['file']), 'w', encoding='utf-8').write(stamp(inline_figs(page)))
            print('%-34s %3d items %3d activities %3d sources' % (r['file'], r['n'], len(r['used']), len({x[1] for s in r['sections'] for it in s['items'] for x in it['src']} | {x[1] for x in r['sources']})))
    allb = sorted([(r['title'], card(r)) for r in badges] + [(p[0], planned(p)) for p in PLANNED])
    total = len({g for r in ranks + badges + training for g in r['used']})
    t = open(os.path.join(TOOLS, 'index.html'), encoding='utf-8').read()
    chips = '\n'.join('<li><button class="chip" type="button" data-filter="%s" aria-pressed="%s">%s</button></li>' % (g, 'true' if g == 'all' else 'false', n)
                      for g, n in [('all', 'All'), ('eagle', 'Eagle-required')] + GROUPS)
    for k, v in {'HEAD': head('Super Scout Study Guides', 'Independent, plain-language study guides for Scouts BSA ranks and merit badges, with hands-on activities for Scouts.', home=True),
                 'FOOT': foot(home=True), 'RANKS': '\n'.join(card(r, i + 1) for i, r in enumerate(ranks)), 'BADGES': '\n'.join(c for _, c in allb), 'TRAINING': '\n'.join(card(r) for r in training), 'CHIPS': chips, 'NACT': str(total), 'NGUIDES': str(len(badges))}.items():
        t = t.replace('{{%s}}' % k, v)
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(stamp(t))
    open(os.path.join(ROOT, 'activities.html'), 'w', encoding='utf-8').write(stamp(activities(ranks, badges, training)))
    unused = set(GAMES) - {g for r in ranks + badges + training for g in r['used']}
    if unused: print('NOT PLACED:', ', '.join(sorted(unused)))
    print('total activities', total)
    sys.stdout.flush()
    subprocess.run([sys.executable, os.path.join(TOOLS, 'sheets.py')], check=True)  # sheets last, so their links to guides match


if __name__ == '__main__':
    main()
