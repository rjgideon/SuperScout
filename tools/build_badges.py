#!/usr/bin/env python3
"""Build merit badge guide pages for the Super Scout site from simple text files.

Run from the repository folder:  python3 tools/build_badges.py tools/badges .

Markup per file (same body markup as tools/build_ranks.py):
  @badge key | Title | lead sentence
  @version label for the version tag, e.g. Follows the requirements on scouting.org (checked Dec 23, 2026)
  @eagle yes | no   (yes adds the Eagle-required tag and Eagle notes)
  @official https://www.scouting.org/merit-badges/...
  @notice extra sentence for the top notice (optional, may repeat)
  @intro paragraph (may repeat)
  @introhtml raw HTML placed after the intro paragraphs (may repeat), e.g. an interactive activity
  @section id | Heading | short description
  @item key | Title
  @todo what the Scout needs to do
  (body lines: '## h3', '- bullet', '| a | b |' table rows (first = header), '> note', plain paragraph,
   '!html <raw html>' for one line of raw HTML, or '!htmlblock' ... '!endhtml' for several lines, such as code)
  @discuss text
  @q question
  @a answer (may repeat)
  @after (body lines after the tracker, e.g. glossary or resources)
Inline: **bold**, [text](url)
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_ranks import inline, body_html  # shared markup helpers


def body(lines):
    """body_html plus '!html' raw lines."""
    out, buf, raw = [], [], None
    for ln in lines:
        if raw is not None:
            if ln.strip() == '!endhtml':
                out.append('\n'.join(raw)); raw = None
            else:
                raw.append(ln)
            continue
        if ln.strip() == '!htmlblock':
            if buf:
                out.append(body_html(buf)); buf = []
            raw = []
            continue
        if ln.startswith('!html '):
            if buf:
                out.append(body_html(buf)); buf = []
            out.append(ln[6:])
        else:
            buf.append(ln)
    if buf:
        out.append(body_html(buf))
    return '\n'.join(out)


def parse(path):
    r = {'intro': [], 'sections': [], 'after': [], 'notice': [], 'introhtml': [], 'eagle': False, 'version': '', 'official': ''}
    cur = None; mode = None
    for raw in open(path, encoding='utf-8'):
        ln = raw.rstrip('\n')
        if ln.startswith('@'):
            tag, _, val = ln.partition(' ')
            val = val.strip()
            if tag == '@badge':
                r['key'], r['title'], r['lead'] = [x.strip() for x in val.split('|', 2)]
            elif tag == '@version': r['version'] = val
            elif tag == '@eagle': r['eagle'] = val.lower().startswith('y')
            elif tag == '@official': r['official'] = val
            elif tag == '@notice': r['notice'].append(val)
            elif tag == '@intro': r['intro'].append(val)
            elif tag == '@introhtml': r['introhtml'].append(val)
            elif tag == '@section':
                sid, head, short = [x.strip() for x in val.split('|', 2)]
                r['sections'].append({'id': sid, 'head': head, 'short': short, 'items': []}); mode = None
            elif tag == '@item':
                k, t = [x.strip() for x in val.split('|', 1)]
                cur = {'key': k, 'title': t, 'todo': '', 'body': [], 'discuss': '', 'q': '', 'a': []}
                r['sections'][-1]['items'].append(cur); mode = 'body'
            elif tag == '@todo': cur['todo'] = val
            elif tag == '@discuss': cur['discuss'] = val
            elif tag == '@q': cur['q'] = val
            elif tag == '@a': cur['a'].append(val)
            elif tag == '@after': mode = 'after'
            else: sys.exit('unknown tag %s in %s' % (tag, path))
        else:
            if mode == 'body': cur['body'].append(ln)
            elif mode == 'after': r['after'].append(ln)
            elif ln.strip(): sys.exit('stray line in %s: %r' % (path, ln))
    return r


HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} Merit Badge Study Guide | Super Scout</title>
<meta name="claude:search" content="A study guide for the {title} merit badge. Scouts open each requirement to read explanations, discussion questions and self-checks, and tick off progress that saves in the browser. Forest green and cream design.">
<meta name="description" content="A plain-language study guide for the {title} merit badge, with examples, discussion questions, self-checks and a progress tracker.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bitter:wght@600;700&family=Source+Sans+3:wght@400;600;700&display=swap">
<link rel="stylesheet" href="assets/style.css">
</head>
<body data-guide="{key}">
<a class="skip" href="#main">Skip to content</a>
<div class="draft-banner" role="note"><strong>Draft:</strong> this site is still being written and refined. Check each requirement against the official Scouting America page and your counselor.</div>
<header class="site-header">
<div class="wrap">
<a class="brand" href="index.html">
<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16 8 13.5 13.5 8 16 10.5 10.5 16 8" fill="#F2C14E" stroke="#F2C14E"/></svg>
Super Scout Study Guides</a>
<nav class="site-nav" aria-label="Main">
<a href="index.html#ranks">Ranks</a>
<a href="index.html#badges">Merit badges</a>
<a href="index.html#counselors">For counselors</a>
<a href="index.html#about">About</a>
</nav>
</div>
</header>
'''


def build(r):
    n = sum(len(s['items']) for s in r['sections'])
    o = [HEAD.format(**r)]
    o.append('<main id="main" class="wrap">')
    o.append('<p class="crumbs"><a href="index.html">Home</a> <span aria-hidden="true">›</span> <a href="index.html#badges">Merit badges</a> <span aria-hidden="true">›</span> %s</p>' % r['title'])
    o.append('<div class="guide-head">\n<h1>%s</h1>\n<p class="lead">%s</p>\n<div class="meta">' % (r['title'], inline(r['lead'])))
    o.append('<span class="tag">%s</span>' % inline(r['version']))
    o.append('<span class="tag %s">%s</span>' % (('tag-eagle', 'Eagle-required') if r['eagle'] else ('tag-plain', 'Not Eagle-required')))
    o.append('<a class="btn btn-outline btn-small" href="%s">Official requirements</a>\n</div>\n</div>' % r['official'])
    extra = ' '.join(inline(x) for x in r['notice'])
    o.append('<p class="notice"><strong>This is a study guide, not the official requirements.</strong> The requirements here are summarized in our own words. Always work from the official requirements and with a registered merit badge counselor. %s</p>' % extra)
    for p in r['intro']:
        o.append('<p>%s</p>' % inline(p))
    o.extend(r['introhtml'])
    o.append('<div class="layout">\n<nav class="toc" aria-label="Requirements">\n<h2>Jump to</h2>\n<ol>')
    for s in r['sections']:
        o.append('<li><a href="#req-%s">%s</a></li>' % (s['id'], inline(s['head'])))
    links = '<a href="#tracker">Progress tracker</a>'
    if r['after']:
        links = '<a href="#more">More help</a> · ' + links
    o.append('</ol>\n<p style="margin:12px 0 0;font-size:16px">%s</p>' % links)
    o.append('<div class="progress-box">\n<p class="progress-label">Your progress: <span data-progress-text>0 of %d done</span></p>\n<div class="bar" aria-hidden="true"><span data-progress-bar></span></div>\n</div>\n</nav>\n\n<div class="content">' % n)
    for s in r['sections']:
        o.append('\n<h2 id="req-%s">Requirement %s: %s</h2>\n<p class="short">%s</p>' % (s['id'], s['id'], inline(s['head']), inline(s['short'])))
        for it in s['items']:
            k = it['key']
            o.append('\n<details class="part" id="part-%s">\n<summary>%s. %s <span class="done-mark">Done</span></summary>\n<div class="part-body">' % (k, k, inline(it['title'])))
            if it['todo']:
                o.append('<p class="todo">What you need to do: %s</p>' % inline(it['todo']))
            o.append(body(it['body']))
            if it['discuss']:
                o.append('<p class="discuss"><strong>Be ready to discuss</strong> %s</p>' % inline(it['discuss']))
            if it['q']:
                o.append('<details class="check"><summary>Check yourself: %s</summary>\n%s</details>' % (inline(it['q']), '\n'.join('<p>%s</p>' % inline(a) for a in it['a'])))
            o.append('<label class="markdone"><input type="checkbox" data-track="%s"> My counselor has signed off %s</label>\n</div>\n</details>' % (k, k))
    if r['after']:
        o.append('\n<div id="more">')
        o.append(body(r['after']).replace('<h3>', '<h2>').replace('</h3>', '</h2>'))
        o.append('</div>')
    o.append('\n<h2 id="tracker">Progress tracker</h2>\n<p class="short">Tick each requirement once your counselor signs it off. Checkmarks save on this device and browser only, so Scoutbook and your blue card stay the official record.</p>')
    o.append('<p class="progress-label">Your progress: <span data-progress-text>0 of %d done</span></p>\n<div class="bar" aria-hidden="true" style="margin-bottom:16px"><span data-progress-bar></span></div>' % n)
    o.append('<div class="table-box"><table class="tracker">\n<thead><tr><th>Req.</th><th>Topic</th><th>Done</th></tr></thead>\n<tbody>')
    for s in r['sections']:
        for it in s['items']:
            o.append('<tr><td>%s</td><td><a href="#part-%s">%s</a></td><td><input type="checkbox" data-track="%s" aria-label="%s done"></td></tr>' % (it['key'], it['key'], inline(it['title']), it['key'], it['key']))
    o.append('</tbody></table></div>\n<button class="btn btn-outline btn-small" type="button" id="reset-progress">Clear my checkmarks</button>')
    o.append('<p class="meta" style="margin-top:32px"><a class="btn btn-outline btn-small" href="index.html#badges">All merit badges</a></p>')
    o.append('\n</div>\n</div>\n</main>\n\n<footer class="site-footer">\n<div class="wrap">\n<p>Independent study guides. Not affiliated with or endorsed by Scouting America. Always use the official requirements and follow your counselor\'s guidance.</p>\n</div>\n</footer>\n<script src="assets/app.js"></script>\n</body>\n</html>\n')
    return '\n'.join(o), n


if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    for f in sorted(os.listdir(src)):
        if f.endswith('.txt'):
            r = parse(os.path.join(src, f))
            page, n = build(r)
            open(os.path.join(dst, '%s.html' % r['key']), 'w', encoding='utf-8').write(page)
            print('%s.html: %d items' % (r['key'], n))
