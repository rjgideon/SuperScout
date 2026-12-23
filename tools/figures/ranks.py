#!/usr/bin/env python3
"""Draw the rank guide figures. Run: python3 tools/figures/ranks.py assets/fig"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; ROPE_A = '#C0392B'; ROPE_B = '#D9B56A'; WOOD = '#8B5A2B'

def patch(d, col, w=12):
    return '<path d="%s" fill="none" stroke="#2B2F33" stroke-width="%d" stroke-linecap="butt"/><path d="%s" fill="none" stroke="%s" stroke-width="%d" stroke-linecap="butt"/>' % (d, w + 4, d, col, w)

def rope(d, col, w=12):
    return '<path d="%s" fill="none" stroke="#2B2F33" stroke-width="%d" stroke-linecap="round" stroke-linejoin="round"/><path d="%s" fill="none" stroke="%s" stroke-width="%d" stroke-linecap="round" stroke-linejoin="round"/>' % (d, w + 4, d, col, w)

# 1. Rank path
p = [arrow_defs(), t(400, 24, 'The path to Eagle', 17, weight=700)]
ranks = [('Scout', 'Joining skills', '#6B7075'), ('Tenderfoot', 'First campout skills', '#3E7D4F'), ('Second Class', 'Fire, map, swim', '#3E7D4F'), ('First Class', 'Lashings, first aid', '#3E7D4F'), ('Star', '4 months, 6 badges', '#2E6DA4'), ('Life', '6 months, 11 badges', '#7A3B8F'), ('Eagle', '6 months, 21 badges', '#B4531A')]
for i, (a, b, col) in enumerate(ranks):
    x = 60 + i * 113
    p.append('<circle cx="%d" cy="96" r="38" fill="%s"/>' % (x, col) + t(x, 102, str(i + 1), 20, weight=700, fill='#FFFFFF'))
    p += [t(x, 160, a, 13, weight=700), t(x, 178, b, 10)]
    if i < 6: p.append('<path d="M%d 96 H%d" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>' % (x + 40, x + 72))
p.append('<path d="M20 206 H780" stroke="%s"/>' % LINE)
p.append(t(230, 232, 'Scout to First Class: learn skills, any order', 12, weight=700) + t(230, 250, 'Many Scouts finish First Class in their first year.', 11))
p.append(t(590, 232, 'Star to Eagle: time, merit badges, service, leadership', 12, weight=700) + t(590, 250, 'Merit badges can be earned any time after joining.', 11))
write(P('rank-path.svg'), svg(800, 264, ''.join(p), 'The seven ranks from Scout to Eagle, with what each focuses on'))

# 2. Basic knots
p = [t(400, 24, 'Three knots every Scout uses', 17, weight=700)]
p.append(panel(6, 40, 256, 250) + t(134, 66, 'Square knot', 15, weight=700))
p.append(rope('M240 144 H130 C104 144 104 170 130 170 H240', ROPE_B))
p.append(rope('M30 130 H150 C190 130 190 184 150 184 H30', ROPE_A))
p.append(patch('M176 170 H204', ROPE_B))
p.append(t(134, 226, 'Joins two ropes of the same size.', 11) + t(134, 242, 'Right over left, then left over right.', 11) + t(134, 258, 'Each rope\u2019s two ends lie side by side.', 11))
p.append(panel(272, 40, 256, 250) + t(400, 66, 'Two half-hitches', 15, weight=700))
p.append('<rect x="470" y="80" width="30" height="140" rx="4" fill="%s"/>' % WOOD)
p.append(rope('M290 150 H462', ROPE_A))
p.append(rope('M462 150 C520 150 520 190 462 190 H380', ROPE_A))
for x in (420, 380):
    p.append(rope('M%d 190 C%d 120 %d 120 %d 150' % (x, x + 2, x - 20, x - 16), ROPE_A, 10))
    p.append(rope('M%d 150 C%d 170 %d 180 %d 200' % (x - 16, x - 14, x - 20, x - 26), ROPE_A, 10))
p.append(t(400, 242, 'Ties a rope to a post or ring.', 11) + t(400, 258, 'Two loops around the standing part.', 11))
p.append(panel(538, 40, 256, 250) + t(666, 66, 'Taut-line hitch', 15, weight=700))
p.append('<path d="M760 90 l8 120 l-16 0 z" fill="%s"/>' % WOOD + t(760, 228, 'stake', 10))
p.append(rope('M560 120 H748', ROPE_B))
p.append(rope('M748 120 C790 120 790 170 748 170 H600', ROPE_B))
for x, c in ((700, 'in'), (676, 'in'), (630, 'out')):
    p.append(rope('M%d 170 C%d 140 %d 110 %d 104' % (x, x, x - 6, x - 10), ROPE_B, 9) + rope('M%d 136 C%d 150 %d 176 %d 184' % (x - 10, x - 12, x - 16, x - 18), ROPE_B, 9))
p.append(t(688, 98, '2 turns inside', 10, fill='#B4531A', weight=700) + t(630, 214, '1 outside', 10, fill='#B4531A', weight=700))
p.append(t(666, 242, 'Adjustable loop for tent lines.', 11) + t(666, 258, 'Slide the knot to tighten or loosen.', 11))
p.append(t(400, 310, 'Practice each one until you can tie it with your eyes closed.', 13, weight=700))
write(P('knots-basic.svg'), svg(800, 324, ''.join(p), 'Diagrams of a square knot, two half-hitches around a post and a taut-line hitch on a tent stake line'))

# 3. Bowline and sheet bend
p = [t(400, 24, 'Bowline and sheet bend', 17, weight=700)]
p.append(panel(6, 40, 470, 270) + t(241, 66, 'Bowline: a loop that won\u2019t slip', 15, weight=700))
steps = ['1. Small loop', '2. Up the hole', '3. Around the tree', '4. Down the hole']
for i, lab in enumerate(steps):
    x = 66 + i * 112
    g = rope('M%d 80 V200' % x, ROPE_B, 10)
    g += rope('M%d 130 C%d 112 %d 112 %d 130 C%d 148 %d 148 %d 130' % (x, x + 24, x + 24, x + 24, x + 24, x, x), ROPE_B, 10) if i >= 0 else ''
    if i >= 1: g += rope('M%d 210 C%d 180 %d 150 %d 134' % (x + 30, x + 30, x + 26, x + 14), ROPE_A, 9)
    if i >= 2: g += rope('M%d 134 C%d 100 %d 96 %d 108 C%d 116 %d 120 %d 124' % (x + 14, x + 10, x - 18, x - 22, x - 22, x - 14, x - 4), ROPE_A, 9)
    if i >= 3: g += rope('M%d 124 C%d 140 %d 160 %d 214' % (x - 4, x + 6, x + 10, x + 12), ROPE_A, 9)
    p.append(g + t(x + 4, 240, lab, 11, weight=700))
p.append(t(241, 270, 'The rabbit (red end) comes up out of the hole, runs around the tree,', 11))
p.append(t(241, 286, 'and goes back down the hole. Tighten. Used for rescues and tying to a ring.', 11))
p.append(panel(486, 40, 308, 270) + t(640, 66, 'Sheet bend', 15, weight=700))
p.append(rope('M510 110 H640 C680 110 680 170 640 170 H510', ROPE_B, 16))
p.append(rope('M690 220 C660 200 650 150 652 120', ROPE_A, 9))
p.append(rope('M652 120 C654 92 610 90 606 110 C604 126 620 134 640 138 C660 142 700 140 760 138', ROPE_A, 9))
p.append(t(640, 252, 'Joins two ropes of different sizes.', 11) + t(640, 268, 'Thin rope up through the bight, around it,', 11) + t(640, 284, 'then tucked under itself.', 11))
write(P('knots-bowline-sheetbend.svg'), svg(800, 320, ''.join(p), 'Four steps for tying a bowline, and a sheet bend joining a thick rope and a thin rope'))

# 4. Timber hitch and clove hitch
p = [t(400, 24, 'Timber hitch and clove hitch', 17, weight=700)]
p.append(panel(6, 40, 386, 240) + t(199, 66, 'Timber hitch', 15, weight=700))
p.append('<rect x="40" y="120" width="320" height="56" rx="26" fill="%s"/>' % WOOD)
p.append(rope('M30 100 C120 100 150 110 170 120', ROPE_B, 10) + rope('M170 120 C180 140 190 176 186 182', ROPE_B, 10))
p.append(rope('M186 182 C176 186 156 168 150 150 C146 134 160 124 176 130', ROPE_B, 10))
for i in range(3):
    x = 196 + i * 14
    p.append(rope('M%d 112 C%d 140 %d 160 %d 186' % (x, x + 6, x + 6, x), ROPE_B, 8))
p.append(t(199, 220, 'Starts a diagonal lashing or drags a log.', 11) + t(199, 236, 'Loop around, then twist the end around', 11) + t(199, 252, 'itself three times. Pull to tighten.', 11))
p.append(panel(408, 40, 386, 240) + t(601, 66, 'Clove hitch', 15, weight=700))
p.append('<rect x="574" y="80" width="54" height="150" rx="6" fill="%s"/>' % WOOD)
p.append(rope('M440 120 H574', ROPE_A, 10) + rope('M574 120 L628 140', ROPE_A, 10) + rope('M628 172 L574 152', ROPE_A, 10))
p.append(rope('M574 152 L628 132', ROPE_A, 10))
p.append(rope('M628 140 C660 150 660 170 628 172', ROPE_A, 10) + rope('M574 120 C540 124 540 150 574 152', ROPE_A, 10))
p.append(rope('M628 172 C660 176 700 190 760 200', ROPE_A, 10))
p.append(t(601, 252, 'Starts and ends most lashings.', 11) + t(601, 268, 'Two wraps that cross in an X.', 11))
write(P('knots-timber-clove.svg'), svg(800, 290, ''.join(p), 'A timber hitch around a log and a clove hitch around a pole'))

# 5. Lashings
p = [t(400, 24, 'Three lashings for camp gadgets', 17, weight=700)]
def pole(x1, y1, x2, y2): return '<path d="M%d %d L%d %d" stroke="%s" stroke-width="22" stroke-linecap="round"/>' % (x1, y1, x2, y2, WOOD)
p.append(panel(6, 40, 256, 270) + t(134, 66, 'Square lashing', 15, weight=700))
p.append(pole(134, 80, 134, 250) + pole(40, 160, 228, 160))
for d in (-6, 0, 6):
    p.append('<path d="M%d 140 L%d 180 M%d 140 L%d 180" stroke="#E8D49A" stroke-width="3"/>' % (114 + d, 154 + d, 154 + d, 114 + d))
p.append(t(134, 278, 'Poles crossing at right angles.', 11) + t(134, 294, 'Clove hitch, wraps, fraps, clove hitch.', 11))
p.append(panel(272, 40, 256, 270) + t(400, 66, 'Shear lashing', 15, weight=700))
p.append(pole(384, 80, 360, 250) + pole(416, 80, 440, 250))
for i in range(5):
    p.append('<path d="M370 %d H430" stroke="#E8D49A" stroke-width="3"/>' % (96 + i * 6))
p.append('<path d="M400 96 V120" stroke="#C9A86A" stroke-width="3"/>' + t(400, 278, 'Two poles side by side, then spread', 11) + t(400, 294, 'into an A-frame or shears.', 11))
p.append(panel(538, 40, 256, 270) + t(666, 66, 'Diagonal lashing', 15, weight=700))
p.append(pole(596, 90, 736, 240) + pole(736, 90, 596, 240))
for d in (-6, 0, 6):
    p.append('<path d="M%d 165 H%d" stroke="#E8D49A" stroke-width="3"/><path d="M666 %d V%d" stroke="#E8D49A" stroke-width="3"/>' % (646, 686, 145 + d, 185 + d))
p.append(t(666, 278, 'Poles that cross but spring apart.', 11) + t(666, 294, 'Starts with a timber hitch.', 11))
write(P('lashings.svg'), svg(800, 320, ''.join(p), 'Square, shear and diagonal lashings joining wooden poles'))

# 6. Poison plants
p = [t(400, 24, 'Plants to leave alone', 17, weight=700)]
def leaf(cx, cy, ang, l, w, col, toothed=False):
    return '<ellipse cx="0" cy="%d" rx="%d" ry="%d" fill="%s" transform="translate(%d %d) rotate(%d)"/>' % (-l, w, l, col, cx, cy, ang)
p.append(panel(6, 40, 256, 260) + t(134, 66, 'Poison ivy', 15, weight=700))
p.append('<path d="M134 240 V170" stroke="#6B4E31" stroke-width="3"/>' + leaf(134, 170, 0, 46, 22, '#3E7D4F') + leaf(134, 170, -80, 38, 20, '#4E9A47') + leaf(134, 170, 80, 38, 20, '#4E9A47'))
p.append(t(134, 262, '\u201cLeaves of three, let it be.\u201d', 12, weight=700) + t(134, 280, 'Vine or shrub; middle leaf has a long stem.', 10))
p.append(panel(272, 40, 256, 260) + t(400, 66, 'Poison oak', 15, weight=700))
p.append('<path d="M400 240 V170" stroke="#6B4E31" stroke-width="3"/>')
for ang, l in ((0, 44), (-75, 36), (75, 36)):
    p.append('<path d="M0 0 q-22 -10 -16 -22 q-14 -6 -6 -20 q-8 -10 8 -16 q10 -6 14 6 q16 6 6 20 q10 10 -6 18 q6 12 -14 14 z" fill="#5C9A3C" transform="translate(400 170) rotate(%d) scale(%s)"/>' % (ang, l / 44))
p.append(t(400, 262, 'Also leaves of three, lobed like', 12, weight=700) + t(400, 280, 'oak leaves. Grows in the West and South.', 10))
p.append(panel(538, 40, 256, 260) + t(666, 66, 'Poison sumac', 15, weight=700))
p.append('<path d="M666 250 V118" stroke="#B4531A" stroke-width="4"/>')
for i in range(4):
    y = 140 + i * 28
    p.append(leaf(666, y, -62, 28, 10, '#4E9A47') + leaf(666, y, 62, 28, 10, '#4E9A47'))
p.append(leaf(666, 122, 0, 24, 10, '#4E9A47'))
p.append(t(666, 262, '7 to 13 leaflets on red stems.', 12, weight=700) + t(666, 280, 'Grows in wet, swampy places.', 10))
p.append(t(400, 320, 'If you touch one, wash with soap and cool water right away, and wash your clothes and gear too.', 12, weight=700))
write(P('poison-plants.svg'), svg(800, 334, ''.join(p), 'Poison ivy and poison oak with leaves of three, and poison sumac with many leaflets on red stems'))
print('rank figures written')

# 7. Knife safety
p = [t(400, 24, 'Pocketknife safety', 17, weight=700)]
p.append(panel(6, 40, 386, 260) + t(199, 66, 'The safety circle', 15, weight=700))
p.append('<circle cx="199" cy="176" r="96" fill="#FBE3D9" stroke="#C0392B" stroke-width="3" stroke-dasharray="8 6"/>')
p.append('<circle cx="199" cy="150" r="18" fill="%s"/><path d="M199 168 V220 M199 184 L150 210 M199 184 L248 210 M199 220 L180 262 M199 220 L218 262" stroke="%s" stroke-width="8" stroke-linecap="round"/>' % (GREEN, GREEN))
p.append('<path d="M250 210 l40 -8 l4 6 z" fill="#9AA0A6"/>')
p.append(t(199, 290, 'Arm\u2019s length all around: nobody inside.', 12, weight=700))
p.append(panel(408, 40, 386, 260) + t(601, 66, 'Rules', 15, weight=700))
rules = ['Cut away from your body and fingers.', 'Close the blade before you walk', '   or hand it to someone.', 'Pass it handle first, or closed.', 'Keep it sharp: a dull knife slips.', 'Never throw a knife or use it as a', '   pry bar or screwdriver.', 'Keep it clean and dry; oil the hinge.', 'Know the rules: earn your Totin\u2019 Chip.']
for i, r in enumerate(rules):
    p.append(t(428 if not r.startswith('   ') else 442, 96 + i * 22, ('\u2022 ' if not r.startswith('   ') else '') + r.strip(), 12, anchor='start'))
write(P('knife-safety.svg'), svg(800, 310, ''.join(p), 'A Scout using a knife inside an arm\u2019s-length safety circle, with knife safety rules'))

# 8. Direction without a compass
p = [t(400, 24, 'Finding direction without a compass', 17, weight=700)]
p.append(panel(6, 40, 470, 250) + t(241, 66, 'The shadow-stick method', 15, weight=700))
p.append('<path d="M40 220 H440" stroke="#8B6B3F" stroke-width="3"/><path d="M240 220 V120" stroke="%s" stroke-width="6"/>' % WOOD)
p.append('<path d="M240 220 L140 200" stroke="#6B7075" stroke-width="10" opacity="0.4"/><path d="M240 220 L320 196" stroke="#6B7075" stroke-width="10" opacity="0.25"/>')
p.append('<circle cx="140" cy="200" r="7" fill="#C0392B"/><circle cx="320" cy="196" r="7" fill="#2E6DA4"/>')
p.append('<path d="M140 200 L320 196" stroke="#111" stroke-width="2" stroke-dasharray="6 4"/>' + t(110, 196, 'W', 16, weight=700, fill='#C0392B') + t(346, 194, 'E', 16, weight=700, fill='#2E6DA4'))
p.append(t(241, 248, '1. Push a stick in the ground. Mark the shadow tip (first mark).', 11) + t(241, 264, '2. Wait 15 minutes, mark the new tip. First mark is west, second east.', 11) + t(241, 280, 'A line across them runs west to east; north is 90\u00b0 to the left of east.', 11))
p.append(panel(486, 40, 308, 250) + t(640, 66, 'The North Star', 15, weight=700))
p.append('<rect x="500" y="80" width="280" height="160" rx="6" fill="#1B2838"/>')
dipper = [(540, 200), (566, 196), (590, 186), (612, 170), (606, 140), (640, 132), (646, 162)]
for x, y in dipper: p.append('<circle cx="%d" cy="%d" r="3.5" fill="#FFFFFF"/>' % (x, y))
p.append('<path d="M540 200 L566 196 L590 186 L612 170 L646 162 L640 132 L606 140 L612 170" stroke="#5B7FA6" stroke-width="1.5" fill="none"/>')
p.append('<path d="M646 162 L640 132 L626 100" stroke="#F2C14E" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/><circle cx="624" cy="96" r="6" fill="#F2C14E"/>' + t(656, 100, 'North Star', 11, anchor='start', fill='#F2C14E', weight=700))
p.append(t(560, 228, 'Big Dipper', 11, fill='#9FB7CC'))
p.append(t(640, 262, 'Follow the two \u201cpointer\u201d stars at the end', 11) + t(640, 278, 'of the Big Dipper\u2019s cup to the North Star.', 11))
write(P('direction-no-compass.svg'), svg(800, 300, ''.join(p), 'The shadow-stick method for finding east and west, and using the Big Dipper to find the North Star'))

# 9. Reach, throw, row, go
p = [t(400, 24, 'Helping someone in the water: reach or throw, don\u2019t go', 17, weight=700)]
cards = [('Reach', 'Lie down and reach with a pole,', 'branch, towel or your arm.', '#2E7D4F'), ('Throw', 'Throw a rope or anything', 'that floats, like a ring buoy.', '#4E9A47'), ('Row', 'Trained Scouts only: use', 'a boat to reach them.', '#E5A61B'), ('Go', 'Only trained lifeguards', 'swim out. Get help instead.', '#C0392B')]
for i, (a, b, c, col) in enumerate(cards):
    x = 20 + i * 195
    p.append('<rect x="%d" y="44" width="175" height="40" rx="8" fill="%s"/>' % (x, col) + t(x + 87, 70, a, 16, weight=700, fill='#FFFFFF'))
    p.append('<path d="M%d 160 q20 -10 40 0 t40 0 t40 0 t40 0" stroke="#4E9AD0" stroke-width="3" fill="none"/>' % (x + 8))
    if i == 0: p.append('<path d="M%d 140 L%d 156" stroke="%s" stroke-width="6"/>' % (x + 20, x + 120, WOOD))
    if i == 1: p.append('<circle cx="%d" cy="150" r="14" fill="none" stroke="#E46A2E" stroke-width="7"/><path d="M%d 150 C%d 120 %d 120 %d 140" stroke="#D9B56A" stroke-width="3" fill="none"/>' % (x + 120, x + 106, x + 70, x + 30, x + 20))
    if i == 2: p.append('<path d="M%d 150 h90 l-14 14 h-62 z" fill="#B87333"/>' % (x + 30))
    if i == 3: p.append('<circle cx="%d" cy="148" r="9" fill="#C0392B"/><path d="M%d 140 l12 -12 M%d 140 l-12 -12" stroke="#C0392B" stroke-width="3"/>' % (x + 87, x + 87, x + 87))
    p += [t(x + 87, 196, b, 11), t(x + 87, 212, c, 11)]
p.append(t(400, 244, 'A panicked swimmer can pull a rescuer under. Stay on land and shout for help.', 13, weight=700))
write(P('reach-throw.svg'), svg(800, 258, ''.join(p), 'The order of water rescue: reach, throw, row, and go only if trained'))

# 10. CPR
p = [t(400, 24, 'Hands-only CPR for an adult', 17, weight=700)]
p.append(panel(6, 40, 386, 250))
p.append('<ellipse cx="200" cy="220" rx="150" ry="30" fill="#D7D2CC"/><circle cx="70" cy="200" r="22" fill="#E3B98E"/>')
p.append('<rect x="170" y="150" width="60" height="22" rx="8" fill="#E3B98E" stroke="%s"/><rect x="176" y="130" width="48" height="22" rx="8" fill="#E3B98E" stroke="%s"/>' % (DARK, DARK))
p.append('<path d="M200 70 V124" stroke="#B4531A" stroke-width="4"/><path d="M200 128 l-8 -12 h16 z" fill="#B4531A"/>' + t(214, 94, 'Push hard: at least 2 inches', 12, anchor='start', weight=700))
p.append(t(200, 270, 'Heel of one hand on the center of the chest, other hand on top.', 11))
steps = ['1. Tap and shout. No answer and', '   not breathing normally?', '2. Call 911 and send someone for an AED.', '3. Push hard and fast in the center of the chest:', '   100 to 120 pushes a minute.', '4. Let the chest come back up between pushes.', '5. Use the AED as soon as it arrives; follow its voice.', '6. Keep going until help takes over.']
for i, st in enumerate(steps):
    p.append(t(410 if not st.startswith('   ') else 426, 72 + i * 26, st.strip(), 12, anchor='start', weight=700 if i < 2 else 400))
p.append(t(400, 310, 'Learn real CPR in a class with practice on a manikin. The beat of \u201cStayin\u2019 Alive\u201d is about the right speed.', 12, weight=700))
write(P('cpr.svg'), svg(800, 324, ''.join(p), 'Hand position for chest compressions and the steps of hands-only CPR'))

# 11. Clouds
p = [t(400, 24, 'Reading the sky for bad weather', 17, weight=700)]
p.append('<rect x="10" y="40" width="780" height="220" rx="10" fill="#E3ECF7"/>')
def puff(x, y, s, col='#FFFFFF'):
    return ''.join('<circle cx="%d" cy="%d" r="%d" fill="%s"/>' % (x + dx * s, y + dy * s, r * s, col) for dx, dy, r in ((-20, 0, 18), (0, -10, 24), (22, 0, 18), (0, 8, 18)))
p.append(puff(110, 160, 1) + t(110, 222, 'Cumulus', 12, weight=700) + t(110, 238, 'fair weather', 11))
p.append('<path d="M240 90 q40 -20 80 -10 M250 110 q40 -18 90 -6 M244 130 q40 -14 80 -4" stroke="#FFFFFF" stroke-width="4" fill="none"/>' + t(290, 222, 'Cirrus', 12, weight=700) + t(290, 238, 'change may be coming', 11))
p.append('<rect x="380" y="130" width="140" height="40" rx="20" fill="#8E9AA6"/>' + t(450, 222, 'Nimbostratus', 12, weight=700) + t(450, 238, 'steady rain', 11))
p.append(t(690, 222, 'Cumulonimbus', 12, weight=700) + t(690, 238, 'thunderstorms', 11))
p.append('<path d="M630 210 C610 160 640 120 660 110 C670 70 740 60 750 100 C770 110 780 150 760 210 Z" fill="#5C6670"/><path d="M620 78 H770" stroke="#5C6670" stroke-width="16"/>' + '<path d="M772 196 l-10 22 h10 l-8 18" stroke="#F2C14E" stroke-width="3" fill="none"/>')
p.append(t(400, 284, 'Other signs: wind shifting, clouds building tall and dark, a sudden drop in temperature.', 12, weight=700))
p.append(t(400, 302, 'When thunder roars, go indoors. Wait 30 minutes after the last thunder.', 12))
write(P('clouds.svg'), svg(800, 316, ''.join(p), 'Cloud types and what they mean: cumulus fair weather, cirrus change coming, stratus rain, cumulonimbus storms'))
print('more rank figures written')
