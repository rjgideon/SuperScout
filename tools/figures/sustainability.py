#!/usr/bin/env python3
"""Draw the Sustainability guide figures. Run: python3 tools/figures/sustainability.py assets/fig"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; BLUE = '#2E6DA4'

# 1. Three parts
p = [t(400, 24, 'Sustainability balances three things', 17, weight=700)]
circles = [(330, 175, '#4E9A47', 'Environment', 'clean air, water, soil'), (470, 175, '#E58F2A', 'Economy', 'jobs, fair costs'), (400, 295, '#3E7CB1', 'Society', 'health, safety, fairness')]
for x, y, col, a, b in circles:
    p.append('<circle cx="%d" cy="%d" r="105" fill="%s" fill-opacity="0.35" stroke="%s" stroke-width="2"/>' % (x, y, col, col))
lab = [(285, 150, 'Environment', 'clean air, water, soil'), (515, 150, 'Economy', 'jobs, fair costs'), (400, 345, 'Society', 'health, safety, fairness')]
for x, y, a, b in lab:
    p.append(t(x, y, a, 15, weight=700) + t(x, y + 18, b, 11))
p.append(t(400, 220, 'Sustainable', 13, weight=700) + t(400, 236, 'choices', 13, weight=700))
p.append(t(680, 380, 'Example: a bike path is', 11, anchor='end') + t(680, 394, 'good for all three.', 11, anchor='end'))
write(P('three-pillars.svg'), svg(800, 430, ''.join(p), 'Three overlapping circles for environment, economy and society, with sustainable choices in the middle'))

# 2. Water path
p = [arrow_defs('#2E6DA4', 'ab'), t(400, 24, 'Where your water comes from and goes', 17, weight=700)]
stops = [(90, 'Lake, river', 'or aquifer'), (250, 'Water treatment', 'plant cleans it'), (410, 'Pipes and', 'towers to homes'), (570, 'Drains and', 'sewer pipes'), (730, 'Wastewater plant', 'cleans it again')]
for i, (x, a, b) in enumerate(stops):
    p.append('<circle cx="%d" cy="110" r="46" fill="#E3ECF7" stroke="%s" stroke-width="2"/>' % (x, BLUE) + t(x, 116, str(i + 1), 22, weight=700, fill=BLUE))
    p += [t(x, 180, a, 13, weight=700), t(x, 198, b, 12)]
    if i < 4: p.append('<path d="M%d 110 H%d" stroke="%s" stroke-width="3" marker-end="url(#ab)"/>' % (x + 50, x + 108, BLUE))
p.append('<path d="M730 230 C 730 280, 90 280, 90 230" stroke="%s" stroke-width="3" fill="none" stroke-dasharray="6 4" marker-end="url(#ab)"/>' % BLUE + t(400, 290, 'Cleaned water returns to the river, and the cycle starts again downstream.', 13, weight=700))
p.append(t(400, 316, 'With a well or septic tank, steps 2 and 5 happen right on your property.', 12))
write(P('water-path.svg'), svg(800, 330, ''.join(p), 'The path of community water from a lake or aquifer through treatment, homes, sewers and wastewater treatment back to a river'))

# 3. Compost
p = [t(400, 24, 'Composting food scraps', 17, weight=700)]
p.append(panel(6, 40, 250, 240) + t(131, 66, 'Greens (nitrogen)', 15, weight=700, fill='#3E7D4F'))
for i, l in enumerate(['Fruit and vegetable scraps', 'Coffee grounds', 'Fresh grass clippings', 'Plant trimmings']):
    p.append(t(30, 100 + i * 26, '\u2022 ' + l, 12, anchor='start'))
p.append(panel(544, 40, 250, 240) + t(669, 66, 'Browns (carbon)', 15, weight=700, fill='#7A4A1E'))
for i, l in enumerate(['Dry leaves', 'Shredded cardboard and paper', 'Straw', 'Wood chips']):
    p.append(t(568, 100 + i * 26, '\u2022 ' + l, 12, anchor='start'))
p.append('<path d="M300 250 L320 110 H480 L500 250 Z" fill="#6B4E31" stroke="%s"/>' % DARK)
for i, col in enumerate(['#3E7D4F', '#A8742F', '#3E7D4F', '#A8742F', '#3E7D4F']):
    p.append('<rect x="%d" y="%d" width="%d" height="20" fill="%s" opacity="0.8"/>' % (312 - i * -2, 226 - i * 24, 176 - i * 6, col))
p.append(t(400, 100, 'Layer them, keep it damp', 12, weight=700) + t(400, 268, 'Turn it every week or two', 12, weight=700))
p.append(t(400, 304, 'Keep out meat, dairy and oily food: they smell and attract animals. In a few months you get rich soil.', 12, weight=700))
write(P('compost.svg'), svg(800, 318, ''.join(p), 'A compost pile layered with green nitrogen-rich scraps and brown carbon-rich materials'))

# 4. Energy sources
p = [t(400, 24, 'Where energy comes from', 17, weight=700)]
def icon(kind, x, y):
    if kind == 'coal': return '<path d="M%d %d l20 -24 l24 6 l12 20 l-18 16 l-28 -4 z" fill="#2B2F33"/>' % (x - 28, y + 10)
    if kind == 'gas': return '<path d="M%d %d c -20 -20, 0 -30, 0 -50 c 0 20, 20 30, 0 50 z" fill="#3E7CB1"/>' % (x, y + 24)
    if kind == 'oil': return '<path d="M%d %d c -16 -20, -16 -30, 0 -50 c 16 20, 16 30, 0 50 z" fill="#111"/>' % (x, y + 24)
    if kind == 'nuclear': return '<circle cx="%d" cy="%d" r="8" fill="#E5A61B"/>' % (x, y) + ''.join('<ellipse cx="%d" cy="%d" rx="28" ry="9" fill="none" stroke="#E5A61B" stroke-width="2" transform="rotate(%d %d %d)"/>' % (x, y, a, x, y) for a in (0, 60, 120))
    if kind == 'solar': return '<circle cx="%d" cy="%d" r="14" fill="#F2C14E"/>' % (x, y) + ''.join('<path d="M%.0f %.0f L%.0f %.0f" stroke="#F2C14E" stroke-width="3"/>' % (x + 18 * math.cos(math.radians(a)), y + 18 * math.sin(math.radians(a)), x + 26 * math.cos(math.radians(a)), y + 26 * math.sin(math.radians(a))) for a in range(0, 360, 45))
    if kind == 'wind': return '<path d="M%d %d V%d" stroke="#6B7075" stroke-width="3"/>' % (x, y, y + 30) + ''.join('<path d="M%d %d L%.0f %.0f" stroke="#6B7075" stroke-width="5" stroke-linecap="round"/>' % (x, y, x + 26 * math.cos(math.radians(a)), y + 26 * math.sin(math.radians(a))) for a in (-90, 30, 150))
    if kind == 'hydro': return '<path d="M%d %d h50 l-8 40 h-34 z" fill="#9AA0A6"/><path d="M%d %d h24" stroke="%s" stroke-width="4"/>' % (x - 25, y - 20, x - 12, y + 24, BLUE)
    if kind == 'geo': return '<path d="M%d %d h56 l-10 -20 h-36 z" fill="#8B5A2B"/><path d="M%d %d q6 -10 0 -20 q-6 -10 0 -20" stroke="#B9BEC5" stroke-width="3" fill="none"/>' % (x - 28, y + 24, x, y + 4)
p.append(panel(6, 40, 386, 260) + t(199, 66, 'Nonrenewable: will run out', 15, weight=700, fill=RUST))
for i, (k, n) in enumerate([('coal', 'Coal'), ('gas', 'Natural gas'), ('oil', 'Petroleum'), ('nuclear', 'Nuclear (uranium)')]):
    x = 100 + (i % 2) * 200; y = 120 + (i // 2) * 100
    p.append(icon(k, x, y) + t(x, y + 54, n, 13, weight=700))
p.append(panel(408, 40, 386, 260) + t(601, 66, 'Renewable: nature refills it', 15, weight=700, fill='#3E7D4F'))
for i, (k, n) in enumerate([('solar', 'Solar'), ('wind', 'Wind'), ('hydro', 'Hydropower'), ('geo', 'Geothermal')]):
    x = 500 + (i % 2) * 200; y = 120 + (i // 2) * 100
    p.append(icon(k, x, y) + t(x, y + 54, n, 13, weight=700))
p.append(t(400, 324, 'Every source has trade-offs: cost, pollution, land use, and whether it works all day and night.', 13, weight=700))
write(P('energy-sources.svg'), svg(800, 338, ''.join(p), 'Nonrenewable energy sources coal, natural gas, petroleum and nuclear beside renewable solar, wind, hydropower and geothermal'))

# 5. Waste hierarchy
p = [t(400, 24, 'Better choices for stuff, from best to worst', 17, weight=700)]
levels = [('Refuse and reduce', 'Don\u2019t buy what you don\u2019t need', '#2E7D4F'), ('Reuse and repair', 'Fix it, hand it down, donate it', '#4E9A47'), ('Recycle', 'Turn it into something new', '#9CBF4A'), ('Recover', 'Compost or make energy from it', '#E5A61B'), ('Landfill', 'Last choice', '#C0392B')]
for i, (a, b, col) in enumerate(levels):
    w = 640 - i * 110; x = 400 - w / 2; y = 44 + i * 54
    p.append('<rect x="%d" y="%d" width="%d" height="46" rx="8" fill="%s"/>' % (x, y, w, col))
    p.append(t(400, y + 21, a, 14, weight=700, fill='#FFFFFF') + t(400, y + 38, b, 11, fill='#FFFFFF'))
p.append(t(400, 334, 'Recycling helps, but using less in the first place saves the most.', 13, weight=700))
write(P('waste-hierarchy.svg'), svg(800, 348, ''.join(p), 'Waste choices from best to worst: refuse and reduce, reuse and repair, recycle, recover, landfill'))
print('sustainability figures written')
