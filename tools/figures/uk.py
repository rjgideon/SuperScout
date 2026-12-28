#!/usr/bin/env python3
"""Draw the UK-only figures (assets/fig/uk-*.svg). Run: python3 tools/figures/uk.py assets/fig

These cover things the UK programme does differently from the US guides: OS grid references and map keys,
grid and magnetic north on OS maps, 999, the Green Cross Code, the mountain distress signal, Naismith's rule
in kilometres and metres, food temperatures in Celsius, and the fire triangle. All drawn by us; never copy
official artwork, badge art or OS map symbols.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; RED = '#C0392B'; BLUE = '#2E6DA4'; GRIDB = '#4E9AD0'; ORANGE = '#B4531A'; GOLD = '#F2C14E'
GRN = '#2E7D4F'; LTGRN = '#DCEFD2'; BROWNC = '#C46A2B'; WATER = '#BFDDF0'


def lines(x, y, rows, size=13, gap=18, anchor='start', weight=400, fill=INK):
    return ''.join(t(x, y + i * gap, r, size, anchor, weight, fill) for i, r in enumerate(rows))


def num(cx, cy, n, r=13, fill=ORANGE):
    return '<circle cx="%s" cy="%s" r="%s" fill="%s"/>' % (cx, cy, r, fill) + t(cx, cy + 5, n, 14, weight=700, fill='#FFFFFF')


def arrow(x1, y1, x2, y2, col=ORANGE, w=2.5, mid='ah'):
    return '<path d="M%s %s L%s %s" stroke="%s" stroke-width="%s" marker-end="url(#%s)"/>' % (x1, y1, x2, y2, col, w, mid)


# ---------- 1. grid references ----------
def grid_ref():
    p = [arrow_defs(ORANGE, 'ah'), t(400, 26, 'Grid references: along the corridor, then up the stairs', 17, weight=700)]
    # left: a piece of map with 3 x 3 squares, eastings 61-64 and northings 32-35
    x0, y0, s = 70, 70, 90
    p.append('<rect x="%d" y="%d" width="%d" height="%d" fill="#FBF8EE" stroke="%s" stroke-width="1.5"/>' % (x0, y0, 3 * s, 3 * s, DARK))
    p.append('<path d="M%d %d c40 25 80 -10 120 30 s50 60 150 40" fill="none" stroke="%s" stroke-width="7" opacity=".55"/>' % (x0, y0 + 190, GRIDB))
    p.append('<path d="M%d %d C%d %d %d %d %d %d" fill="none" stroke="%s" stroke-width="2" stroke-dasharray="7 5"/>' % (x0 + 30, y0 + 270, x0 + 60, y0 + 180, x0 + 140, y0 + 150, x0 + 270, y0 + 50, GRN))
    for i in range(4):
        p.append('<path d="M%d %d V%d" stroke="%s" stroke-width="1.6"/>' % (x0 + i * s, y0, y0 + 3 * s, GRIDB))
        p.append('<path d="M%d %d H%d" stroke="%s" stroke-width="1.6"/>' % (x0, y0 + i * s, x0 + 3 * s, GRIDB))
        p.append(t(x0 + i * s, y0 + 3 * s + 22, str(61 + i), 15, weight=700, fill=BLUE))
        p.append(t(x0 - 10, y0 + (3 - i) * s + 5, str(32 + i), 15, 'end', 700, BLUE))
    # the place: a small pond in square 62 33, at 5 tenths along and 3 tenths up
    px, py = x0 + s + 45, y0 + 2 * s - 27
    p.append('<rect x="%d" y="%d" width="%d" height="%d" fill="%s" fill-opacity=".35" stroke="%s" stroke-width="2.5"/>' % (x0 + s, y0 + s, s, s, GOLD, ORANGE))
    p.append('<ellipse cx="%d" cy="%d" rx="13" ry="8" fill="%s" stroke="%s"/>' % (px, py, WATER, BLUE))
    p.append('<circle cx="%d" cy="%d" r="4" fill="%s"/>' % (x0 + s, y0 + 2 * s, RED))
    p.append(arrow(x0 + 18, y0 + 3 * s + 44, x0 + s - 6, y0 + 3 * s + 44) + t(x0 + 60, y0 + 3 * s + 64, '1. along', 13, weight=700, fill=ORANGE))
    p.append(arrow(x0 - 46, y0 + 3 * s - 14, x0 - 46, y0 + 2 * s + 10) + t(x0 - 46, y0 + 2 * s - 2, '2. up', 13, weight=700, fill=ORANGE))
    p.append(lines(x0 + 135, y0 + 3 * s + 94, ['Four figures name a 1 km square by its', 'bottom-left corner (the red dot): 6233'], 13, anchor='middle'))
    # right: the square blown up into tenths
    X0, Y0, S = 430, 70, 220
    p.append('<rect x="%d" y="%d" width="%d" height="%d" fill="#FBF8EE" stroke="%s" stroke-width="2.5"/>' % (X0, Y0, S, S, ORANGE))
    for i in range(1, 10):
        p.append('<path d="M%d %d V%d M%d %d H%d" stroke="%s" stroke-width=".8" stroke-dasharray="3 4"/>' % (X0 + i * S / 10, Y0, Y0 + S, X0, Y0 + i * S / 10, X0 + S, '#9AA3A8'))
    for i in range(0, 11):
        p.append(t(X0 + i * S / 10, Y0 + S + 18, str(i) if i < 10 else '', 12, fill='#6B7075'))
        if 0 < i < 10:
            p.append(t(X0 - 8, Y0 + S - i * S / 10 + 4, str(i), 12, 'end', fill='#6B7075'))
    p.append(t(X0, Y0 + S + 36, '62', 15, weight=700, fill=BLUE) + t(X0 + S, Y0 + S + 36, '63', 15, weight=700, fill=BLUE))
    p.append(t(X0 - 26, Y0 + S + 5, '33', 15, 'end', 700, BLUE) + t(X0 - 26, Y0 + 5, '34', 15, 'end', 700, BLUE))
    qx, qy = X0 + 5 * S / 10, Y0 + S - 3 * S / 10
    p.append('<path d="M%d %d V%d M%d %d H%d" stroke="%s" stroke-width="2" stroke-dasharray="5 4"/>' % (qx, qy, Y0 + S, X0, qy, qx, ORANGE))
    p.append('<ellipse cx="%d" cy="%d" rx="30" ry="18" fill="%s" stroke="%s" stroke-width="1.5"/><circle cx="%d" cy="%d" r="4" fill="%s"/>' % (qx, qy, WATER, BLUE, qx, qy, RED))
    p.append(t(X0 + S + 16, Y0 + 40, 'Six figures', 15, 'start', 700))
    p.append(lines(X0 + S + 16, Y0 + 62, ['Split the square', 'into tenths.', '5 tenths along,', '3 tenths up:'], 13))
    p.append(t(X0 + S + 16, Y0 + 150, '625 333', 20, 'start', 700, ORANGE))
    p.append(lines(X0 + S + 16, Y0 + 176, ['That narrows it', 'to 100 m.'], 13))
    p.append(lines(400, 476, ['Put the two letters printed in the map\u2019s corners in front, like NX 625 333, and', 'nobody can mix it up with the same numbers somewhere else in Britain.'], 13, anchor='middle'))
    write(P('uk-grid-ref.svg'), svg(800, 506, ''.join(p), 'Grid references on an OS map. Read the number along the bottom first, then the number up the side, at the bottom-left corner of the square: 6233. Split that square into tenths: 5 along and 3 up makes the six-figure reference 625 333'))


# ---------- 2. grid north and magnetic north ----------
def norths():
    p = [arrow_defs(BLUE, 'ab'), arrow_defs(RED, 'ar'), t(400, 26, 'Grid north and magnetic north on an OS map', 17, weight=700)]
    def panel_(x, mag, head, rows):
        g = [panel(x, 44, 370, 300), t(x + 185, 70, head, 15, weight=700)]
        cx, cy = x + 110, 300
        g.append('<path d="M%d %d V%d" stroke="%s" stroke-width="4" marker-end="url(#ab)"/>' % (cx, cy, cy - 190, BLUE))
        g.append(t(cx, cy - 202, 'Grid north', 13, weight=700, fill=BLUE))
        mx = cx + (40 if mag == 'E' else -40)
        g.append('<path d="M%d %d L%d %d" stroke="%s" stroke-width="4" marker-end="url(#ar)"/>' % (cx, cy, mx, cy - 186, RED))
        g.append(t(mx + (6 if mag == 'E' else -6), cy - 150, 'Magnetic', 13, 'start' if mag == 'E' else 'end', 700, RED))
        g.append(t(mx + (6 if mag == 'E' else -6), cy - 134, 'north', 13, 'start' if mag == 'E' else 'end', 700, RED))
        a = 'M%d %d A110 110 0 0 %d %d %d' % (cx, cy - 110, 1 if mag == 'E' else 0, cx + (23 if mag == 'E' else -23), cy - 108)
        g.append('<path d="%s" fill="none" stroke="%s" stroke-width="2"/>' % (a, ORANGE))
        g.append(lines(x + 222, 120, rows, 13))
        return ''.join(g)
    p.append(panel_(20, 'W', 'Magnetic north is west of grid north', ['Grid to magnetic:', 'add the angle.', '', 'Magnetic to grid:', 'take it away.']))
    p.append(panel_(410, 'E', 'Magnetic north is east of grid north', ['Grid to magnetic:', 'take the angle away.', '', 'Magnetic to grid:', 'add it.']))
    p.append(lines(400, 372, ['Angles drawn much bigger than they are. In Great Britain the gap is only a few degrees, and in', 'some places magnetic north is now east of grid north. Your map\u2019s margin gives it for that sheet.'], 13, anchor='middle'))
    write(P('uk-norths.svg'), svg(800, 406, ''.join(p), 'Grid north points up the blue grid lines and magnetic north is where the compass needle points. When magnetic north is west of grid north, add the angle to go from a grid bearing to a magnetic bearing. When it is east, take it away'))


# ---------- 3. calling 999 ----------
def call999():
    p = [t(400, 26, 'Calling 999', 17, weight=700)]
    # a simple phone
    p.append('<rect x="40" y="70" width="150" height="270" rx="22" fill="%s"/><rect x="52" y="96" width="126" height="208" rx="8" fill="#EEF4F7"/>' % DARK)
    p.append(t(115, 160, '999', 34, weight=700, fill=RED))
    p.append('<circle cx="115" cy="240" r="24" fill="%s"/><path d="M104 236c4 10 12 16 22 18l5-6-7-5-4 3c-4-2-8-6-10-10l3-4-5-7z" fill="#FFFFFF"/>' % GRN)
    p.append(t(115, 324, 'speaker on', 12, fill='#6B7075'))
    steps = [('Stay safe', ['Alone with someone badly hurt? Put it on speaker.']),
             ('Which service?', ['Ambulance, fire or police. At the coast: coastguard.', 'In the hills: police, then mountain rescue.']),
             ('Where are you?', ['Postcode, road, landmark or grid reference.']),
             ('What happened?', ['How many are hurt, and the main problem.']),
             ('A number', ['that they can call you back on.']),
             ('Do what they say', ['They can talk you through first aid.', 'Don\u2019t hang up until they tell you to.'])]
    y = 84
    for n, (a, rows) in enumerate(steps):
        p.append(num(238, y - 5, str(n + 1)))
        p.append(t(262, y, a, 15, 'start', 700))
        p.append(lines(262, y + 19, rows, 14, 19))
        y += 19 + 19 * len(rows) + 12
    p.append(panel(232, 420, 548, 56))
    p.append(lines(506, 443, ['112 works too. Can\u2019t speak on the phone? Register for emergencySMS first:', 'text the word register to 999. Not sure it\u2019s an emergency? NHS 111 can advise.'], 13, anchor='middle'))
    write(P('uk-999.svg'), svg(800, 492, ''.join(p), 'Calling 999 in six steps: stay safe, say which service, say where you are, say what happened, give a number to call back, and do what the call handler says. 112 works too'))


# ---------- 4. Green Cross Code ----------
def green_cross():
    p = [t(400, 26, 'The Green Cross Code', 17, weight=700)]
    steps = [('Find a safe place', ['Where you can see', 'a long way. Not by', 'parked cars or a bend.']),
             ('Stop', ['Just before the', 'kerb, not on it.']),
             ('Look and listen', ['All around, for', 'traffic both ways.']),
             ('Let it pass', ['If traffic is', 'coming, wait, then', 'look again.']),
             ('Go straight across', ['Walk, don\u2019t run.', 'Keep looking and', 'listening.'])]
    for i, (h, rows) in enumerate(steps):
        x = 16 + i * 156
        p.append(panel(x, 44, 148, 262) + num(x + 74, 70, str(i + 1), 14, GRN))
        cx, cy = x + 74, 140
        if i == 0:   # a crossing with clear view: road with zebra stripes
            p.append('<rect x="%d" y="%d" width="120" height="56" fill="#6B7075"/>' % (cx - 60, cy - 28) + ''.join('<rect x="%d" y="%d" width="12" height="56" fill="#FFFFFF"/>' % (cx - 54 + k * 22, cy - 28) for k in range(5)))
        elif i == 1:  # feet stopped at the kerb
            p.append('<rect x="%d" y="%d" width="120" height="30" fill="#D9D4C7"/><rect x="%d" y="%d" width="120" height="8" fill="#9AA3A8"/><rect x="%d" y="%d" width="120" height="22" fill="#6B7075"/>' % (cx - 60, cy - 30, cx - 60, cy, cx - 60, cy + 8))
            p.append('<ellipse cx="%d" cy="%d" rx="9" ry="16" fill="%s"/><ellipse cx="%d" cy="%d" rx="9" ry="16" fill="%s"/>' % (cx - 12, cy - 14, DARK, cx + 12, cy - 14, DARK))
        elif i == 2:  # eye and ear
            p.append('<path d="M%d %d q30 -26 60 0 q-30 26 -60 0z" fill="#FFFFFF" stroke="%s" stroke-width="3"/><circle cx="%d" cy="%d" r="9" fill="%s"/>' % (cx - 50, cy, DARK, cx - 20, cy, BLUE))
            p.append('<path d="M%d %d c0 -22 30 -22 30 0 c0 14 -14 14 -14 28 c0 8 -10 10 -14 4" fill="none" stroke="%s" stroke-width="3" stroke-linecap="round"/>' % (cx + 20, cy - 6, DARK))
        elif i == 3:  # a car going by
            p.append('<rect x="%d" y="%d" width="120" height="34" fill="#6B7075"/>' % (cx - 60, cy - 6))
            p.append('<path d="M%d %d h56 l-10 -14 h-30z" fill="%s"/><rect x="%d" y="%d" width="64" height="16" rx="5" fill="%s"/><circle cx="%d" cy="%d" r="6" fill="%s"/><circle cx="%d" cy="%d" r="6" fill="%s"/>' % (cx - 30, cy - 2, RED, cx - 34, cy - 2, RED, cx - 20, cy + 15, DARK, cx + 18, cy + 15, DARK))
            p.append('<path d="M%d %d h-18 M%d %d h-12" stroke="#FFFFFF" stroke-width="2"/>' % (cx - 40, cy + 4, cx - 40, cy + 12))
        else:  # straight line across
            p.append('<rect x="%d" y="%d" width="120" height="56" fill="#6B7075"/><path d="M%d %d h120" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="12 10"/>' % (cx - 60, cy - 28, cx - 60, cy))
            p.append(arrow_defs(GOLD, 'ag') + '<path d="M%d %d V%d" stroke="%s" stroke-width="5" marker-end="url(#ag)"/>' % (cx, cy + 34, cy - 30, GOLD))
        p.append(t(x + 74, 214, h, 14, weight=700))
        p.append(lines(x + 74, 236, rows, 13, anchor='middle'))
    p.append(t(400, 330, 'Say each step out loud while you practise with a grown-up.', 13))
    write(P('uk-green-cross.svg'), svg(800, 344, ''.join(p), 'The Green Cross Code in five steps: find a safe place to cross, stop just before the kerb, look and listen all around, let traffic pass, then go straight across without running'))


# ---------- 5. fire triangle ----------
def fire_triangle():
    p = [t(400, 26, 'The fire triangle: take away one side and the fire goes out', 17, weight=700)]
    A, B, C = (230, 70), (90, 320), (370, 320)
    p.append('<path d="M%d %d L%d %d L%d %d Z" fill="#FFF4DD" stroke="%s" stroke-width="6" stroke-linejoin="round"/>' % (A + B + C + (ORANGE,)))
    p.append('<path d="M230 290 c-30 -24 -24 -60 4 -88 c-2 22 14 30 18 14 c18 22 20 54 -22 74z" fill="%s"/><path d="M230 290 c-12 -10 -10 -26 2 -38 c2 14 12 16 14 8 c6 14 2 26 -16 30z" fill="%s"/>' % (RED, GOLD))
    p.append(t(130, 186, 'Heat', 18, 'end', 700, RED) + t(330, 186, 'Oxygen', 18, 'start', 700, BLUE) + t(230, 350, 'Fuel', 18, weight=700, fill='#6B4329'))
    rows = [('Heat', 'Cool it with water, but only on the right kind of fire.', RED),
            ('Fuel', 'Turn off the gas, clear wood away, or let it burn out.', '#6B4329'),
            ('Oxygen', 'Smother it: a fire blanket, a pan lid, or stop, drop and roll.', BLUE)]
    for i, (h, d, c) in enumerate(rows):
        y = 80 + i * 86
        p.append(panel(440, y, 340, 74) + t(456, y + 26, 'Take away ' + h.lower(), 15, 'start', 700, c))
        words = d.split(' '); l1 = ' '.join(words[:6]); l2 = ' '.join(words[6:])
        p.append(lines(456, y + 48, [l1, l2], 13))
    p.append(t(400, 388, 'A house fire? Never fight it. Get out, stay out, and call 999.', 14, weight=700, fill=RED))
    write(P('uk-fire-triangle.svg'), svg(800, 404, ''.join(p), 'The fire triangle of heat, fuel and oxygen. Cooling takes away heat, turning off the gas or clearing wood takes away fuel, and smothering takes away oxygen'))


# ---------- 6. mountain distress signal ----------
def distress():
    p = [t(400, 26, 'The distress signal in the hills: six, then wait', 17, weight=700)]
    def row(y, label, sub, n, col):
        g = [t(40, y - 30, label, 15, 'start', 700), t(40, y - 12, sub, 13, 'start')]
        g.append('<path d="M60 %d H760" stroke="%s" stroke-width="2"/>' % (y + 26, LINE))
        for k in range(3):
            g.append('<path d="M%d %d v10" stroke="%s" stroke-width="2"/>' % (60 + k * 350, y + 21, DARK))
        g.append(t(60, y + 50, '0', 12, fill='#6B7075') + t(410, y + 50, '1 minute', 12, fill='#6B7075') + t(760, y + 50, '2 minutes', 12, fill='#6B7075'))
        for k in range(n):
            x = 70 + k * (330 / n)
            g.append('<rect x="%d" y="%d" width="%d" height="22" rx="6" fill="%s"/>' % (x, y, 330 / n - 14, col))
        g.append('<rect x="420" y="%d" width="330" height="22" rx="6" fill="none" stroke="#9AA3A8" stroke-dasharray="6 5"/>' % y)
        g.append(t(585, y + 16, 'quiet, then start again', 12, fill='#6B7075'))
        return ''.join(g)
    p.append(row(96, 'Asking for help', 'Six long whistle blasts, or torch flashes, spread over a minute', 6, RED))
    p.append(row(220, 'The reply', 'Three blasts or flashes in a minute: someone has heard you', 3, GRN))
    p.append(panel(40, 300, 720, 70))
    p.append(lines(400, 326, ['Keep signalling until someone reaches you, even after you hear a reply. If you have a signal,', 'call 999 or 112 first and ask for the police, then mountain rescue.'], 13, anchor='middle'))
    write(P('uk-distress.svg'), svg(800, 390, ''.join(p), 'The mountain distress signal: six long whistle blasts or torch flashes in a minute, then a minute quiet, then repeat. The reply is three blasts in a minute'))


# ---------- 7. Naismith's rule ----------
def naismith():
    p = [t(400, 26, 'Naismith\u2019s rule: how long will the walk take?', 17, weight=700)]
    p.append(t(400, 54, '5 km an hour, plus 1 minute for every 10 m you climb, plus your stops', 14))
    # profile of a sample walk: 10 km with 300 m of climbing
    p.append('<path d="M60 240 L200 230 L330 160 L420 120 L520 150 L640 200 L740 236 L740 260 L60 260Z" fill="%s" stroke="%s" stroke-width="2"/>' % (LTGRN, GRN))
    p.append(t(60, 280, 'Start', 12, 'start', fill='#6B7075') + t(740, 280, 'Finish', 12, 'end', fill='#6B7075') + t(420, 108, '300 m of climbing', 13, weight=700, fill=GRN))
    p.append(t(400, 300, 'Example: 10 km, climbing 300 m', 14, weight=700))
    segs = [(2 * 60, 'Distance: 10 km at 5 km an hour', '2 hours', BLUE), (30, 'Climbing: 300 m', '30 min', ORANGE), (30, 'Stops: lunch and breaks', '30 min', '#9AA3A8')]
    x, scale = 60, 680 / 180.0
    for mins, lab, val, col in segs:
        w = mins * scale
        p.append('<rect x="%.1f" y="316" width="%.1f" height="34" fill="%s"/>' % (x, w, col) + t(x + w / 2, 338, val, 14, weight=700, fill='#FFFFFF'))
        x += w
    p.append(t(400, 374, 'Walking 10 km at 5 km an hour: 2 hours.   Climbing 300 m: 30 minutes.   Stops: about 30 minutes.', 13))
    p.append(t(400, 400, 'About 3 hours in all. Add more for a young group, heavy packs, rough ground or bad weather.', 13))
    write(P('uk-naismith.svg'), svg(800, 420, ''.join(p), 'Naismith\u2019s rule: 5 km an hour plus one minute for every 10 metres of climbing, plus stops. A 10 km walk with 300 m of climbing takes 2 hours plus 30 minutes plus 30 minutes of stops, about 3 hours'))


# ---------- 8. food temperatures ----------
def food_temps():
    p = [t(400, 26, 'Keep food out of the danger zone', 17, weight=700)]
    p.append('<rect x="150" y="50" width="40" height="300" rx="20" fill="#FFFFFF" stroke="%s" stroke-width="3"/>' % DARK)
    p.append('<rect x="156" y="60" width="28" height="70" rx="10" fill="%s"/><rect x="156" y="130" width="28" height="130" fill="%s"/><rect x="156" y="260" width="28" height="80" rx="10" fill="%s"/>' % (RED, GOLD, '#4E9AD0'))
    for y, s in ((130, '63\u00b0C'), (260, '8\u00b0C')):
        p.append('<path d="M190 %d h30" stroke="%s" stroke-width="2"/>' % (y, DARK) + t(226, y + 5, s, 14, 'start', 700))
    p.append(lines(138, 90, ['Hot food stays', 'at 63\u00b0C or hotter'], 12, 16, 'end'))
    p.append(t(138, 190, 'DANGER ZONE', 13, 'end', 700, ORANGE) + lines(138, 206, ['8\u00b0C to 63\u00b0C:', 'germs grow fast'], 12, 16, 'end'))
    p.append(lines(138, 290, ['Fridge: 0 to 5\u00b0C', 'Cool box: ice packs,', 'in the shade, lid shut'], 12, 16, 'end'))
    p.append(panel(330, 50, 450, 300))
    p.append(t(555, 78, 'Cook it right through', 15, weight=700))
    rows = [('Steaming hot', ['all the way through, with', 'no pink in chicken, pork or mince']),
            ('75\u00b0C', ['in the middle on a food thermometer,', 'or 70\u00b0C held there for 2 minutes']),
            ('2 hours', ['to cool leftovers and get them', 'into the fridge or cool box'])]
    for i, (big, rr) in enumerate(rows):
        y = 104 + i * 80
        p.append('<rect x="350" y="%d" width="110" height="54" rx="8" fill="%s"/>' % (y, RED if i < 2 else '#4E9AD0') + t(405, y + 33, big, 15 if len(big) > 6 else 18, weight=700, fill='#FFFFFF'))
        p.append(lines(474, y + 22, rr, 13))
    p.append(t(400, 376, 'Wash your hands, and keep raw meat away from food that is ready to eat.', 13))
    write(P('uk-food-temps.svg'), svg(800, 392, ''.join(p), 'A thermometer: hot food stays at 63\u00b0C or hotter, germs grow fast between 8\u00b0C and 63\u00b0C, and a fridge runs at 0 to 5\u00b0C. Cook food until it is steaming hot all the way through, 75\u00b0C in the middle, and get leftovers cold within 2 hours'))


# ---------- 9. reading the map key ----------
def map_key():
    p = [t(400, 26, 'Reading an OS map: colours and lines', 17, weight=700)]
    def box(x, y, w, h, head):
        return panel(x, y, w, h) + t(x + w / 2, y + 24, head, 15, weight=700)
    p.append(box(20, 44, 370, 176, 'Paths you may use'))
    for j, (head, col) in enumerate([('Explorer maps (1:25,000): green', GRN), ('Landranger maps (1:50,000): red', '#C2185B')]):
        y = 92 + j * 68
        p.append(t(40, y, head, 13, 'start', 700, col))
        for i, (lab, dash) in enumerate([('Footpath: short dashes', '3 4'), ('Bridleway: long dashes', '12 6')]):
            yy = y + 20 + i * 22
            p.append('<path d="M40 %d h90" stroke="%s" stroke-width="3.5" stroke-dasharray="%s"/>' % (yy - 4, col, dash) + t(142, yy, lab, 12, 'start'))
    p.append(box(410, 44, 370, 176, 'Height'))
    p.append(''.join('<ellipse cx="530" cy="138" rx="%d" ry="%d" fill="none" stroke="%s" stroke-width="2"/>' % (rx, ry, BROWNC) for rx, ry in ((96, 62), (66, 42), (36, 22))))
    p.append(t(530, 143, '\u25b2', 13, fill=BLUE) + t(530, 214, 'trig point (blue) on the top', 12, fill='#6B7075'))
    p.append(lines(640, 96, ['Orange-brown', 'contour lines join', 'places at the same', 'height. The key', 'gives the gap,', 'often 5 m or 10 m.'], 12, 16))
    p.append(box(20, 236, 370, 160, 'Water and plants'))
    p.append('<path d="M40 296 c30 -14 60 14 90 0 s60 14 80 0" fill="none" stroke="%s" stroke-width="3"/><ellipse cx="90" cy="346" rx="40" ry="18" fill="%s" stroke="%s"/>' % (BLUE, WATER, BLUE))
    p.append(t(240, 300, 'Blue: water', 12, 'start'))
    p.append('<rect x="200" y="322" width="170" height="54" fill="%s"/>' % LTGRN)
    for k in range(3):
        p.append('<path d="M%d %d l7 -14 l7 14z" fill="%s"/>' % (212 + k * 26, 346, GRN) + '<circle cx="%d" cy="%d" r="7" fill="%s"/>' % (300 + k * 24, 344, GRN))
    p.append(t(240, 368, 'conifers', 12, fill=GRN) + t(322, 368, 'broadleaf', 12, fill=GRN))
    p.append(box(410, 236, 370, 160, 'Short forms'))
    for i, (a, b) in enumerate([('P', 'parking (blue square)'), ('PH', 'pub'), ('Sch', 'school'), ('FB', 'footbridge'), ('PO', 'post office')]):
        y = 282 + i * 22
        p.append(t(470, y, a, 14, 'end', 700, BLUE if a == 'P' else INK) + t(484, y, b, 13, 'start'))
    p.append(t(400, 418, 'Drawn by us to show the idea. Your map\u2019s own key shows the real symbols.', 13))
    write(P('uk-map-key.svg'), svg(800, 434, ''.join(p), 'How OS maps use colour: rights of way are green dashes on Explorer maps and red dashes on Landranger maps, with short dashes for footpaths and long dashes for bridleways. Contour lines are orange-brown, water is blue, woods are green, and short forms like PH mean pub'))


if __name__ == '__main__':
    for f in (grid_ref, norths, call999, green_cross, fire_triangle, distress, naismith, food_temps, map_key):
        f()


# ---------- 10. cycling arm signals, from the US picture ----------
def bike_signals():
    """Highway Code arm signals on a bike: left arm out to turn left, right arm out to turn right. Built from
    bk-signals.svg, panels 1 and 3. Slowing down is in words: the US picture's arm isn't the Highway Code one."""
    import re
    s = open(P('bk-signals.svg'), encoding='utf-8').read()
    starts = [m.start() for m in re.finditer(r'<rect x="(?:12|208|404|600)" y="12" width="186" height="300"', s)]
    cap = s.index('<text x="400" y="344"')
    if len(starts) != 4:
        sys.exit('bk-signals.svg has changed: redo uk-bike-signals')
    p1, p3, p4 = s[starts[0]:starts[1]], s[starts[2]:starts[3]], s[starts[3]:cap]
    for a, b in (('>Right turn, too<', '>Right turn<'),):
        if a not in p3:
            sys.exit('bk-signals.svg has changed: redo uk-bike-signals')
        p3 = p3.replace(a, b)
    body = p1 + '<g transform="translate(-196 0)">' + p3 + '</g>'
    body += lines(203, 340, ['Seen from behind. Look back first, and', 'signal well before you turn.'], 15, 19, anchor='middle', weight=700)
    body += lines(203, 386, ['To slow down or stop: right arm out,', 'palm down, and move it up and down.'], 14, 19, anchor='middle')
    title = 'Two riders seen from behind. Left turn: left arm straight out. Right turn: right arm straight out.'
    head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 406 420" role="img" aria-label="%s"><title>%s</title><rect width="406" height="420" fill="#FFF"/>' % (title, title)
    write(P('uk-bike-signals.svg'), head + body + '</svg>\n')


if __name__ == '__main__':
    bike_signals()
