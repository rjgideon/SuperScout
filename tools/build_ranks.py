#!/usr/bin/env python3
"""Build rank guide pages for the Super Scout site from simple text files.

Markup per file:
  @rank key | Title | lead sentence
  @tags Tag one ; Tag two
  @intro paragraph (may repeat)
  @section id | Heading | short description
  @item key | Title
  @todo what the Scout needs to do
  (body lines: '## h3', '- bullet', '| a | b |' table rows (first = header), '> note', plain paragraph)
  @discuss text
  @q question
  @a answer (may repeat for more paragraphs)
  @after (body lines after the tracker, e.g. resources)
Inline: **bold**, [text](url)
"""
import html, re, sys, os

def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', lambda m: '<a href="%s">%s</a>' % (m.group(2).replace('"', '%22'), m.group(1)), s)
    return s

def body_html(lines):
    out, ul, tbl = [], [], []
    def flush():
        if ul:
            out.append('<ul>\n' + '\n'.join('<li>%s</li>' % inline(x) for x in ul) + '\n</ul>'); ul.clear()
        if tbl:
            head, rows = tbl[0], tbl[1:]
            h = '<div class="table-box"><table>\n<thead><tr>' + ''.join('<th>%s</th>' % inline(c) for c in head) + '</tr></thead>\n<tbody>\n'
            h += '\n'.join('<tr>' + ''.join('<td>%s</td>' % inline(c) for c in r) + '</tr>' for r in rows)
            out.append(h + '\n</tbody></table></div>'); tbl.clear()
    for ln in lines:
        ln = ln.rstrip()
        if not ln.strip():
            flush(); continue
        if ln.startswith('## '):
            flush(); out.append('<h3>%s</h3>' % inline(ln[3:]))
        elif ln.startswith('- '):
            if tbl: flush()
            ul.append(ln[2:])
        elif ln.startswith('|'):
            if ul: flush()
            tbl.append([c.strip() for c in ln.strip().strip('|').split('|')])
        elif ln.startswith('> '):
            flush(); out.append('<p class="notice">%s</p>' % inline(ln[2:]))
        elif ln.startswith('!html '):
            flush(); out.append(ln[6:])
        else:
            flush(); out.append('<p>%s</p>' % inline(ln))
    flush()
    return '\n'.join(out)

def parse(path):
    r = {'intro': [], 'sections': [], 'after': [], 'tags': []}
    cur_item = None; mode = None
    for raw in open(path, encoding='utf-8'):
        ln = raw.rstrip('\n')
        if ln.startswith('@'):
            tag, _, val = ln.partition(' ')
            val = val.strip()
            if tag == '@rank':
                r['key'], r['title'], r['lead'] = [x.strip() for x in val.split('|', 2)]
            elif tag == '@tags':
                r['tags'] = [x.strip() for x in val.split(';') if x.strip()]
            elif tag == '@intro':
                r['intro'].append(val)
            elif tag == '@section':
                sid, head, short = [x.strip() for x in val.split('|', 2)]
                r['sections'].append({'id': sid, 'head': head, 'short': short, 'items': []}); mode = None
            elif tag == '@item':
                k, t = [x.strip() for x in val.split('|', 1)]
                cur_item = {'key': k, 'title': t, 'todo': '', 'body': [], 'discuss': '', 'q': '', 'a': []}
                r['sections'][-1]['items'].append(cur_item); mode = 'body'
            elif tag == '@todo': cur_item['todo'] = val
            elif tag == '@discuss': cur_item['discuss'] = val
            elif tag == '@q': cur_item['q'] = val
            elif tag == '@a': cur_item['a'].append(val)
            elif tag == '@after': mode = 'after'
            else: sys.exit('unknown tag %s in %s' % (tag, path))
        else:
            if mode == 'body': cur_item['body'].append(ln)
            elif mode == 'after': r['after'].append(ln)
            elif ln.strip(): sys.exit('stray line in %s: %r' % (path, ln))
    return r

HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} Rank Study Guide | Super Scout</title>
<meta name="claude:search" content="A study guide for the Scouts BSA {title} rank. Scouts open each requirement to read explanations, discussion questions and self-checks, and tick off progress that saves in the browser. Forest green and cream design.">
<meta name="description" content="A plain-language study guide for the {title} rank in Scouts BSA, with examples, self-checks and a progress tracker.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bitter:wght@600;700&family=Source+Sans+3:wght@400;600;700&display=swap">
<link rel="stylesheet" href="assets/style.css">
</head>
<body data-guide="rank-{key}">
<a class="skip" href="#main">Skip to content</a>
<div class="draft-banner" role="note"><strong>Draft:</strong> this site is still being written and refined. Check each requirement against the official Scouting America page and your counselor.</div>
<header class="site-header">
<div class="wrap">
<a class="brand" href="index.html">
<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16 8 13.5 13.5 8 16 10.5 10.5 16 8" fill="#F2C14E" stroke="#F2C14E"/></svg>
Super Scout Study Guides</a>
<nav class="site-nav" aria-label="Main">
<a href="index.html#badges">Merit badges</a>
<a href="index.html#ranks">Ranks</a>
<a href="index.html#counselors">For counselors</a>
<a href="index.html#about">About</a>
</nav>
</div>
</header>
'''

OFFICIAL = 'https://www.scouting.org/programs/scouts-bsa/advancement-and-awards/'
ORDER = ['scout', 'tenderfoot', 'second-class', 'first-class', 'star', 'life', 'eagle']

def build(r, titles):
    n = sum(len(s['items']) for s in r['sections'])
    o = [HEAD.format(**r)]
    o.append('<main id="main" class="wrap">')
    o.append('<p class="crumbs"><a href="index.html">Home</a> <span aria-hidden="true">›</span> <a href="index.html#ranks">Ranks</a> <span aria-hidden="true">›</span> %s</p>' % r['title'])
    o.append('<div class="guide-head">\n<h1>%s rank</h1>\n<p class="lead">%s</p>\n<div class="meta">' % (r['title'], inline(r['lead'])))
    o.append('<span class="tag">Follows the 2024 rank requirements (still current)</span>')
    for t in r['tags']:
        o.append('<span class="tag tag-plain">%s</span>' % inline(t))
    o.append('<a class="btn btn-outline btn-small" href="%s">Official requirements</a>\n</div>\n</div>' % OFFICIAL)
    o.append('<p class="notice"><strong>This is a study guide, not the official requirements.</strong> The requirements here are summarized in our own words, so use the Scouts BSA Handbook or Scouting America\'s website for the exact wording, and work with your troop leaders, who sign off each requirement. Checked December 23, 2026: the current rank requirements are the version that took effect January 1, 2024. Scouting America\'s January 1, 2026 updates changed merit badges, not ranks. On February 27, 2026, Scouting America discontinued the Citizenship in Society merit badge, so Eagle now needs 13 Eagle-required badges and 8 electives.</p>')
    for p in r['intro']:
        o.append('<p>%s</p>' % inline(p))
    o.append('<div class="layout">\n<nav class="toc" aria-label="Requirements">\n<h2>Jump to</h2>\n<ol>')
    for s in r['sections']:
        o.append('<li><a href="#req-%s">%s</a></li>' % (s['id'], inline(s['head'])))
    o.append('</ol>\n<p style="margin:12px 0 0;font-size:16px"><a href="#tracker">Progress tracker</a></p>')
    o.append('<div class="progress-box">\n<p class="progress-label">Your progress: <span data-progress-text>0 of %d done</span></p>\n<div class="bar" aria-hidden="true"><span data-progress-bar></span></div>\n</div>\n</nav>\n\n<div class="content">' % n)
    for s in r['sections']:
        o.append('\n<h2 id="req-%s">Requirement %s: %s</h2>\n<p class="short">%s</p>' % (s['id'], s['id'], inline(s['head']), inline(s['short'])))
        for it in s['items']:
            k = it['key']
            o.append('\n<details class="part" id="part-%s">\n<summary>%s. %s <span class="done-mark">Done</span></summary>\n<div class="part-body">' % (k, k, inline(it['title'])))
            o.append('<p class="todo">What you need to do: %s</p>' % inline(it['todo']))
            o.append(body_html(it['body']))
            if it['discuss']:
                o.append('<p class="discuss"><strong>Be ready to discuss</strong> %s</p>' % inline(it['discuss']))
            if it['q']:
                o.append('<details class="check"><summary>Check yourself: %s</summary>\n%s</details>' % (inline(it['q']), '\n'.join('<p>%s</p>' % inline(a) for a in it['a'])))
            o.append('<label class="markdone"><input type="checkbox" data-track="%s"> A leader has signed off %s</label>\n</div>\n</details>' % (k, k))
    o.append('\n<h2 id="tracker">Progress tracker</h2>\n<p class="short">Tick each requirement once a leader signs it off in your handbook or Scoutbook. Checkmarks save on this device and browser only, so your handbook and Scoutbook stay the official record.</p>')
    o.append('<p class="progress-label">Your progress: <span data-progress-text>0 of %d done</span></p>\n<div class="bar" aria-hidden="true" style="margin-bottom:16px"><span data-progress-bar></span></div>' % n)
    o.append('<div class="table-box"><table class="tracker">\n<thead><tr><th>Req.</th><th>Topic</th><th>Done</th></tr></thead>\n<tbody>')
    for s in r['sections']:
        for it in s['items']:
            o.append('<tr><td>%s</td><td><a href="#part-%s">%s</a></td><td><input type="checkbox" data-track="%s" aria-label="%s done"></td></tr>' % (it['key'], it['key'], inline(it['title']), it['key'], it['key']))
    o.append('</tbody></table></div>\n<button class="btn btn-outline btn-small" type="button" id="reset-progress">Clear my checkmarks</button>')
    if r['after']:
        o.append(body_html(r['after']).replace('<h3>', '<h2>').replace('</h3>', '</h2>'))
    i = ORDER.index(r['key'])
    nav = []
    if i > 0: nav.append('<a class="btn btn-outline btn-small" href="rank-%s.html">Previous: %s</a>' % (ORDER[i-1], titles[ORDER[i-1]]))
    if i < len(ORDER) - 1: nav.append('<a class="btn btn-small" href="rank-%s.html">Next: %s</a>' % (ORDER[i+1], titles[ORDER[i+1]]))
    o.append('<p class="meta" style="margin-top:32px">%s</p>' % ' '.join(nav))
    o.append('\n</div>\n</div>\n</main>\n\n<footer class="site-footer">\n<div class="wrap">\n<p>Independent study guides. Not affiliated with or endorsed by Scouting America. Always use the official requirements and follow your leaders\' guidance.</p>\n</div>\n</footer>\n<script src="assets/app.js"></script>\n</body>\n</html>\n')
    return '\n'.join(o), n

if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    ranks = {}
    for f in sorted(os.listdir(src)):
        if f.endswith('.txt'):
            r = parse(os.path.join(src, f)); ranks[r['key']] = r
    titles = {'scout':'Scout','tenderfoot':'Tenderfoot','second-class':'Second Class','first-class':'First Class','star':'Star','life':'Life','eagle':'Eagle Scout'}
    for k, r in ranks.items():
        page, n = build(r, titles)
        open(os.path.join(dst, 'rank-%s.html' % k), 'w', encoding='utf-8').write(page)
        print('rank-%s.html: %d items' % (k, n))
