#!/usr/bin/env python3
"""Build every page of the Super Scout site from the text files in tools/.

Run from the repository folder:  python3 tools/build.py

Sources
  tools/ranks/*.txt    one file per rank (file names set the order)
  tools/badges/*.txt   one file per merit badge guide
  tools/index.html     home page template ({{HEAD}}, {{RANKS}}, {{BADGES}} and so on are filled in)
  assets/play/*.js     the activities; "!play id" in a text file puts one on the page

Page order is the same everywhere: ranks come before merit badges in menus, lists and footers. On a guide:
title band, notice, activities list, requirements, More help, Sources, Progress tracker, next and previous links.

Markup
  @rank key | Title | lead            or    @badge key | Title | lead
  @tags Tag one ; Tag two             (ranks)
  @version text, @eagle yes|no, @official url, @group words for the home page filters   (badges)
  @card one line for the home page card
  @notice extra sentence for the notice (may repeat)
  @intro paragraph (may repeat)       @introhtml raw HTML after the intro (may repeat)
  @introplay id                       an activity above the requirements
  @section id | Heading | short description
  @item key | Title        @todo what to do
  @discuss text            @q question      @a answer (may repeat)
  @show                    then '- ' lines, or '1. ' lines when order matters: the "Do it for real" box, for every item
                           that says show, demonstrate, tie, build or the like. Say what the Scout physically does and
                           how to rehearse it. The builder adds the rule line (activities are practice, never a stand-in)
  @src Title | url         a source for this item; it is listed under the item and again under Sources
  @source Title | url | what it was used for     a source for the whole guide
  @after                   the lines that follow go under More help
Body lines: '## h3', '- bullet', '1. step', '| a | b |' table rows (first row = header), '> note', plain paragraph,
  '!play id', '!html <raw html>' for one line, or '!htmlblock' ... '!endhtml' for several lines.
Inline: **bold**, [text](url)
"""
import hashlib, html, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = os.path.join(ROOT, 'tools')
PLAY = os.path.join(ROOT, 'assets', 'play')
SITE = 'Super Scout'
# "Demonstrate" is defined in the Guide to Advancement, topic 5.0.8.0, for ranks and merit badges. Topic 4.2.0.0 (ranks)
# and 7.0.3.2 (merit badges) say a Scout must do what "show" and "demonstrate" ask.
GTA = 'https://filestore.scouting.org/filestore/pdf/gta-section-5.pdf'
KINDS = {'sort': 'Sort it', 'sequence': 'Put it in order', 'match': 'Match it', 'words': 'Fill the gaps', 'spot': 'Spot it',
         'story': 'Choose your path', 'sim': 'Simulation', 'quiz': 'Quick quiz', 'custom': 'Try it'}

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
 'activities': '<path d="M8 5.5v13l11-6.5z"/>',
}
PLANNED = [('Camping', 'camping', 'outdoors eagle'), ('Citizenship in the Nation', 'citizenship-in-the-nation', 'citizenship eagle'),
           ('Entrepreneurship', 'entrepreneurship', 'business'), ('Personal Management', 'personal-management', 'business eagle')]
GROUPS = [('business', 'Business and careers'), ('citizenship', 'Citizenship'), ('life', 'Life skills'), ('outdoors', 'Outdoors'), ('stem', 'STEM')]
LOGO = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16 8 13.5 13.5 8 16 10.5 10.5 16 8" fill="#F2C14E" stroke="#F2C14E"/></svg>'
RANK_PAGE = 'https://www.scouting.org/programs/scouts-bsa/advancement-and-awards/'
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
    return re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', lambda m: '<a href="%s">%s</a>' % (m.group(2).replace('"', '%22'), m.group(1)), s)


def body(lines, used):
    out, ul, ol, tbl, raw = [], [], [], [], None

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
        if raw is not None:
            if ln.strip() == '!endhtml':
                out.append('\n'.join(raw)); raw = None
            else:
                raw.append(ln)
        elif not ln.strip():
            flush()
        elif ln == '!htmlblock':
            flush(); raw = []
        elif ln.startswith('!html '):
            flush(); out.append(ln[6:])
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
    r = {'intro': [], 'top': [], 'sections': [], 'after': [], 'notice': [], 'tags': [], 'sources': [], 'eagle': False, 'version': '', 'official': RANK_PAGE, 'group': '', 'card': ''}
    cur = mode = None
    for raw in open(path, encoding='utf-8'):
        ln = raw.rstrip('\n')
        if ln.startswith('@'):
            tag, _, val = ln.partition(' ')
            val = val.strip()
            if tag in ('@badge', '@rank'):
                r['kind'] = tag[1:]
                r['key'], r['title'], r['lead'] = [x.strip() for x in val.split('|', 2)]
            elif tag == '@tags': r['tags'] = [x.strip() for x in val.split(';') if x.strip()]
            elif tag in ('@version', '@official', '@group', '@card'): r[tag[1:]] = val
            elif tag == '@eagle': r['eagle'] = val == 'yes'
            elif tag in ('@intro', '@notice'): r[tag[1:]].append(val)
            elif tag == '@introhtml': r['top'].append('!html ' + val)
            elif tag == '@introplay': r['top'].append('!play ' + val)
            elif tag == '@source': r['sources'].append([x.strip() for x in val.split('|')])
            elif tag == '@section':
                sid, head, short = [x.strip() for x in val.split('|', 2)]
                r['sections'].append({'id': sid, 'head': head, 'short': short, 'items': []}); mode = None
            elif tag == '@item':
                k, t = [x.strip() for x in val.split('|', 1)]
                cur = {'key': k, 'title': t, 'todo': '', 'body': [], 'discuss': '', 'show': [], 'q': '', 'a': [], 'src': []}
                r['sections'][-1]['items'].append(cur); mode = 'body'
            elif tag in ('@todo', '@discuss', '@q'): cur[tag[1:]] = val
            elif tag == '@show': mode = 'show'
            elif tag == '@a': cur['a'].append(val)
            elif tag == '@src': cur['src'].append([x.strip() for x in val.split('|')])
            elif tag == '@after': mode = 'after'
            else: sys.exit('unknown tag %s in %s' % (tag, path))
        elif mode == 'show' and re.match(r'(- |\d+\. )', ln): cur['show'].append(ln)
        elif mode == 'show' and ln.strip(): sys.exit('only list lines can follow @show in %s: %r' % (path, ln))
        elif mode == 'show': pass
        elif mode == 'body': cur['body'].append(ln)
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
    nav = [('ranks', b + '#ranks', 'Ranks'), ('badges', b + '#badges', 'Merit badges'), ('activities', 'activities.html', 'Activities'),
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
<p>Independent study guides. Not affiliated with or endorsed by Scouting America. Always use the official requirements and follow the guidance of your troop leaders and counselors.<br>Super Scout, rjgideon.github.io/SuperScout. <a href="%s#sharing">Free to share, not for sale</a>.</p>
<nav aria-label="Footer"><a href="%s#ranks">Ranks</a><a href="%s#badges">Merit badges</a><a href="activities.html">Activities</a><a href="%s#counselors">For counselors</a><a href="%s#about">About</a></nav>
</div>
</footer>
<script>if(window.CSSMarginRule)document.documentElement.classList.add('margin-line')</script>
<script src="assets/app.js"></script>
%s</body>
</html>
''' % (b, b, b, b, b, js)


def src_links(lst):
    return '; '.join('<a href="%s">%s</a>' % (html.escape(x[1]), inline(x[0])) for x in lst)


def do_real(it, rank, plays):
    """The "Do it for real" box: what the Scout physically does for this item."""
    first = 'The activit%s here %s practice, not a stand-in.' % (('y', 'is') if plays == 1 else ('ies', 'are')) if plays else 'Reading about it is only the start.'
    ask = 'Ask your leader who can test you and how they want to see it.' if rank else 'Ask your counselor how they want to see it. In person is best.'
    return ('<div class="do-real">\n<h3>Do it for real</h3>\n<p>%s <a href="%s">Scouting America\'s rules</a> say you have to physically do this one yourself. %s</p>\n%s\n</div>'
            % (first, GTA, ask, body(it['show'], [])))


def guide(r, prev, nxt, num=None):
    rank = r['kind'] == 'rank'
    used = []
    n = sum(len(s['items']) for s in r['sections'])
    signer = 'A leader has signed off' if rank else 'My counselor has signed off'
    noun = 'rank' if rank else 'merit badge'
    top = body(r['top'], used)
    secs = []
    for s in r['sections']:
        o = ['\n<h2 id="req-%s"><span class="reqno">Requirement %s</span> %s</h2>\n<p class="short">%s</p>' % (s['id'], s['id'], inline(s['head']), inline(s['short']))]
        for it in s['items']:
            k, before = it['key'], len(used)
            inner = body(it['body'], used)
            mark = '<span class="play-mark">%s</span>' % ('Activity' if len(used) - before == 1 else '%d activities' % (len(used) - before)) if len(used) > before else ''
            if it['show']:
                mark = '<span class="real-mark">Hands-on</span> ' + mark
            o.append('\n<details class="part" id="part-%s">\n<summary><span class="itemno">%s</span> <span>%s</span> %s<span class="done-mark">Done</span></summary>\n<div class="part-body">' % (k, k, inline(it['title']), mark))
            if it['todo']:
                o.append('<p class="todo">What you need to do: %s</p>' % inline(it['todo']))
            o.append(inner)
            if it['show']:
                o.append(do_real(it, rank, len(used) - before))
            if it['discuss']:
                o.append('<p class="discuss"><strong>Be ready to discuss</strong> %s</p>' % inline(it['discuss']))
            if it['q']:
                o.append('<details class="check"><summary>Check yourself: %s</summary>\n%s</details>' % (inline(it['q']), '\n'.join('<p>%s</p>' % inline(a) for a in it['a'])))
            if it['src']:
                o.append('<p class="src">Checked against: %s</p>' % src_links(it['src']))
            o.append('<label class="markdone"><input type="checkbox" data-track="%s"> %s %s</label>\n</div>\n</details>' % (k, signer, k))
        secs.append('\n'.join(o))
    after = body(r['after'], used)
    r['used'], r['n'] = used, n

    h1 = r['title']
    o = [head('%s %s Study Guide | %s' % (r['title'], 'Rank' if rank else 'Merit Badge', SITE),
              'A plain-language study guide for the %s %s in Scouts BSA, with hands-on activities, self-checks and a progress tracker.' % (r['title'], noun),
              ('rank-' if rank else '') + r['key'], 'ranks' if rank else 'badges')]
    o.append('<main id="main">\n<div class="guide-head">\n<div class="wrap">')
    o.append('<p class="crumbs"><a href="index.html">Home</a> <span aria-hidden="true">›</span> <a href="index.html#%s">%s</a> <span aria-hidden="true">›</span> %s</p>' % (('ranks', 'Ranks') if rank else ('badges', 'Merit badges')) .__add__((h1,)))
    o.append('<div class="guide-title">%s<div>\n<p class="eyebrow">%s</p>\n<h1>%s</h1></div></div>\n<p class="lead">%s</p>\n<div class="meta">' % (
        emblem(r['key'], num), 'Rank %d of 7' % num if rank else 'Merit badge', h1, inline(r['lead'])))
    if rank:
        o.append('<span class="tag">Follows the 2024 requirements (still current, checked Dec 23, 2026)</span>')
        for t in r['tags']:
            o.append('<span class="tag tag-plain">%s</span>' % inline(t))
    else:
        o.append('<span class="tag">%s</span>' % inline(r['version']))
        o.append('<span class="tag %s">%s</span>' % (('tag-eagle', 'Eagle-required') if r['eagle'] else ('tag-plain', 'Not Eagle-required')))
    o.append('<a class="btn btn-outline btn-small" href="%s">Official requirements</a>\n</div>\n</div>\n</div>\n<div class="wrap guide-main">' % r['official'])
    who = ('Use the Scouts BSA Handbook or Scouting America\'s website for the exact wording, and work with your troop leaders, who sign off each requirement.' if rank
           else 'Always work from the official requirements and with a registered merit badge counselor.')
    extra = ' '.join(([RANK_NOTICE] if rank else []) + [inline(x) for x in r['notice']])
    o.append('<p class="notice"><strong>This is a study guide, not the official requirements.</strong> The requirements here are summarized in our own words. %s %s</p>' % (who, extra))
    for p in r['intro']:
        o.append('<p>%s</p>' % inline(p))
    if used:
        o.append('<nav class="handson" aria-labelledby="handson-h">\n<h2 id="handson-h">Activities in this guide</h2>\n<p>Play these to learn the material. Your best stars save on this device.</p>\n<ul>%s</ul>\n</nav>' %
                 ''.join('<li><a href="#play-%s">%s</a></li>' % (g, html.escape(GAMES[g]['title'], quote=False)) for g in used))
    if top:
        o.append(top)
    srcs, seen = [], set()
    for x in [i for s in r['sections'] for it in s['items'] for i in it['src']] + r['sources']:
        if x[1] not in seen:
            seen.add(x[1]); srcs.append(x)
    o.append('<div class="layout">\n<nav class="toc" aria-label="On this page">\n<h2>Jump to</h2>\n<ol>')
    for s in r['sections']:
        o.append('<li><a href="#req-%s">%s</a></li>' % (s['id'], inline(s['head'])))
    o.append('</ol>\n<ul>%s%s<li><a href="#tracker">Progress tracker</a></li></ul>' % ('<li><a href="#more">More help</a></li>' if after else '', '<li><a href="#sources">Sources</a></li>' if srcs else ''))
    bar = '<p class="progress-label">Your progress: <span data-progress-text>0 of %d done</span></p>\n<div class="bar" aria-hidden="true"><span data-progress-bar></span></div>' % n
    o.append('<div class="progress-box">\n%s\n</div>\n</nav>\n\n<div class="content">' % bar)
    o.extend(secs)
    if after:
        o.append('\n<h2 id="more">More help</h2>\n' + after)
    if srcs:
        o.append('\n<h2 id="sources">Sources</h2>\n<p class="short">The facts in this guide were checked against these pages on December 23, 2026. If you find something wrong, tell your counselor or leader and go by the official source.</p>\n<ul class="sources">')
        o.append('<li><a href="%s">Scouting America: official requirements</a></li>' % r['official'])
        for x in srcs:
            o.append('<li><a href="%s">%s</a>%s</li>' % (html.escape(x[1]), inline(x[0]), ': ' + inline(x[2]) if len(x) > 2 else ''))
        o.append('</ul>')
    rec = 'your handbook and Scoutbook' if rank else 'Scoutbook and your blue card'
    o.append('\n<h2 id="tracker">Progress tracker</h2>\n<p class="short">Tick each requirement once your %s signs it off. Checkmarks save on this device and browser only, so %s stay the official record.</p>' % ('leader' if rank else 'counselor', rec))
    o.append(bar + '\n<div class="table-box" style="margin-top:16px"><table class="tracker">\n<thead><tr><th>Req.</th><th>Topic</th><th>Done</th></tr></thead>\n<tbody>')
    for s in r['sections']:
        for it in s['items']:
            o.append('<tr><td>%s</td><td><a href="#part-%s">%s</a></td><td><input type="checkbox" data-track="%s" aria-label="%s done"></td></tr>' % (it['key'], it['key'], inline(it['title']), it['key'], it['key']))
    o.append('</tbody></table></div>\n<button class="btn btn-outline btn-small" type="button" id="reset-progress">Clear my checkmarks</button>')
    nav = []
    if prev: nav.append('<a class="btn btn-outline btn-small" href="%s">Previous: %s</a>' % (prev['file'], prev['title']))
    if nxt: nav.append('<a class="btn btn-small" href="%s">Next: %s</a>' % (nxt['file'], nxt['title']))
    nav.append('<a class="btn btn-outline btn-small" href="index.html#%s">All %s</a>' % (('ranks', 'ranks') if rank else ('badges', 'merit badges')))
    o.append('<nav class="pager" aria-label="More guides">%s</nav>\n</div>\n</div>\n</div>\n</main>' % ''.join(nav))
    o.append(foot(scripts(used)))
    return '\n'.join(o)


def plural(n, w, ws=None):
    return '%d %s' % (n, w if n == 1 else ws or w + 's')


def card(r, num=None):
    rank = r['kind'] == 'rank'
    tags = '' if rank else '<div class="tags">%s%s</div>\n' % (
        ''.join('<span class="tag">%s</span>' % t for g, t in GROUPS if g in r['group'].split()), '<span class="tag tag-eagle">Eagle-required</span>' if r['eagle'] else '')
    facts = plural(len(r['sections']), 'requirement') + (' · ' + plural(len(r['used']), 'activity', 'activities') if r['used'] else '')
    data = '' if rank else ' data-card data-name="%s" data-tags="%s"' % (r['title'], r['group'] + (' eagle' if r['eagle'] else ''))
    return '<article class="card"%s>\n<div class="card-top">%s<h3><a class="card-link" href="%s">%s</a></h3></div>\n%s<p>%s</p>\n<p class="facts">%s</p>\n</article>' % (
        data, emblem(r['key'], num), r['file'], r['title'], tags, inline(r['card'] or r['lead']), facts)


def planned(p):
    name, key, group = p
    tags = ''.join('<span class="tag">%s</span>' % t for g, t in GROUPS if g in group.split()) + ('<span class="tag tag-eagle">Eagle-required</span>' if 'eagle' in group.split() else '')
    return '<article class="card planned" data-card data-name="%s" data-tags="%s">\n<div class="card-top">%s<h3>%s</h3></div>\n<div class="tags">%s</div>\n<p>Guide planned</p>\n</article>' % (name, group, emblem(key), name, tags)


def activities(ranks, badges):
    total = len({g for r in ranks + badges for g in r['used']})
    o = [head('Activities | ' + SITE, 'Every hands-on activity on Super Scout in one place: simulations, sorting games, puzzles and labs for Scouts.', '', 'activities')]
    o.append('<main id="main" data-activities>\n<div class="guide-head"><div class="wrap">\n<p class="crumbs"><a href="index.html">Home</a> <span aria-hidden="true">›</span> Activities</p>')
    o.append('<div class="guide-title">%s<div><p class="eyebrow">Learn by doing</p>\n<h1>Activities</h1></div></div>\n<p class="lead">Simulations, puzzles, labs and games from every guide. Each one is worth up to three stars, saved on this device only.</p>\n<p class="meta"><span class="tag">%d activities</span> <span class="tag tag-eagle" data-star-total>0 of %d stars</span></p>\n</div></div>' % (emblem('activities'), total, total * 3))
    for hd, gid, lst in (('Ranks', 'ranks', ranks), ('Merit badges', 'badges', badges)):
        o.append('<section id="%s" class="section%s"><div class="wrap">\n<h2>%s</h2>\n<div class="act-groups">' % (gid, ' band' if gid == 'badges' else '', hd))
        for i, r in enumerate(lst):
            if r['used']:
                o.append('<div class="act"><div class="card-top">%s<h3><a href="%s">%s</a></h3></div>\n<ul>%s</ul></div>' % (
                    emblem(r['key'], i + 1 if gid == 'ranks' else None), r['file'], r['title'],
                    ''.join('<li><a href="%s#play-%s">%s</a><span class="act-kind">%s</span><span class="act-stars" data-stars="%s"></span></li>' % (r['file'], g, html.escape(GAMES[g]['title'], quote=False), GAMES[g]['kind'], g) for g in r['used'])))
        o.append('</div></div></section>')
    o.append('</main>' + foot('<script src="assets/play/play.js"></script>\n<script>document.querySelectorAll("[data-stars]").forEach(function(e){var n=SS.best(e.getAttribute("data-stars"));e.innerHTML=SS.starRow(n);e.setAttribute("role","img");e.setAttribute("aria-label",n+" of 3 stars");window.sg=window.sg||{};window.sg[e.getAttribute("data-stars")]=n;});document.querySelector("[data-star-total]").textContent=Object.keys(window.sg||{}).reduce(function(a,k){return a+window.sg[k]},0)+" of %d stars";</script>\n' % (total * 3)))
    return '\n'.join(o)


def main():
    def load(d):
        return [parse(os.path.join(TOOLS, d, f)) for f in sorted(os.listdir(os.path.join(TOOLS, d))) if f.endswith('.txt')]
    ranks, badges = load('ranks'), sorted(load('badges'), key=lambda r: r['title'])
    for r in ranks: r['file'] = 'rank-%s.html' % r['key']
    for r in badges: r['file'] = r['key'] + '.html'
    for lst in (ranks, badges):
        for i, r in enumerate(lst):
            page = guide(r, lst[i - 1] if i else None, lst[i + 1] if i + 1 < len(lst) else None, i + 1 if lst is ranks else None)
            open(os.path.join(ROOT, r['file']), 'w', encoding='utf-8').write(stamp(inline_figs(page)))
            print('%-34s %3d items %3d activities %3d sources' % (r['file'], r['n'], len(r['used']), len({x[1] for s in r['sections'] for it in s['items'] for x in it['src']} | {x[1] for x in r['sources']})))
    allb = sorted([(r['title'], card(r)) for r in badges] + [(p[0], planned(p)) for p in PLANNED])
    total = len({g for r in ranks + badges for g in r['used']})
    t = open(os.path.join(TOOLS, 'index.html'), encoding='utf-8').read()
    chips = '\n'.join('<li><button class="chip" type="button" data-filter="%s" aria-pressed="%s">%s</button></li>' % (g, 'true' if g == 'all' else 'false', n)
                      for g, n in [('all', 'All'), ('eagle', 'Eagle-required')] + GROUPS)
    for k, v in {'HEAD': head('Super Scout Study Guides', 'Independent, plain-language study guides for Scouts BSA ranks and merit badges, with hands-on activities for Scouts.', home=True),
                 'FOOT': foot(home=True), 'RANKS': '\n'.join(card(r, i + 1) for i, r in enumerate(ranks)), 'BADGES': '\n'.join(c for _, c in allb), 'CHIPS': chips, 'NACT': str(total), 'NGUIDES': str(len(badges))}.items():
        t = t.replace('{{%s}}' % k, v)
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(stamp(t))
    open(os.path.join(ROOT, 'activities.html'), 'w', encoding='utf-8').write(stamp(activities(ranks, badges)))
    unused = set(GAMES) - {g for r in ranks + badges for g in r['used']}
    if unused: print('NOT PLACED:', ', '.join(sorted(unused)))
    print('total activities', total)


if __name__ == '__main__':
    main()
