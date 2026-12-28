"""What the Activities page knows about each activity: its topics, about how long it takes, and extra words to search by.

Topics come from tools/topics.txt. The build stops when an activity has none.

Times are worked out from what is in the activity. The rule: one minute to get going, plus a minute for every 140 words a Scout reads in one full play-through. That pace
is slower than plain reading, so it leaves room to think and tap. Two minutes is the
least. These are estimates; nobody has timed Scouts yet.

Words are counted in the activity's own SS.add(...) block, in the pieces of the same file it uses (P.half, a helper, a
list), and in each first aid patient it names. An activity that deals out only some of its cards or questions counts
only that share. SEEN does the same for kinds with outcomes a Scout sees only by choosing them.

An activity with a clock or drawing in it can have its minutes set by hand in tools/topics.txt.
"""
import re, sys
from collections import Counter

WPM = 140
# Share of the written words that one good play-through shows, measured December 25, 2026 by playing all 378 activities
# in a simulated page. For kinds not listed here the count was already close.
SEEN = {'decide': .65, 'detect': .75, 'pack': .75, 'rehearse': .75, 'story': .8}


# names worth finding by search: first aid patients, and the parts of a rehearsal
NAME = re.compile(r'(?:\bname:\s*|\bS\(|\bSS\.part\(|^  add\("\w+", \[)(["\'])(.*?)(?<!\\)\1')


def scan(src):
    """Blank out comments and strings, so brackets can be counted. Returns (code, [(start, end, text)])."""
    out, strs, i, n, prev = [], [], 0, len(src), ''
    while i < n:
        c = src[i]
        if src.startswith('//', i) or src.startswith('/*', i):
            j = src.find('\n', i) if src[i + 1] == '/' else src.find('*/', i) + 2
            j = n if j < i else j
            out.append(re.sub(r'[^\n]', ' ', src[i:j])); i = j; continue
        if c in '"\'`':
            j = i + 1
            while src[j] != c:
                j += 2 if src[j] == '\\' else 1
            strs.append((i, j + 1, src[i + 1:j])); out.append('"' + ' ' * (j - i - 1) + '"'); i = j + 1; prev = '"'; continue
        if c == '/' and prev in '(,=:[!&|?{};':  # a regular expression
            j, cls = i + 1, False
            while src[j] != '/' or cls:
                if src[j] == '\\': j += 1
                elif src[j] in '[]': cls = src[j] == '['
                j += 1
            out.append(' ' * (j + 1 - i)); i = j + 1; prev = '/'; continue
        out.append(c)
        if not c.isspace(): prev = c
        i += 1
    return ''.join(out), strs


def close(code, i):
    """The place just after the bracket that closes the one at i."""
    d = 0
    for m in re.compile(r'[(\[{)\]}]').finditer(code, i):
        d += 1 if m.group() in '([{' else -1
        if not d: return m.end()
    raise ValueError('bracket never closes')


def until(code, i, ends):
    """The first of these characters after i that is not inside brackets."""
    while code[i] not in ends:
        i = close(code, i) if code[i] in '([{' else i + 1
    return i


def words_in(text):
    text = re.sub(r'\\u[0-9a-fA-F]{4}|\\n|<[^>]+>', ' ', text)
    if ' ' not in text.strip() or re.search(r'[<>]|\w="|/>|^[\sMLQCAZHVmlqcazhv\d.,-]+$|translate|rotate', text): return []  # a drawing, an id or a label
    return re.findall(r"[A-Za-z0-9][\w’'-]*", text)


class File:
    def __init__(self, src):
        self.src = src
        self.code, self.strs = scan(src)
        self.parts = {}
        for m in re.finditer(r'^  add\("(\w+)"', src, re.M):  # one first aid patient
            self.parts['C.' + m.group(1)] = (m.start(), close(self.code, m.start() + 5))
        for m in re.finditer(r'^  (?:function (\w+)|(?:var )?([\w.]+) = )', self.code, re.M):
            if m.group(1): self.parts[m.group(1)] = (m.start(), close(self.code, self.code.index('{', m.end())))
            else:
                a, b = m.end(), until(self.code, m.end(), ';,')
                self.parts[m.group(2)] = (a, b)
                if self.code[a] == '{':
                    k = a + 1
                    while True:
                        e = until(self.code, k, ',}')
                        q = re.match(r'\s*(\w+):', self.code[k:e])
                        if q: self.parts[m.group(2) + '.' + q.group(1)] = (k, e)
                        if self.code[e] == '}': break
                        k = e + 1

    def words(self, a, b):
        return [w for s, e, t in self.strs if a <= s < b for w in words_in(t)]


def read(files):
    """{activity id: (words in one play-through, names inside it, every word)} from {file name: source}."""
    files = {f: File(s) for f, s in files.items()}
    cases = {k[2:]: (f, ab) for f in files.values() for k, ab in f.parts.items() if k.startswith('C.')}
    out = {}
    for f in files.values():
        for m in re.finditer(r'SS\.add\(', f.code):
            a = m.end() - 1
            b, gid = close(f.code, a), re.match(r'["\']([^"\']+)', f.src[a + 1:]).group(1)
            text, seen, todo, names, dealt = [], set(), [(a, b)], [], 0
            while todo:
                x, y = todo.pop()
                text += f.words(x, y)
                names += NAME.findall(f.src[x:y])
                for name in sorted(set(re.findall(r'(?<![\w.])[A-Za-z_]\w*(?:\.\w+)?', f.code[x:y]))):
                    if name not in f.parts: name = name.split('.')[0]
                    if name in f.parts and name not in seen and not x <= f.parts[name][0] < y:
                        seen.add(name); todo.append(f.parts[name])
            kind = re.search(r'SS\.(\w+)', f.code[a:b]).group(1)
            if kind == 'sim':
                named = re.search(r'scenes:\s*\w+\(\[([^\]]*)', f.src[a:b])
                for k in named.group(1).split(',') if named else []:
                    g, ab = cases[k.strip(' "\'')]
                    text += g.words(*ab)
                    names += NAME.findall(g.src[ab[0]:ab[1]])
            deck = re.search(r'\b(cards|pairs|qs):\s*\[', f.code[a:b])
            if deck and kind in ('sort', 'match', 'quiz'):
                p = a + deck.end() - 1
                q, n, k = close(f.code, p), 0, p + 1
                while k < q - 1:
                    e = until(f.code, k, ',]')
                    n += bool(f.code[k:e].strip()); k = e + 1
                take = re.search(r'\btake:\s*(\d+)', f.code[a:b])
                take = int(take.group(1)) if take else 6 if kind == 'match' else n
                if take < n: dealt = len(f.words(p, q)) * (n - take) / n
            intro = re.search(r'\bintro:\s*(["\'])(.*?)(?<!\\)\1', f.src[a:b], re.S)
            out[gid] = (len(text) - dealt) * SEEN.get(kind, 1), ' '.join([intro.group(2) if intro else ''] + [n[1] for n in names]), text
    return out


def plain(text, once=True):
    """Lowercase words only. assets/activities.js does the same to what a Scout types."""
    text = re.sub(r'\\u([0-9a-fA-F]{4})', lambda m: chr(int(m.group(1), 16)), text)
    text = re.sub(r'<[^>]+>', ' ', text).lower().replace('\u2019', '').replace("'", '')
    found = re.findall(r'[a-z0-9]+', text)
    return list(dict.fromkeys(found)) if once else found


def load(files, path, guide_of=None):
    """Returns ([(topic, label, more search words)], {activity id: {'topics', 'min', 'words', 'often'}}).
    guide_of {activity id: guide key} lets a [Guides] section give the topics of every activity in a guide that has no line
    of its own (the UK file, tools/uk/topics.txt, works that way)."""
    topics, tags, gtags, part = [], {}, {}, ''
    for ln in open(path, encoding='utf-8'):
        ln = ln.strip()
        if not ln or ln[0] == '#': continue
        if ln[0] == '[': part = ln; continue
        key, _, val = ln.partition(':')
        if part == '[Topics]': topics.append((key,) + tuple(x.strip() for x in (val + '|').split('|')[:2]))
        elif part == '[Guides]':
            if key in gtags: sys.exit('%s lists the guide %s twice' % (path, key))
            gtags[key] = val.split()
        elif key in tags: sys.exit('%s lists %s twice' % (path, key))
        else:
            val, _, by_hand = val.partition('=')
            tags[key] = val.split(), int(re.match(r'\s*(\d+) minutes', by_hand).group(1)) if by_hand else 0
    info, known = {}, {t[0] for t in topics}
    found = read(files)
    # what an activity is about: words it uses three times or more, unless a lot of activities do
    often = {g: {w for w, n in Counter(plain(' '.join(t), False)).items() if n > 2 and len(w) > 2} for g, (_, _, t) in found.items()}
    common = {w for w, n in Counter(w for s in often.values() for w in s).items() if n > len(found) / 12}
    for g, ts in gtags.items():
        odd = set(ts) - known
        if odd: sys.exit('%s: the guide %s has an unknown topic: %s' % (path, g, ' '.join(odd)))
    for gid, (words, names, _) in found.items():
        if (gid not in tags or not tags[gid][0]) and guide_of and gtags.get(guide_of.get(gid)):
            tags[gid] = gtags[guide_of[gid]], tags.get(gid, ([], 0))[1]
        if gid not in tags or not tags[gid][0]:
            if guide_of and gid in guide_of:
                sys.exit('%s has no topic. Add a line for its guide to the [Guides] part of %s, like "%s: camping". Topics: %s' % (gid, path, guide_of[gid], ' '.join(k for k, _, _ in topics)))
            sys.exit('%s has no topic. Add a line for it to %s, like "%s: camping". Topics: %s' % (gid, path, gid, ' '.join(k for k, _, _ in topics)))
        odd = set(tags[gid][0]) - known
        if odd: sys.exit('topics.txt: %s has an unknown topic: %s' % (gid, ' '.join(odd)))
        info[gid] = {'topics': tags[gid][0], 'min': tags[gid][1] or max(2, round(1 + words / WPM)), 'words': ' '.join(plain(names)), 'often': ' '.join(sorted(often[gid] - common - set(plain(names))))}
    gone = set(tags) - set(found)
    if gone: sys.exit('%s lists activities that no longer exist: %s' % (path, ' '.join(sorted(gone))))
    gone = set(gtags) - set((guide_of or {}).values())
    if gone: sys.exit('%s lists guides with no activities: %s' % (path, ' '.join(sorted(gone))))
    return topics, info
