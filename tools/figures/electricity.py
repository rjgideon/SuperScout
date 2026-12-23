#!/usr/bin/env python3
"""Draw the Electricity guide figures. Run: python3 tools/figures/electricity.py assets/fig"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
W2 = '#1F4D3A'

def bulb(x, y, on=True):
    glow = '<circle cx="%s" cy="%s" r="24" fill="#F2C14E" opacity="0.5"/>' % (x, y) if on else ''
    return glow + '<circle cx="%s" cy="%s" r="14" fill="%s" stroke="%s" stroke-width="2.5"/><path d="M%s %s l14 14 M%s %s l-14 14" stroke="%s" stroke-width="2"/>' % (x, y, '#FFE08A' if on else '#fff', INK, x - 7, y - 7, x + 7, y - 7, INK)
def battery_v(x, y):
    return '<path d="M%s %s h24 M%s %s h12" stroke="%s" stroke-width="3"/><path d="M%s %s h12" stroke="%s" stroke-width="6"/>' % (x - 12, y - 5, x - 6, y + 5, INK, x - 6, y + 5, INK) + t(x + 22, y - 2, '+', 14, weight=700)
def wire(d):
    return '<path d="%s" fill="none" stroke="%s" stroke-width="3" stroke-linejoin="round"/>' % (d, W2)

# 1. series vs parallel
p = [panel(6, 6, 318, 248), t(165, 32, 'Series', 17, weight=700)]
p.append(wire('M60 140 V70 H270 V200 H60 V156'))
p.append('<rect x="44" y="128" width="32" height="26" fill="%s"/>' % PANEL); p.append(battery_v(60, 141))
p.append('<rect x="120" y="56" width="40" height="28" fill="%s"/><rect x="190" y="56" width="40" height="28" fill="%s"/>' % (PANEL, PANEL))
p.append(bulb(140, 70, True)); p.append(bulb(210, 70, True))
p.append(t(165, 228, 'One path. Bulbs share the voltage, so they', 13)); p.append(t(165, 244, 'glow dimmer. If one breaks, both go out.', 13))
ox = 330
p += [panel(ox + 6, 6, 318, 248), t(ox + 165, 32, 'Parallel', 17, weight=700)]
p.append(wire('M%d 140 V70 H%d V200 H%d V156' % (ox + 60, ox + 270, ox + 60)))
p.append(wire('M%d 70 V200 M%d 70 V200' % (ox + 150, ox + 220)))
p.append('<rect x="%d" y="128" width="32" height="26" fill="%s"/>' % (ox + 44, PANEL)); p.append(battery_v(ox + 60, 141))
for x in (ox + 150, ox + 220):
    p.append('<rect x="%d" y="120" width="30" height="40" fill="%s"/>' % (x - 15, PANEL)); p.append(bulb(x, 140, True))
p.append(t(ox + 165, 228, 'Each bulb has its own path and gets full', 13)); p.append(t(ox + 165, 244, 'voltage. One can break and the other stays on.', 13))
write(P('series-parallel.svg'), svg(660, 260, ''.join(p), 'Two bulbs wired in series on one path, and two bulbs wired in parallel on separate paths'))

# 2. electromagnet
p = []
p.append('<rect x="120" y="92" width="260" height="16" rx="3" fill="#9AA0A6"/><path d="M380 92 L410 100 L380 108 Z" fill="#9AA0A6"/>')
p.append(''.join('<ellipse cx="%d" cy="100" rx="6" ry="18" fill="none" stroke="#C87533" stroke-width="3.5"/>' % (150 + i * 12) for i in range(18)))
p.append(wire('M150 118 C120 170 90 190 70 190'))
p.append('<path d="M366 118 C390 170 400 190 420 190" fill="none" stroke="#C87533" stroke-width="3"/>')
p.append('<rect x="60" y="182" width="380" height="0" />')
p.append('<rect x="200" y="176" width="100" height="40" rx="6" fill="#2B2B2B"/><rect x="300" y="186" width="8" height="20" fill="#9AA0A6"/>')
p.append(t(250, 202, 'D cell', 14, fill='#fff', weight=700))
p.append(wire('M70 190 V196 H200')); p.append('<path d="M420 190 V196 H308" fill="none" stroke="#C87533" stroke-width="3"/>')
for i, (x, y) in enumerate([(425, 90), (440, 112), (432, 132)]):
    p.append('<path d="M%d %d c0 -10 14 -10 14 0 v14 c0 8 -10 8 -10 0 v-10" fill="none" stroke="#6B7075" stroke-width="2.5"/>' % (x, y))
p.append(t(250, 40, 'About 50 turns of insulated wire around an iron nail', 15, weight=700))
p.append(t(250, 62, 'Current in the coil turns the nail into a magnet', 14))
p.append(t(250, 246, 'Flip the battery and the magnet\u2019s north and south ends swap', 14))
write(P('electromagnet.svg'), svg(500, 260, ''.join(p), 'An electromagnet: wire coiled around a nail, connected to a D cell, picking up paper clips'))

# 3. electric bell
p = [arrow_defs()]
p.append('<circle cx="380" cy="70" r="46" fill="#C9A227" stroke="#8A6D12" stroke-width="3"/><circle cx="380" cy="70" r="10" fill="#8A6D12"/>')
p.append('<rect x="120" y="150" width="60" height="70" rx="6" fill="#9AA0A6"/>' + ''.join('<ellipse cx="150" cy="%d" rx="36" ry="5" fill="none" stroke="#C87533" stroke-width="3"/>' % (158 + i * 8) for i in range(8)))
p.append('<path d="M100 236 H260" stroke="#3D4440" stroke-width="6"/><path d="M250 236 V140" stroke="#3D4440" stroke-width="4"/>')
p.append('<path d="M250 140 L330 108" stroke="#6B7075" stroke-width="8" stroke-linecap="round"/><circle cx="336" cy="104" r="11" fill="#3D4440"/>')
p.append('<path d="M120 140 H250" stroke="#B0B5BA" stroke-width="7"/>')
p.append('<path d="M286 146 Q300 150 300 168" fill="none" stroke="#3D4440" stroke-width="3"/><circle cx="292" cy="128" r="4" fill="#C87533"/>')
p.append(t(60, 30, 'How an electric bell works', 17, anchor='start', weight=700))
steps = ['1. Press the button: current flows', '    through the coil.', '2. The coil becomes a magnet and', '    pulls the iron arm down.', '3. The hammer hits the gong.', '4. The arm leaves the contact, so the', '    magnet turns off and a spring pulls', '    the arm back.', '5. The contact closes again. This repeats', '    many times a second: ding-ding-ding!']
for i, st in enumerate(steps): p.append(t(470, 60 + i * 20, st, 14, anchor='start'))
p.append('<path d="M120 200 H70 V300 H110 M150 300 H200 M230 300 H292 V132" fill="none" stroke="#1F4D3A" stroke-width="2.5"/>')
p.append('<path d="M110 292 h24 M116 308 h12" stroke="#1B1F1D" stroke-width="3"/>')
p.append('<path d="M200 300 l26 -12" stroke="#B4531A" stroke-width="3" stroke-linecap="round"/><circle cx="200" cy="300" r="3" fill="#1B1F1D"/><circle cx="230" cy="300" r="3" fill="#1B1F1D"/>')
p.append(t(122, 330, 'Battery', 13, weight=700)); p.append(t(215, 330, 'Push button', 13, weight=700)); p.append(t(300, 160, 'Contact', 13, weight=700, anchor='start'))
p.append(t(150, 258, 'Electromagnet', 13, weight=700)); p.append(t(300, 102, 'Hammer', 13, weight=700, anchor='end')); p.append(t(380, 136, 'Gong', 13, weight=700))
write(P('electric-bell.svg'), svg(800, 345, ''.join(p), 'Parts of an electric bell: electromagnet, iron arm with hammer, contact and gong, with the steps of how it rings'))

# 4. AC vs DC
import math
p = [panel(6, 6, 318, 200), t(165, 32, 'Direct current (DC)', 16, weight=700)]
p.append('<path d="M30 110 H300" stroke="#9AA0A6" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M30 70 H300" stroke="%s" stroke-width="4"/>' % GREEN)
p.append(t(165, 150, 'Flows one way at a steady level.', 13)); p.append(t(165, 168, 'Batteries, phones, flashlights', 13, weight=700))
ox = 330
p += [panel(ox + 6, 6, 318, 200), t(ox + 165, 32, 'Alternating current (AC)', 16, weight=700)]
pts = ' '.join('%.1f,%.1f' % (ox + 30 + i * 2.7, 100 - 38 * math.sin(i / 100 * 4 * math.pi)) for i in range(101))
p.append('<path d="M%d 100 H%d" stroke="#9AA0A6" stroke-width="1.5" stroke-dasharray="4 4"/><polyline points="%s" fill="none" stroke="%s" stroke-width="4"/>' % (ox + 30, ox + 300, pts, RUST))
p.append(t(ox + 165, 160, 'Reverses 60 times a second in the U.S.', 13)); p.append(t(ox + 165, 178, 'Wall outlets and power lines', 13, weight=700))
write(P('ac-dc.svg'), svg(660, 212, ''.join(p), 'Direct current shown as a flat line and alternating current shown as a wave'))

# 5. power line on car
p = []
p.append('<path d="M0 250 H560" stroke="#7A7A6E" stroke-width="4"/><rect x="0" y="250" width="560" height="30" fill="#D9D4C7"/>')
p.append('<path d="M60 30 V250" stroke="#8A5A2B" stroke-width="10"/><path d="M30 40 H90" stroke="#8A5A2B" stroke-width="6"/>')
p.append('<path d="M86 40 C150 120 190 150 230 190 C250 210 260 240 300 252" fill="none" stroke="#2B2B2B" stroke-width="3"/>')
p.append('<path d="M180 160 h150 l30 40 h40 v50 h-260 v-50 h20 z" fill="#5B8DB8" stroke="#2E4E6B" stroke-width="2"/><circle cx="210" cy="250" r="18" fill="#2B2B2B"/><circle cx="360" cy="250" r="18" fill="#2B2B2B"/><path d="M205 168 h50 v30 h-60 z M265 168 h55 l25 30 h-80 z" fill="#CFE3F2"/>')
p.append(''.join('<path d="M%d %d l6 -10 l4 8 l6 -12" fill="none" stroke="#F2C14E" stroke-width="2.5"/>' % (x, y) for x, y in [(268, 230), (300, 236), (330, 230)]))
p.append(t(560 - 10, 40, 'Stay inside and call 911.', 16, anchor='end', weight=700, fill=GREEN))
p.append(t(560 - 10, 62, 'The car and the ground', 14, anchor='end')); p.append(t(560 - 10, 80, 'near it can be electrified.', 14, anchor='end'))
p.append(t(560 - 10, 108, 'Only if the car is on fire:', 14, anchor='end', weight=700, fill=RUST)); p.append(t(560 - 10, 126, 'jump clear with feet together,', 14, anchor='end')); p.append(t(560 - 10, 144, 'then shuffle away.', 14, anchor='end'))
write(P('power-line-car.svg'), svg(560, 280, ''.join(p), 'A downed power line lying on a car: stay inside and call 911'))

# 6. breaker panel
p = ['<rect x="30" y="20" width="200" height="250" rx="8" fill="#C7CBD0" stroke="#6B7075" stroke-width="3"/>']
p.append('<rect x="90" y="34" width="80" height="34" rx="4" fill="#3A3F44"/>' + t(130, 56, 'MAIN', 13, fill='#fff', weight=700))
labels = ['Kitchen', 'Bath GFCI', 'Bedrooms', 'Living rm', 'Laundry', 'Garage', 'A/C', 'Dryer']
for i, lb in enumerate(labels):
    col = i % 2; row = i // 2
    x = 48 + col * 96; y = 84 + row * 44
    tripped = lb == 'Kitchen'
    p.append('<rect x="%d" y="%d" width="70" height="32" rx="3" fill="#2B2B2B"/>' % (x, y))
    p.append('<rect x="%d" y="%d" width="16" height="20" rx="2" fill="%s"/>' % (x + 4 + (20 if tripped else 0 if col == 0 else 46) if not tripped else x + 27, y + 6, '#E5484D' if tripped else '#E7E9EB'))
    p.append(t(x + 35, y + 46 if False else y + 30 + 14 - 14, '', 10))
    p.append(t(x + 35 + (0), y - 3, lb, 11, fill='#1B1F1D'))
p.append(t(250, 50, 'The MAIN breaker shuts off', 14, anchor='start', weight=700)); p.append(t(250, 68, 'the whole house.', 14, anchor='start', weight=700))
p.append(t(250, 110, 'A tripped breaker (red) sits in the', 14, anchor='start')); p.append(t(250, 128, 'middle instead of on or off.', 14, anchor='start'))
p.append(t(250, 160, 'To reset: unplug things on that circuit,', 14, anchor='start')); p.append(t(250, 178, 'push the breaker all the way to OFF,', 14, anchor='start')); p.append(t(250, 196, 'then back to ON.', 14, anchor='start'))
p.append(t(250, 228, 'If it trips again right away, stop and', 14, anchor='start', fill=RUST, weight=700)); p.append(t(250, 246, 'have an adult call an electrician.', 14, anchor='start', fill=RUST, weight=700))
write(P('breaker-panel.svg'), svg(580, 290, ''.join(p), 'A home breaker panel with a main breaker and labeled circuit breakers, one of them tripped'))

# 7. three-way switches
p = [t(300, 26, 'Three-way switches: one light, two switches', 16, weight=700)]
def sw(x, y, up):
    return ('<circle cx="%d" cy="%d" r="5" fill="%s"/><circle cx="%d" cy="%d" r="5" fill="%s"/><circle cx="%d" cy="%d" r="5" fill="%s"/>' % (x, y, INK, x + 50, y - 25, INK, x + 50, y + 25, INK)) + \
        '<path d="M%d %d L%d %d" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % (x, y, x + 46, y - 23 if up else y + 23, RUST)
for row, (a, b, on) in enumerate([(True, True, True), (True, False, False)]):
    y = 90 + row * 120
    p.append(wire('M40 %d H100' % y)); p.append(sw(100, y, a))
    p.append(wire('M150 %d H350 M150 %d H350' % (y - 25, y + 25)))
    p.append('<g transform="translate(400,0) scale(-1,1)">%s</g>' % sw(-0, y, b).replace('cx="0"', 'cx="0"'))
    p.append(wire('M400 %d H460' % y)); p.append(bulb(480, y, on)); p.append(wire('M494 %d H540' % y))
    p.append(t(40, y - 14, 'Power', 12, anchor='start')); p.append(t(250, y - 32, 'travelers', 12))
    p.append(t(250, y + 50, 'Both switches pick the same traveler: light ON' if on else 'Switches pick different travelers: light OFF', 13, weight=700, fill=GREEN if on else RUST))
write(P('three-way.svg'), svg(600, 270, ''.join(p), 'Three-way switch wiring: the light is on when both switches connect to the same traveler wire'))
print('electricity figures written')
