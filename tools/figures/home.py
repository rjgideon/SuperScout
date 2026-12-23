#!/usr/bin/env python3
"""Draw the Home Repairs guide figures. Run: python3 tools/figures/home.py assets/fig"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; STEEL = '#9AA0A6'; WOOD = '#C79A63'; WATER = '#7FB8E6'; BRASS = '#C9A227'; RED = '#C0392B'

# 1. Ladder safety
p = [arrow_defs(), t(400, 24, 'Ladder safety', 17, weight=700)]
p.append(panel(6, 40, 470, 340) + t(241, 66, 'Extension ladder: the 4-to-1 rule', 15, weight=700))
p.append('<rect x="300" y="80" width="150" height="260" fill="#E7E2D8" stroke="%s"/>' % DARK + '<path d="M290 120 L460 120" stroke="%s" stroke-width="6"/>' % RUST + t(375, 140, 'roof edge', 11))
p.append('<path d="M30 340 H460" stroke="%s" stroke-width="3"/>' % DARK)
x0, y0, x1, y1 = 240, 340, 300, 90
for dx in (0, 16):
    p.append('<path d="M%d %d L%d %d" stroke="#8E949C" stroke-width="5"/>' % (x0 + dx, y0, x1 + dx, y1))
for i in range(1, 13):
    f = i / 13; p.append('<path d="M%.0f %.0f h16" stroke="#8E949C" stroke-width="3"/>' % (x0 + (x1 - x0) * f, y0 + (y1 - y0) * f))
p.append('<path d="M240 356 H300" stroke="#B4531A" stroke-width="2" marker-end="url(#ah)"/>' + t(270, 374, '1 ft out', 12, weight=700))
p.append('<path d="M120 340 V130" stroke="#B4531A" stroke-width="2" marker-end="url(#ah)"/>' + t(110, 230, 'for every', 12, anchor='end', weight=700) + t(110, 246, '4 ft up', 12, anchor='end', weight=700))
p.append('<path d="M296 120 V90" stroke="%s" stroke-width="2"/>' % GREEN + t(290, 96, '3 ft above', 11, anchor='end', weight=700, fill=GREEN) + t(290, 110, 'the edge', 11, anchor='end', weight=700, fill=GREEN))
p.append(panel(486, 40, 308, 340) + t(640, 66, 'Every time you climb', 15, weight=700))
rules = ['Check for cracks and loose rungs first.', 'Set the feet on firm, level ground.', 'Keep three points of contact:', '   two hands and one foot, or two feet', '   and one hand.', 'Keep your belt buckle between the rails.', 'Never stand on the top cap or top step', '   of a stepladder.', 'Stay 10 ft away from power lines.', 'Have a helper hold the base.']
for i, r in enumerate(rules):
    p.append(t(504 if not r.startswith('   ') else 516, 100 + i * 28, ('\u2022 ' if not r.startswith('   ') else '') + r.strip(), 13, anchor='start'))
write(P('ladder-safety.svg'), svg(800, 390, ''.join(p), 'An extension ladder set at the 4-to-1 angle, extending 3 feet above the roof edge, and ladder safety rules'))

# 2. Seal air leaks: caulk and weatherstrip
p = [t(400, 24, 'Stop drafts and water: caulk and weatherstrip', 17, weight=700)]
p.append(panel(6, 40, 390, 330) + t(201, 66, 'Caulking a gap', 15, weight=700))
p.append('<rect x="30" y="230" width="340" height="40" fill="%s"/><rect x="30" y="274" width="340" height="40" fill="#D7D2CC"/>' % WOOD)
p.append('<path d="M232 272 H370" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>' + '<path d="M30 272 H232" stroke="%s" stroke-width="3"/>' % DARK)
p.append('<g transform="translate(0,62) rotate(30 150 160)"><rect x="40" y="140" width="150" height="40" rx="6" fill="#E8E4DA" stroke="%s"/><path d="M190 145 L240 158 L240 162 L190 175 Z" fill="#F5F5F5" stroke="%s"/><rect x="0" y="152" width="44" height="16" fill="%s"/></g>' % (DARK, DARK, DARK))
p.append(t(310, 222, 'smooth, even bead', 12, weight=700) + t(100, 300, 'open gap', 12, weight=700))
p.append(t(201, 340, 'Clean and dry the gap. Cut the tip at an angle,', 12) + t(201, 358, 'push a steady bead, then smooth it with a wet finger.', 12))
p.append(panel(404, 40, 390, 330) + t(599, 66, 'Weatherstripping a door', 15, weight=700))
p.append('<rect x="440" y="110" width="60" height="180" fill="%s" stroke="%s"/>' % (WOOD, DARK) + t(470, 104, 'door frame', 11, weight=700))
p.append('<rect x="500" y="110" width="14" height="180" rx="3" fill="#2B2F33"/>')
p.append('<rect x="514" y="130" width="200" height="140" fill="#E7E2D8" stroke="%s"/>' % DARK + t(614, 205, 'door', 14, weight=700))
p.append('<path d="M507 300 V318" stroke="#B4531A" stroke-width="2"/>' + t(507, 334, 'foam or rubber strip', 12, weight=700) + t(507, 350, 'where the door closes', 12))
p.append(t(714, 300, 'add a sweep along', 12) + t(714, 316, 'the bottom too', 12))
p.append(t(614, 104, 'A dollar bill shut in the door', 11) + t(614, 118, 'should not slide out easily.', 11))
write(P('caulk-weatherstrip.svg'), svg(800, 378, ''.join(p), 'Running a bead of caulk along a gap, and foam weatherstripping where a door closes against its frame'))

# 3. Breaker panel
p = [t(400, 24, 'The breaker panel', 17, weight=700)]
p.append('<rect x="40" y="44" width="300" height="400" rx="10" fill="#C9CDD1" stroke="%s" stroke-width="3"/>' % DARK)
p.append('<rect x="150" y="60" width="80" height="50" rx="4" fill="%s"/>' % DARK + t(190, 92, 'MAIN', 14, weight=700, fill='#FFFFFF'))
for i in range(8):
    for side in (0, 1):
        x = 70 if side == 0 else 200; y = 130 + i * 36
        tripped = (i == 3 and side == 1)
        p.append('<rect x="%d" y="%d" width="110" height="28" rx="3" fill="#2B2F33"/>' % (x, y))
        hx = x + (55 if tripped else (20 if side == 0 else 80))
        p.append('<rect x="%d" y="%d" width="14" height="20" rx="2" fill="%s"/>' % (hx - 7, y + 4, '#F2C14E' if tripped else '#FFFFFF'))
p.append('<path d="M312 249 H380" stroke="#B4531A" stroke-width="2"/>')
p.append(t(390, 240, 'A tripped breaker', 14, anchor='start', weight=700) + t(390, 258, 'sits in the middle.', 14, anchor='start'))
steps = ['1. Unplug or turn off what was running on that circuit.', '2. Push the handle all the way to OFF (it clicks).', '3. Then push it back to ON.', '4. Trips again? Leave it off and call an electrician.']
for i, s in enumerate(steps):
    p.append(t(390, 300 + i * 22, s, 13, anchor='start'))
p.append(t(390, 120, 'The MAIN breaker shuts off power', 13, anchor='start', weight=700) + t(390, 138, 'to the whole house.', 13, anchor='start'))
p.append(t(390, 180, 'Labels on the door tell you which', 13, anchor='start') + t(390, 198, 'room each breaker powers.', 13, anchor='start'))
p.append(t(390, 410, 'Older homes may have screw-in fuses instead.', 12, anchor='start') + t(390, 428, 'Replace a blown fuse with the same amp rating.', 12, anchor='start'))
write(P('home-breaker-panel.svg'), svg(800, 452, ''.join(p), 'A breaker panel with a main breaker and one tripped breaker in the middle position, with steps to reset it'))

# 4. Outlet and switch wiring
def screw(x, y, col):
    return '<circle cx="%d" cy="%d" r="9" fill="%s" stroke="%s"/><path d="M%d %d h10" stroke="%s" stroke-width="2"/>' % (x, y, col, DARK, x - 5, y, DARK)
p = [t(400, 24, 'Which wire goes where (power OFF at the breaker first!)', 17, weight=700)]
p.append(panel(6, 40, 390, 330) + t(201, 66, 'Wall outlet', 15, weight=700))
p.append('<rect x="146" y="90" width="110" height="250" rx="12" fill="#F7F7F2" stroke="%s" stroke-width="2"/>' % DARK)
for oy in (130, 240):
    p.append('<rect x="186" y="%d" width="8" height="22" rx="2" fill="%s"/><rect x="210" y="%d" width="8" height="28" rx="2" fill="%s"/><path d="M194 %d a8 8 0 0 1 16 0 v6 h-16 z" fill="%s"/>' % (oy, DARK, oy - 3, DARK, oy + 40, DARK))
p.append(screw(260, 150, BRASS) + screw(260, 260, BRASS) + screw(142, 150, '#D9DDE1') + screw(142, 260, '#D9DDE1') + screw(201, 330, '#2E7D4F'))
p.append('<path d="M370 150 H270" stroke="#111" stroke-width="6"/>' + t(330, 140, 'black (hot)', 12, weight=700) + t(330, 172, 'to brass', 12))
p.append('<path d="M30 150 H132" stroke="#FFFFFF" stroke-width="8"/><path d="M30 150 H132" stroke="%s" stroke-width="1" fill="none"/>' % DARK + t(70, 140, 'white (neutral)', 12, weight=700) + t(70, 172, 'to silver', 12))
p.append('<path d="M30 330 H190" stroke="#B87333" stroke-width="5" fill="none"/>' + t(24, 318, 'bare copper (ground)', 12, weight=700, anchor='start') + t(80, 350, 'to green', 12))
p.append(panel(404, 40, 390, 330) + t(599, 66, 'Single-pole light switch', 15, weight=700))
p.append('<rect x="544" y="90" width="110" height="250" rx="12" fill="#F7F7F2" stroke="%s" stroke-width="2"/><rect x="584" y="170" width="30" height="60" rx="4" fill="#E2E2DC" stroke="%s"/>' % (DARK, DARK) + t(599, 162, 'ON', 11, weight=700))
p.append(screw(658, 150, BRASS) + screw(658, 280, BRASS) + screw(599, 330, '#2E7D4F'))
p.append('<path d="M780 150 H668" stroke="#111" stroke-width="6"/><path d="M780 280 H668" stroke="#111" stroke-width="6"/>')
p.append(t(730, 140, 'hot in', 12, weight=700) + t(730, 270, 'to the light', 12, weight=700))
p.append(t(470, 140, 'Both black wires go', 12) + t(470, 156, 'on the brass screws.', 12) + t(470, 172, 'Either order works.', 12))
p.append(t(470, 300, 'Ground to', 12) + t(470, 316, 'the green screw.', 12))
p.append(t(400, 392, 'Always test with a non-contact voltage tester before touching wires. Bend wires clockwise around screws.', 12, weight=700))
write(P('outlet-switch.svg'), svg(800, 404, ''.join(p), 'Wiring a wall outlet: black to brass, white to silver, ground to green; and a single-pole switch with both black wires on the brass screws'))

# 5. Water shutoff
p = [t(400, 24, 'Find your main water shutoff before you need it', 17, weight=700)]
p.append(panel(6, 40, 256, 260) + t(134, 66, 'Gate valve (round handle)', 14, weight=700))
p.append('<rect x="30" y="190" width="208" height="22" fill="#B87333"/><rect x="104" y="160" width="60" height="70" rx="6" fill="%s"/><rect x="128" y="120" width="12" height="44" fill="%s"/>' % (BRASS, DARK))
p.append('<ellipse cx="134" cy="116" rx="44" ry="12" fill="%s"/>' % RED)
p.append(t(134, 256, 'Turn clockwise until it stops.', 12) + t(134, 274, '(Righty-tighty.)', 12))
p.append(panel(272, 40, 256, 260) + t(400, 66, 'Ball valve (lever)', 14, weight=700))
p.append('<rect x="296" y="190" width="208" height="22" fill="#B87333"/><rect x="370" y="168" width="60" height="62" rx="20" fill="%s"/>' % BRASS)
p.append('<rect x="392" y="150" width="16" height="22" fill="%s"/><rect x="396" y="144" width="100" height="10" rx="4" fill="%s"/>' % (DARK, RED) + t(450, 132, 'ON: lever along the pipe', 11, weight=700))
p.append(t(400, 256, 'Turn the lever a quarter turn so', 12) + t(400, 274, 'it crosses the pipe. That\u2019s OFF.', 12))
p.append(panel(538, 40, 256, 260) + t(666, 66, 'Where to look', 14, weight=700))
for i, line in enumerate(['Where the water pipe comes into', 'the house: basement, garage,', 'crawl space, utility closet or', 'near the water heater.', '', 'Outdoors in a box near the street', 'by the water meter (may need a', 'special meter key).', '', 'Wells: switch off the pump\u2019s', 'breaker, then close the valve', 'after the pressure tank.']):
    if line: p.append(t(556, 92 + i * 17, line, 12, anchor='start'))
write(P('water-shutoff.svg'), svg(800, 308, ''.join(p), 'A gate valve with a round handle and a ball valve with a lever, and where to find the main water shutoff'))

# 6. P-trap
p = [arrow_defs(), t(400, 24, 'Clearing a clogged sink drain', 17, weight=700)]
p.append(panel(6, 40, 400, 340) + t(206, 66, 'Under the sink', 15, weight=700))
p.append('<path d="M60 100 H350 V130 Q350 150 330 150 H80 Q60 150 60 130 Z" fill="#EDEFF1" stroke="%s" stroke-width="2"/>' % DARK)
p.append('<path d="M205 150 V230 Q205 290 250 290 Q295 290 295 240 V225 H360" fill="none" stroke="#D9DDE1" stroke-width="26"/>')
p.append('<path d="M205 150 V230 Q205 290 250 290 Q295 290 295 240 V225 H360" fill="none" stroke="%s" stroke-width="2"/>' % DARK)
p.append('<path d="M208 262 Q215 284 250 284 Q285 284 292 262" fill="none" stroke="%s" stroke-width="12"/>' % WATER)
p.append('<rect x="190" y="228" width="30" height="12" rx="3" fill="#8E949C"/><rect x="280" y="224" width="30" height="12" rx="3" fill="#8E949C"/>')
p.append('<path d="M120 300 L150 360 H280 L300 300 Z" fill="#E8E4DA" stroke="%s"/>' % DARK + t(225, 340, 'bucket', 12))
p.append(t(110, 210, 'slip nuts', 12, weight=700) + '<path d="M140 214 L188 232" stroke="#B4531A" stroke-width="1.5"/>')
p.append(t(340, 300, 'water in the', 12) + t(340, 316, 'trap blocks', 12) + t(340, 332, 'sewer gas', 12))
p.append(panel(414, 40, 380, 340) + t(604, 66, 'Try these in order', 15, weight=700))
steps = ['1. Pull hair out of the stopper or strainer.', '2. Plunge: block the overflow hole with a', '   wet rag, add an inch of water, and pump', '   the plunger hard 10 to 15 times.', '3. Put a bucket under the trap, loosen the', '   slip nuts by hand, and clean out the trap.', '4. Use a drain snake (auger) for clogs', '   deeper in the pipe.', '', 'Avoid chemical drain cleaners: they can', 'burn skin and splash when you plunge.']
for i, st in enumerate(steps):
    if st: p.append(t(432 if not st.startswith('   ') else 448, 98 + i * 24, st.strip(), 13, anchor='start', weight=700 if st.startswith('Avoid') or st.startswith('burn') else 400))
write(P('p-trap.svg'), svg(800, 388, ''.join(p), 'A sink P-trap holding water, with a bucket underneath, and steps to clear a clog'))

# 7. Toilet tank
p = [t(400, 24, 'Inside a toilet tank', 17, weight=700)]
p.append('<rect x="80" y="60" width="420" height="300" rx="14" fill="#FFFFFF" stroke="%s" stroke-width="3"/>' % DARK)
p.append('<rect x="83" y="150" width="414" height="207" fill="%s" opacity="0.45"/>' % WATER)
p.append('<path d="M83 150 H497" stroke="#2E6DA4" stroke-width="2" stroke-dasharray="6 4"/>')
p.append('<rect x="140" y="90" width="22" height="250" fill="#E2E2DC" stroke="%s"/><rect x="128" y="120" width="46" height="40" rx="6" fill="#D7D2CC" stroke="%s"/>' % (DARK, DARK))
p.append('<rect x="128" y="196" width="46" height="36" rx="6" fill="#B9BEC5" stroke="%s"/>' % DARK)
p.append('<rect x="330" y="100" width="20" height="230" fill="#E2E2DC" stroke="%s"/>' % DARK)
p.append('<path d="M290 340 L390 340" stroke="%s" stroke-width="6"/><path d="M300 336 Q340 300 380 336 Z" fill="%s"/>' % (DARK, RED))
p.append('<path d="M500 80 H560" stroke="%s" stroke-width="6"/><path d="M430 84 H500" stroke="%s" stroke-width="6"/><path d="M432 86 C 420 200, 400 260, 350 304" stroke="#6B7075" stroke-width="2" stroke-dasharray="4 3" fill="none"/>' % (DARK, DARK))
labels = [(151, 82, 'Fill valve'), (206, 220, 'Float'), (340, 92, 'Overflow tube'), (340, 378, 'Flapper (the most common leak)'), (530, 70, 'Handle'), (470, 230, 'Chain')]
for x, y, l in labels: p.append(t(x, y, l, 12, weight=700))
p.append(t(540, 150, 'Water level: about 1 inch', 12, anchor='start') + t(540, 166, 'below the overflow tube top', 12, anchor='start'))
p.append(t(540, 210, 'Running toilet? Try in order:', 13, anchor='start', weight=700))
for i, st in enumerate(['1. Chain too tight or tangled?', '   Leave a little slack.', '2. Water spilling into the', '   overflow? Lower the float.', '3. Still running? Replace the', '   flapper (shut off the water', '   and flush first).']):
    p.append(t(540 if not st.startswith('   ') else 556, 232 + i * 18, st.strip(), 12, anchor='start'))
write(P('toilet-tank.svg'), svg(800, 392, ''.join(p), 'Inside a toilet tank: fill valve, float, overflow tube, flapper, chain and handle, with steps to fix a running toilet'))

# 8. Drywall patch and anchors
p = [t(400, 24, 'Fixing and hanging things on drywall', 17, weight=700)]
p.append(panel(6, 40, 788, 196) + t(400, 64, 'Patching a hole', 15, weight=700))
stages = [('1. Small nail hole', 'Fill with spackle,', 'let dry, sand smooth.'), ('2. Bigger hole', 'Cut a neat square, screw', 'a wood strip behind it.'), ('3. Add a patch', 'Screw in a piece of', 'drywall cut to fit.'), ('4. Finish', 'Tape seams, spread joint', 'compound, sand, paint.')]
for i, (a, b, b2) in enumerate(stages):
    x = 30 + i * 192
    p.append('<rect x="%d" y="80" width="150" height="100" fill="#F2EFE8" stroke="%s"/>' % (x, LINE))
    if i == 0: p.append('<circle cx="%d" cy="130" r="4" fill="%s"/><circle cx="%d" cy="130" r="9" fill="#FFFFFF" opacity="0.9"/>' % (x + 75, DARK, x + 105))
    if i == 1: p.append('<rect x="%d" y="105" width="50" height="50" fill="#5A4A3A"/><rect x="%d" y="96" width="14" height="68" fill="%s"/>' % (x + 50, x + 68, WOOD))
    if i == 2: p.append('<rect x="%d" y="105" width="50" height="50" fill="#E8E4DA" stroke="%s"/><circle cx="%d" cy="110" r="3" fill="%s"/><circle cx="%d" cy="150" r="3" fill="%s"/>' % (x + 50, DARK, x + 75, DARK, x + 75, DARK))
    if i == 3: p.append('<rect x="%d" y="100" width="60" height="60" fill="#FFFFFF" stroke="#D7D2CC" stroke-width="6"/>' % (x + 45))
    p.append(t(x + 75, 198, a, 12, weight=700) + t(x + 75, 213, b, 11) + t(x + 75, 226, b2, 11))
p.append(panel(6, 244, 788, 232) + t(400, 264, 'Anchors: match the anchor to the weight', 15, weight=700))
anchors = [('Plastic expansion', 'Light: small frames', 'about 10\u201320 lb'), ('Self-drilling', 'Medium: mirrors, shelves', 'about 25\u201350 lb'), ('Toggle bolt', 'Heavy: big shelves', 'about 50 lb or more'), ('Screw into a stud', 'Strongest: TVs, heavy items', 'use a stud finder')]
for i, (a, b, c) in enumerate(anchors):
    x = 30 + i * 192
    cx = x + 75
    if i == 0: p.append('<path d="M%d 300 h10 l4 70 h-18 z" fill="#F2C14E" stroke="%s"/>' % (cx - 5, DARK))
    if i == 1: p.append('<path d="M%d 300 h18 v10 l-4 60 l-5 10 l-5 -10 l-4 -60 z" fill="#E2E2DC" stroke="%s"/><path d="M%d 320 l18 6 M%d 334 l18 6 M%d 348 l18 6" stroke="%s"/>' % (cx - 9, DARK, cx - 9, cx - 9, cx - 9, DARK))
    if i == 2: p.append('<rect x="%d" y="300" width="4" height="70" fill="%s"/><path d="M%d 340 l-26 -14 h8 l20 10 l20 -10 h8 l-26 14 z" fill="%s"/>' % (cx - 2, DARK, cx, DARK))
    if i == 3: p.append('<rect x="%d" y="296" width="30" height="82" fill="%s"/><rect x="%d" y="300" width="4" height="60" fill="%s"/>' % (cx - 15, WOOD, cx - 2, DARK))
    p.append(t(cx, 400, a, 12, weight=700) + t(cx, 418, b, 11) + t(cx, 434, c, 11))
p.append(t(400, 464, 'The package lists each anchor\u2019s weight limit. Use two anchors for anything that hangs wide.', 11, weight=700))
write(P('drywall.svg'), svg(800, 484, ''.join(p), 'Steps to patch small and large drywall holes, and four kinds of wall anchors by weight'))
print('home figures written')
