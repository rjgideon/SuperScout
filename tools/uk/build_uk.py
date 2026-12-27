#!/usr/bin/env python3
"""Build the UK Scouts section (uk/*.html) of the Super Scout site.

Run from the repository folder:  python3 tools/uk/build_uk.py   (after tools/build.py, or on its own)

Sources
  tools/uk/badges/*.txt   one file per UK activity or staged badge guide, same markup as tools/build.py (see the top of that file)
  tools/uk/index.html     the UK home page template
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
EXTRA = {}  # key -> {'staged': '3-4'}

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
    ('summarized in our own words', 'summarised in our own words'),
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
    for bad in ('Scouts BSA', 'counselor', 'Scoutbook', 'blue card', '911', 'Eagle'):
        if bad in page.replace('class="call911"', ''):
            sys.exit('%s still says %r' % (path, bad))
    return page


def relink(page):
    """Pages sit in uk/: shared assets live one folder up."""
    page = B.stamp(page)
    return re.sub(r'(href|src)="assets/', r'\1="../assets/', page)


def guide(r, prev, nxt):
    page = B.guide(r, prev, nxt)
    ex = EXTRA.get(r['key'], {})
    if ex.get('staged'):
        page = page.replace(' Merit Badge Study Guide | ', ' Staged Badge Study Guide | ', 1)
    if ex.get('staged'):
        page = page.replace('<a class="btn btn-outline btn-small" href="%s">Official requirements</a>' % r['official'],
                            '<span class="tag tag-eagle">Staged badge: stages %s</span>\n<a class="btn btn-outline btn-small" href="%s">Official badge page</a>' % (ex['staged'], r['official']))
    else:
        page = page.replace('<a class="btn btn-outline btn-small" href="%s">Official requirements</a>' % r['official'],
                            '<span class="tag tag-plain">Activity badge</span>\n<a class="btn btn-outline btn-small" href="%s">Official badge page</a>' % r['official'])
    return page


def parse(path):
    """The US parser, plus @staged."""
    keep, extra = [], {}
    for ln in open(path, encoding='utf-8'):
        if ln.startswith('@staged '):
            extra['staged'] = ln.split(' ', 1)[1].strip()
        elif ln.startswith('@icon '):
            extra['icon'] = ln.split(' ', 1)[1].strip()
        else:
            keep.append(ln)
    tmp = path + '.tmp'
    open(tmp, 'w', encoding='utf-8').write(''.join(keep))
    try:
        r = B.parse(tmp)
    finally:
        os.remove(tmp)
    EXTRA[r['key']] = extra
    if extra.get('icon'):
        B.ICON[r['key']] = extra['icon']
    return r


def activities(badges):
    o = [head('Activities | ' + SITE, 'Hands-on activities for UK Scouts activity badges: sorting games, stories, quizzes and rehearsals.', '', 'activities')]
    total = len({g for r in badges for g in r['used']})
    o.append('<main id="main">\n<div class="guide-head"><div class="wrap">\n<p class="crumbs"><a href="index.html">Home</a> <span aria-hidden="true">›</span> Activities</p>')
    o.append('<div class="guide-title">%s<h1>Activities</h1></div>\n<p class="lead">Games, stories and rehearsals from every UK guide. Each one is worth up to three stars, saved on this device only.</p>\n<p class="meta"><span class="tag">%d activities</span></p>\n</div></div>' % (emblem('activities'), total))
    o.append('<section class="section by-guide"><div class="wrap">\n<div class="act-groups">')
    for r in badges:
        if r['used']:
            o.append('<div class="act"><div class="card-top">%s<h3><a href="%s">%s</a></h3></div>\n<ul>%s</ul></div>' % (
                emblem(r['key']), r['file'], r['title'],
                ''.join('<li><a href="%s#play-%s">%s</a><span class="act-kind">%s</span><span class="act-stars" data-stars="%s"></span></li>' % (r['file'], g, html.escape(B.GAMES[g]['title'], quote=False), B.GAMES[g]['kind'], g) for g in r['used'])))
    o.append('</div></div></section>\n</main>' + foot('<script src="assets/play/play.js"></script>\n<script>document.querySelectorAll("[data-stars]").forEach(function(e){var n=SS.best(e.getAttribute("data-stars"));e.innerHTML=SS.starRow(n);e.setAttribute("role","img");e.setAttribute("aria-label",n+" of 3 stars")})</script>\n'))
    return '\n'.join(o)


def main():
    d = os.path.join(TOOLS_UK, 'badges')
    badges = sorted([parse(os.path.join(d, f)) for f in os.listdir(d) if f.endswith('.txt')], key=lambda r: r['title'])
    for r in badges:
        r['file'] = r['key'] + '.html'
    out = os.path.join(ROOT, 'uk')
    os.makedirs(out, exist_ok=True)
    for i, r in enumerate(badges):
        page = guide(r, badges[i - 1] if i else None, badges[i + 1] if i + 1 < len(badges) else None)
        path = os.path.join(out, r['file'])
        open(path, 'w', encoding='utf-8').write(relink(localise(B.inline_figs(page), path)))
        print('uk/%-30s %3d items %3d activities %3d sources' % (r['file'], r['n'], len(r['used']), len({x[1] for s in r['sections'] for it in s['items'] for x in it['src']} | {x[1] for x in r['sources']})))
    total = len({g for r in badges for g in r['used']})
    cards = []
    for r in badges:
        c = B.card(r)
        st = EXTRA[r['key']].get('staged')
        if st:
            c = c.replace('<div class="tags">', '<div class="tags"><span class="tag tag-eagle">Staged %s</span>' % st, 1)
        cards.append(c)
    chips = '\n'.join('<li><button class="chip" type="button" data-filter="%s" aria-pressed="%s">%s</button></li>' % (g, 'true' if g == 'all' else 'false', n)
                      for g, n in [('all', 'All')] + B.GROUPS)
    t = open(os.path.join(TOOLS_UK, 'index.html'), encoding='utf-8').read()
    for k, v in {'HEAD': head('Super Scout Study Guides UK', 'Unofficial, plain-language study guides for UK Scouts activity badges, with hands-on activities.', home=True),
                 'FOOT': foot(home=True), 'BADGES': '\n'.join(cards), 'CHIPS': chips, 'NACT': str(total), 'NGUIDES': str(len(badges))}.items():
        t = t.replace('{{%s}}' % k, v)
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(relink(t))
    open(os.path.join(out, 'activities.html'), 'w', encoding='utf-8').write(relink(localise(activities(badges), 'uk/activities.html')))
    unused = {g for g in B.GAMES if g.startswith('uk-')} - {g for r in badges for g in r['used']}
    if unused:
        print('NOT PLACED:', ', '.join(sorted(unused)))
    print('UK guides %d, activities %d' % (len(badges), total))


if __name__ == '__main__':
    main()
