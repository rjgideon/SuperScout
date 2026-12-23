#!/usr/bin/env python3
"""Draw the Automotive Maintenance guide figures. Run: python3 tools/figures/automotive.py assets/fig"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
STEEL = '#9AA0A6'; DARK = '#3A3F44'; FUEL = '#CFE3F2'; FIRE = '#F2C14E'; RED = '#C0392B'; YEL = '#E0A100'

# 1. Four-stroke cycle
def cyl(ox, piston_y, intake_open, exhaust_open, fill, spark=False, arrows=''):
    g = []
    g.append('<rect x="%d" y="70" width="110" height="170" fill="%s" stroke="%s" stroke-width="3"/>' % (ox + 40, fill, DARK))
    g.append('<rect x="%d" y="54" width="150" height="20" fill="%s"/>' % (ox + 20, DARK))
    # ports
    g.append('<rect x="%d" y="34" width="26" height="24" fill="%s"/><rect x="%d" y="34" width="26" height="24" fill="%s"/>' % (ox + 50, FUEL, ox + 114, '#D7D2CC'))
    ly = 82 if intake_open else 72; ry = 82 if exhaust_open else 72
    g.append('<path d="M%d 40 V%d M%d %d h24" stroke="%s" stroke-width="4"/>' % (ox + 63, ly, ox + 51, ly, GREEN))
    g.append('<path d="M%d 40 V%d M%d %d h24" stroke="%s" stroke-width="4"/>' % (ox + 127, ry, ox + 115, ry, RUST))
    g.append('<rect x="%d" y="40" width="10" height="34" fill="#C9CDD1" stroke="%s"/>' % (ox + 90, DARK))
    if spark:
        g.append('<path d="M%d 80 l-12 16 h10 l-6 16 l18 -22 h-10 l6 -10 z" fill="%s" stroke="%s"/>' % (ox + 100, FIRE, RUST))
    g.append('<rect x="%d" y="%d" width="104" height="44" rx="4" fill="%s" stroke="%s" stroke-width="2"/>' % (ox + 43, piston_y, STEEL, DARK))
    g.append('<path d="M%d %d L%d 270" stroke="%s" stroke-width="10"/>' % (ox + 95, piston_y + 30, ox + 95 + (14 if piston_y > 150 else -14), DARK))
    g.append('<circle cx="%d" cy="282" r="22" fill="none" stroke="%s" stroke-width="4"/>' % (ox + 95, DARK))
    g.append(arrows)
    return ''.join(g)
p = [arrow_defs(), t(380, 22, 'The four-stroke cycle in a gasoline engine', 17, weight=700)]
steps = [('1. Intake', 'Piston moves down, intake', 'valve opens, air and fuel', 'are pulled in', 180, True, False, FUEL, False, 'down'),
         ('2. Compression', 'Both valves close, piston', 'moves up and squeezes', 'the mixture', 90, False, False, '#B9D6EE', False, 'up'),
         ('3. Power', 'Spark plug fires, the burning', 'gas pushes the piston down', 'and turns the crankshaft', 180, False, False, '#F8D27A', True, 'down'),
         ('4. Exhaust', 'Piston moves up, exhaust', 'valve opens, burned gas', 'is pushed out', 90, False, True, '#E3DED8', False, 'up')]
for i, (name, a, b, c, py, io, eo, fill, sp, d) in enumerate(steps):
    ox = 4 + i * 190
    ar = '<path d="M%d %d V%d" stroke="#B4531A" stroke-width="4" marker-end="url(#ah)"/>' % (ox + 172, 130 if d == 'down' else 200, 200 if d == 'down' else 130)
    p.append(cyl(ox, py, io, eo, fill, sp, ar))
    p += [t(ox + 95, 330, name, 16, weight=700), t(ox + 95, 352, a, 12), t(ox + 95, 368, b, 12), t(ox + 95, 384, c, 12)]
p.append(t(380, 408, 'Diesel engines skip the spark plug: they squeeze air so hard it gets hot enough to light the fuel.', 13, weight=700))
write(P('four-stroke.svg'), svg(764, 420, ''.join(p), 'Intake, compression, power and exhaust strokes of a gasoline engine'))

# 2. Jumper cables
def batt(x, y, label):
    return ('<rect x="%d" y="%d" width="170" height="100" rx="8" fill="#2B2F33"/>' % (x, y) +
            '<rect x="%d" y="%d" width="26" height="16" fill="%s"/><rect x="%d" y="%d" width="26" height="16" fill="%s"/>' % (x + 22, y - 14, RED, x + 122, y - 14, '#111') +
            t(x + 35, y + 34, '+', 26, weight=700, fill='#FFFFFF') + t(x + 135, y + 34, '\u2212', 26, weight=700, fill='#FFFFFF') + t(x + 85, y + 74, label, 14, weight=700, fill='#FFFFFF'))
p = [t(400, 24, 'Jump-starting: connect in this order', 17, weight=700)]
p.append(batt(60, 130, 'DEAD battery')); p.append(batt(560, 130, 'GOOD battery'))
p.append('<rect x="220" y="250" width="150" height="60" rx="6" fill="%s" stroke="%s"/>' % (STEEL, DARK) + t(295, 276, 'Bare metal on the', 12, weight=700) + t(295, 294, 'dead car\u2019s engine', 12, weight=700))
p.append('<path d="M95 116 C 200 50, 520 50, 595 116" fill="none" stroke="%s" stroke-width="6"/>' % RED)
p.append('<path d="M695 116 C 780 120, 790 300, 600 300 L392 282" fill="none" stroke="#111" stroke-width="6"/>')
for (x, y, n) in [(95, 108, '1'), (595, 108, '2'), (695, 108, '3'), (392, 282, '4')]:
    p.append('<circle cx="%d" cy="%d" r="15" fill="#F2C14E" stroke="%s" stroke-width="2"/>' % (x, y, DARK) + t(x, y + 6, n, 16, weight=700))
p.append(t(400, 344, '1 Red to dead +    2 Red to good +    3 Black to good \u2212    4 Black to bare metal, away from the battery', 13, weight=700))
p.append(t(400, 366, 'Start the good car, wait a few minutes, start the dead car, then remove the cables in reverse order (4, 3, 2, 1).', 13))
write(P('jump-start.svg'), svg(800, 380, ''.join(p), 'Jumper cable order: red to dead positive, red to good positive, black to good negative, black to bare metal on the dead car'))

# 3. Tire sidewall and tread
p = [panel(6, 6, 470, 300), t(241, 34, 'Reading the sidewall', 16, weight=700)]
parts = [('P', 26), ('215', 58), ('/', 18), ('65', 40), ('R', 26), ('16', 40), ('95', 40), ('H', 26)]
x = 241 - (sum(w for _, w in parts) + 6 * 7) / 2
cols = ['#B4531A', '#1F4D3A', None, '#2E6DA4', '#7A4A1E', '#6B3FA0', '#2E7D4F', '#C0392B']
p.append('<rect x="24" y="52" width="434" height="64" rx="10" fill="#2B2F33"/>')
for (code, w), col in zip(parts, cols):
    p.append(t(x + w / 2, 96, code, 28, weight=700, fill='#FFFFFF'))
    if col: p.append('<rect x="%d" y="104" width="%d" height="5" fill="%s"/>' % (x, w, col))
    x += w + 6
rows = [('P', 'Passenger tire'), ('215', 'Width: 215 mm'), ('65', 'Sidewall height: 65% of width'), ('R', 'Radial construction'), ('16', 'Fits a 16-inch wheel'), ('95', 'Load index (how much weight)'), ('H', 'Speed rating (H = 130 mph)')]
for i, (code, lab) in enumerate(rows):
    col = [c for c in cols if c][i]
    y = 146 + i * 20
    p.append('<rect x="60" y="%d" width="12" height="12" fill="%s"/>' % (y - 11, col) + t(82, y, '<tspan font-weight="700">' + code + '</tspan>  ' + lab, 13, anchor='start'))
p.append(t(241, 296, 'The right air pressure is on the driver\u2019s door sticker, not the tire.', 12, weight=700))
ox = 486
p += [panel(ox, 6, 300, 300), t(ox + 150, 34, 'Tread wear bars', 16, weight=700)]
for i in range(5):
    x = ox + 40 + i * 46
    p.append('<rect x="%d" y="60" width="34" height="150" rx="4" fill="#3A3F44"/>' % x)
for i in range(4):
    x = ox + 74 + i * 46
    p.append('<rect x="%d" y="128" width="12" height="16" fill="#9AA0A6"/>' % x)
p.append('<path d="M%d 136 H%d" stroke="#B4531A" stroke-width="2"/>' % (ox + 20, ox + 36) + t(ox + 28, 124, 'bar', 11))
p.append(t(ox + 150, 234, 'Small raised bars sit in the grooves.', 12))
p.append(t(ox + 150, 252, 'When the tread wears down level with', 12) + t(ox + 150, 268, 'them (2/32 inch), replace the tire.', 12))
p.append(t(ox + 150, 290, 'Penny test: see all of Lincoln\u2019s head? Replace.', 11, weight=700))
write(P('tire-sidewall.svg'), svg(792, 312, ''.join(p), 'A tire sidewall code explained, and tread wear bars'))

# 4. Under the hood
p = [arrow_defs(), t(400, 24, 'Under the hood: what to check (every car is a little different)', 17, weight=700)]
p.append('<path d="M120 50 H680 Q720 50 720 90 V380 H80 V90 Q80 50 120 50 Z" fill="#EDEBE6" stroke="%s" stroke-width="3"/>' % DARK)
p.append('<rect x="300" y="150" width="200" height="150" rx="14" fill="#6B7075" stroke="%s" stroke-width="2"/>' % DARK + t(400, 232, 'ENGINE', 18, weight=700, fill='#FFFFFF'))
parts = [
    (430, 170, 'circle', '#F2C14E', 'Oil fill cap', 430, 138, 'middle'),
    (350, 290, 'ring', '#F2C14E', 'Oil dipstick (yellow loop)', 350, 336, 'middle'),
    (180, 110, 'tank', '#F5F5F5', 'Coolant reservoir', 216, 116, 'start'),
    (640, 120, 'tank', '#E9E3C9', 'Brake fluid', 640, 168, 'middle'),
    (150, 336, 'tank', '#CFE3F2', 'Washer fluid', 150, 296, 'middle'),
    (620, 300, 'battery', '#2B2F33', 'Battery', 620, 348, 'middle'),
    (560, 230, 'box', '#3A3F44', 'Fuse box', 560, 206, 'middle'),
    (200, 220, 'airbox', '#3A3F44', 'Air filter box', 200, 184, 'middle'),
    (470, 320, 'ring', '#C0392B', 'Transmission dipstick (some cars)', 470, 368, 'middle'),
]
for (x, y, kind, col, lab, lx, ly, anchor) in parts:
    if kind == 'circle': p.append('<circle cx="%d" cy="%d" r="14" fill="%s" stroke="%s" stroke-width="2"/>' % (x, y, col, DARK))
    elif kind == 'ring': p.append('<circle cx="%d" cy="%d" r="11" fill="none" stroke="%s" stroke-width="5"/>' % (x, y, col))
    elif kind == 'tank': p.append('<rect x="%d" y="%d" width="50" height="40" rx="8" fill="%s" stroke="%s" stroke-width="2"/><rect x="%d" y="%d" width="20" height="10" rx="3" fill="%s"/>' % (x - 25, y - 20, col, DARK, x - 10, y - 28, '#2E6DA4' if 'Washer' in lab else ('#F2C14E' if 'Coolant' in lab else DARK)))
    elif kind == 'battery': p.append('<rect x="%d" y="%d" width="80" height="54" rx="5" fill="%s"/><circle cx="%d" cy="%d" r="6" fill="%s"/><circle cx="%d" cy="%d" r="6" fill="#111"/>' % (x - 40, y - 27, col, x - 24, y - 18, RED, x + 24, y - 18))
    elif kind == 'box': p.append('<rect x="%d" y="%d" width="50" height="36" rx="4" fill="%s"/>' % (x - 25, y - 18, col))
    elif kind == 'airbox': p.append('<rect x="%d" y="%d" width="90" height="60" rx="8" fill="%s"/><path d="M%d %d h40" stroke="#6B7075" stroke-width="10"/>' % (x - 45, y - 30, col, x + 45, y))
for (x, y, kind, col, lab, lx, ly, anchor) in parts:
    w = len(lab) * 6.7 + 10
    rx = lx - 5 if anchor == 'start' else lx - w / 2
    p.append('<rect x="%d" y="%d" width="%d" height="20" rx="4" fill="#FFFFFF" stroke="%s"/>' % (rx, ly - 15, w, LINE) + t(lx, ly, lab, 12, weight=700, anchor=anchor))
p.append(t(400, 450, 'Check fluids with the engine off and cool, on level ground. Never open a hot radiator cap.', 13, weight=700))
write(P('under-hood.svg'), svg(800, 464, ''.join(p), 'Top view of an engine compartment showing where to find the oil dipstick, coolant, brake fluid, washer fluid, battery, fuse box and air filter'))

# 5. Dashboard lights
def icon(kind, x, y, col):
    if kind == 'oil': return '<path d="M%d %d h34 l10 -8 l4 6 l-10 10 h-38 z" fill="%s"/><path d="M%d %d q4 8 0 12 q-4 -4 0 -12" fill="%s"/>' % (x - 24, y, col, x + 26, y + 4, col)
    if kind == 'temp': return '<rect x="%d" y="%d" width="8" height="28" rx="4" fill="%s"/><circle cx="%d" cy="%d" r="8" fill="%s"/><path d="M%d %d q8 -5 16 0 q8 5 16 0 M%d %d q8 -5 16 0 q8 5 16 0" stroke="%s" stroke-width="3" fill="none"/>' % (x - 4, y - 24, col, x, y + 6, col, x - 16, y + 18, x - 16, y + 25, col)
    if kind == 'batt': return '<rect x="%d" y="%d" width="44" height="28" rx="3" fill="none" stroke="%s" stroke-width="4"/><path d="M%d %d h6 M%d %d h6 M%d %d v6" stroke="%s" stroke-width="3"/>' % (x - 22, y - 12, col, x - 14, y + 2, x + 8, y + 2, x + 11, y - 1, col)
    if kind == 'brake': return '<circle cx="%d" cy="%d" r="16" fill="none" stroke="%s" stroke-width="4"/><path d="M%d %d a24 24 0 0 0 0 32 M%d %d a24 24 0 0 1 0 32" fill="none" stroke="%s" stroke-width="4"/>' % (x, y, col, x - 21, y - 16, x + 21, y - 16, col) + t(x, y + 7, '!', 20, weight=700, fill=col)
    if kind == 'engine': return '<path d="M%d %d h10 v-6 h16 v6 h10 l6 6 h6 v-6 h4 v22 h-4 v-6 h-6 l-6 8 h-28 l-6 -6 h-6 v6 h-4 v-18 h4 v6 h4 z" fill="%s"/>' % (x - 22, y - 10, col)
    if kind == 'tpms': return '<path d="M%d %d q-6 -20 6 -26 h24 q12 6 6 26" fill="none" stroke="%s" stroke-width="4"/><path d="M%d %d h40" stroke="%s" stroke-width="4"/>' % (x - 20, y + 12, col, x - 22, y + 14, col) + t(x, y + 6, '!', 18, weight=700, fill=col)
    if kind == 'abs': return '<circle cx="%d" cy="%d" r="20" fill="none" stroke="%s" stroke-width="4"/>' % (x, y, col) + t(x, y + 6, 'ABS', 14, weight=700, fill=col)
    if kind == 'cruise': return '<path d="M%d %d a18 18 0 1 1 36 0" fill="none" stroke="%s" stroke-width="4"/><path d="M%d %d l10 -12" stroke="%s" stroke-width="4"/>' % (x - 18, y + 8, col, x, y + 8, col)
    if kind == 'beam': return '<path d="M%d %d q16 -18 0 -36 q-12 18 0 36 z" fill="%s"/><path d="M%d %d h-18 M%d %d h-18 M%d %d h-18" stroke="%s" stroke-width="4"/>' % (x + 4, y + 18, col, x - 4, y - 8, x - 4, y, x - 4, y + 8, col)
p = [t(400, 24, 'Dashboard lights: the color tells you how urgent', 17, weight=700)]
groups = [('RED: stop soon and safely', RED, [('oil', 'Low oil pressure'), ('temp', 'Engine too hot'), ('batt', 'Charging problem'), ('brake', 'Brake system')]),
          ('YELLOW: check soon', '#D08A00', [('engine', 'Check engine'), ('tpms', 'Low tire pressure'), ('abs', 'ABS problem')]),
          ('GREEN or BLUE: a system is on', '#2E7D4F', [('cruise', 'Cruise control'), ('beam', 'High beams (blue)')])]
y0 = 50
for gi, (title, col, items) in enumerate(groups):
    y = y0 + gi * 120
    p.append('<rect x="10" y="%d" width="780" height="108" rx="10" fill="#22262A"/>' % y)
    p.append(t(24, y + 26, title, 15, anchor='start', weight=700, fill=col if col != RED else '#FF6B5B'))
    for i, (k, lab) in enumerate(items):
        x = 110 + i * 190
        c = '#2E6DA4' if 'blue' in lab else col
        if c == RED: c = '#FF5A47'
        if c == '#2E6DA4': c = '#4EA3FF'
        p.append(icon(k, x, y + 62, c))
        p.append(t(x, y + 100, lab, 12, fill='#FFFFFF'))
write(P('dash-lights.svg'), svg(800, 412, ''.join(p), 'Dashboard warning lights grouped by color: red means stop soon, yellow means check soon, green or blue means a system is on'))

# 6. Drive trains
def car(ox, title, driven, awd=False, rwd=False):
    g = [panel(ox, 40, 250, 330), t(ox + 125, 66, title, 15, weight=700)]
    g.append('<rect x="%d" y="84" width="110" height="260" rx="40" fill="#FFFFFF" stroke="%s" stroke-width="3"/>' % (ox + 70, DARK))
    for (wx, wy, front) in [(ox + 52, 110, True), (ox + 172, 110, True), (ox + 52, 280, False), (ox + 172, 280, False)]:
        on = (front and 'f' in driven) or ((not front) and 'r' in driven)
        g.append('<rect x="%d" y="%d" width="26" height="46" rx="5" fill="%s"/>' % (wx, wy, '#B4531A' if on else '#9AA0A6'))
    g.append('<rect x="%d" y="100" width="50" height="40" rx="6" fill="#6B7075"/>' % (ox + 100) + t(ox + 125, 125, 'engine', 11, fill='#FFFFFF'))
    if rwd or awd:
        g.append('<rect x="%d" y="146" width="30" height="30" rx="4" fill="%s"/>' % (ox + 110, GREEN) + t(ox + 125, 165, 'T', 12, weight=700, fill='#FFFFFF'))
        g.append('<path d="M%d 176 V284" stroke="%s" stroke-width="6"/>' % (ox + 125, DARK))
        g.append('<circle cx="%d" cy="303" r="13" fill="%s"/>' % (ox + 125, '#2E6DA4') + '<path d="M%d 303 H%d M%d 303 H%d" stroke="%s" stroke-width="5"/>' % (ox + 78, ox + 112, ox + 138, ox + 172, DARK))
    if not rwd:
        g.append('<path d="M%d 133 H%d" stroke="%s" stroke-width="5"/>' % (ox + 78, ox + 172, DARK))
        if not awd: g.append('<rect x="%d" y="146" width="60" height="22" rx="4" fill="%s"/>' % (ox + 95, GREEN) + t(ox + 125, 162, 'transaxle', 10, fill='#FFFFFF'))
    if awd: g.append('<rect x="%d" y="190" width="30" height="24" rx="4" fill="#7A4A1E"/>' % (ox + 110) + t(ox + 125, 207, 'TC', 10, weight=700, fill='#FFFFFF'))
    return ''.join(g)
p = [t(400, 24, 'Which wheels get the power?', 17, weight=700)]
p.append(car(10, 'Front-wheel drive', 'f'))
p.append(car(275, 'Rear-wheel drive', 'r', rwd=True))
p.append(car(540, 'Four-wheel / all-wheel drive', 'fr', awd=True))
p.append('<rect x="20" y="384" width="14" height="14" fill="#B4531A"/>' + t(40, 396, 'driven wheels', 12, anchor='start'))
p.append('<rect x="150" y="384" width="14" height="14" fill="%s"/>' % GREEN + t(170, 396, 'T = transmission', 12, anchor='start'))
p.append('<circle cx="315" cy="391" r="7" fill="#2E6DA4"/>' + t(328, 396, 'differential', 12, anchor='start'))
p.append('<rect x="430" y="384" width="14" height="14" fill="#7A4A1E"/>' + t(450, 396, 'TC = transfer case', 12, anchor='start'))
p.append('<path d="M592 391 h20" stroke="%s" stroke-width="5"/>' % DARK + t(618, 396, 'driveshaft and axles', 12, anchor='start'))
write(P('drivetrain.svg'), svg(800, 410, ''.join(p), 'Top views of front-wheel, rear-wheel and four-wheel drive cars showing the engine, transmission, driveshaft, differential and driven wheels'))

# 7. Brakes
p = [arrow_defs(), t(400, 24, 'How brakes stop the car', 17, weight=700)]
# hydraulic strip
p.append(panel(6, 40, 788, 120))
p.append('<path d="M40 60 L70 120" stroke="%s" stroke-width="8"/><rect x="58" y="116" width="40" height="14" rx="4" fill="%s"/>' % (DARK, DARK) + t(70, 150, 'Pedal', 12, weight=700))
p.append('<rect x="150" y="80" width="130" height="44" rx="8" fill="%s" stroke="%s"/>' % (STEEL, DARK) + t(215, 107, 'Master cylinder', 12, weight=700))
p.append('<path d="M100 110 H146" stroke="#B4531A" stroke-width="4" marker-end="url(#ah)"/>')
p.append('<path d="M280 102 H600" stroke="#C9A227" stroke-width="6"/>' + t(435, 92, 'Brake fluid pushes through steel lines', 12, weight=700))
p.append('<path d="M560 102 H596" stroke="#B4531A" stroke-width="4" marker-end="url(#ah)"/>')
p.append('<rect x="604" y="80" width="80" height="44" rx="8" fill="%s" stroke="%s"/>' % ('#C0392B', DARK) + t(644, 107, 'Caliper', 12, weight=700, fill='#FFFFFF'))
p.append(t(740, 100, 'Squeezes', 12) + t(740, 116, 'the wheel', 12))
p.append(t(400, 152, 'ABS pumps the brakes many times a second so the wheels don\u2019t lock and you can still steer.', 12))
# disc
p.append(panel(6, 170, 388, 250) + t(200, 196, 'Disc brake', 16, weight=700))
p.append('<circle cx="170" cy="300" r="80" fill="#C9CDD1" stroke="%s" stroke-width="3"/><circle cx="170" cy="300" r="30" fill="#8E949C"/>' % DARK)
for i in range(5):
    a = i * 2 * math.pi / 5
    p.append('<circle cx="%.1f" cy="%.1f" r="5" fill="%s"/>' % (170 + 18 * math.cos(a), 300 + 18 * math.sin(a), DARK))
p.append('<path d="M210 222 A82 82 0 0 1 250 280 L226 290 A58 58 0 0 0 200 248 Z" fill="#C0392B" stroke="%s" stroke-width="2"/>' % DARK)
p.append(t(300, 250, 'Caliper and', 12, anchor='start') + t(300, 266, 'pads squeeze', 12, anchor='start') + t(300, 282, 'the rotor', 12, anchor='start'))
p.append(t(200, 404, 'Most front wheels. Cools fast, easy to check.', 12))
# drum
p.append(panel(406, 170, 388, 250) + t(600, 196, 'Drum brake', 16, weight=700))
p.append('<circle cx="570" cy="300" r="80" fill="#C9CDD1" stroke="%s" stroke-width="3"/><circle cx="570" cy="300" r="66" fill="#FFFFFF" stroke="%s"/>' % (DARK, DARK))
p.append('<path d="M520 260 A64 64 0 0 0 520 340" fill="none" stroke="#7A4A1E" stroke-width="12"/><path d="M620 260 A64 64 0 0 1 620 340" fill="none" stroke="#7A4A1E" stroke-width="12"/>')
p.append('<rect x="550" y="242" width="40" height="14" rx="3" fill="#C0392B"/><path d="M548 330 h44" stroke="%s" stroke-width="3"/>' % DARK)
p.append(t(690, 250, 'Shoes push', 12, anchor='start') + t(690, 266, 'out against', 12, anchor='start') + t(690, 282, 'the drum', 12, anchor='start'))
p.append(t(600, 404, 'Some rear wheels. Holds heat, often has the parking brake.', 12))
write(P('brakes.svg'), svg(800, 428, ''.join(p), 'Brake pedal pushing fluid to a caliper, and a disc brake compared with a drum brake'))

# 8. Alignment
p = [t(400, 24, 'Wheel alignment: three angles', 17, weight=700)]
def tire_front(cx, cy, ang, col):
    return '<g transform="rotate(%d %d %d)"><rect x="%d" y="%d" width="30" height="110" rx="8" fill="#2B2F33"/></g>' % (ang, cx, cy, cx - 15, cy - 55)
p.append(panel(6, 40, 256, 250) + t(134, 66, 'Camber', 16, weight=700) + t(134, 84, 'seen from the front', 12))
p.append(tire_front(84, 170, -8, '') + tire_front(184, 170, 8, '') + '<path d="M84 100 V240 M184 100 V240" stroke="#B4531A" stroke-dasharray="4 4"/>')
p.append(t(134, 262, 'Tilt in or out at the top.', 12) + t(134, 278, 'Wrong camber wears one edge.', 12))
p.append(panel(272, 40, 256, 250) + t(400, 66, 'Caster', 16, weight=700) + t(400, 84, 'seen from the side', 12))
p.append('<circle cx="400" cy="190" r="56" fill="#2B2F33"/><circle cx="400" cy="190" r="24" fill="#9AA0A6"/><path d="M384 108 L416 244" stroke="%s" stroke-width="6"/><path d="M400 100 V244" stroke="#B4531A" stroke-dasharray="4 4"/>' % GREEN)
p.append(t(400, 262, 'Steering pivot tilts back.', 12) + t(400, 278, 'Helps the car drive straight.', 12))
p.append(panel(538, 40, 256, 250) + t(666, 66, 'Toe', 16, weight=700) + t(666, 84, 'seen from above', 12))
p.append(tire_front(616, 170, 6, '') + tire_front(716, 170, -6, '') + '<path d="M616 100 V240 M716 100 V240" stroke="#B4531A" stroke-dasharray="4 4"/>' + t(666, 108, 'front', 11))
p.append(t(666, 262, 'Wheels point slightly in (toe-in).', 12) + t(666, 278, 'Wrong toe scrubs tires fast.', 12))
write(P('alignment.svg'), svg(800, 298, ''.join(p), 'Camber, caster and toe wheel alignment angles'))

# 9. Starting and charging
p = [arrow_defs(), t(400, 24, 'Starting and charging system', 17, weight=700)]
boxes = [(110, 110, 'Battery', 'Stores power', '#2B2F33', '#FFFFFF'), (330, 70, 'Ignition switch', 'Key or button', '#F7F5EF', INK), (330, 170, 'Starter motor', 'Spins the engine', STEEL, INK),
         (560, 170, 'Engine', 'Runs on its own', '#6B7075', '#FFFFFF'), (560, 70, 'Alternator', 'Belt-driven generator', '#F2C14E', INK)]
for (x, y, a, b, col, fc) in boxes:
    p.append('<rect x="%d" y="%d" width="160" height="64" rx="10" fill="%s" stroke="%s" stroke-width="2"/>' % (x - 80, y - 10, col, DARK) + t(x, y + 16, a, 15, weight=700, fill=fc) + t(x, y + 36, b, 12, fill=fc))
p.append('<path d="M190 130 C 230 130, 220 92, 246 92" stroke="#B4531A" stroke-width="3" fill="none" marker-end="url(#ah)"/>')
p.append('<path d="M330 124 V156" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>')
p.append('<path d="M410 192 H476" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>' + t(443, 184, 'cranks', 11))
p.append('<path d="M560 156 V128" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>' + t(600, 146, 'belt', 11))
p.append('<path d="M640 92 C 720 92, 720 250, 400 260 C 150 270, 110 230, 110 170" stroke="%s" stroke-width="3" fill="none" stroke-dasharray="6 4" marker-end="url(#ah2)"/>' % GREEN)
p.append(arrow_defs(GREEN, 'ah2'))
p.append(t(420, 298, 'Once running, the alternator recharges the battery and powers the lights, radio and computers.', 13, weight=700))
write(P('starting-charging.svg'), svg(800, 312, ''.join(p), 'The battery powers the starter through the ignition switch, the engine turns the alternator by a belt, and the alternator recharges the battery'))
print('automotive figures written')
