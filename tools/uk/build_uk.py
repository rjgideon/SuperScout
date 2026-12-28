#!/usr/bin/env python3
"""Build the UK Scouts section (uk/*.html) of the Super Scout site.

Run from the repository folder:  python3 tools/uk/build_uk.py   (after tools/build.py, or on its own)

Sources
  tools/uk/badges/*.txt   one file per UK activity or staged badge guide, same markup as tools/build.py (see the top of that file)
  tools/uk/index.html     the UK home page template
  tools/uk/topics.txt     topics for the UK Activities page: one line per guide, plus any activity that needs more
  assets/play/uk/*.js     the UK activities. Same engine (assets/play/play.js). Start a file with "// needs: think.js" etc. to load helpers
                          from assets/play/. Every activity id starts "uk-".

The pages reuse the US builder's page parts with British wording: Activity badges, leaders check badges (no counsellors),
999 instead of 911 ("!911" lines print "Call 999"), and links to scouts.org.uk. Pages live in uk/, one folder down,
so asset links are rewritten to ../assets/. Progress saves under the guide key "uk-<key>", apart from the US guides.

UK markup extras, all optional, in a badge file:
  @group outdoors|skills|world|stem|creative|active   words for the home page filters
  @staged 3-4         for a staged badge: the stages the guide covers
  @icon <path .../>   the badge's 24 x 24 line icon (SVG elements, stroke only, drawn by us, never the official badge art)
"""
import html, os, re, sys

TOOLS_UK = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(TOOLS_UK))
import build as B  # noqa: E402  (loads the US activities too; harmless)

ROOT = B.ROOT
UKPLAY = os.path.join(ROOT, 'assets', 'play', 'uk')
SITE = 'Super Scout UK'
B.GROUPS = [('outdoors', 'Outdoors'), ('skills', 'Skills'), ('active', 'Active'), ('world', 'Community and world'), ('stem', 'Science and tech'), ('creative', 'Creative')]
UKHOME = 'https://www.scouts.org.uk/scouts/activity-badges/'
EXTRA = {}  # key -> {'staged': '3-4', 'uksection': 'cubs', 'grownup': [...]}
# The UK sections, youngest first: key, name, ages, page, one member, the group they meet in, official badge list
SECTIONS = [
    ('squirrels', 'Squirrels', '4 to 6', 'squirrels.html', 'Squirrel', 'Drey', 'https://www.scouts.org.uk/squirrels/activity-badges/'),
    ('beavers', 'Beavers', '6 to 8', 'beavers.html', 'Beaver', 'Colony', 'https://www.scouts.org.uk/beavers/activity-badges/'),
    ('cubs', 'Cubs', '8 to 10\u00bd', 'cubs.html', 'Cub', 'Pack', 'https://www.scouts.org.uk/cubs/activity-badges/'),
    ('scouts', 'Scouts', '10\u00bd to 14', 'index.html#badges', 'Scout', 'Troop', UKHOME),
    ('explorers', 'Explorers', '14 to 18', 'explorers.html', 'Explorer', 'Unit', 'https://www.scouts.org.uk/explorers/activity-badges/'),
]
SEC = {x[0]: x for x in SECTIONS}
YOUNG = ('squirrels', 'beavers', 'cubs')

# ---------- UK activities ----------
pat = re.compile(r"""SS\.add\(["']([^"']+)["'],\s*SS\.(\w+)\(\{\s*title:\s*(?:'((?:[^'\\]|\\.)*)'|"([^"]*)")(?:,\s*kind:\s*["']([^"']*)["'])?""")
for f in sorted(os.listdir(UKPLAY)):
    if not f.endswith('.js'):
        continue
    src = open(os.path.join(UKPLAY, f), encoding='utf-8').read()
    m = re.match(r'// needs: (.+)', src)
    B.NEEDS['uk/' + f] = m.group(1).split() if m else []
    found = pat.findall(src)
    if len(found) != len(re.findall(r"SS\.add\([\"']", src)):
        sys.exit('uk/%s: every activity must start SS.add(\'id\', SS.kind({ title: \'...\'' % f)
    for gid, kind, t1, t2, custom in found:
        if gid in B.GAMES:
            sys.exit('activity id used twice: ' + gid)
        if not gid.startswith('uk-'):
            sys.exit('UK activity ids start with uk-: ' + gid)
        B.GAMES[gid] = {'title': re.sub(r'\\u([0-9a-fA-F]{4})', lambda m: chr(int(m.group(1), 16)), (t1 or t2).replace("\\'", "'")), 'kind': custom or B.KINDS.get(kind, 'Try it'), 'file': 'uk/' + f}

# ---------- emblem icons (24 x 24 line drawings, our own) ----------
B.ICON.update({
 'uk': '<path d="M5 21V3.5M5 4.5c5-2.5 8 2.5 14 0v9c-6 2.5-9-2.5-14 0"/>',
 'explorers': '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
})
DEFAULT_ICON = '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5l1.4 2.9 3.1.4-2.3 2.2.6 3.1L12 14.6l-2.8 1.5.6-3.1-2.3-2.2 3.1-.4z"/>'


def emblem(key, num=None):
    return '<span class="emblem" aria-hidden="true"><svg viewBox="0 0 24 24">%s</svg></span>' % B.ICON.get(key, DEFAULT_ICON)


B.emblem = emblem


def head(title, desc, guide='', here='', home=False):
    b = '' if home else 'index.html'
    nav = [('badges', b + '#badges', 'Activity badges'), ('activities', 'activities.html', 'Activities'),
           ('leaders', b + '#leaders', 'For leaders'), ('about', b + '#about', 'About'), ('us', '../index.html', 'US guides')]
    links = '\n'.join('<a href="%s"%s>%s</a>' % (u, ' aria-current="true"' if k == here else '', t) for k, u, t in nav)
    return '''<!doctype html>
<html lang="en-GB">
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
<link rel="stylesheet" href="assets/young.css">
</head>
<body%s>
<a class="skip" href="#main">Skip to content</a>
<div class="draft-banner" role="note"><strong>Draft:</strong> this UK section is new and still being written and checked. Always check the badge against the official page on scouts.org.uk and with your Scout leader.</div>
<header class="site-header">
<div class="wrap">
<a class="brand" href="index.html">
%s
Super Scout Study Guides <span class="uk-mark">UK</span></a>
<nav class="site-nav" aria-label="Main">
%s
</nav>
</div>
</header>
''' % (html.escape(title, quote=False), html.escape(desc), ' data-guide="uk-%s"' % guide if guide else '', B.LOGO, links)


def foot(js='', home=False):
    b = '' if home else 'index.html'
    return '''
<footer class="site-footer">
<div class="wrap">
<p>Unofficial study guides, written independently. Not affiliated with, or endorsed by, The Scout Association (Scouts UK) or Scouting America. Always use the official badge requirements on scouts.org.uk and follow your Scout leaders.<br>Super Scout Study Guides, rjgideon.github.io/SuperScout. <a href="%s#sharing">Free to share, not for sale</a>.</p>
<nav aria-label="Footer"><a href="%s#badges">Activity badges</a><a href="activities.html">Activities</a><a href="%s#leaders">For leaders</a><a href="%s#about">About</a><a href="../index.html">US guides</a></nav>
</div>
</footer>
<script>if(window.CSSMarginRule)document.documentElement.classList.add('margin-line')</script>
<script src="assets/app.js"></script>
%s</body>
</html>
''' % (b, b, b, b, js)


def do_real(it, rank, plays, brief=False):
    first = ('The activit%s here %s practice, not a stand-in. ' % (('y', 'is') if plays == 1 else ('ies', 'are')) if plays else 'Reading about it is only the start. ')
    rule = inline_or(it['showrule']) or (first + 'To earn the badge you do this one for real, and a leader checks it. Ask your leader how and when they want to see it.')
    if brief:
        return ('<div class="do-real">\n<h3>Do it for real</h3>\n<p>%s</p>\n%s\n%s\n</div>'
                % (rule, B.body([x for x in it['show'] if x.startswith('!')], []), B.more('How to practise it', B.body([x for x in it['show'] if not x.startswith('!')], []))))
    return '<div class="do-real">\n<h3>Do it for real</h3>\n<p>%s</p>\n%s\n</div>' % (rule, B.body(it['show'], []))


def inline_or(s):
    return B.inline(s) if s else ''


B.head, B.foot, B.do_real, B.SITE = head, foot, do_real, SITE

# Phrases the US guide() writes, and the UK wording. Each one must be found where expected.
SWAP = [
    (' Merit Badge Study Guide | ', ' Activity Badge Study Guide | '),
    ('merit badge in Scouts BSA', 'activity badge for Scouts (ages 10½ to 14) in the UK'),
    ('<a href="index.html#badges">Merit badges</a>', '<a href="index.html#badges">Activity badges</a>'),
    ('<span class="tag tag-plain">Not Eagle-required</span>', ''),
    ('Always work from the official requirements and with a registered merit badge counselor.',
     'Always work from the official badge page on scouts.org.uk, and with your Scout leaders, who decide when you\'ve done each part.'),
    ('My counselor has signed off', 'A leader has checked'),
    ('Scouting America: official requirements', 'The Scout Association: official badge page'),
    ('tell your counselor or leader and go by the official source', 'tell your leader and go by the official source'),
    ('once your counselor signs it off', 'once your leader has checked it'),
    ('so Scoutbook and your blue card stay the official record', 'so your leader\'s records stay the official record'),
    ('All merit badges', 'All activity badges'),
    ('The requirements here are summarized.', 'The requirements here are summarised in our own words.'),  # UK pages keep their wording; the US one dropped it Dec 28, 2026
    ('Checkmarks save on this device', 'Ticks save on this device'),
    ('Clear my checkmarks', 'Clear my ticks'),
]
LOOSE = [('<strong>Call 911</strong>', '<strong>Call 999</strong>'), ('Your best stars save on this device.', 'Your best stars save on this device.')]


def localise(page, path):
    for a, b in SWAP:
        if a in page:
            page = page.replace(a, b)
    for a, b in LOOSE:
        page = page.replace(a, b)
    # words people read or hear: text, plus alt, title, aria-label and meta content. Not figure coordinates, which can contain 911
    words = re.sub(r'<[^>]+>', ' ', page) + ' '.join(re.findall(r'(?:alt|title|aria-label|content)="([^"]*)"', page))
    for bad in ('Scouts BSA', 'counselor', 'Scoutbook', 'blue card', '911', 'Eagle'):
        if bad in words:
            sys.exit('%s still says %r' % (path, bad))
    return page


def relink(page):
    """Pages sit in uk/: shared assets live one folder up."""
    page = B.stamp(page)
    return re.sub(r'(href|src)="assets/', r'\1="../assets/', page)


def guide(r, prev, nxt):
    page = B.guide(r, prev, nxt)
    ex = EXTRA.get(r['key'], {})
    sec = SEC[ex.get('uksection', 'scouts')]
    if sec[0] in YOUNG:
        page = page.replace(' Merit Badge Study Guide | ', ' %s %s Study Guide | ' % (sec[1], 'Award' if ex.get('award') else 'Badge'), 1)
        page = page.replace('merit badge in Scouts BSA', 'activity badge for %s (ages %s) in the UK' % (sec[1], sec[2]), 1)
        page = page.replace('<a href="index.html#badges">Merit badges</a>', '<a href="%s">%s</a>' % (sec[3], sec[1]), 1)
        page = page.replace('<a class="btn btn-outline btn-small" href="index.html#badges">All merit badges</a>', '<a class="btn btn-outline btn-small" href="%s">All %s badges</a>' % (sec[3], sec[1]), 1)
        page = page.replace('<body data-guide=', '<body class="young" data-guide=', 1)
        box = '<div class="grownup"><h2>For the grown-up helping</h2>\n%s</div>' % '\n'.join('<p>%s</p>' % B.inline(x) for x in ex['grownup'])
        i = page.index('<p class="notice">')
        j = page.index('</p>', i) + 4
        page = page[:j] + '\n' + box + page[j:]
        page = page.replace('Always work from the official badge page on scouts.org.uk, and with your Scout leaders, who decide when you\'ve done each part.',
                            'Always work from the official badge page on scouts.org.uk, and with the %s leaders, who decide when each part is done.' % sec[1])
    if sec[0] == 'explorers':
        page = page.replace(' Merit Badge Study Guide | ', ' Explorers %s Study Guide | ' % ('Award' if ex.get('award') else 'Badge'), 1)
        if ex.get('staged'):
            page = page.replace('merit badge in Scouts BSA', 'staged badge in the UK, at the level most Explorers work on', 1)
            page = page.replace(' Explorers Badge Study Guide | ', ' Staged Badge Study Guide | ', 1)
        elif not ex.get('award'):
            page = page.replace('merit badge in Scouts BSA', 'activity badge for Explorers (ages 14 to 18) in the UK', 1)
        page = page.replace('<a href="index.html#badges">Merit badges</a>', '<a href="explorers.html">Explorers</a>', 1)
        page = page.replace('<a class="btn btn-outline btn-small" href="index.html#badges">All merit badges</a>', '<a class="btn btn-outline btn-small" href="explorers.html">All Explorers guides</a>', 1)
    if ex.get('staged'):
        page = page.replace(' Merit Badge Study Guide | ', ' Staged Badge Study Guide | ', 1)
    if ex.get('young') and sec[0] not in YOUNG:
        page = page.replace('merit badge in Scouts BSA', 'staged badge in the UK, for any section, starting with Squirrels, Beavers and Cubs', 1)
        page = page.replace('<body data-guide=', '<body class="young" data-guide=', 1)
        box = '<div class="grownup"><h2>For the grown-up helping</h2>\n%s</div>' % '\n'.join('<p>%s</p>' % B.inline(x) for x in ex['grownup'])
        i = page.index('<p class="notice">')
        j = page.index('</p>', i) + 4
        page = page[:j] + '\n' + box + page[j:]
    if ex.get('award'):
        page = page.replace(' Merit Badge Study Guide | ', ' Award Study Guide | ', 1)
        page = page.replace('merit badge in Scouts BSA', 'award for %s (ages %s) in the UK' % (sec[1], sec[2]), 1)
    if ex.get('staged'):
        page = page.replace('<a class="btn btn-outline btn-small" href="%s">Official requirements</a>' % r['official'],
                            '<span class="tag tag-eagle">Staged badge: %s %s</span>\n<a class="btn btn-outline btn-small" href="%s">Official badge page</a>' % ('stage' if ex['staged'].isdigit() else 'stages', ex['staged'], r['official']))
    else:
        page = page.replace('<a class="btn btn-outline btn-small" href="%s">Official requirements</a>' % r['official'],
                            '<span class="tag tag-plain">%s %s</span>\n<a class="btn btn-outline btn-small" href="%s">Official %s page</a>' % (sec[1], {'challenge': 'challenge award', 'top': 'top award', 'other': 'award'}.get(ex.get('award'), 'activity badge'), r['official'], 'award' if ex.get('award') else 'badge'))
    return page


def parse(path):
    """The US parser, plus @staged."""
    keep, extra = [], {}
    for ln in open(path, encoding='utf-8'):
        if ln.startswith('@staged '):
            extra['staged'] = ln.split(' ', 1)[1].strip()
        elif ln.startswith('@icon '):
            extra['icon'] = ln.split(' ', 1)[1].strip()
        elif ln.startswith('@uksection '):
            extra['uksection'] = ln.split(' ', 1)[1].strip()
            if extra['uksection'] not in SEC:
                sys.exit('%s: @uksection must be one of %s' % (path, ', '.join(SEC)))
        elif ln.strip() == '@young':
            extra['young'] = True
        elif ln.startswith('@award '):
            extra['award'] = ln.split(' ', 1)[1].strip()
            if extra['award'] not in ('challenge', 'top', 'other'):
                sys.exit('%s: @award is challenge, top or other' % path)
        elif ln.startswith('@grownup '):
            extra.setdefault('grownup', []).append(ln.split(' ', 1)[1].strip())
        else:
            keep.append(ln)
    tmp = path + '.tmp'
    open(tmp, 'w', encoding='utf-8').write(''.join(keep))
    try:
        r = B.parse(tmp)
    finally:
        os.remove(tmp)
    extra.setdefault('uksection', 'scouts')
    sec = extra['uksection']
    if (sec in YOUNG or sec == 'explorers') and not r['key'].startswith(sec + '-'):
        sys.exit('%s: a %s guide key starts "%s-"' % (path, sec, sec))
    if (sec in YOUNG or extra.get('young')) and not extra.get('grownup'):
        sys.exit('%s: a %s guide needs at least one @grownup line' % (path, sec))
    r['sec'] = sec
    EXTRA[r['key']] = extra
    if extra.get('icon'):
        B.ICON[r['key']] = extra['icon']
    return r


# The Activities page filters. Nearly every UK activity is a quick one (about 2 minutes in December 2026), so the time
# chips split the quick ones from the longer ones instead of using the US page's wider steps.
TIMES = [('', 'Any time'), ('2-2', 'About 2 min'), ('3-99', '3 min or more')]
# American spellings a visitor might type, and the British ones the UK guides use. The search swaps them before it looks.
SPELL = {'color': 'colour', 'colors': 'colours', 'favorite': 'favourite', 'center': 'centre', 'meter': 'metre', 'meters': 'metres',
         'kilometer': 'kilometre', 'kilometers': 'kilometres', 'liter': 'litre', 'liters': 'litres', 'theater': 'theatre', 'gray': 'grey',
         'organize': 'organise', 'practice': 'practise', 'defense': 'defence', 'tire': 'tyre', 'tires': 'tyres', 'mom': 'mum',
         'neighbor': 'neighbour', 'neighbors': 'neighbours', 'flashlight': 'torch', 'cellphone': 'phone',
         'pocketknife': 'knife', 'penknife': 'knife', 'jello': 'jelly', 'trash': 'rubbish', 'garbage': 'rubbish', 'airplane': 'aeroplane',
         'harbor': 'harbour', 'program': 'programme', 'math': 'maths', 'ax': 'axe', 'labor': 'labour', 'honor': 'honour', 'humor': 'humour',
         'behavior': 'behaviour', 'traveling': 'travelling', 'catalog': 'catalogue', 'mold': 'mould', 'plow': 'plough', 'cozy': 'cosy'}


def sections_of(r):
    """The sections an activity in this guide is for. Stage 1 and 2 guides of staged badges are for every section."""
    return [x[0] for x in SECTIONS] if EXTRA[r['key']].get('young') else [r['sec']]


def guide_label(r):
    """The guide's name in a search result. Young sections share badge names with Scouts (Chef, Artist), so they say whose."""
    return '%s (%s)' % (r['title'], SEC[r['sec']][1]) if r['sec'] in YOUNG or (r['sec'] == 'explorers' and not EXTRA[r['key']].get('award')) else r['title']


def activities(badges, topics, info):
    o = [head('Activities | ' + SITE, 'Find a hands-on activity for UK Scouts badges by section, topic or time, from Squirrels to Explorers: sorting games, stories, quizzes and rehearsals.', '', 'activities').replace('</head>', '<link rel="stylesheet" href="assets/activities.css">\n</head>')]
    data = {}
    for r in badges:
        for g in r['used']:
            a = data.setdefault(g, {'t': B.GAMES[g]['title'], 'k': B.GAMES[g]['kind'], 'm': info[g]['min'], 'p': info[g]['topics'], 'w': info[g]['words'], 'o': info[g]['often'], 'g': [], 's': []})
            if [r['file'], guide_label(r)] not in a['g']:
                a['g'].append([r['file'], guide_label(r)])
            a['s'] += [x for x in sections_of(r) if x not in a['s']]
    total = len(data)
    o.append('<main id="main" data-activities>\n<div class="guide-head"><div class="wrap">\n<p class="crumbs"><a href="index.html">Home</a> <span aria-hidden="true">›</span> Activities</p>')
    o.append('<div class="guide-title">%s<h1>Activities</h1></div>\n<p class="lead">Games, stories and rehearsals from every UK guide. Each one is worth up to three stars, saved on this device only.</p>\n<p class="meta"><span class="tag">%d activities</span> <span class="tag tag-eagle" data-star-total>0 of %d stars</span></p>\n</div></div>' % (emblem('activities'), total, total * 3))
    secs = '<p class="find-label" id="find-section">Which section?</p>\n<ul class="chips" aria-labelledby="find-section">\n%s\n</ul>\n' % '\n'.join(
        '<li><button class="chip" type="button" data-section="%s" aria-pressed="%s">%s</button></li>' % (k, 'false' if k else 'true', n) for k, n in [('', 'All sections')] + [(x[0], x[1]) for x in SECTIONS])
    o.append(B.finder(data, topics, TIMES, extra=secs, placeholder='Search, like reef knot or compass', spell=SPELL))
    for sec in SECTIONS:
        lst = [r for r in badges if r['sec'] == sec[0] and r['used']]
        if not lst:
            continue
        o.append('<section class="section by-guide" id="act-%s"><div class="wrap">\n<h2>%s <span class="ages">ages %s</span></h2>\n<div class="act-groups">' % (sec[0], sec[1], sec[2]))
        for r in lst:
            o.append('<div class="act"><div class="card-top">%s<h3><a href="%s">%s</a></h3></div>\n<ul>%s</ul></div>' % (
                emblem(r['key']), r['file'], r['title'],
                ''.join('<li><a href="%s#play-%s">%s</a><span class="act-kind">About %d min · %s</span><span class="act-stars" data-stars="%s"></span></li>' % (r['file'], g, html.escape(B.GAMES[g]['title'], quote=False), info[g]['min'], B.GAMES[g]['kind'], g) for g in r['used'])))
        o.append('</div></div></section>')
    o.append('</main>' + foot('<script src="assets/play/play.js"></script>\n<script src="assets/activities.js"></script>\n'))
    return '\n'.join(o)


def card(r):
    c = B.card(r)
    if r['sec'] == 'explorers' and not EXTRA[r['key']].get('award') and not EXTRA[r['key']].get('staged') and any(len(s['items']) == 5 for s in r['sections']):
        must = len(r['sections']) > 1
        c = re.sub(r'<p class="facts">\d+ requirements?', '<p class="facts">%s 3 of 5' % ('A must-do, then choose' if must else 'Choose'), c, count=1)
    elif r['sec'] == 'explorers':
        n = sum(len(s['items']) for s in r['sections'])
        c = re.sub(r'<p class="facts">\d+ requirements?', '<p class="facts">%d part%s' % (n, '' if n == 1 else 's'), c, count=1)
    aw = EXTRA[r['key']].get('award')
    if aw:
        c = c.replace('<div class="tags">', '<div class="tags"><span class="tag tag-eagle">%s</span>' % {'top': 'Top award', 'other': 'Award'}.get(aw, 'Challenge award'), 1)
    st = EXTRA[r['key']].get('staged')
    if st:
        c = c.replace('<div class="tags">', '<div class="tags"><span class="tag tag-eagle">Staged %s</span>' % st, 1)
    return c


SECTION_TEXT = {
    'squirrels': ('Squirrels are the youngest section, for children aged 4 to 6, meeting in a Drey. Every Squirrels badge is about trying, sharing and talking about it, not getting it right.',
                  'Read each part together. The words for your Squirrel are short and big, and the games are picture first with large buttons. Let them tap and choose, and talk about why. Nothing here replaces doing it for real with the Drey.'),
    'beavers': ('Beavers are for young people aged 6 to 8, meeting in a Colony. Badges are about having a go at new things, and telling a leader about what they did.',
                'Most Beavers are still learning to read, so share the page with them. The games use pictures and big buttons, and each part has a "Do it for real" box saying what to actually do.'),
    'cubs': ('Cubs are for young people aged 8 to 10\u00bd, meeting in a Pack. Badges ask Cubs to find out, try, make and show.',
             'Many Cubs can read the guides on their own, but they go further with an adult to talk it through. Every hands-on part has a "Do it for real" box, and leaders decide when each part is done.'),
    'explorers': ('Explorers are for young people aged 14 to 18, meeting in an Explorer Unit. Explorers choose and lead much of what they do: activity badges, challenge awards they plan themselves, and the top awards that can take them to the King\'s Scout Award.',
                  'Explorers run these guides themselves. In the Explorer programme that started in September 2026, activity badges and challenge awards are built around six Experience Principles, and Explorers pick their own activities, so each guide explains the choices and gives ideas rather than one right answer. Leaders and mentors still check each part.'),
}


def section_page(sec, badges, staged):
    key, name, ages, page, one, group, official = sec
    allmine = [r for r in badges if r['sec'] == key]
    mine = [r for r in allmine if not EXTRA[r['key']].get('award') and not EXTRA[r['key']].get('staged')]
    awards = [r for r in allmine if EXTRA[r['key']].get('award')]
    kid, adult = SECTION_TEXT[key]
    young = key in YOUNG
    o = [head('%s badges (ages %s) | %s' % (name, ages, SITE), ('Unofficial, plain-language study guides for UK %s badges, ages %s, with picture games.' % (name, ages)) if young else ('Unofficial, plain-language study guides for UK %s badges and awards, ages %s, with hands-on activities.' % (name, ages)), '', 'badges')]
    if young:
        o[0] = o[0].replace('<body>', '<body class="young">', 1)
    o.append('<main id="main">\n<div class="guide-head"><div class="wrap">\n<p class="crumbs"><a href="index.html">Home</a> <span aria-hidden="true">›</span> %s</p>' % name)
    o.append('<div class="guide-title">%s<h1>%s <span class="ages">ages %s</span></h1></div>\n<p class="lead">%s</p>\n<p class="meta"><span class="tag">%d guides</span> <a class="btn btn-outline btn-small" href="%s">Official %s badges</a></p>\n</div></div>' % (
        emblem(key), name, ages, html.escape(kid, quote=False), len(allmine) if key == 'explorers' else len(mine), official, name))
    o.append('<section class="section"><div class="wrap">\n<div class="grownup"><h2>%s</h2>\n<p>%s</p>\n<p>The badges, their names and their requirements belong to The Scout Association. Each guide links to its official badge page, so always check there and with the %s leaders.</p></div>' % ('For the grown-up helping' if young else 'How these guides work', html.escape(adult, quote=False), name if young else one))
    o.append('<h2 id="badges">%s activity badges</h2>' % name)
    if mine:
        o.append('<div class="grid">\n%s\n</div>' % '\n'.join(card(r) for r in mine))
    else:
        o.append('<p>Guides for %s are on the way.</p>' % name)
    if awards and key == 'explorers':
        ch = sorted([r for r in awards if EXTRA[r['key']]['award'] == 'challenge'], key=lambda r: r['title'])
        top = [r for r in awards if EXTRA[r['key']]['award'] == 'top']
        order = {'explorers-platinum': 0, 'explorers-diamond': 1, 'explorers-kings-scout': 2, 'explorers-explorer-belt': 3, 'explorers-young-leader': 4}
        top.sort(key=lambda r: (order.get(r['key'], 9), r['title']))
        if ch:
            o.append('<h2 id="awards">Explorers challenge awards</h2>\n<p class="sub">Six projects an Explorer chooses, plans and leads over up to six months. A finished challenge award can count towards the International, Community and Values (ICV) part of the top awards.</p>\n<div class="grid">\n%s\n</div>' % '\n'.join(card(r) for r in ch))
        other = sorted([r for r in awards if EXTRA[r['key']]['award'] == 'other'], key=lambda r: r['title'])
        if top:
            o.append('<h2 id="top">Top awards</h2>\n<p class="sub">The Chief Scout\'s Platinum and Diamond Awards, then the King\'s Scout Award. Each one links with a Duke of Edinburgh\'s Award level, so many Explorers work on both together.</p>\n<div class="grid">\n%s\n</div>' % '\n'.join(card(r) for r in top))
        if other:
            o.append('<h2 id="other">More Explorer awards</h2>\n<p class="sub">Awards for joining, belonging, shaping your Unit and moving on to Scout Network.</p>\n<div class="grid">\n%s\n</div>' % '\n'.join(card(r) for r in other))
        awards = []
    if awards:
        o.append('<h2 id="awards">%s awards</h2>\n<p class="sub">Challenge awards come from the things a %s does over time with the %s. Earning them, plus some activity badges, leads to the top award.</p>\n<div class="grid">\n%s\n</div>' % (name, one, group, '\n'.join(card(r) for r in sorted(awards, key=lambda r: (EXTRA[r['key']]['award'] != 'top', r['title'])))))
    if staged and key == 'explorers':
        o.append('<h2 id="staged">Staged badges</h2>\n<p class="sub">Staged badges run across every section, and Explorers count towards them too. Most Explorers work on the later stages, so those come first. Each later-stage guide links back to the earlier stages it builds on.</p>\n<ul class="staged-list">%s</ul>' % (
            ''.join('<li><a href="%s">%s</a> <span class="tag tag-eagle">%s %s</span></li>' % (r['file'], r['title'], 'stage' if EXTRA[r['key']]['staged'].isdigit() else 'stages', EXTRA[r['key']]['staged']) for r in sorted([r for r in staged if not EXTRA[r['key']].get('young')], key=lambda r: (r['sec'] != 'explorers', r['title'])))))
    elif staged:
        o.append('<h2 id="staged">Staged badges</h2>\n<p class="sub">Staged badges run across every section, so a %s can earn the same badge as a Scout, starting at stage 1. These guides are written for older Scouts, so read them with your %s. Pick the stage that fits, not the section.</p>\n<ul class="staged-list">%s</ul>' % (
            one, one, ''.join('<li><a href="%s">%s</a> <span class="tag tag-eagle">%s %s</span></li>' % (r['file'], r['title'], 'stage' if EXTRA[r['key']]['staged'].isdigit() else 'stages', EXTRA[r['key']]['staged']) for r in staged if r['sec'] != 'explorers')))
    o.append('</div></section>\n</main>')
    o.append(foot())
    return '\n'.join(o)


def sections_block(badges):
    out = []
    for sec in SECTIONS:
        n = len([r for r in badges if r['sec'] == sec[0]])
        n = len([r for r in badges if r['sec'] == sec[0] and not EXTRA[r['key']].get('award')])
        if not n:
            n = len([r for r in badges if r['sec'] == sec[0]])
        out.append('<a class="sec-card sec-%s" href="%s"><span class="sec-name">%s</span><span class="sec-ages">ages %s</span><span class="sec-n">%s</span></a>' % (
            sec[0], sec[3], sec[1], sec[2], '%d guides' % n if n else 'coming soon'))
    return '\n'.join(out)


def main():
    d = os.path.join(TOOLS_UK, 'badges')
    badges = sorted([parse(os.path.join(d, f)) for f in os.listdir(d) if f.endswith('.txt')], key=lambda r: r['title'])
    for r in badges:
        r['file'] = r['key'] + '.html'
    out = os.path.join(ROOT, 'uk')
    os.makedirs(out, exist_ok=True)
    for sec in SECTIONS:
        lst = [r for r in badges if r['sec'] == sec[0]]
        for i, r in enumerate(lst):
            page = guide(r, lst[i - 1] if i else None, lst[i + 1] if i + 1 < len(lst) else None)
            path = os.path.join(out, r['file'])
            page = localise(B.inline_figs(page), path)
            if sec[0] in YOUNG:
                page = page.replace("and with your Scout leaders, who decide when you've done each part.", 'and with the %s leaders, who decide when each part is done.' % sec[1])
            elif sec[0] == 'explorers':
                page = page.replace("and with your Scout leaders, who decide when you've done each part.", 'and with your Explorer leaders and mentors, who decide when each part is done.')
            elif EXTRA[r['key']].get('young'):
                page = page.replace("and with your Scout leaders, who decide when you've done each part.", 'and with your leaders, who decide when each part is done.')
            open(path, 'w', encoding='utf-8').write(relink(page))
            print('uk/%-36s %3d items %3d activities %3d sources' % (r['file'], r['n'], len(r['used']), len({x[1] for s in r['sections'] for it in s['items'] for x in it['src']} | {x[1] for x in r['sources']})))
    total = len({g for r in badges for g in r['used']})
    scouts = [r for r in badges if r['sec'] == 'scouts' and not EXTRA[r['key']].get('award')]
    sawards = sorted([r for r in badges if r['sec'] == 'scouts' and EXTRA[r['key']].get('award')], key=lambda r: (EXTRA[r['key']]['award'] != 'top', r['title']))
    staged = [r for r in badges if EXTRA[r['key']].get('staged')]
    for sec in SECTIONS:
        if sec[0] != 'scouts':
            path = os.path.join(out, sec[3])
            open(path, 'w', encoding='utf-8').write(relink(localise(section_page(sec, badges, staged), path)))
    chips = '\n'.join('<li><button class="chip" type="button" data-filter="%s" aria-pressed="%s">%s</button></li>' % (g, 'true' if g == 'all' else 'false', n)
                      for g, n in [('all', 'All')] + B.GROUPS)
    t = open(os.path.join(TOOLS_UK, 'index.html'), encoding='utf-8').read()
    for k, v in {'HEAD': head('Super Scout Study Guides UK', 'Unofficial, plain-language study guides for UK Scouts badges, from Squirrels to Explorers, with hands-on activities.', home=True),
                 'FOOT': foot(home=True), 'BADGES': '\n'.join(card(r) for r in scouts), 'CHIPS': chips, 'NACT': str(total), 'NGUIDES': str(len(scouts)),
                 'NALL': str(len(badges)), 'SECTIONS': sections_block(badges),
                 'AWARDS': ('<section id="awards" class="section band"><div class="wrap">\n<h2>Scouts awards <span class="ages">ages 10\u00bd to 14</span></h2>\n<p class="sub">Challenge awards, and the Chief Scout\'s Gold Award they lead to.</p>\n<div class="grid">\n%s\n</div>\n</div></section>' % '\n'.join(card(r) for r in sawards)) if sawards else ''}.items():
        t = t.replace('{{%s}}' % k, v)
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(relink(t))
    guide_of = {}
    for r in badges:
        for g in r['used']:
            guide_of.setdefault(g, r['key'])
    plays = {'uk/' + f: open(os.path.join(UKPLAY, f), encoding='utf-8').read() for f in sorted(os.listdir(UKPLAY)) if f.endswith('.js')}
    topics, info = B.catalog.load(plays, os.path.join(TOOLS_UK, 'topics.txt'), guide_of)
    open(os.path.join(out, 'activities.html'), 'w', encoding='utf-8').write(relink(localise(activities(badges, topics, info), 'uk/activities.html')))
    unused = {g for g in B.GAMES if g.startswith('uk-')} - {g for r in badges for g in r['used']}
    if unused:
        print('NOT PLACED:', ', '.join(sorted(unused)))
    print('UK guides %d (%s), activities %d' % (len(badges), ', '.join('%s %d' % (x[1], len([r for r in badges if r['sec'] == x[0]])) for x in SECTIONS), total))


if __name__ == '__main__':
    main()
