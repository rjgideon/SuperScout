#!/usr/bin/env python3
"""Draw the figures for the UK Explorer guides (assets/fig/uk-*.svg). Run: python3 tools/figures/uk_explorers.py assets/fig

All drawn by us from the official wording named beside each function. Never copy official artwork, badge art,
care-label artwork or chart symbols. Same style and helpers as uk.py.
"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
from uk import lines, num, arrow, DARK, RED, BLUE, ORANGE, GOLD, GRN, LTGRN, WATER
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
GREY = '#6B7075'; LIME = '#2E9E4F'; SKIN = '#F1C9A5'; ROCK = '#D8D2C2'; SOIL = '#8C6A43'


def box(x, y, w, h, head=None, fill=PANEL):
    s = '<rect x="%s" y="%s" width="%s" height="%s" rx="10" fill="%s" stroke="%s"/>' % (x, y, w, h, fill, LINE)
    if head:
        s += t(x + w / 2, y + 24, head, 15, weight=700)
    return s


# ---------- 1. the six Experience Principles (Scouts: Explorer programme slides and award pages) ----------
def principles():
    p = [t(400, 28, 'Plan your challenge with the six Experience Principles', 17, weight=700)]
    cx, cy, R = 400, 250, 150
    p.append('<circle cx="%d" cy="%d" r="%d" fill="none" stroke="%s" stroke-width="2" stroke-dasharray="6 6"/>' % (cx, cy, R, LINE))
    p.append('<circle cx="%d" cy="%d" r="62" fill="%s"/>' % (cx, cy, GREEN))
    p.append(lines(cx, cy - 4, ['Your', 'challenge'], 15, 19, 'middle', 700, '#FFFFFF'))
    items = [('Discover', ['Learn something', 'new'], BLUE), ('Experience', ['Try something', 'out'], ORANGE),
             ('Mobilise', ['Bring other people', 'together'], GRN), ('Solve', ['Fix a', 'problem'], RED),
             ('Create', ['Make something that', 'didn\u2019t exist before'], '#7A4E9C'), ('Reflect', ['Understand and look', 'after yourself'], '#1E7F86')]
    for i, (name, rows, col) in enumerate(items):
        a = math.radians(-90 + i * 60)
        x, y = cx + R * math.cos(a), cy + R * math.sin(a)
        p.append('<circle cx="%.1f" cy="%.1f" r="44" fill="%s"/>' % (x, y, col))
        p.append(t(round(x, 1), round(y + 5, 1), name, 14, weight=700, fill='#FFFFFF'))
        tx = x + (70 if math.cos(a) > 0.2 else -70 if math.cos(a) < -0.2 else 0)
        ty = y + (0 if abs(math.cos(a)) > 0.2 else (-64 if math.sin(a) < 0 else 66))
        anchor = 'start' if math.cos(a) > 0.2 else 'end' if math.cos(a) < -0.2 else 'middle'
        if anchor == 'middle':
            tx = x + 60; anchor = 'start'; ty = y - 6 if math.sin(a) < 0 else y - 6
        p.append(lines(round(tx, 1), round(ty, 1), rows, 13, 17, anchor))
    p.append(lines(400, 452, ['Challenge awards: do at least one thing under each of the six.',
                              'Activity badges: choose three of the first five.'], 14, 20, 'middle', 700))
    write(P('uk-principles.svg'), svg(800, 486, ''.join(p), 'The six Experience Principles around your challenge: Discover, learn something new. Experience, try something out. Mobilise, bring other people together. Solve, fix a problem. Create, make something that did not exist before. Reflect, understand and look after yourself. Challenge awards use all six; activity badges use three of the first five'))


# ---------- 2. stroke: FAST (NHS Act FAST) ----------
def face(cx, cy, droop=False):
    s = '<circle cx="%d" cy="%d" r="34" fill="%s" stroke="%s" stroke-width="2"/>' % (cx, cy, SKIN, DARK)
    s += '<circle cx="%d" cy="%d" r="3.5" fill="%s"/><circle cx="%d" cy="%d" r="3.5" fill="%s"/>' % (cx - 12, cy - 8, DARK, cx + 12, cy - 8 + (4 if droop else 0), DARK)
    if droop:
        s += '<path d="M%d %d Q%d %d %d %d" fill="none" stroke="%s" stroke-width="3" stroke-linecap="round"/>' % (cx - 14, cy + 12, cx, cy + 16, cx + 14, cy + 20, DARK)
    else:
        s += '<path d="M%d %d Q%d %d %d %d" fill="none" stroke="%s" stroke-width="3" stroke-linecap="round"/>' % (cx - 14, cy + 12, cx, cy + 22, cx + 14, cy + 12, DARK)
    return s


def fast():
    p = [t(400, 28, 'Spot a stroke: think FAST', 17, weight=700)]
    cols = [('F', 'Face', ['One side may droop.', 'They may not be', 'able to smile.']),
            ('A', 'Arms', ['They may not be able', 'to lift both arms and', 'keep them there.']),
            ('S', 'Speech', ['Words may be slurred', 'or muddled, or they', 'can\u2019t talk at all.']),
            ('T', 'Time', ['Call 999 straight', 'away if you see', 'any one of these.'])]
    for i, (L, head, rows) in enumerate(cols):
        x = 14 + i * 196
        p.append(box(x, 48, 184, 300))
        p.append('<circle cx="%d" cy="78" r="20" fill="%s"/>' % (x + 34, RED if L == 'T' else ORANGE) + t(x + 34, 86, L, 22, weight=700, fill='#FFFFFF'))
        p.append(t(x + 64, 85, head, 18, 'start', 700))
        mx, my = x + 92, 160
        if L == 'F':
            p.append(face(mx, my, True))
        elif L == 'A':
            p.append(face(mx, my - 10) + '<path d="M%d %d H%d M%d %d L%d %d" stroke="%s" stroke-width="9" stroke-linecap="round"/>' % (mx - 34, my + 30, mx - 82, mx + 34, my + 30, mx + 76, my + 58, SKIN))
            p.append('<path d="M%d %d l10 10" stroke="%s" stroke-width="2.5" fill="none"/>' % (mx + 60, my + 66, RED) + t(mx + 62, my + 90, 'drifts down', 12, fill=RED))
        elif L == 'S':
            p.append(face(mx - 30, my + 10, True))
            p.append('<path d="M%d %d h74 a8 8 0 0 1 8 8 v34 a8 8 0 0 1 -8 8 h-50 l-14 12 v-12 h-10 a8 8 0 0 1 -8 -8 v-34 a8 8 0 0 1 8 -8z" fill="#FFFFFF" stroke="%s" stroke-width="2"/>' % (mx - 4, my - 54, DARK))
            p.append(t(mx + 33, my - 25, 'wha..', 14, weight=700, fill=GREY))
        else:
            p.append('<rect x="%d" y="%d" width="70" height="120" rx="14" fill="%s"/><rect x="%d" y="%d" width="58" height="88" rx="5" fill="#EEF4F7"/>' % (mx - 35, my - 60, DARK, mx - 29, my - 50, ))
            p.append(t(mx, my, '999', 24, weight=700, fill=RED))
        p.append(lines(x + 92, 268, rows, 14, 19, 'middle'))
    p.append(panel(14, 362, 772, 64))
    p.append(lines(400, 388, ['Call 999 even if the signs go away after a few minutes. Note the time they started.',
                              'Stay with them, keep them comfortable, and give them nothing to eat or drink.'], 14, 21, 'middle'))
    write(P('uk-fast.svg'), svg(800, 440, ''.join(p), 'FAST for a stroke. Face: one side may droop. Arms: they may not be able to lift both arms. Speech: words may be slurred or muddled. Time: call 999 straight away, even if the signs go away'))


# ---------- 3. anaphylaxis (NHS: anaphylaxis) ----------
def anaphylaxis():
    p = [t(400, 28, 'Severe allergic reaction (anaphylaxis): what to do', 17, weight=700)]
    # left: lying with legs raised
    p.append(box(14, 48, 330, 300, 'Lie them down, legs raised'))
    p.append('<path d="M40 280 H320" stroke="%s" stroke-width="3"/>' % GREY)
    p.append('<rect x="214" y="236" width="74" height="44" rx="4" fill="%s"/>' % ROCK + t(251, 300, 'bag or coat', 12, fill=GREY))
    p.append('<circle cx="62" cy="262" r="15" fill="%s" stroke="%s" stroke-width="2"/>' % (SKIN, DARK))
    p.append('<path d="M78 266 H170 L250 226" stroke="%s" stroke-width="18" stroke-linecap="round" fill="none"/>' % BLUE)
    p.append('<path d="M250 226 L292 214" stroke="%s" stroke-width="14" stroke-linecap="round"/>' % DARK)
    p.append(lines(179, 100, ['Breathing hard? Help them sit', 'up slowly instead. Pregnant?', 'Lie on the left side.'], 13, 18, 'middle'))
    p.append(t(179, 334, 'Don\u2019t let them stand or walk, even if better.', 13, weight=700, fill=RED))
    steps = [('Use their adrenaline auto-injector', ['(such as an EpiPen), following the', 'instructions printed on its side.']),
             ('Call 999', ['Say you think it\u2019s anaphylaxis.']),
             ('Lie them down', ['and raise their legs (left).']),
             ('Sting still in the skin?', ['Take it out.']),
             ('No better after 5 minutes?', ['Use a second auto-injector', 'if there is one.'])]
    y = 74
    for n, (a, rows) in enumerate(steps):
        p.append(num(378, y - 5, str(n + 1), fill=RED if n == 1 else ORANGE))
        p.append(t(400, y, a, 15, 'start', 700))
        p.append(lines(400, y + 19, rows, 14, 18))
        y += 19 + 18 * len(rows) + 16
    p.append(panel(14, 362, 772, 46))
    p.append(t(400, 391, 'Signs: swollen throat or tongue, wheezing or hard breathing, feeling faint, pale or blue lips, an itchy rash.', 13))
    write(P('uk-anaphylaxis.svg'), svg(800, 422, ''.join(p), 'What to do for anaphylaxis: use their adrenaline auto-injector, call 999 and say anaphylaxis, lie them down with legs raised, take out a sting, and use a second auto-injector if no better after 5 minutes. Do not let them stand or walk'))


# ---------- boats seen from above ----------
def boat(cx, cy, heading, col=DARK, fill='#FFFFFF', scale=1.0):
    """A small boat, bow pointing along heading (degrees clockwise from up)."""
    s = scale
    return ('<g transform="translate(%s %s) rotate(%s) scale(%s)"><path d="M0 -30 C13 -16 14 0 12 26 H-12 C-14 0 -13 -16 0 -30Z" fill="%s" stroke="%s" stroke-width="2.5"/>'
            '<circle cx="-7" cy="-4" r="3.2" fill="%s"/><circle cx="7" cy="-4" r="3.2" fill="%s"/></g>') % (cx, cy, heading, s, fill, col, RED, LIME)


# ---------- 4. rules of the road (COLREGs rules 13, 14, 15, 18) ----------
def colregs():
    p = [arrow_defs(ORANGE, 'ah'), arrow_defs('#9AA3A8', 'ag'), t(400, 28, 'Rules of the road on the water: who keeps clear', 17, weight=700)]
    def track(d):
        return '<path d="%s" fill="none" stroke="%s" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#ah)"/>' % (d, ORANGE)
    # head-on
    x = 14
    p.append(box(x, 48, 248, 330, 'Head-on'))
    p.append(boat(x + 124, 300, 0) + boat(x + 124, 116, 180))
    p.append(track('M%d 266 C%d 220 %d 190 %d 150' % (x + 124, x + 124, x + 170, x + 172)))
    p.append(track('M%d 150 C%d 196 %d 226 %d 266' % (x + 124, x + 124, x + 78, x + 76)))
    p.append(lines(x + 124, 340, ['Both turn to starboard (right)', 'and pass port side to port side.'], 13, 18, 'middle'))
    # crossing
    x = 276
    p.append(box(x, 48, 248, 330, 'Crossing'))
    p.append(boat(x + 70, 290, 0, RED) + boat(x + 150, 170, 270, GRN))
    p.append(track('M%d 256 C%d 220 %d 214 %d 196 C%d 170 %d 140 %d 110' % (x + 70, x + 80, x + 200, x + 214, x + 224, x + 222, x + 214)))
    p.append('<path d="M%d 170 H%d" stroke="#9AA3A8" stroke-width="2.5" stroke-dasharray="7 5" marker-end="url(#ag)"/>' % (x + 116, x + 30))
    p.append(t(x + 98, 290, 'gives way:', 12, 'start', 700, RED) + t(x + 98, 305, 'turns right and', 12, 'start', 400, RED) + t(x + 98, 320, 'passes behind', 12, 'start', 400, RED) + t(x + 150, 146, 'stands on', 12, weight=700, fill=GRN))
    p.append(lines(x + 124, 340, ['The boat that has the other on its', 'starboard (right) side keeps clear.'], 13, 18, 'middle'))
    # overtaking
    x = 538
    p.append(box(x, 48, 248, 330, 'Overtaking'))
    p.append(boat(x + 110, 150, 0, GRN) + boat(x + 110, 286, 0, RED))
    p.append(track('M%d 252 C%d 214 %d 190 %d 120' % (x + 110, x + 112, x + 176, x + 174)))
    p.append(t(x + 60, 296, 'keeps clear', 12, 'end', 700, RED))
    p.append(lines(x + 124, 340, ['The boat coming up from behind', 'keeps clear until well past.'], 13, 18, 'middle'))
    p.append(lines(400, 404, ['Power gives way to sail. Every boat keeps a proper lookout. Small boats keep out of the way of big ships',
                              'that can only use a narrow channel. These are the basics for two powered boats: ask your instructor about the rest.'], 13, 18, 'middle'))
    write(P('uk-colregs.svg'), svg(800, 438, ''.join(p), 'Rules of the road on the water. Head-on: both boats turn to starboard and pass port side to port side. Crossing: the boat that has the other on its starboard side keeps clear. Overtaking: the boat coming up from behind keeps clear. Power gives way to sail'))


# ---------- 5. navigation lights (COLREGs rule 21) ----------
def wedge(cx, cy, r, a0, a1, col, op=.3):
    def pt(a):
        return cx + r * math.sin(math.radians(a)), cy - r * math.cos(math.radians(a))
    (x0, y0), (x1, y1) = pt(a0), pt(a1)
    large = 1 if (a1 - a0) % 360 > 180 else 0
    return '<path d="M%s %s L%.1f %.1f A%s %s 0 %d 1 %.1f %.1f Z" fill="%s" fill-opacity="%s" stroke="%s" stroke-width="1.5"/>' % (cx, cy, x0, y0, r, r, large, x1, y1, col, op, col)


def nav_lights():
    p = [t(400, 28, 'Navigation lights: which way is that boat going?', 17, weight=700)]
    cx, cy = 230, 250
    p.append(wedge(cx, cy, 190, -112.5, 112.5, '#C9B458', .14))
    p.append(wedge(cx, cy, 150, 0, 112.5, LIME, .35) + wedge(cx, cy, 150, -112.5, 0, RED, .3) + wedge(cx, cy, 150, 112.5, 247.5, '#9AA3A8', .3))
    p.append(boat(cx, cy, 0, DARK, '#FFFFFF', 1.6))
    p.append(t(cx + 100, cy - 40, 'green', 15, weight=700, fill=GRN) + t(cx + 100, cy - 22, 'starboard', 13, fill=GRN))
    p.append(t(cx - 100, cy - 40, 'red', 15, weight=700, fill=RED) + t(cx - 100, cy - 22, 'port', 13, fill=RED))
    p.append(t(cx, cy + 108, 'white stern light', 13, weight=700, fill=DARK))
    p.append(t(cx, cy - 162, 'white masthead light (powered boats)', 13, weight=700, fill='#7A6A1C'))
    p.append(t(cx, 470, 'Seen from above. Each light shows only in its own arc.', 12, fill=GREY))
    x = 470
    p.append(box(x, 52, 316, 380, 'What you see from another boat'))
    rows = [((RED, LIME), 'Red and green together', ['She\u2019s heading straight at you.']),
            ((LIME,), 'Green only', ['You\u2019re looking at her starboard', 'side: she\u2019s crossing to your right.']),
            ((RED,), 'Red only', ['Her port side: she\u2019s crossing', 'to your left.']),
            (('#FFFFFF',), 'White only', ['You\u2019re behind her.'])]
    y = 100
    for cols_, head, txt in rows:
        for k, c in enumerate(cols_):
            p.append('<circle cx="%d" cy="%d" r="9" fill="%s" stroke="%s" stroke-width="1.5"/>' % (x + 26 + k * 22, y - 5, c, DARK))
        p.append(t(x + 76, y, head, 14, 'start', 700))
        p.append(lines(x + 76, y + 18, txt, 13, 17))
        y += 24 + 17 * len(txt) + 18
    p.append(lines(x + 16, 400, ['Port and red are the shorter words;', 'starboard and green the longer ones.'], 13, 17, 'start', 700, ORANGE))
    write(P('uk-nav-lights.svg'), svg(800, 486, ''.join(p), 'Navigation lights seen from above: green on the starboard side and red on the port side, each from dead ahead to a little behind the side, a white stern light behind, and a white masthead light ahead on powered boats. Red and green together means the boat is heading at you; white only means you are behind it'))


# ---------- 6. Mayday call (MCA: GMDSS VHF DSC procedures for small boat users) ----------
def mayday():
    p = [t(400, 28, 'A Mayday call on VHF channel 16', 17, weight=700)]
    p.append(box(14, 46, 470, 420))
    script = [('MAYDAY, MAYDAY, MAYDAY', None), ('THIS IS', 'the boat\u2019s name, three times'), ('', 'call sign or MMSI number'),
              ('MAYDAY', 'boat\u2019s name, call sign, MMSI'), ('POSITION', 'latitude and longitude, or distance'),
              ('', 'and bearing from a landmark'), ('', 'what\u2019s wrong'), ('', 'the help you need'),
              ('', 'how many people on board'), ('', 'anything else that helps'), ('OVER', None)]
    y = 82
    for a, b in script:
        if a:
            p.append(t(36, y, a, 16, 'start', 700, RED))
        if b:
            p.append(t(170, y, b, 15, 'start', 400, INK))
        y += 34
    p.append(t(249, 452, 'Speak slowly and clearly. Then listen.', 13, weight=700, fill=GREY))
    x = 500
    p.append(box(x, 46, 286, 196, 'Which call?'))
    p.append(t(x + 18, 98, 'Mayday', 15, 'start', 700, RED))
    p.append(lines(x + 18, 117, ['Grave and immediate danger:', 'fire, sinking, someone overboard.'], 13, 17))
    p.append(t(x + 18, 172, 'Pan-pan', 15, 'start', 700, ORANGE))
    p.append(lines(x + 18, 191, ['Urgent, but no immediate danger', 'to life, such as a breakdown.'], 13, 17))
    p.append(box(x, 256, 286, 210, 'Before you call'))
    p.append(lines(x + 18, 306, ['Radio with DSC? Press the red', 'distress button first, then', 'make the voice call.', '',
                                 'Channel 16 is the distress channel.', 'The Coastguard listens on it.', '',
                                 'You need a licence to use a', 'marine VHF. Learn on a course.'], 13, 17))
    write(P('uk-mayday.svg'), svg(800, 480, ''.join(p), 'A Mayday call on VHF channel 16: Mayday three times, this is and the boat name three times, call sign or MMSI, Mayday and the boat name, your position, what is wrong, the help you need, how many on board, anything else, over. Mayday is for grave and immediate danger; pan-pan for urgent problems with no immediate danger to life'))


# ---------- 7. Terrain Zero, One and Two (Scouts POR 9.12) ----------
def terrain():
    p = [t(400, 28, 'Terrain Zero, One and Two: what kind of hill day is it?', 17, weight=700)]
    x0, x1, base = 90, 520, 400
    h = lambda m: base - m * 0.36
    p.append('<rect x="%d" y="%d" width="%d" height="%.1f" fill="%s"/>' % (x0, h(500), x1 - x0, base - h(500), LTGRN))
    p.append('<rect x="%d" y="%.1f" width="%d" height="%.1f" fill="#F5E6B8"/>' % (x0, h(800), x1 - x0, h(500) - h(800)))
    p.append('<rect x="%d" y="%.1f" width="%d" height="%.1f" fill="#F2D0C4"/>' % (x0, h(1000), x1 - x0, h(800) - h(1000)))
    hill = 'M%d %d L140 330 L200 300 L260 230 L300 170 L330 70 L352 92 L372 60 L410 140 L460 250 L520 330 L%d %d Z' % (x0, base, x1, base)
    p.append('<path d="%s" fill="#C7B89A" fill-opacity=".85" stroke="%s" stroke-width="2"/>' % (hill, DARK))
    p.append('<path d="M330 70 L352 92 L372 60" fill="none" stroke="%s" stroke-width="5"/>' % DARK)
    for m in (0, 500, 800):
        p.append('<path d="M%d %.1f H%d" stroke="%s" stroke-width="1.2" stroke-dasharray="5 4"/>' % (x0, h(m), x1, GREY))
        p.append(t(x0 - 8, h(m) + 5, '%d m' % m, 13, 'end', 700))
    p.append(t(500, h(250) + 5, 'Zero', 15, 'end', 700, GRN) + t(500, h(650) + 5, 'One', 15, 'end', 700, '#8A6D10') + t(500, h(880) + 5, 'Two', 15, 'end', 700, RED))
    p.append('<rect x="100" y="380" width="30" height="12" fill="%s"/>' % DARK + t(116, 418, 'road', 12, fill=GREY))
    p.append(t(100, 66, 'Steep, rocky ground where a slip', 12, 'start', 700, RED) + t(100, 81, 'could mean a fall: Two at any height', 12, 'start', 400, RED))
    x = 552
    p.append(box(x, 46, 234, 378))
    p.append(t(x + 16, 76, 'Terrain Zero', 15, 'start', 700, GRN))
    p.append(lines(x + 16, 95, ['Below 500 m, within 30', 'minutes of a road, and', 'no steep or rocky ground.'], 13, 17))
    p.append(t(x + 16, 168, 'Terrain One', 15, 'start', 700, '#8A6D10'))
    p.append(lines(x + 16, 187, ['500 to 800 m, or 30 minutes', 'to 3 hours from a road, with', 'no steep or rocky ground.'], 13, 17))
    p.append(t(x + 16, 260, 'Terrain Two', 15, 'start', 700, RED))
    p.append(lines(x + 16, 279, ['Over 800 m, or over 3 hours', 'from a road, or steep or', 'rocky ground where a slip', 'could mean a fall.'], 13, 17))
    p.append(lines(x + 16, 368, ['One and Two need a leader', 'with a hillwalking permit.', 'Parties of 4 to 8.'], 13, 17, 'start', 700))
    p.append(t(305, 446, 'Times are travelling time from a road. Heights are above sea level.', 13, fill=GREY))
    write(P('uk-terrain.svg'), svg(800, 466, ''.join(p), 'Scouts terrain types. Terrain Zero: below 500 metres and within 30 minutes of a road, with no steep or rocky ground. Terrain One: 500 to 800 metres, or 30 minutes to 3 hours from a road. Terrain Two: over 800 metres, over 3 hours from a road, or steep rocky ground where a slip could mean a fall'))


# ---------- 8. how limestone caves form (British Geological Survey) ----------
def caves():
    p = [arrow_defs(BLUE, 'ab'), t(400, 28, 'How a limestone cave forms', 17, weight=700)]
    # layers: shale on the left (water can't soak in), limestone across, ground surface
    p.append('<path d="M14 120 L240 120 L240 470 L14 470 Z" fill="#B9B3A6"/>')
    p.append('<path d="M240 140 L786 150 L786 470 L240 470 Z" fill="%s"/>' % ROCK)
    p.append('<path d="M14 112 L240 114 L240 120 L14 120Z M240 132 L786 142 L786 150 L240 140Z" fill="%s"/>' % SOIL)
    for y in (230, 320, 410):
        p.append('<path d="M240 %d L786 %d" stroke="#A9A190" stroke-width="2"/>' % (y, y + 6))
    for x in (330, 450, 600, 700):
        p.append('<path d="M%d 148 L%d 470" stroke="#A9A190" stroke-width="1.6"/>' % (x, x + 8))
    p.append(t(120, 170, 'Rock water can\u2019t', 13, weight=700, fill=DARK) + t(120, 186, 'soak into: it runs', 13, fill=DARK) + t(120, 202, 'off as a stream', 13, fill=DARK))
    p.append(t(520, 448, 'limestone, with cracks (joints) and layers (bedding planes)', 13, weight=700, fill=DARK))
    # rain and CO2
    for i in range(9):
        x = 300 + i * 52
        p.append('<path d="M%d 46 l-6 14" stroke="%s" stroke-width="2"/>' % (x, BLUE))
    p.append(lines(300, 82, ['Rain picks up carbon dioxide from the air and soil and becomes a weak acid.'], 13, anchor='start', weight=700, fill=BLUE))
    # stream sinking at the swallet
    p.append('<path d="M14 108 C100 110 180 112 236 114" stroke="%s" stroke-width="6" fill="none"/>' % BLUE)
    p.append('<path d="M238 116 C250 160 262 200 300 226 C360 260 430 240 470 268 C520 300 560 320 600 330 C660 340 720 345 786 344" stroke="%s" stroke-width="22" fill="none" stroke-linecap="round" opacity=".55"/>' % '#5E5A52')
    p.append('<path d="M238 116 C250 160 262 200 300 226 C360 260 430 240 470 268 C520 300 560 320 600 330 C660 340 720 345 786 344" stroke="%s" stroke-width="5" fill="none" marker-end="url(#ab)"/>' % BLUE)
    p.append(t(250, 106, 'swallet: the stream sinks', 12, 'start', 700, BLUE))
    p.append(t(700, 372, 'comes out at a spring', 12, 'middle', 700, BLUE))
    # older dry passage higher up with stalactite and stalagmite
    p.append('<path d="M400 196 C450 170 560 168 600 192 C590 232 450 236 400 220 Z" fill="#6E695F"/>')
    for k, xx in enumerate((436, 466, 500, 536, 566)):
        hh = (14, 22, 10, 18, 12)[k]
        p.append('<path d="M%d 184 l5 %d l5 -%dZ" fill="#F4EFE2"/>' % (xx, hh, hh))
        p.append('<path d="M%d 232 l6 -%d l6 %dZ" fill="#F4EFE2"/>' % (xx + 2, hh - 4, hh - 4))
    p.append(lines(614, 176, ['Older passage, left', 'dry when the water', 'found a lower way.', 'Drips leave calcite:', 'stalactites hang down,', 'stalagmites grow up.'], 12, 15, 'start', 700, DARK))
    p.append(lines(300, 372, ['The acid dissolves the rock along the cracks,', 'widening them into passages.'], 12, 15, 'start', 700, DARK))
    p.append(t(400, 494, 'Not to scale. This takes hundreds of thousands of years.', 12, fill=GREY))
    write(P('uk-caves.svg'), svg(800, 506, ''.join(p), 'Rain picks up carbon dioxide and becomes a weak acid. A stream sinks into limestone at a swallet, the acid widens cracks and layers into passages, and the water comes out at a spring. Older passages are left dry, and drips leave calcite as stalactites and stalagmites'))


# ---------- 9. pacing (navigation) ----------
def pacing():
    p = [t(400, 28, 'Pacing: how many double paces in 100 m?', 17, weight=700)]
    p.append('<path d="M40 120 H760" stroke="%s" stroke-width="3"/>' % DARK)
    p.append('<path d="M40 106 V134 M760 106 V134" stroke="%s" stroke-width="3"/>' % DARK)
    p.append(t(400, 96, '100 m, measured on the flat', 14, weight=700))
    for i in range(8):
        x = 70 + i * 88
        for k, dx in enumerate((0, 44)):
            fy = 150 if k == 0 else 174
            p.append('<ellipse cx="%d" cy="%d" rx="13" ry="7" fill="%s"/>' % (x + dx, fy, ORANGE if k == 0 else '#C9C2B4'))
        p.append(t(x, 204, str(i + 1), 13, weight=700, fill=ORANGE))
    p.append(t(400, 232, 'Count each time your left foot lands. That\u2019s one double pace.', 14, weight=700, fill=ORANGE))
    p.append(box(14, 252, 380, 190, 'Your pacing card (example)'))
    for i, (a, b) in enumerate([('Flat path', '62'), ('Uphill', '70'), ('Downhill', '58'), ('Rough ground', '68')]):
        y = 306 + i * 30
        p.append(t(40, y, a, 14, 'start') + t(360, y, b, 15, 'end', 700))
        p.append('<path d="M40 %d H360" stroke="%s"/>' % (y + 10, LINE))
    p.append(t(204, 432, 'Yours will be different: measure your own.', 12, fill=GREY))
    p.append(box(406, 252, 380, 190, 'Using it on a leg'))
    p.append(lines(426, 302, ['Leg on the map: 350 m, flat.', '62 \u00d7 3.5 = about 217 double paces.', '',
                              'Keep count: tie a knot or slide a', 'bead every 100 m, so you don\u2019t lose', 'track after a stop.'], 14, 19))
    write(P('uk-pacing.svg'), svg(800, 456, ''.join(p), 'Pacing: count a double pace each time your left foot lands over a measured 100 metres. Write your counts for flat, uphill, downhill and rough ground on a card. For a 350 metre leg at 62 double paces per 100 metres, count about 217'))


# ---------- 10. care labels (Which?: washing symbols explained) ----------
def laundry():
    p = [t(400, 28, 'Reading a care label', 17, weight=700)]
    def tub(x, y, inner='', cross=False):
        s = '<path d="M%d %d L%d %d H%d L%d %d" fill="none" stroke="%s" stroke-width="3" stroke-linejoin="round"/>' % (x - 30, y - 18, x - 22, y + 20, x + 22, x + 30, y - 18, DARK)
        s += '<path d="M%d %d q7 -6 15 0 t15 0 t15 0 t15 0" fill="none" stroke="%s" stroke-width="2.5"/>' % (x - 30, y - 10, DARK)
        s += inner
        return s
    def cross(x, y, r=26):
        return '<path d="M%d %d L%d %d M%d %d L%d %d" stroke="%s" stroke-width="3.5"/>' % (x - r, y - r, x + r, y + r, x + r, y - r, x - r, y + r, RED)
    items = []
    x, y = 0, 0
    items.append((tub(0, 0, t(0, 12, '30', 15, weight=700)), '30\u00b0C wash at most', 'the number is the highest temperature'))
    items.append((tub(0, 0, '<path d="M-10 14 v-14 m5 14 v-17 m5 17 v-15 m5 15 v-11" stroke="%s" stroke-width="3" stroke-linecap="round"/>' % DARK), 'Hand wash', 'or the hand-wash programme'))
    items.append(('<path d="M0 -24 L28 22 H-28Z" fill="none" stroke="%s" stroke-width="3" stroke-linejoin="round"/>' % DARK, 'Bleach allowed', 'two stripes inside: only colour-safe bleach'))
    items.append(('<path d="M0 -24 L28 22 H-28Z" fill="none" stroke="%s" stroke-width="3" stroke-linejoin="round"/>' % DARK + cross(0, 0, 22), 'Don\u2019t bleach', 'a cross on any symbol means don\u2019t'))
    items.append(('<rect x="-26" y="-26" width="52" height="52" fill="none" stroke="%s" stroke-width="3"/><circle cx="0" cy="0" r="18" fill="none" stroke="%s" stroke-width="3"/><circle cx="0" cy="0" r="3.5" fill="%s"/>' % (DARK, DARK, DARK), 'Tumble dry, low heat', 'one dot low, two medium, three high'))
    items.append(('<path d="M-30 16 H28 C30 0 20 -16 0 -16 H-14 C-22 -16 -28 -4 -30 16Z" fill="none" stroke="%s" stroke-width="3" stroke-linejoin="round"/><circle cx="-4" cy="4" r="3" fill="%s"/><circle cx="8" cy="4" r="3" fill="%s"/>' % (DARK, DARK, DARK), 'Iron, medium heat', 'one dot cool, two warm, three hot'))
    items.append(('<circle cx="0" cy="0" r="25" fill="none" stroke="%s" stroke-width="3"/>' % DARK + t(0, 8, 'P', 20, weight=700), 'Dry clean', 'the letter is for the dry cleaner'))
    items.append((tub(0, 0, '<path d="M-22 28 H22" stroke="%s" stroke-width="3"/>' % DARK + t(0, 12, '40', 15, weight=700)), '40\u00b0C, gentle', 'a line underneath means a gentler wash'))
    for i, (g, a, b) in enumerate(items):
        cx = 104 + (i % 4) * 196
        cy = 100 + (i // 4) * 170
        p.append(box(cx - 90, cy - 50, 180, 158))
        p.append('<g transform="translate(%d %d)">%s</g>' % (cx, cy, g))
        p.append(t(cx, cy + 56, a, 14, weight=700))
        words = b.split(' '); l1 = ''; rows = []
        for w in words:
            if len(l1 + ' ' + w) > 27:
                rows.append(l1.strip()); l1 = w
            else:
                l1 += ' ' + w
        rows.append(l1.strip())
        p.append(lines(cx, cy + 76, rows, 12, 15, 'middle', 400, GREY))
    p.append(t(400, 400, 'Drawn by us to show the shapes: tub = wash, triangle = bleach, square = dry, iron = iron, circle = dry clean.', 13, weight=700))
    write(P('uk-laundry.svg'), svg(800, 420, ''.join(p), 'Care label symbols: a washtub with a number is the highest wash temperature, a hand in the tub means hand wash, a triangle is bleach, a square with a circle is tumble drying with dots for heat, an iron with dots for heat, and a circle for dry cleaning. A cross means do not'))


# ---------- 11. flaps, slots and slats (SKYbrary: high lift devices) ----------
def wing():
    p = [arrow_defs(BLUE, 'ab'), t(400, 28, 'Flaps, slots and slats: more lift at low speed', 17, weight=700)]
    clean = 'M0 0 C20 -26 90 -34 200 -18 C260 -10 300 -2 320 4 C250 6 120 14 40 12 C14 11 0 8 0 0Z'
    def flow(y0, x, dy):
        return '<path d="M%d %d H%d" stroke="%s" stroke-width="2" marker-end="url(#ab)" opacity=".7"/>' % (x, y0, x + 70, BLUE)
    p.append(box(14, 48, 380, 300, 'Cruising: everything tucked in'))
    p.append('<g transform="translate(44 200)"><path d="%s" fill="#C5CDD3" stroke="%s" stroke-width="2.5"/></g>' % (clean, DARK))
    for yy in (140, 170, 240):
        p.append(flow(yy, 40, 0))
    p.append(lines(204, 286, ['Low drag, so it saves fuel.', 'But at low speed it would stall.'], 13, 18, 'middle'))
    p.append(box(406, 48, 380, 300, 'Take-off and landing'))
    body = 'M30 -8 C70 -32 150 -30 230 -16 L232 10 C150 16 80 16 40 12 C30 8 28 0 30 -8Z'
    slat = 'M-4 6 C-6 -16 12 -24 26 -24 C14 -16 10 -2 10 12 C4 12 -2 10 -4 6Z'
    flap = 'M0 0 C30 2 60 14 84 36 C56 30 26 20 0 12Z'
    p.append('<g transform="translate(440 196)"><path d="%s" fill="#C5CDD3" stroke="%s" stroke-width="2.5"/>' % (body, DARK))
    p.append('<path d="%s" fill="%s" stroke="%s" stroke-width="2.5" transform="translate(-6 -2)"/>' % (slat, GOLD, DARK))
    p.append('<path d="%s" fill="%s" stroke="%s" stroke-width="2.5" transform="translate(240 -2)"/></g>' % (flap, ORANGE, DARK))
    p.append('<path d="M412 220 C430 214 436 200 450 184 C470 168 520 162 560 168" fill="none" stroke="%s" stroke-width="2" marker-end="url(#ab)"/>' % BLUE)
    p.append(t(440, 122, 'slat', 14, weight=700, fill='#8A6D10') + '<path d="M440 128 L444 168" stroke="%s"/>' % GREY)
    p.append(t(470, 262, 'slot: air flows through', 13, 'start', 700, BLUE) + '<path d="M470 250 L452 214" stroke="%s"/>' % GREY)
    p.append(t(740, 178, 'flap', 14, weight=700, fill=ORANGE) + '<path d="M740 184 L716 218" stroke="%s"/>' % GREY)
    p.append(lines(596, 296, ['A more curved, bigger wing makes more', 'lift, and more drag, at low speed.'], 13, 18, 'middle'))
    p.append(lines(400, 380, ['Flaps slide out and down at the back edge. Slats move forward at the front edge, opening a slot.',
                              'Air through the slot keeps the flow smooth over the top, so the wing stalls at a higher angle.'], 13, 18, 'middle'))
    write(P('uk-wing.svg'), svg(800, 412, ''.join(p), 'A wing section cruising with everything tucked in, and the same wing for take-off and landing with a slat forward at the front edge, a slot behind it for air to flow through, and a flap out and down at the back edge'))


# ---------- 12. gas turbine ----------
def gas_turbine():
    p = [arrow_defs(BLUE, 'ab'), arrow_defs(RED, 'ar'), t(400, 28, 'Inside a gas turbine: suck, squeeze, burn, blow', 17, weight=700)]
    p.append('<path d="M60 110 L700 130 L760 160 L760 250 L700 280 L60 300 Z" fill="#E4E7EA" stroke="%s" stroke-width="2.5"/>' % DARK)
    p.append('<rect x="60" y="196" width="640" height="18" fill="#9AA3A8"/>')
    for i in range(7):
        x = 110 + i * 30
        hgt = 80 - i * 7
        p.append('<rect x="%d" y="%d" width="10" height="%d" fill="%s"/>' % (x, 205 - hgt, 2 * hgt, BLUE))
    p.append('<rect x="360" y="140" width="150" height="40" rx="18" fill="#F6D7B0" stroke="%s"/><rect x="360" y="230" width="150" height="40" rx="18" fill="#F6D7B0" stroke="%s"/>' % (ORANGE, ORANGE))
    for x in (380, 420, 460, 500):
        p.append('<path d="M%d 176 q8 -16 0 -30 q14 14 6 30z M%d 236 q8 16 0 30 q14 -14 6 -30z" fill="%s"/>' % (x, x, RED))
    for i in range(3):
        x = 550 + i * 32
        p.append('<rect x="%d" y="%d" width="10" height="%d" fill="%s"/>' % (x, 150 + i * 4, 110 - i * 8, ORANGE))
    p.append('<path d="M10 160 H70 M10 205 H70 M10 250 H70" stroke="%s" stroke-width="3" marker-end="url(#ab)"/>' % BLUE)
    p.append('<path d="M762 180 H786 M762 205 H786 M762 230 H786" stroke="%s" stroke-width="3" marker-end="url(#ar)"/>' % RED)
    heads = [(80, 'Intake', ['Air is', 'pulled in.']), (190, 'Compressor', ['Rows of blades', 'squeeze it.']),
             (435, 'Combustion', ['Fuel burns in the', 'squeezed air.']), (595, 'Turbine', ['Hot gas spins it. It', 'turns the compressor.']),
             (740, 'Exhaust', ['Gas rushes out', 'of the back.'])]
    for x, h_, rows in heads:
        p.append(num(x, 330, str(heads.index((x, h_, rows)) + 1)))
        p.append(t(x, 362, h_, 14, weight=700))
        p.append(lines(x, 380, rows, 12, 15, 'middle'))
    p.append(t(400, 98, 'shaft', 12, fill=GREY) + '<path d="M400 102 L400 194" stroke="%s" stroke-dasharray="3 3"/>' % GREY)
    p.append(panel(14, 418, 772, 62))
    p.append(lines(400, 443, ['In a jet plane, the gas rushing out (and a big fan at the front) pushes the plane along.',
                              'In a power station, the turbine turns a generator instead, often with its hot exhaust making steam too.'], 13, 18, 'middle'))
    write(P('uk-gas-turbine.svg'), svg(800, 494, ''.join(p), 'Inside a gas turbine: air is pulled in, a compressor squeezes it, fuel burns in it, the hot gas spins a turbine that also turns the compressor, and the gas rushes out of the back. In a power station the turbine turns a generator'))


# ---------- 13. top-award expeditions (Scouts: Platinum, Diamond and King's Scout award pages) ----------
def expeditions():
    p = [arrow_defs(ORANGE, 'ah'), t(400, 28, 'Expeditions for the top awards', 17, weight=700)]
    cols = [('Platinum', '#6B7B8C', None, ('2 days, 1 night', 'final expedition')),
            ('Diamond', '#4E9AD0', ('2 days, 2 nights', 'practice'), ('3 days, 2 nights', 'final expedition')),
            ('King\u2019s Scout', '#B4531A', ('2 days, 2 nights', 'practice'), ('4 days, 3 nights', 'final expedition'))]
    for i, (name, col, prac, final) in enumerate(cols):
        x = 14 + i * 262
        p.append(box(x, 48, 248, 300))
        p.append('<rect x="%d" y="48" width="248" height="40" rx="10" fill="%s"/>' % (x, col) + t(x + 124, 74, name, 16, weight=700, fill='#FFFFFF'))
        y = 104
        steps = [('Training', 'the nine areas')] + ([prac] if prac else []) + [final]
        for k, (a, b) in enumerate(steps):
            p.append('<rect x="%d" y="%d" width="208" height="56" rx="8" fill="#FFFFFF" stroke="%s" stroke-width="2"/>' % (x + 20, y, col))
            p.append(t(x + 124, y + 24, a, 15, weight=700) + t(x + 124, y + 44, b, 13, fill=GREY))
            if k < len(steps) - 1:
                p.append(arrow(x + 124, y + 58, x + 124, y + 76))
            y += 82
        if not prac:
            p.append(lines(x + 124, y + 14, ['Somewhere different from', 'your training, similar conditions.'], 12, 15, 'middle', 400, GREY))
    p.append(panel(14, 362, 772, 84))
    p.append(lines(400, 388, ['Every final expedition: self-led and self-sufficient, with an aim your team agrees, travelling by your own effort.',
                              'Teams of four to seven on foot, or four to eight in tandem, like canoes. A hot meal each day (optional on the last).',
                              'Your award page gives the hours of planned activity a day, with at least half spent travelling.'], 13, 19, 'middle'))
    write(P('uk-expeditions.svg'), svg(800, 460, ''.join(p), 'Expeditions for the top awards. Platinum: training, then a final expedition of 2 days and 1 night. Diamond: training, a practice of 2 days and 2 nights, then a final of 3 days and 2 nights. King\u2019s Scout: training, a practice of 2 days and 2 nights, then a final of 4 days and 3 nights. All self-led, self-sufficient, with an aim'))


# ---------- 14. leadership styles (Scouts: Young Leader delivery book, appendix D) ----------
def person(x, y, col=BLUE, s=1.0):
    return ('<g transform="translate(%s %s) scale(%s)"><circle cx="0" cy="-26" r="9" fill="%s"/>'
            '<path d="M-12 8 C-12 -10 12 -10 12 8Z" fill="%s"/></g>') % (x, y, s, SKIN, col)


def leadership_styles():
    p = [arrow_defs(ORANGE, 'ah'), t(400, 28, 'Five leadership styles from Scouts\u2019 Young Leader training', 17, weight=700)]
    styles = [('Formal or directive', ['You give firm, clear', 'instructions.']),
              ('Informal or supportive', ['You help and', 'encourage. People may', 'not notice you\u2019re', 'leading.']),
              ('Democratic or team-based', ['You lead a discussion,', 'and everyone has a', 'say in the decision.']),
              ('Organiser', ['You plan and arrange', 'things so the result', 'you want happens.']),
              ('Passive', ['You step back and let', 'others lead, only', 'when nobody\u2019s', 'safety is at risk.'])]
    for i, (name, rows) in enumerate(styles):
        x = 14 + i * 156
        p.append(box(x, 48, 148, 300))
        cx, cy = x + 74, 150
        if i == 0:
            p.append(person(cx, cy - 30, ORANGE, 1.2) + ''.join(person(cx - 40 + k * 40, cy + 40, BLUE) for k in range(3)))
            p.append(arrow(cx, cy - 18, cx, cy + 0))
        elif i == 1:
            p.append(''.join(person(cx - 40 + k * 40, cy + 20, BLUE) for k in range(3)) + person(cx + 52, cy + 30, ORANGE, .9))
            p.append('<path d="M%d %d q10 -18 22 -8" fill="none" stroke="%s" stroke-width="2.5"/>' % (cx + 26, cy - 14, ORANGE))
        elif i == 2:
            for k in range(5):
                a = math.radians(-90 + k * 72)
                p.append(person(round(cx + 44 * math.cos(a), 1), round(cy + 12 + 40 * math.sin(a), 1), ORANGE if k == 0 else BLUE, .8))
            p.append('<circle cx="%d" cy="%d" r="14" fill="#FFFFFF" stroke="%s" stroke-width="2"/>' % (cx, cy + 6, GREY) + t(cx, cy + 11, '?', 15, weight=700, fill=GREY))
        elif i == 3:
            p.append('<rect x="%d" y="%d" width="64" height="80" rx="4" fill="#FFFFFF" stroke="%s" stroke-width="2"/>' % (cx - 32, cy - 50, DARK))
            for k in range(4):
                yy = cy - 30 + k * 18
                p.append('<path d="M%d %d l4 4 l8 -9" fill="none" stroke="%s" stroke-width="2.5"/><path d="M%d %d H%d" stroke="%s" stroke-width="3"/>' % (cx - 22, yy, GRN, cx - 4, yy, cx + 22, LINE))
            p.append(person(cx + 46, cy + 50, ORANGE, .9))
        else:
            p.append(''.join(person(cx - 36 + k * 36, cy + 10, BLUE) for k in range(3)) + person(cx + 50, cy + 52, ORANGE, .75))
            p.append(arrow(cx - 36, cy - 30, cx + 20, cy - 30))
        p.append(lines(x + 74, 246, name.replace(' or ', ' or|').split('|'), 14, 18, 'middle', 700))
        p.append(lines(x + 74, 292, rows, 12, 16, 'middle'))
    p.append(panel(14, 362, 772, 48))
    p.append(t(400, 391, 'No style is always best. Good leaders switch to suit the people, the task and the time they have.', 14, weight=700))
    write(P('uk-leadership-styles.svg'), svg(800, 424, ''.join(p), 'Five leadership styles from Scouts Young Leader training. Formal or directive: firm, clear instructions. Informal or supportive: helping and encouraging. Democratic or team-based: everyone has a say. Organiser: planning so the result happens. Passive: stepping back and letting others lead when nobody is at risk'))


# ---------- 15. I do, we do, you do (Scouts: Young Leader module C) ----------
def i_do_we_do():
    p = [arrow_defs(ORANGE, 'ah'), t(400, 28, 'Teach a skill: I do, we do, you do', 17, weight=700)]
    panels = [('I do', ['You show the skill,', 'slowly, while the group', 'watches.']),
              ('We do', ['Everyone does it', 'together, step by step,', 'with you.']),
              ('You do', ['Each person tries it', 'alone. You watch', 'and help.'])]
    for i, (head, rows) in enumerate(panels):
        x = 14 + i * 262
        p.append(box(x, 48, 236, 300))
        p.append(num(x + 30, 78, str(i + 1)) + t(x + 54, 85, head, 18, 'start', 700))
        cx, cy = x + 118, 190
        if i == 0:
            p.append(person(cx, cy - 20, ORANGE, 1.3) + '<rect x="%d" y="%d" width="40" height="8" rx="3" fill="%s"/>' % (cx - 20, cy - 4, BROWNC if False else SOIL))
            p.append(''.join(person(cx - 70 + k * 70, cy + 70, BLUE, .9) for k in range(3)))
        elif i == 1:
            for k in range(4):
                xx = cx - 78 + k * 52
                p.append(person(xx, cy + 30, ORANGE if k == 0 else BLUE, 1.0) + '<rect x="%d" y="%d" width="28" height="6" rx="3" fill="%s"/>' % (xx - 14, cy + 44, SOIL))
        else:
            for k in range(3):
                xx = cx - 70 + k * 70
                p.append(person(xx, cy + 30, BLUE, 1.0) + '<rect x="%d" y="%d" width="28" height="6" rx="3" fill="%s"/>' % (xx - 14, cy + 44, SOIL))
            p.append(person(cx + 80, cy - 40, ORANGE, .8))
        p.append(lines(x + 118, 288, rows, 14, 18, 'middle'))
    for i in range(2):
        p.append(arrow(14 + i * 262 + 238, 198, 14 + i * 262 + 258, 198))
    p.append(panel(14, 362, 772, 64))
    p.append(lines(400, 388, ['Small groups suit hands-on teaching. If people get bored, change your method.',
                              'Finish with a quick review: did everyone learn it, and what would you change?'], 14, 21, 'middle'))
    write(P('uk-i-do-we-do.svg'), svg(800, 440, ''.join(p), 'Teaching a skill in three steps: I do, you show the skill while the group watches. We do, everyone does it together with you. You do, each person tries alone while you watch and help'))


if __name__ == '__main__':
    for f in (principles, fast, anaphylaxis, colregs, nav_lights, mayday, terrain, caves, pacing, laundry, wing, gas_turbine, expeditions, leadership_styles, i_do_we_do):
        f()
    print('UK Explorer figures: 15')
