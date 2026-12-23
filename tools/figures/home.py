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
p.append('<g transform="translate(0,62) rotate(30 150 160)"><rect x="40" y="140" width="150" height="40" rx="6" fill="#E8E4DA" stroke="%s"/><path d="M190 145 L240 158 L240 162 L190 175 Z" fill="#F5F5F5" stroke="%s"/><rect x="0" y="152" width="44" height="16" fill="%s"/></g>' % (DARK, DARK, DARK))
p.append('<rect x="30" y="230" width="340" height="40" fill="%s"/><rect x="30" y="274" width="340" height="40" fill="#D7D2CC"/>' % WOOD)
p.append('<path d="M232 272 H370" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>' + '<path d="M30 272 H232" stroke="%s" stroke-width="3"/>' % DARK)
p.append(t(310, 222, 'smooth, even bead', 12, weight=700) + t(100, 300, 'open gap', 12, weight=700))
p.append(t(201, 340, 'Clean and dry the gap. Cut the tip at an angle,', 12) + t(201, 358, 'push a steady bead, then smooth it with a wet finger.', 12))
p.append(panel(404, 40, 390, 330) + t(599, 66, 'Weatherstripping a door (seen from above)', 14, weight=700))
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
write(P('breaker-panel.svg'), svg(800, 452, ''.join(p), 'A breaker panel with a main breaker and one tripped breaker in the middle position, with steps to reset it'))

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
p.append('<path d="M30 330 H190" stroke="#B87333" stroke-width="5" fill="none"/>' + t(80, 318, 'bare copper (ground)', 12, weight=700) + t(80, 350, 'to green', 12))
p.append(panel(404, 40, 390, 330) + t(599, 66, 'Single-pole light switch', 15, weight=700))
p.append('<rect x="544" y="90" width="110" height="250" rx="12" fill="#F7F7F2" stroke="%s" stroke-width="2"/><rect x="584" y="170" width="30" height="60" rx="4" fill="#E2E2DC" stroke="%s"/>' % (DARK, DARK) + t(599, 162, 'ON', 11, weight=700))
p.append(screw(658, 150, BRASS) + screw(658, 280, BRASS) + screw(599, 330, '#2E7D4F'))
p.append('<path d="M780 150 H668" stroke="#111" stroke-width="6"/><path d="M780 280 H668" stroke="#111" stroke-width="6"/>')
p.append(t(730, 140, 'hot in', 12, weight=700) + t(730, 270, 'to the light', 12, weight=700))
p.append(t(470, 140, 'Both black wires go', 12) + t(470, 156, 'on the brass screws.', 12) + t(470, 172, 'Either order works.', 12))
p.append(t(470, 300, 'Ground to', 12) + t(470, 316, 'the green screw.', 12))
p.append(t(400, 392, 'Always test with a non-contact voltage tester before touching wires. Bend wires clockwise around screws.', 12, weight=700))
write(P('outlet-switch.svg'), svg(800, 404, ''.join(p), 'Wiring a wall outlet: black to brass, white to silver, ground to green; and a single-pole switch with both black wires on the brass screws'))
