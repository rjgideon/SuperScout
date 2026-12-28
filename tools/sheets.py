#!/usr/bin/env python3
"""Build the sheets (logs, rosters, menus and plans) in sheets/ from the list in tools/sheet_list.py.

Run from the repository folder:  python3 tools/sheets.py     (after tools/build.py, so links to new guides work)

Every sheet is one page that prints on US Letter paper, blank or filled in. sheets/sheet.js saves entries in the
visitor's own browser and does the adding up. tools/sheet_list.py says how to add or change a sheet.
"""
import hashlib, html, os, re, sys

TOOLS = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, TOOLS)
import build  # noqa: E402  (page header and footer, so the sheets always match the guides)

ROOT = build.ROOT
OUT = os.path.join(ROOT, 'sheets')
CHECKED = 'December 24, 2026'
esc = lambda s: html.escape(s, quote=True)


# ---------- building blocks: each returns HTML ----------
def rich(s):
    return build.inline(s)


def area(key, label=None, lines=1, big=False, h=None):
    st = ' style="--h:%s"' % (h or '%.2fin' % (0.33 + 0.24 * (lines - 1))) if (lines > 1 or h) else ''
    aria = ' aria-label="%s"' % esc(label) if label else ''
    return '<span class="g%s"%s data-v=""><textarea rows="1" data-k="%s"%s autocomplete="off"></textarea></span>' % (' big' if big else '', st, key, aria)


def F(label, key, w=6, lines=1, kind='text'):
    """One labeled field. w is its share of a 12-part line. kind: text, num, date."""
    if kind == 'text':
        box = area(key, None, lines, lines > 1)
    elif kind == 'num':
        box = '<input type="text" inputmode="decimal" data-k="%s" autocomplete="off">' % key
    else:
        box = '<input type="date" class="none" data-k="%s">' % key
    return '<label class="f" style="--w:%d"><span>%s</span>%s</label>' % (w, rich(label), box)


def R(*fields):
    """Fields side by side. Each printed line is its own block, so a page can only break between lines (iPhones cut through grids)."""
    o, line, used = [], [], 0
    for f in fields:
        w = int(re.search(r'--w:(\d+)', f).group(1))
        if line and used + w > 12:
            o.append(line); line, used = [], 0
        line.append(f); used += w
    return ''.join('<div class="fields">%s</div>' % ''.join(x) for x in o + [line])


def H(text, hint=None):
    return '<h3>%s</h3>' % rich(text) + ('<p class="hint">%s</p>' % rich(hint) if hint else '')


def P(text):
    return '<p class="hint">%s</p>' % rich(text)


def UL(items):
    return '<ul class="plain">%s</ul>' % ''.join('<li>%s</li>' % rich(x) for x in items)


def BOX(label, key, lines=3):
    return R(F(label, key, 12, lines))


def TICKS(key, items, cols=2):
    return '<div class="ticks" style="--n:%d">%s</div>' % (cols, ''.join(
        '<label><input type="checkbox" data-k="%s.%d"><span>%s</span></label>' % (key, i, rich(x)) for i, x in enumerate(items)))


def OUTPUT(calc, money=False, need_all=False):
    """A total the page works out. need_all: stay blank until every part of the sum has a number."""
    return '<output data-calc="%s"%s%s></output>' % (esc(calc), ' data-money' if money else '', ' data-all' if need_all else '')


def RESULT(label, calc, w=4, money=False):
    return '<div class="f" style="--w:%d"><span>%s</span>%s</div>' % (w, rich(label), OUTPUT(calc, money, not calc.startswith('n ')))


def T(key, cols, rows, more=False, foot=None, h=None, first='', num=False, caption=None, grid=False):
    """A table. cols: (name, key, width in percent, kind) with kind text, num, check, or ('calc', 'chain'[, 'money']).
    rows: a number of blank rows, or a list of row names (a name may be 'Name|small note').
    first: heading over the row names. more: an "Add a row" button. num: number the blank rows.
    grid: stay a table on phones too (it scrolls sideways) instead of one box per row. Good for long logs.
    foot: list of cells for a totals row, each text or a ready-made output; the first cell is the label."""
    named = not isinstance(rows, int)
    used = sum(c[2] for c in cols)
    o = ['<table class="tb%s"%s>' % (' longlog' if grid else '', ' style="--h:%s"' % h if h else '')]
    if grid:
        o.insert(0, '<div class="scroll" tabindex="0" role="group" aria-label="Table, %s">' % esc(caption or 'one row for each ' + (first or 'line').lower()))
    if caption:
        o.append('<caption>%s</caption>' % rich(caption))
    o.append('<colgroup>')
    if named or num:
        o.append('<col style="width:%s%%">' % (100 - used))
    o += ['<col style="width:%s%%">' % c[2] for c in cols]
    o.append('</colgroup><thead><tr>')
    if named or num:
        o.append('<th scope="col">%s</th>' % rich(first or ('No.' if num else '')))
    o += ['<th scope="col">%s</th>' % rich(c[0]) for c in cols]
    o.append('</tr></thead><tbody>')
    for i in range(rows if not named else len(rows)):
        o.append('<tr data-t="%s">' % key)
        name = 'row %d' % (i + 1)
        if named:
            nm, _, small = rows[i].partition('|')
            name = nm
            o.append('<th scope="row">%s%s</th>' % (rich(nm), '<small>%s</small>' % rich(small) if small else ''))
        elif num:
            o.append('<th scope="row"><span class="n">%d</span></th>' % (i + 1))
        for c in cols:
            k, kind = '%s.%d.%s' % (key, i, c[1]), c[3] if len(c) > 3 else 'text'
            lab, dl = esc(re.sub(r'[*]', '', '%s, %s' % (name, c[0]))), esc(c[0])
            if kind == 'check':
                o.append('<td class="c" data-l="%s"><input type="checkbox" data-k="%s" aria-label="%s"></td>' % (dl, k, lab))
            elif kind == 'num':
                o.append('<td data-l="%s"><input type="text" inputmode="decimal" data-k="%s" aria-label="%s" autocomplete="off"></td>' % (dl, k, lab))
            elif isinstance(kind, tuple):
                o.append('<td class="o" data-l="%s">%s</td>' % (dl, OUTPUT(kind[1].replace('#', str(i)), len(kind) > 2)))
            else:
                o.append('<td data-l="%s">%s</td>' % (dl, area(k).replace('<textarea', '<textarea aria-label="%s"' % lab)))
        o.append('</tr>')
    o.append('</tbody>')
    if foot:
        n = len(cols) + (1 if named or num else 0)
        span = n - len(foot) + 1
        o.append('<tfoot><tr><th scope="row" colspan="%d">%s</th>%s</tr></tfoot>' % (span, foot[0], ''.join('<td>%s</td>' % c for c in foot[1:])))
    o.append('</table>' + ('</div>' if grid else ''))
    if more:
        o.append('<p class="more"><button type="button" data-more="%s">Add a row</button></p>' % key)
    return ''.join(o)


def HALF(left, right):
    return '<div class="half"><div>%s</div><div>%s</div></div>' % (''.join(left), ''.join(right))


def DRAW(label, h='3in'):
    """Squared drawing space for pencil. It is part of the printed sheet."""
    return '<div class="draw" style="--h:%s"><span>%s</span></div>' % (h, rich(label))


def HAND(*lines, full=False):
    """Lines to sign or write by hand on the printed sheet. Never typed, so never saved."""
    return '<div class="hand%s">%s</div>' % (' lines' if full else '', ''.join('<p>%s</p>' % rich(x) for x in lines))


def BRK():
    """Start a new page when printed. sections() puts the mark on the section that follows."""
    return '<div class="brk"></div>'


def FLOW():
    """Let the section that follows run over a page break between rows. For tables longer than a page."""
    return '<div class="flow"></div>'


def DAYGRID(key, names, days, per):
    """Tick boxes: names down the side, days across, in blocks of `per` days. Names are typed once, in the first block."""
    o = []
    for b in range(0, days, per):
        o.append('<div class="scroll keep" tabindex="0" role="group" aria-label="Days %d to %d"><table class="tb days"><thead><tr><th scope="col">Days %d to %d</th>' % (b + 1, b + per, b + 1, b + per))
        o += ['<th scope="col">%d<small data-day="%d"></small></th>' % (d, d) for d in range(b + 1, b + per + 1)]
        o.append('<th scope="col">Times</th></tr></thead><tbody>')
        for i in range(names):
            nm = '%s.%d.name' % (key, i)
            o.append('<tr><th scope="row">%s</th>' % (area(nm).replace('<textarea', '<textarea aria-label="Name of chore %d"' % (i + 1)) if b == 0 else '<div class="echo" data-echo="%s"></div>' % nm))
            o += ['<td><input type="checkbox" data-k="%s.%d.d%d" aria-label="Chore %d, day %d"></td>' % (key, i, d, i + 1, d) for d in range(b + 1, b + per + 1)]
            # one counter per block: keys d1..d90 are matched by number
            rng = '|'.join(str(d) for d in range(b + 1, b + per + 1))
            o.append('<td>%s</td></tr>' % OUTPUT('n %s.%d.d(?:%s)' % (key, i, rng)))
        o.append('</tbody></table></div>')
    return ''.join(o)


def MONEYGRID(key, groups, weeks, names_from=None, compare=None):
    """Money by week. groups: (title, key, [row names or '' for a blank to fill in]). names_from: echo names typed on another grid.
    compare: key of the budget grid; adds its 13-week total, actual minus budget, and a why box (keys why.<group><row>) to each line."""
    cmp = ['Budget', 'Difference', 'Why'] if compare else []
    o = ['<div class="scroll" tabindex="0" role="group" aria-label="Weeks 1 to %d"><table class="tb weeks%s"><thead><tr><th scope="col">Week</th>' % (weeks, ' cmp' if compare else '')]
    o += ['<th scope="col">%d</th>' % w for w in range(1, weeks + 1)] + ['<th scope="col">Total</th>'] + ['<th scope="col" class="c%d">%s</th>' % (j, c) for j, c in enumerate(cmp)] + ['</tr></thead><tbody>']
    for title, g, names in groups:
        o.append('<tr class="grp"><th scope="colgroup" colspan="%d">%s</th></tr>' % (weeks + 2 + len(cmp), title))
        for i, nm in enumerate(names):
            nk = '%s%s.%d.name' % (names_from or key, g, i)
            if nm: cell = '<div class="echo" style="padding:6px">%s</div>' % nm
            elif names_from: cell = '<div class="echo" style="padding:6px" data-echo="%s"></div>' % nk
            else: cell = area(nk).replace('<textarea', '<textarea aria-label="%s, name of line %d"' % (title, i + 1))
            o.append('<tr><th scope="row">%s</th>' % cell)
            o += ['<td><input type="text" inputmode="decimal" data-k="%s%s.%d.%d" aria-label="%s, week %d" autocomplete="off"></td>' % (key, g, i, w, esc(nm or '%s line %d' % (title, i + 1)), w) for w in range(1, weeks + 1)]
            o.append('<td class="num">%s</td>' % OUTPUT('%s%s.%d.*' % (key, g, i)))
            if compare:
                o.append('<td class="num">%s</td><td class="num">%s</td>' % (OUTPUT('%s%s.%d.*' % (compare, g, i)), OUTPUT('%s%s.%d.* - %s%s.%d.*' % (key, g, i, compare, g, i))))
                o.append('<td>%s</td>' % area('why.%s%d' % (g, i)).replace('<textarea', '<textarea aria-label="%s, why"' % esc(nm or '%s line %d' % (title, i + 1))))
            o.append('</tr>')
        o.append('<tr class="sum"><th scope="row">Total %s</th>' % title.lower().split(',')[0])
        o += ['<td class="num">%s</td>' % OUTPUT('%s%s.*.%d' % (key, g, w)) for w in range(1, weeks + 1)]
        o.append('<td class="num">%s</td>' % OUTPUT('%s%s.*.*' % (key, g)))
        if compare:
            o.append('<td class="num">%s</td><td class="num">%s</td><td></td>' % (OUTPUT('%s%s.*.*' % (compare, g)), OUTPUT('%s%s.*.* - %s%s.*.*' % (key, g, compare, g))))
        o.append('</tr>')
    gs = [g for _, g, _ in groups]
    left = lambda k: ' - '.join('%s%s.*.*' % (k, g) for g in gs)
    o.append('<tr class="sum"><th scope="row">Left over<br><small>income, minus the rest</small></th>')
    o += ['<td class="num">%s</td>' % OUTPUT(' - '.join('%s%s.*.%d' % (key, g, w) for g in gs)) for w in range(1, weeks + 1)]
    o.append('<td class="num">%s</td>' % OUTPUT(left(key)))
    if compare:
        o.append('<td class="num">%s</td><td class="num">%s</td><td></td>' % (OUTPUT(left(compare)), OUTPUT('%s - %s' % (left(key), left(compare)))))
    o.append('</tr></tbody></table></div>')
    return ''.join(o)


def sections(body):
    """Wrap each heading with what follows it, so print keeps them on one page when they fit. BRK() starts a page."""
    o, cur, cls = [], [], ''
    def close():
        if not cur: return
        head = cls or cur[0].startswith(('<h3', '<div class="half"'))
        o.append('<section class="sec%s">%s</section>' % (cls, ''.join(cur)) if head else ''.join(cur))
    for b in body:
        starts = b.startswith('<h3') or b.startswith('<div class="half"><div><h3')
        if b in (BRK(), FLOW()):
            if cur: close(); cur, cls = [], ''
            cls += ' brk' if b == BRK() else ' flow'
            continue
        if cur and starts:
            close(); cur, cls = [], ''
        cur.append(b)
    close()
    return ''.join(o)


# ---------- guides ----------
RANKS = [('rank-scout', 'Scout'), ('rank-tenderfoot', 'Tenderfoot'), ('rank-second-class', 'Second Class'), ('rank-first-class', 'First Class'),
         ('rank-star', 'Star'), ('rank-life', 'Life'), ('rank-eagle', 'Eagle')]
BADGES = {'communication': 'Communication', 'cooking': 'Cooking', 'sustainability': 'Sustainability', 'orienteering': 'Orienteering', 'electricity': 'Electricity',
          'artificial-intelligence': 'Artificial Intelligence', 'camping': 'Camping', 'hiking': 'Hiking', 'cycling': 'Cycling', 'family-life': 'Family Life',
          'personal-fitness': 'Personal Fitness', 'personal-management': 'Personal Management', 'emergency-preparedness': 'Emergency Preparedness',
          'first-aid': 'First Aid', 'citizenship-in-the-community': 'Citizenship in the Community', 'environmental-science': 'Environmental Science'}
NAMES = dict(RANKS, **BADGES)


def anchor(guide, item):
    """Link to the requirement in its guide when that guide is on the site, or None."""
    f = os.path.join(ROOT, guide + '.html')
    if not os.path.exists(f):
        return None
    page = open(f, encoding='utf-8').read()
    m = re.search(r'id="(part-%s[^"]*)"' % re.escape(item), page)
    return '../%s.html%s' % (guide, '#' + m.group(1) if m else '')


def use_links(uses):
    o = []
    for guide, req, item in uses:
        a, t = anchor(guide, item), '%s %s' % (NAMES[guide], req)
        o.append('<a href="%s">%s</a>' % (a, t) if a else t)
    return ', '.join(o)


def up(page):
    """The shared header and footer are written for the main folder; sheets sit one folder down."""
    return re.sub(r'(href|src)="(?!https?:|#|\.\./|data:|mailto:)([^"]+)"', r'\1="../\2"', page)


def ver(name):
    return name + '?v=' + hashlib.md5(open(os.path.join(OUT, name), 'rb').read()).hexdigest()[:8]


def head(title, desc, cls=''):
    h = up(build.stamp(build.head(title, desc, '', 'sheets')))
    h = re.sub(r'<link rel="stylesheet" href="\.\./assets/play/play\.css[^"]*">\n', '', h)
    h = h.replace('</head>', '<link rel="stylesheet" href="%s">\n</head>' % ver('sheet.css'), 1)
    return re.sub(r'<body([^>]*)>', r'<body\1 class="sheet-page%s">' % cls, h, count=1)


def foot(js=True):
    f = up(build.stamp(build.foot()))
    return f.replace('</body>', '<script src="%s"></script>\n</body>' % ver('sheet.js')) if js else f


PRIVACY = '<strong>Your privacy:</strong> this site never receives, collects or stores what you type. It\'s saved only in this browser on this device. On a shared computer, press <strong>%s</strong> when you\'re done.'


KEEP = ('<p class="keep-note"><strong>Don\'t lose your work:</strong> browsers can erase saved entries. Safari on an iPhone, iPad or Mac may do it when you haven\'t used this site for 7 days. '
        'Press <strong>Save a backup file</strong> or print the sheet often. <strong>Open a backup</strong> brings your entries back.</p>')


def page(s):
    who = 'leader' if all(u[0].startswith('rank-') for u in s['uses']) else 'counselor' if not any(u[0].startswith('rank-') for u in s['uses']) else 'leader or counselor'
    plain = ', '.join('%s %s' % (NAMES[g], r) for g, r, _ in s['uses'])
    land = s.get('land')
    o = [head('%s | Sheets | %s' % (s['title'], build.SITE), s['card'], ' land' if land else '')]
    o.append('<style>@page{size:letter %s;margin:.5in}</style>' % ('landscape' if land else 'portrait'))
    o.append('<main id="main">\n<div class="sheet-head"><div class="wrap"><p class="crumbs"><a href="../index.html">Home</a> <span aria-hidden="true">›</span> <a href="index.html">Sheets</a> <span aria-hidden="true">›</span> %s</p>' % esc(s['title']))
    o.append('<h1>%s</h1><p class="lead">%s</p><p class="for">For %s</p></div></div>' % (rich(s['title']), rich(s['card']), use_links(s['uses'])))
    o.append('<div class="sheet-tools"><div class="wrap">')
    if s.get('copies'):
        o.append('<p class="pick"><label for="sheet-copy">Which one?</label> <select id="sheet-copy">%s</select></p>' % ''.join(
            '<option value="%d" data-n="%s">%s</option>' % (i + 1, esc(c), esc(c)) for i, c in enumerate(s['copies'])))
    o.append('<div class="btns"><button class="btn" type="button" id="sheet-print">Print or save as PDF</button> <button class="btn btn-outline" type="button" id="sheet-blank">Print it blank</button> '
             '<button class="btn btn-outline" type="button" id="sheet-backup">Save a backup file</button> <button class="btn btn-outline" type="button" id="sheet-restore">Open a backup</button> '
             '<button class="btn btn-quiet" type="button" id="sheet-clear">Clear this sheet</button><input type="file" id="sheet-file" accept=".json,application/json" hidden></div>')
    o.append(KEEP)
    o.append('<p class="saved" id="sheet-status" role="status"></p><noscript><p class="notice">Turn on JavaScript to save what you type. The sheet still prints blank without it.</p></noscript><p class="privacy">%s</p></div></div>' % PRIVACY % 'Clear this sheet')
    tips = list(s.get('tips', [])) + (['This sheet prints sideways. If the preview shows it upright, choose landscape.'] if land else []) + [
        'If this sheet takes you more than a few days, press **Save a backup file** at least once a week.']
    o.append('<aside class="sheet-tips no-print"><div class="box"><h2>Before you start</h2><ul>%s</ul></div></aside>' % ''.join('<li>%s</li>' % rich(t) for t in tips))
    o.append('<div class="sheet-wrap"><article class="paper" data-id="%s" data-title="%s">' % (s['id'], esc(s['title'])))
    o.append('<div class="top"><div><h2>%s</h2><p>For %s%s</p></div><p class="mark">Super Scout <span>Study Guides</span><span class="src">rjgideon.github.io/SuperScout<br>Free to share, not for sale</span></p></div>' % (
        rich(s['title']), plain, ' <span class="copy">| <span class="copyname">%s</span></span>' % esc(s['copies'][0]) if s.get('copies') else ''))
    o.append('<p class="asks"><strong>The requirement asks you to:</strong> %s</p>' % rich(s['ask']))
    nw = s.get('name_w', (7, 5))  # head_more: fields that share the name line, to save room
    o.append(R(F('Scout\'s name', 'name', nw[0]), F(s.get('second', 'Date started'), 'when', nw[1]), *s.get('head_more', [])))
    end = ('<p class="end">Optional help for the written part only, not an official Scouting America form. You still show, explain or discuss the rest with your %s, '
           'who decides when the requirement is complete. Checked %s.</p>' % (who, CHECKED))
    body = sections(s['body'])
    if s.get('note_first'):  # the last page is a full table, so the note goes on the first page
        o.append(body.replace('<section class="sec brk">', end + '<section class="sec brk">', 1))
    else:
        o.append(body + end)
    o.append('</article></div>\n</main>' + foot())
    return '\n'.join(o)


def listing(sheets):
    by = {}
    for s in sheets:
        for g, req, item in s['uses']:
            by.setdefault(g, []).append((req, item, s))
    order = lambda r: [int(x) if x.isdigit() else x for x in re.findall(r'\d+|[a-z]+', r[1] + ' ' + r[0])]
    o = [head('Sheets to print or fill in | ' + build.SITE, 'Logs, duty rosters, menus, budgets and plans for Scouts BSA ranks and merit badges, to print blank or fill in on screen.')]
    o.append('<main id="main">\n<div class="guide-head"><div class="wrap">\n<p class="crumbs"><a href="../index.html">Home</a> <span aria-hidden="true">›</span> Sheets</p>')
    o.append('<div class="guide-title"><h1>Sheets to print or fill in</h1></div>')
    o.append('<p class="lead">When a requirement asks you to keep a log, make a duty roster, plan a menu or write a plan, there\'s a sheet for it here. Print it blank and use a pencil, or fill it in on screen and print it when you\'re done.</p>')
    o.append('<p class="meta"><span class="tag">%d sheets</span> <span class="tag tag-plain">US Letter paper</span></p></div></div>' % len(sheets))
    o.append('<section class="section"><div class="wrap two"><div><h2>How they work</h2><ul><li><strong>They\'re optional.</strong> A notebook, a spreadsheet or the pages in a pamphlet work too. Use what helps you.</li>'
             '<li><strong>They cover the written part only.</strong> You still show, explain and discuss each requirement with your leader or counselor, who decides when it\'s complete.</li>'
             '<li><strong>The ideas are yours.</strong> The sheets have the headings and the right number of days or meals. You bring the answers.</li></ul></div>')
    o.append('<div><h2>Your privacy</h2><p>This site never receives, collects or stores what you type on a sheet. There are no accounts. Your entries are saved only in this browser on this device. On a shared computer, clear them when you\'re done.</p><h2>Don\'t lose your work</h2><p>Browsers can erase saved entries. Safari on an iPhone, iPad or Mac may do it when you haven\'t used this site for 7 days. Press <strong>Save a backup file</strong> on the sheet at least once a week, or print it. A backup file also moves a sheet to another device: open it there with <strong>Open a backup</strong>.</p>'
             '<p><button class="btn btn-outline" type="button" id="clear-all">Erase all saved sheets on this device</button></p><p class="saved" id="clear-all-status" role="status"></p></div></div></section>')
    for hd, gs, band in (('Ranks', [g for g, _ in RANKS], True), ('Merit badges', sorted(BADGES, key=BADGES.get), False)):
        o.append('<section class="section%s"><div class="wrap"><h2>%s</h2><div class="sheet-list">' % (' band' if band else '', hd))
        for g in gs:
            if g not in by: continue
            f = os.path.exists(os.path.join(ROOT, g + '.html'))
            o.append('<div class="act"><h3>%s</h3><ul>%s</ul></div>' % (
                '<a href="../%s.html">%s</a>' % (g, NAMES[g]) if f else NAMES[g],
                ''.join('<li><a href="%s.html">%s</a><span class="act-kind">%s</span><span class="tag tag-eagle" data-sheet="%s" hidden>Started</span></li>' % (s['id'], rich(s['title']), req, s['id']) for req, _, s in sorted(by[g], key=order))))
        o.append('</div></div></section>')
    from sheet_list import OFFICIAL
    o.append('<section class="section band"><div class="wrap"><h2>Where to use the official form instead</h2><p class="sub">Some requirements name a form or a checklist. We don\'t copy those. Get the current one from Scouting America.</p><ul class="official">%s</ul></div></section>' % ''.join('<li>%s</li>' % rich(x) for x in OFFICIAL))
    o.append('</main>' + foot())
    return '\n'.join(o)


def main():
    from sheet_list import SHEETS
    ids = [s['id'] for s in SHEETS]
    if len(ids) != len(set(ids)):
        sys.exit('sheet id used twice')
    for s in SHEETS:
        h = page(s)
        keys = re.findall(r'data-k="([^"]+)"', h)
        twice = {k for k in keys if keys.count(k) > 1} if len(keys) < 2500 else set()
        if twice: sys.exit('%s: field used twice: %s' % (s['id'], sorted(twice)[:5]))
        if re.search('[\u2013\u2014]', h): sys.exit('%s: long dash in text' % s['id'])
        open(os.path.join(OUT, s['id'] + '.html'), 'w', encoding='utf-8').write(h)
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(listing(SHEETS))
    for f in os.listdir(OUT):
        if f.endswith('.html') and f != 'index.html' and f[:-5] not in ids:
            os.remove(os.path.join(OUT, f)); print('removed', f)
    print('%d sheets' % len(SHEETS))


if __name__ == '__main__':
    main()
