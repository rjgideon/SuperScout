#!/usr/bin/env python3
"""Draw the Orienteering guide figures. Run: python3 tools/figures/orienteering.py assets/fig"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; RED = '#C0392B'; BLUE = '#2E6DA4'; BROWN = '#A0522D'; WOODS = '#CFE8C4'

def lab(x, y, tx, ty, txt, anchor='start', sub=None):
    g = '<path d="M%d %d L%d %d" stroke="#B4531A" stroke-width="1.5"/><circle cx="%d" cy="%d" r="3" fill="#B4531A"/>' % (x, y, tx, ty, x, y)
    g += t(tx + (6 if anchor == 'start' else -6), ty + 5, txt, 13, anchor=anchor, weight=700)
    if sub: g += t(tx + (6 if anchor == 'start' else -6), ty + 21, sub, 11, anchor=anchor)
    return g

def compass(cx, cy, bez_rot=0, needle_rot=0, scale=1.0, show_lines=True):
    g = ['<g transform="translate(%d %d) scale(%s)">' % (cx, cy, scale)]
    g.append('<rect x="-70" y="-150" width="140" height="290" rx="14" fill="#E8F1F5" fill-opacity="0.85" stroke="%s" stroke-width="2"/>' % DARK)
    g.append('<path d="M0 -142 L-12 -112 H12 Z" fill="%s"/><path d="M0 -112 V-80" stroke="%s" stroke-width="3"/>' % (RED, RED))
    for i in range(11):
        g.append('<path d="M66 %d h-%d" stroke="%s"/>' % (-60 + i * 18, 10 if i % 5 == 0 else 6, DARK))
    g.append('<g transform="rotate(%d)">' % bez_rot)
    g.append('<circle r="58" fill="#FFFFFF" stroke="%s" stroke-width="6"/>' % DARK)
    for d in range(0, 360, 10):
        a = math.radians(d - 90); r1 = 52; r2 = 46 if d % 30 else 42
        g.append('<path d="M%.1f %.1f L%.1f %.1f" stroke="%s" stroke-width="1"/>' % (r1 * math.cos(a), r1 * math.sin(a), r2 * math.cos(a), r2 * math.sin(a), DARK))
    for d, l in ((0, 'N'), (90, 'E'), (180, 'S'), (270, 'W')):
        a = math.radians(d - 90)
        g.append(t('%.1f' % (34 * math.cos(a)), '%.1f' % (34 * math.sin(a) + 5), l, 12, weight=700, fill=RED if l == 'N' else DARK))
    if show_lines:
        for xo in (-20, 0, 20):
            g.append('<path d="M%d -40 V40" stroke="%s" stroke-width="1" opacity="0.6"/>' % (xo, RED))
    g.append('<path d="M0 -30 L-10 -14 H10 Z" fill="none" stroke="%s" stroke-width="2"/>' % RED)
    g.append('</g>')
    g.append('<g transform="rotate(%d)"><path d="M0 -40 L6 0 L-6 0 Z" fill="%s"/><path d="M0 40 L6 0 L-6 0 Z" fill="#FFFFFF" stroke="%s"/><circle r="3" fill="%s"/></g>' % (needle_rot, RED, DARK, DARK))
    g.append('</g>')
    return ''.join(g)

# 1. Compass parts
p = [t(400, 24, 'Parts of an orienteering compass', 17, weight=700)]
p.append(compass(400, 210, 0, 0))
p.append(lab(400, 80, 520, 70, 'Direction-of-travel arrow', sub='points where you want to go'))
p.append(lab(400, 104, 520, 110, 'Index line', sub='read your bearing here'))
p.append(lab(452, 210, 520, 170, 'Rotating bezel (dial)', sub='marked 0\u2013360 degrees'))
p.append(lab(400, 182, 520, 230, 'Orienting arrow', sub='turn it to box the needle'))
p.append(lab(420, 190, 520, 290, 'Orienting lines', sub='line up with map north lines'))
p.append(lab(400, 175, 280, 120, 'Magnetic needle', 'end', sub='red end points to magnetic north'))
p.append(lab(462, 250, 520, 340, 'Ruler and map scales', sub='measure distances on the map'))
p.append(lab(350, 320, 280, 330, 'Clear baseplate', 'end', sub='see the map through it'))
write(P('compass-parts.svg'), svg(800, 380, ''.join(p), 'A baseplate orienteering compass with its direction-of-travel arrow, index line, rotating bezel, orienting arrow and lines, magnetic needle and ruler labeled'))

# 2. Take and follow a bearing
p = [t(400, 24, 'Taking a bearing in the field: three steps', 17, weight=700)]
steps = [('1. Point', 'Hold the compass flat at', 'your belly. Point the', 'travel arrow at the target.', 0, 50),
         ('2. Box the needle', 'Turn the bezel until the', 'orienting arrow sits under', 'the red needle: red in the shed.', 60, 60),
         ('3. Read and walk', 'Read the bearing at the', 'index line (60\u00b0 here).', 'Keep the needle boxed and go.', 60, 60)]
for i, (a, b, c, d, bz, nd) in enumerate(steps):
    x = 20 + i * 262
    p.append(panel(x, 40, 248, 400) + t(x + 124, 66, a, 15, weight=700))
    p.append(compass(x + 124, 230, -bz if i else 0, -60 if i == 0 else -60, 0.78))
    if i == 2: p.append(t(x + 150, 152, '60\u00b0', 13, weight=700, anchor='start', fill='#B4531A'))
    p += [t(x + 124, 382, b, 12), t(x + 124, 398, c, 12), t(x + 124, 414, d, 12)]
p.append(t(400, 462, 'Pick a landmark (a tree or rock) in line with the arrow, walk to it, then sight the next one.', 13, weight=700))
write(P('take-bearing.svg'), svg(800, 476, ''.join(p), 'Three steps to take a compass bearing: point the travel arrow, turn the bezel to box the needle, read the bearing'))

# 3. Contours and terrain features
p = [t(400, 24, 'Contour lines show the shape of the land', 17, weight=700)]
p.append(panel(6, 40, 788, 170) + t(400, 64, 'A hill seen from the side, and the same hill on a map', 14, weight=700))
p.append('<path d="M40 190 C 120 190, 150 90, 220 90 C 280 90, 300 190, 380 190 Z" fill="#E9DCC8" stroke="%s"/>' % BROWN)
for i, h in enumerate((170, 150, 130, 110)):
    p.append('<path d="M40 %d H380" stroke="%s" stroke-dasharray="4 4" opacity="0.6"/>' % (h, BROWN))
p.append(t(30, 174, '20 m', 10, anchor='end') + t(30, 134, '60 m', 10, anchor='end'))
cx, cy = 600, 134
for i, (rx, ry) in enumerate(((130, 46), (98, 35), (66, 24), (34, 12))):
    p.append('<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="none" stroke="%s" stroke-width="%s"/>' % (cx - i * 6, cy, rx, ry, BROWN, 2.5 if i == 0 else 1.5))
p.append(t(600, 200, 'Close lines = steep. Far apart = gentle.', 12, weight=700))
p.append(panel(6, 220, 788, 230) + t(400, 244, 'Five terrain features to find on a map and on the ground', 14, weight=700))
def feat(x, kind):
    g = []
    if kind == 'hill':
        for r in (44, 30, 16): g.append('<circle cx="%d" cy="340" r="%d" fill="none" stroke="%s" stroke-width="1.5"/>' % (x, r, BROWN))
    if kind == 'ridge':
        for r in (50, 36, 22): g.append('<ellipse cx="%d" cy="340" rx="%d" ry="%d" fill="none" stroke="%s" stroke-width="1.5"/>' % (x, r * 1.4, r * 0.5, BROWN))
    if kind == 'saddle':
        for dx in (-30, 30):
            for r in (22, 12): g.append('<circle cx="%d" cy="340" r="%d" fill="none" stroke="%s" stroke-width="1.5"/>' % (x + dx, r, BROWN))
        g.append('<path d="M%d 300 C %d 320, %d 320, %d 300 M%d 380 C %d 360, %d 360, %d 380" fill="none" stroke="%s" stroke-width="1.5"/>' % (x - 56, x - 10, x + 10, x + 56, x - 56, x - 10, x + 10, x + 56, BROWN))
    if kind == 'valley':
        for i, w in enumerate((50, 36, 22)):
            y = 300 + i * 22
            g.append('<path d="M%d %d L%d %d L%d %d" fill="none" stroke="%s" stroke-width="1.5"/>' % (x - 50, y, x, y + 26 + i * 6, x + 50, y, BROWN))
        g.append('<path d="M%d 312 V384" stroke="%s" stroke-width="2"/>' % (x, BLUE))
    if kind == 'depression':
        for r in (40, 24):
            g.append('<circle cx="%d" cy="340" r="%d" fill="none" stroke="%s" stroke-width="1.5"/>' % (x, r, BROWN))
            for a in range(0, 360, 30):
                ar = math.radians(a)
                g.append('<path d="M%.1f %.1f L%.1f %.1f" stroke="%s" stroke-width="1.5"/>' % (x + r * math.cos(ar), 340 + r * math.sin(ar), x + (r - 6) * math.cos(ar), 340 + (r - 6) * math.sin(ar), BROWN))
    return ''.join(g)
for i, (k, name, d) in enumerate([('hill', 'Hill', 'circles get smaller to the top'), ('ridge', 'Ridge', 'a long, high line of ground'), ('saddle', 'Saddle', 'low spot between two hills'), ('valley', 'Valley', 'V shapes point uphill'), ('depression', 'Depression', 'tick marks point down into it')]):
    x = 86 + i * 157
    p.append(feat(x, k) + t(x, 418, name, 14, weight=700) + t(x, 436, d, 10))
write(P('contours.svg'), svg(800, 458, ''.join(p), 'A hill in side view and as contour lines, plus map patterns for a hill, ridge, saddle, valley and depression'))

# 4. Topo symbols
p = [t(400, 24, 'Common topographic map symbols', 17, weight=700)]
syms = [('Contour line', lambda x, y: '<path d="M%d %d c 20 -14, 40 14, 60 0" fill="none" stroke="%s" stroke-width="1.5"/>' % (x - 30, y, BROWN)),
        ('Index contour', lambda x, y: '<path d="M%d %d c 20 -14, 40 14, 60 0" fill="none" stroke="%s" stroke-width="3"/>' % (x - 30, y, BROWN) + t(x, y - 6, '400', 9, fill=BROWN)),
        ('Woods', lambda x, y: '<rect x="%d" y="%d" width="60" height="30" fill="%s"/>' % (x - 30, y - 15, WOODS)),
        ('Stream', lambda x, y: '<path d="M%d %d c 15 -10, 30 10, 60 -4" fill="none" stroke="%s" stroke-width="2"/>' % (x - 30, y, BLUE)),
        ('Lake or pond', lambda x, y: '<ellipse cx="%d" cy="%d" rx="30" ry="15" fill="#BFDDF3" stroke="%s"/>' % (x, y, BLUE)),
        ('Marsh', lambda x, y: ''.join('<path d="M%d %d h14" stroke="%s" stroke-width="2"/><path d="M%d %d v-6 M%d %d v-8 M%d %d v-6" stroke="%s"/>' % (x - 30 + i * 22, y + 6, BLUE, x - 27 + i * 22, y + 6, x - 23 + i * 22, y + 6, x - 19 + i * 22, y + 6, BLUE) for i in range(3))),
        ('Paved road', lambda x, y: '<path d="M%d %d h60 M%d %d h60" stroke="#111" stroke-width="1.5"/><path d="M%d %d h60" stroke="#E07A5F" stroke-width="4"/>' % (x - 30, y - 4, x - 30, y + 4, x - 30, y)),
        ('Trail', lambda x, y: '<path d="M%d %d h60" stroke="#111" stroke-width="1.5" stroke-dasharray="6 4"/>' % (x - 30, y)),
        ('Building', lambda x, y: '<rect x="%d" y="%d" width="12" height="12" fill="#111"/><rect x="%d" y="%d" width="10" height="10" fill="#111"/>' % (x - 16, y - 6, x + 6, y - 4)),
        ('Railroad', lambda x, y: '<path d="M%d %d h60" stroke="#111" stroke-width="1.5"/>' % (x - 30, y) + ''.join('<path d="M%d %d v8" stroke="#111"/>' % (x - 26 + i * 8, y - 4) for i in range(8))),
        ('Power line', lambda x, y: '<path d="M%d %d h60" stroke="#111"/>' % (x - 30, y) + ''.join('<circle cx="%d" cy="%d" r="2.5" fill="#111"/>' % (x - 24 + i * 24, y) for i in range(3))),
        ('Benchmark', lambda x, y: t(x, y + 5, 'BM \u00d7 512', 12)),
        ('Cemetery', lambda x, y: '<rect x="%d" y="%d" width="44" height="26" fill="none" stroke="#111"/>' % (x - 22, y - 13) + t(x, y + 5, '\u271d \u271d', 12)),
        ('School', lambda x, y: '<rect x="%d" y="%d" width="14" height="14" fill="#111"/><path d="M%d %d l7 -8 l7 8" fill="#111"/>' % (x - 7, y - 4, x - 7, y - 4)),
        ('Spring', lambda x, y: '<circle cx="%d" cy="%d" r="4" fill="none" stroke="%s" stroke-width="2"/><path d="M%d %d c 10 -6, 20 6, 30 0" fill="none" stroke="%s" stroke-width="2"/>' % (x - 16, y, BLUE, x - 12, y, BLUE)),
        ('Mine or quarry', lambda x, y: t(x, y + 6, '\u2692', 18))]
for i, (name, fn) in enumerate(syms):
    col = i % 4; row = i // 4
    x = 110 + col * 194; y = 74 + row * 76
    p.append('<rect x="%d" y="%d" width="176" height="64" rx="8" fill="#F7F5EF" stroke="%s"/>' % (x - 88, y - 26, LINE))
    p.append(fn(x, y) + t(x, y + 32, name, 12, weight=700))
p.append(t(400, 376, 'Colors: brown = land shape, blue = water, green = vegetation, black = things people built.', 13, weight=700))
write(P('topo-symbols.svg'), svg(800, 390, ''.join(p), 'Sixteen common topographic map symbols including contour lines, woods, streams, roads, trails, buildings and benchmarks'))

# 5. Declination
p = [t(400, 24, 'Declination: true north and magnetic north', 17, weight=700)]
cx, cy = 200, 300
p.append('<path d="M%d %d V80" stroke="#111" stroke-width="3"/><path d="M%d 66 l6 14 h-12 z" fill="#111"/>' % (cx, cy, cx) + t(cx, 58, '\u2605 True north (TN)', 13, weight=700))
a = math.radians(4 * 4)
p.append('<path d="M%d %d L%.0f %.0f" stroke="%s" stroke-width="3"/>' % (cx, cy, cx + 220 * math.sin(a), cy - 220 * math.cos(a), RED) + t(cx + 220 * math.sin(a) + 8, cy - 220 * math.cos(a) - 6, 'Magnetic north (MN)', 13, weight=700, fill=RED, anchor='start'))
p.append('<path d="M%d %d A80 80 0 0 1 %.0f %.0f" stroke="#B4531A" stroke-width="2" fill="none"/>' % (cx, cy - 80, cx + 80 * math.sin(a), cy - 80 * math.cos(a)) + t(cx + 30, cy - 50, 'declination', 11, anchor='start'))
p.append(t(cx, cy + 30, 'Diagram exaggerated', 11))
tx = 450
lines = [('Your compass points to magnetic north, but', False), ('maps are drawn to true north. The angle between', False), ('them is declination. It changes from place to place', False), ('and slowly over the years.', False), ('', False), ('Find yours on the map\u2019s declination diagram.', True), ('', False), ('East declination (most of the western U.S.):', True), ('magnetic bearing = map bearing \u2212 declination', False), ('West declination (most of the eastern U.S.):', True), ('magnetic bearing = map bearing + declination', False), ('', False), ('Easier: draw magnetic north lines on your map,', True), ('then you never have to do the math.', True)]
for i, (l, b) in enumerate(lines):
    if l: p.append(t(tx, 80 + i * 20, l, 12, anchor='start', weight=700 if b else 400))
p.append(t(400, 372, 'Ignore 10 degrees of declination over 1 kilometer and you\u2019ll miss by about 175 meters.', 13, weight=700))
write(P('declination.svg'), svg(800, 386, ''.join(p), 'True north and magnetic north arrows with the declination angle between them, and rules for adjusting a bearing'))

# 6. Techniques
p = [t(400, 24, 'Orienteering techniques on one map', 17, weight=700)]
p.append('<rect x="20" y="40" width="760" height="380" rx="8" fill="#FFFFFF" stroke="%s"/>' % LINE)
p.append('<path d="M20 120 Q 300 150 520 110 T 780 140" stroke="#111" stroke-width="2" stroke-dasharray="7 5" fill="none"/>' + t(110, 112, 'trail (handrail)', 12, weight=700))
p.append('<path d="M640 40 C 620 150, 690 260, 650 420" stroke="%s" stroke-width="3" fill="none"/>' % BLUE + t(700, 300, 'stream', 12, weight=700, fill=BLUE) + t(700, 316, '(catching', 11) + t(700, 330, 'feature)', 11))
p.append('<ellipse cx="330" cy="300" rx="110" ry="60" fill="%s"/>' % WOODS + t(330, 304, 'thick woods', 12))
p.append('<path d="M60 380 L 66 368 L 72 380 Z" fill="#7A3B8F"/>' + t(66, 400, 'start', 12, weight=700))
p.append('<circle cx="250" cy="130" r="10" fill="none" stroke="#7A3B8F" stroke-width="3"/>' + t(250, 160, 'trail bend', 11, weight=700) + t(250, 174, '(attack point)', 11))
p.append('<circle cx="560" cy="250" r="14" fill="none" stroke="#7A3B8F" stroke-width="3"/>' + t(560, 230, 'control', 12, weight=700, fill='#7A3B8F'))
p.append('<path d="M66 372 L 240 136" stroke="#B4531A" stroke-width="2.5"/><path d="M260 132 L 552 244" stroke="#B4531A" stroke-width="2.5" stroke-dasharray="5 4"/>')
p.append('<path d="M66 372 L 650 330" stroke="#6B7075" stroke-width="2" stroke-dasharray="2 5"/>' + '<path d="M650 330 L 645 300 L 630 264 L 575 256" stroke="#6B7075" stroke-width="2" fill="none" stroke-dasharray="2 5"/>' + t(420, 372, 'aiming off: aim to one side of the stream,', 11, fill='#6B7075') + t(420, 386, 'then you know which way to turn', 11, fill='#6B7075'))
p.append(t(400, 444, 'Rough orienteering on the easy legs (trail), fine orienteering for the last bit from the attack point.', 12, weight=700))
write(P('nav-techniques.svg'), svg(800, 458, ''.join(p), 'A sample orienteering map showing a handrail trail, an attack point, a catching feature stream and aiming off to reach a control'))
print('orienteering figures written')

# 7. Control description sheet
p = [t(400, 24, 'Reading a control description sheet', 17, weight=700)]
x0, y0, cw, rh = 40, 50, 46, 30
p.append('<rect x="%d" y="%d" width="%d" height="%d" fill="#FFFFFF" stroke="#111" stroke-width="2"/>' % (x0, y0, cw * 8, rh * 7))
p.append(t(x0 + cw * 4, y0 + 20, 'Troop meet  \u2022  Yellow course', 12, weight=700))
p.append('<path d="M%d %d h%d" stroke="#111"/>' % (x0, y0 + rh, cw * 8))
p.append(t(x0 + cw * 2, y0 + rh + 20, 'Length 2.1 km', 11) + t(x0 + cw * 6, y0 + rh + 20, 'Climb 40 m', 11))
for c in range(9):
    p.append('<path d="M%d %d V%d" stroke="#111" stroke-width="%s"/>' % (x0 + c * cw, y0 + rh * 2, y0 + rh * 7, 2 if c in (0, 3, 6, 8) else 1))
for r in range(2, 8):
    p.append('<path d="M%d %d h%d" stroke="#111" stroke-width="%s"/>' % (x0, y0 + r * rh, cw * 8, 2 if r % 3 == 2 else 1))
for c, L in enumerate('ABCDEFGH'):
    p.append(t(x0 + c * cw + cw / 2, y0 + rh * 2 + 20, L, 13, weight=700, fill='#B4531A'))
rows = [['\u25b3', '', '', 'path', '', '', 'bend', ''], ['1', '31', '', 'boulder', '', '1 m', 'N side', ''], ['2', '47', 'east', 'pit', 'dry', '', 'foot', 'water'], ['3', '52', '', 'stream', '', '', 'bend', '']]
for r, row in enumerate(rows):
    for c, v in enumerate(row):
        p.append(t(x0 + c * cw + cw / 2, y0 + rh * (3 + r) + 20, v, 11))
legend = ['A  Control number (visit in order)', 'B  Code on the flag, to check you\u2019re right', 'C  Which one, if several match', 'D  The feature: boulder, pit, path', 'E  More about it: dry, overgrown, ruined', 'F  Size, like 1 m high', 'G  Where the flag is: north side, foot, bend', 'H  Extras: water, first aid', '\u25b3  Start triangle']
for i, l in enumerate(legend):
    p.append(t(450, 74 + i * 24, l, 12, anchor='start', weight=700 if i == 8 else 400))
p.append(t(400, 294, 'Real sheets use small picture symbols in each box. Learn 20 of them from the IOF symbol chart.', 12, weight=700))
write(P('control-description.svg'), svg(800, 308, ''.join(p), 'A sample control description sheet with columns A to H explained'))
print('control sheet written')
