#!/usr/bin/env python3
"""Draw the fingerprints for the Fingerprinting guide.

Run from the repository folder:  python3 tools/figures/fingerprinting.py
Writes assets/fig/fp-patterns.svg, assets/fig/fp-minutiae.svg and assets/play/fp-prints.js (ridge data for the activities).

Ridges follow the zero-pole orientation model (Sherlock and Monro, 1993): each core turns the ridge flow by half a turn one
way, each delta by half a turn the other way. Lines are traced through that flow and spaced evenly, so loops, whorls,
deltas, ridge endings and forks appear the way they do on a real finger. Same inputs, same drawing every time.
"""
import json, math, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#2A2F36'
W, H = 200, 240
def finger(x, y):  # inside a fingertip outline, in pixel coords
    cx, cy = 100, 128
    dx, dy = (x - cx) / 88, (y - cy) / 110
    if y < cy: return dx*dx + dy*dy < 1
    return abs(dx) < 1 and y < 236
def make(cores, deltas, base=0.0, arch=None, sep=6.0, flip=1, off=(0, 0)):
    def theta(x, y):
        if arch: return arch(x, y)
        t = base
        for (a, b) in cores: t += 0.5 * math.atan2(y - b, x - a)
        for (a, b) in deltas: t -= 0.5 * math.atan2(y - b, x - a)
        return t
    cell = sep / 2.0
    gw, gh = int(W / cell) + 2, int(H / cell) + 2
    grid = {}
    def near(x, y, d, own=None):
        gx, gy = int(x / cell), int(y / cell)
        r = int(d / cell) + 1
        for i in range(gx - r, gx + r + 1):
            for j in range(gy - r, gy + r + 1):
                for (px, py, lid, ix) in grid.get((i, j), ()):
                    if lid == own[0] and abs(ix - own[1]) < 14: continue
                    if (px - x) ** 2 + (py - y) ** 2 < d * d: return True
        return False
    def add(x, y, lid, ix): grid.setdefault((int(x / cell), int(y / cell)), []).append((x, y, lid, ix))
    lines = []
    def trace(x0, y0, lid):
        pts = [(x0, y0)]
        for sgn in (1, -1):
            x, y = x0, y0
            t = theta(x, y); vx, vy = math.cos(t) * sgn, math.sin(t) * sgn
            seg = []
            for k in range(600):
                t = theta(x, y); ux, uy = math.cos(t), math.sin(t)
                if ux * vx + uy * vy < 0: ux, uy = -ux, -uy
                # midpoint step
                mx, my = x + ux * 0.75, y + uy * 0.75
                t2 = theta(mx, my); wx, wy = math.cos(t2), math.sin(t2)
                if wx * ux + wy * uy < 0: wx, wy = -wx, -wy
                nx, ny = x + wx * 1.5, y + wy * 1.5
                if not finger(nx, ny): break
                if near(nx, ny, sep * 0.55, (lid, sgn * (k + 1))): break
                if any((nx - a) ** 2 + (ny - b) ** 2 < 9 for (a, b) in cores + deltas) and k > 2: break
                x, y, vx, vy = nx, ny, wx, wy
                seg.append((x, y)); add(x, y, lid, sgn * (k + 1))
            if sgn == 1: pts = pts + seg
            else: pts = list(reversed(seg)) + pts
        return pts
    seeds = []
    step = sep
    yy = 4.0 + off[1]
    while yy < H:
        xx = 4.0 + off[0]
        while xx < W:
            seeds.append((xx, yy)); xx += step
        yy += step
    c0 = cores[0] if cores else (100, 120)
    seeds.sort(key=lambda p: (p[0] - c0[0]) ** 2 + (p[1] - c0[1]) ** 2)
    lid = 0
    for (sx, sy) in seeds:
        if not finger(sx, sy) or near(sx, sy, sep, (-1, 0)): continue
        lid += 1
        add(sx, sy, lid, 0)
        pts = trace(sx, sy, lid)
        if len(pts) < 6: continue
        lines.append(pts)
    if flip == -1:
        lines = [[(W - x, y) for (x, y) in l] for l in lines]
    return lines
def svgpath(lines):
    out = []
    for l in lines:
        l = l[::3] + [l[-1]]
        out.append('M' + ' '.join('%d %d' % (round(x), round(y)) for (x, y) in l))
    return ''.join(out)
def svg(lines, extra=''):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d"><rect width="%d" height="%d" fill="#fff"/>'
            '<path d="%s" fill="none" stroke="#2A2F36" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>%s</svg>') % (W, H, W, H, svgpath(lines), extra)
PATTERNS = {
  'arch': dict(cores=[], deltas=[], arch=lambda x, y: math.atan(52 * math.exp(-((y - 150) / 60) ** 2) * (x - 100) / 40 ** 2 * math.exp(-(x - 100) ** 2 / (2 * 40 ** 2)) - 0.004 * (x - 100) / (1 + math.exp((y - 125) / 18)))),
  'tented': dict(cores=[(100, 118)], deltas=[(100, 150)], base=0),
  'loop': dict(cores=[(92, 112)], deltas=[(140, 160)], base=0),
  'whorl': dict(cores=[(92, 118), (110, 118)], deltas=[(46, 170), (156, 170)], base=0),
  'pocket': dict(cores=[(96, 120), (104, 124)], deltas=[(70, 140), (162, 176)], base=0),
  'double': dict(cores=[(78, 108), (124, 136)], deltas=[(40, 170), (162, 158)], base=0.4),
  'accidental': dict(cores=[(88, 116), (100, 120)], deltas=[(60, 150), (150, 150), ], base=0),
}


def rel(lines, keep=3):
    """Short SVG path: absolute start, then relative steps."""
    out = []
    for l in lines:
        l = l[::keep] + ([l[-1]] if (len(l) - 1) % keep else [])
        x0, y0 = round(l[0][0]), round(l[0][1])
        s = 'M%d %d' % (x0, y0)
        px, py, d = x0, y0, []
        for (x, y) in l[1:]:
            x, y = round(x), round(y)
            if (x, y) == (px, py): continue
            d.append('%d %d' % (x - px, y - py)); px, py = x, y
        if d: out.append(s + 'l' + ' '.join(d))
    return ''.join(out).replace(' -', '-')


ARCH = lambda x, y: math.atan(52 * math.exp(-((y - 150) / 60) ** 2) * (x - 100) / 40 ** 2 * math.exp(-(x - 100) ** 2 / (2 * 40 ** 2)) - 0.004 * (x - 100) / (1 + math.exp((y - 125) / 18)))
PATTERNS = [
    # key, label, family, cores, deltas, base
    ('arch', 'Plain arch', 'Arch', [], [], 0),
    ('tented', 'Tented arch', 'Arch', [(100, 118)], [(100, 150)], 0),
    ('loop', 'Loop', 'Loop', [(92, 112)], [(140, 160)], 0),
    ('whorl', 'Plain whorl', 'Whorl', [(92, 118), (110, 118)], [(46, 170), (156, 170)], 0),
    ('pocket', 'Central pocket loop', 'Whorl', [(96, 120), (104, 124)], [(70, 140), (162, 176)], 0),
    ('double', 'Double loop', 'Whorl', [(78, 108), (124, 136)], [(40, 170), (162, 158)], 0.4),
]


def draw(p, **kw):
    key, label, fam, cores, deltas, base = p
    return make(cores, deltas, base, ARCH if key == 'arch' else None, **kw)


def core_mark(x, y):
    return '<circle cx="%g" cy="%g" r="6" fill="#C0392B" fill-opacity=".9" stroke="#fff" stroke-width="2"/>' % (x, y)


def delta_mark(x, y):
    return '<path d="M%g %gl7 12h-14z" fill="#2F6FA8" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>' % (x, y - 8)


def patterns_svg():
    w, h = 900, 626
    alt = 'Six fingerprint patterns: plain arch and tented arch, a loop, and three whorls: plain whorl, central pocket loop and double loop. Cores are marked with red dots and deltas with blue triangles.'
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>' % (w, h, alt, alt, w, h)]
    s.append('<text x="450" y="26" font-family="%s" font-size="19" font-weight="700" text-anchor="middle" fill="#1B1F1D">Three families, six patterns to know by sight</text>' % FONT)
    for i, p in enumerate(PATTERNS):
        key, label, fam, cores, deltas, base = p
        cx, cy = 30 + (i % 3) * 290, 44 + (i // 3) * 280
        s.append('<g transform="translate(%d %d) scale(.95)"><path d="%s" fill="none" stroke="%s" stroke-width="2.4" stroke-linecap="round"/>' % (cx + 40, cy, rel(draw(p)), INK))
        if key != 'whorl' and key != 'pocket':
            s += [core_mark(x, y) for (x, y) in cores[:1 if key != 'double' else 2]]
        else:
            s.append(core_mark(sum(c[0] for c in cores) / len(cores), sum(c[1] for c in cores) / len(cores)))
        s += [delta_mark(x, y) for (x, y) in deltas]
        s.append('</g>')
        n = len(deltas)
        s.append('<text x="%d" y="%d" font-family="%s" font-size="17" font-weight="700" text-anchor="middle" fill="#1B1F1D">%s</text>' % (cx + 135, cy + 248, FONT, label))
        s.append('<text x="%d" y="%d" font-family="%s" font-size="15" text-anchor="middle" fill="#4A535C">%s, %s</text>' % (cx + 135, cy + 268, FONT, fam, 'no delta' if not n else '1 delta' if n == 1 else '2 deltas'))
    s.append('<g font-family="%s" font-size="15" fill="#1B1F1D"><circle cx="380" cy="610" r="6" fill="#C0392B"/><text x="392" y="615">core</text><path d="M470 602l7 12h-14z" fill="#2F6FA8"/><text x="485" y="615">delta</text></g>' % FONT)
    s.append('</svg>')
    return ''.join(s)


def minutiae_svg():
    w, h = 800, 336
    alt = 'Six ridge details examiners compare: ridge ending, fork, dot, short ridge, enclosure and bridge'
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>' % (w, h, alt, alt, w, h)]
    s.append('<text x="400" y="26" font-family="%s" font-size="19" font-weight="700" text-anchor="middle" fill="#1B1F1D">Ridge details (minutiae)</text>' % FONT)
    L = 'fill="none" stroke="%s" stroke-width="7" stroke-linecap="round"' % INK
    items = [
        ('Ridge ending', 'A ridge stops', '<path d="M10 30H150M10 60H80M10 90H150" %s/>' % L, (80, 60)),
        ('Fork', 'One ridge splits in two', '<path d="M10 30H150M10 75H70Q90 75 105 60H150M70 75Q90 75 105 90H150" %s/>' % L, (78, 75)),
        ('Dot', 'A ridge as short as it is wide', '<path d="M10 30H150M10 90H150" %s/><circle cx="80" cy="60" r="5" fill="%s"/>' % (L, INK), (80, 60)),
        ('Short ridge', 'Starts and stops close by', '<path d="M10 30H150M55 60H105M10 90H150" %s/>' % L, (80, 60)),
        ('Enclosure', 'Splits, then joins again', '<path d="M10 30H150M10 75H40Q55 75 65 63Q80 50 95 63Q105 75 120 75H150M40 75Q55 75 65 87Q80 100 95 87Q105 75 120 75" %s/>' % L, (80, 75, 34)),
        ('Bridge', 'A short ridge joins two', '<path d="M10 40H150M10 90H150M70 40Q78 65 90 90" %s/>' % L, (80, 65)),
    ]
    for i, (name, note, art, m) in enumerate(items):
        mx, my, mr = (m + (22,))[:3]
        x, y = 22 + (i % 3) * 262, 46 + (i // 3) * 146
        s.append('<g transform="translate(%d %d)"><rect width="230" height="92" rx="10" fill="#F4F6F8" stroke="#C9D2DA"/><g transform="translate(35 -14)">%s<circle cx="%d" cy="%d" r="%d" fill="none" stroke="#C0392B" stroke-width="3"/></g>' % (x, y, art, mx, my, mr))
        s.append('<text x="115" y="114" font-family="%s" font-size="17" font-weight="700" text-anchor="middle" fill="#1B1F1D">%s</text><text x="115" y="134" font-family="%s" font-size="15" text-anchor="middle" fill="#4A535C">%s</text></g>' % (FONT, name, FONT, note))
    s.append('</svg>')
    return ''.join(s)


def matching_cases():
    """Two latent-print cases. Each has four candidate prints of the same pattern, traced from slightly different seeds,
    so the flow matches and the ridge details don't. One of them is the finger that left the latent print."""
    cases = []
    for (key, offs, win) in [('loop', [(0, 0), (2.4, 1.1), (1.2, 3.3), (3.6, 2.2)], (104, 128, 76)),
                             ('whorl', [(0, 0), (3.1, 0.7), (1.6, 2.6), (0.4, 4.4)], (70, 96, 76))]:
        p = [q for q in PATTERNS if q[0] == key][0]
        cases.append({'key': key, 'win': win, 'prints': [rel(draw(p, off=o)) for o in offs]})
    return cases


def main():
    fig = os.path.join(ROOT, 'assets', 'fig')
    open(os.path.join(fig, 'fp-patterns.svg'), 'w', encoding='utf-8').write(patterns_svg())
    open(os.path.join(fig, 'fp-minutiae.svg'), 'w', encoding='utf-8').write(minutiae_svg())
    data = {
        'prints': {p[0]: {'d': rel(draw(p)), 'cores': p[3], 'deltas': p[4]} for p in PATTERNS},
        'cases': matching_cases(),
    }
    js = ('/* Ridge drawings for the Fingerprinting activities. Made by tools/figures/fingerprinting.py; run it again, don\'t edit this file. */\n'
          'window.FP = ' + json.dumps(data, separators=(',', ':')) + ';\n')
    open(os.path.join(ROOT, 'assets', 'play', 'fp-prints.js'), 'w', encoding='utf-8').write(js)
    print('fp-prints.js', len(js), 'bytes')


if __name__ == '__main__':
    main()
