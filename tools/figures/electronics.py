#!/usr/bin/env python3
"""Draw the Electronics guide figures. Run: python3 tools/figures/electronics.py assets/fig"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)

def board(x, y, w=150):
    return '<rect x="%s" y="%s" width="%s" height="16" fill="%s"/><rect x="%s" y="%s" width="44" height="4" fill="%s"/>' % (x, y, w, BOARD, x + w / 2 - 22, y - 3, CU)
def lead(x, y):
    return '<rect x="%s" y="%s" width="5" height="95" fill="#9AA0A6"/>' % (x - 2.5, y - 60)
def solder_wire(x1, y1, x2, y2):
    return '<path d="M%s %s L%s %s" stroke="%s" stroke-width="5" stroke-linecap="round"/>' % (x1, y1, x2, y2, SOL)
def cone(cx, by, h=24, w=18):
    return '<path d="M%s %s Q%s %s %s %s L%s %s Q%s %s %s %s Z" fill="%s" stroke="%s"/>' % (cx - w, by - 1, cx - 5, by - 4, cx - 3, by - h, cx + 3, by - h, cx + 5, by - 4, cx + w, by - 1, SOL, SOLD)

# 1. soldering steps
p = []
labels = ['1. Tin the tip', '2. Heat pad and lead', '3. Add solder', '4. Remove and cool']
for i in range(4):
    ox = i * 210; cx = ox + 105; by = 200
    p.append(panel(ox + 6, 6, 198, 258)); p.append(t(cx, 32, labels[i], 15, weight=700))
    if i == 0:
        p.append(iron(cx - 10, 160, -30)); p.append(solder_wire(cx + 40, 118, cx - 4, 156))
        p.append('<ellipse cx="%s" cy="160" rx="7" ry="4" fill="%s"/>' % (cx - 8, SOL))
        p.append(t(cx, 238, 'Melt a little solder on', 13)); p.append(t(cx, 254, 'the tip so it shines', 13))
    else:
        p.append(board(ox + 30, by)); p.append(lead(cx, by))
        if i == 3:
            p.append(cone(cx, by, 26, 20)); p.append('<path d="M%s %s Q%s %s %s %s" stroke="#fff" stroke-width="2" fill="none"/>' % (cx - 9, by - 8, cx - 6, by - 14, cx - 4, by - 19))
            p.append(t(cx, 238, 'Pull the solder away, then', 13)); p.append(t(cx, 254, 'the iron. Shiny cone = good', 13))
        else:
            p.append(iron(cx - 6, by - 6, -40))
            if i == 2:
                p.append(solder_wire(cx + 58, by - 70, cx + 6, by - 8)); p.append(cone(cx, by, 14, 14))
                p.append(t(cx, 238, 'Touch solder to the joint,', 13)); p.append(t(cx, 254, 'on the side away from the iron', 13))
            else:
                p.append(t(cx, 238, 'Tip touches the pad and', 13)); p.append(t(cx, 254, 'the lead for about 1 second', 13))
write(P('solder-steps.svg'), svg(840, 270, ''.join(p), 'Four soldering steps: tin the tip, heat the pad and lead, add solder to the joint, remove solder then iron'))

# 2. good and bad joints (drawn larger)
p = []
kinds = [('Good', 'Shiny, smooth cone', 'good'), ('Too little', 'Pad not covered', 'little'), ('Too much', 'Ball hides the joint', 'much'), ('Cold joint', 'Dull, grainy, lumpy', 'cold'), ('Bridge', 'Touches the next pad', 'bridge')]
for i, (name, sub, k) in enumerate(kinds):
    ox = i * 170; cx = ox + 85
    p.append(panel(ox + 5, 5, 160, 220))
    ok = k == 'good'
    p.append(t(cx, 32, name, 16, weight=700, fill=GREEN if ok else RUST))
    g = []
    by = 0
    g.append('<rect x="-60" y="0" width="120" height="14" fill="%s"/><rect x="-20" y="-3" width="40" height="4" fill="%s"/>' % (BOARD, CU))
    if k == 'bridge': g.append('<rect x="28" y="-3" width="30" height="4" fill="%s"/>' % CU)
    g.append('<rect x="-2.5" y="-60" width="5" height="64" fill="#9AA0A6"/>')
    if k == 'good': g.append(cone(0, 0, 26, 20) + '<path d="M-9 -8 Q-6 -14 -4 -19" stroke="#fff" stroke-width="2" fill="none"/>')
    if k == 'little': g.append('<path d="M-7 -1 Q-3 -3 -3 -9 L3 -9 Q3 -3 7 -1 Z" fill="%s" stroke="%s"/>' % (SOL, SOLD))
    if k == 'much': g.append('<circle cx="0" cy="-17" r="20" fill="%s" stroke="%s"/><path d="M-10 -26 Q-6 -32 0 -33" stroke="#fff" stroke-width="2" fill="none"/>' % (SOL, SOLD))
    if k == 'cold': g.append('<path d="M-19 -1 Q-16 -12 -9 -10 Q-7 -23 0 -17 Q8 -25 10 -11 Q17 -13 19 -1 Z" fill="#9A9790" stroke="#77736B"/><circle cx="-6" cy="-8" r="1.5" fill="#6F6B63"/><circle cx="6" cy="-12" r="1.5" fill="#6F6B63"/>')
    if k == 'bridge': g.append('<path d="M-20 -1 Q-4 -4 -3 -24 L3 -24 Q10 -12 54 -6 L56 -1 Z" fill="%s" stroke="%s"/>' % (SOL, SOLD))
    p.append('<g transform="translate(%s,130) scale(1.25)">%s</g>' % (cx - 6 if k == 'bridge' else cx, ''.join(g)))
    p.append(t(cx, 182, sub, 13))
    p.append(t(cx, 206, 'Keep it' if ok else 'Reheat and fix', 13, weight=700, fill=GREEN if ok else RUST))
write(P('solder-joints.svg'), svg(850, 230, ''.join(p), 'Good and bad solder joints: a good shiny cone, too little solder, too much solder, a cold joint and a solder bridge'))

# 3. desoldering
p = [panel(6, 6, 318, 238), t(165, 32, 'Desoldering braid', 16, weight=700)]
p.append('<rect x="60" y="180" width="210" height="14" fill="%s"/><rect x="140" y="177" width="50" height="4" fill="%s"/>' % (BOARD, CU))
p.append(''.join('<path d="M%s 168 l6 6 l-6 6" stroke="#B87333" stroke-width="2.5" fill="none"/>' % (80 + j * 6) for j in range(28)))
p.append('<rect x="76" y="166" width="176" height="14" fill="none" stroke="#8A5A2B" stroke-width="1.5"/>')
p.append(iron(170, 166, -35))
p.append(t(165, 216, 'Copper braid on the joint, iron on top:', 13)); p.append(t(165, 232, 'melted solder soaks into the braid', 13))
ox = 330
p.append(panel(ox + 6, 6, 318, 238)); p.append(t(ox + 165, 32, 'Solder sucker (pump)', 16, weight=700))
p.append('<rect x="%s" y="180" width="210" height="14" fill="%s"/><rect x="%s" y="177" width="50" height="4" fill="%s"/><circle cx="%s" cy="173" r="7" fill="%s"/>' % (ox + 60, BOARD, ox + 140, CU, ox + 165, SOL))
p.append('<g transform="translate(%s,160) rotate(25) scale(0.85)"><path d="M-4 0 L4 0 L7 -22 L-7 -22 Z" fill="#E7EFE9" stroke="#1B1F1D"/><rect x="-13" y="-120" width="26" height="98" rx="5" fill="#C7D3DC" stroke="#1B1F1D"/><rect x="-5" y="-140" width="10" height="20" fill="#1F4D3A"/><rect x="-10" y="-90" width="10" height="16" rx="2" fill="#B4531A"/></g>' % (ox + 178))
p.append(iron(ox + 150, 168, -45))
p.append(t(ox + 165, 216, 'Melt the solder, then press the button:', 13)); p.append(t(ox + 165, 232, 'a spring snaps back and sucks it up', 13))
write(P('desolder.svg'), svg(660, 250, ''.join(p), 'Two ways to desolder: copper desoldering braid and a spring-loaded solder sucker'))

# 4. heat sink clip
p = [arrow_defs()]
p.append('<rect x="60" y="190" width="290" height="14" fill="%s"/><rect x="158" y="187" width="34" height="4" fill="%s"/><rect x="268" y="187" width="34" height="4" fill="%s"/>' % (BOARD, CU, CU))
p.append('<path d="M175 192 V120 Q175 100 200 100 H260 Q285 100 285 120 V192" stroke="#9AA0A6" stroke-width="5" fill="none"/>')
p.append('<rect x="200" y="86" width="60" height="28" rx="12" fill="#D9B38C" stroke="#8A5A2B"/><rect x="212" y="86" width="6" height="28" fill="#E8C21E"/><rect x="226" y="86" width="6" height="28" fill="#7A3FB0"/><rect x="240" y="86" width="6" height="28" fill="#7A4A1E"/>')
p.append('<g transform="translate(178,145)"><path d="M0 0 L60 -12 L64 -4 L4 6 Z" fill="#B9BEC5" stroke="#555"/><path d="M0 0 L60 14 L64 6 L4 -4 Z" fill="#9AA0A6" stroke="#555"/><rect x="58" y="-16" width="40" height="30" rx="5" fill="#E5484D" stroke="#8A3E12"/></g>')
p.append(iron(176, 190, -40))
p.append('<path d="M160 175 C150 160 160 150 172 147" stroke="#B4531A" stroke-width="2.5" fill="none" marker-end="url(#ah)"/>')
p.append(t(372, 140, 'Clip on the lead,', 14, anchor='start')); p.append(t(372, 158, 'between the joint and', 14, anchor='start')); p.append(t(372, 176, 'the part. It soaks up', 14, anchor='start')); p.append(t(372, 194, 'heat before it reaches', 14, anchor='start')); p.append(t(372, 212, 'the part.', 14, anchor='start'))
write(P('heatsink.svg'), svg(560, 230, ''.join(p), 'An alligator clip on a resistor lead acts as a heat sink while soldering'))

# 5. resistor color bands, 470 ohms
p = ['<path d="M30 90 H120 M420 90 H510" stroke="#9AA0A6" stroke-width="6"/>', '<rect x="115" y="55" width="310" height="70" rx="32" fill="#E3C9A0" stroke="#8A5A2B" stroke-width="2"/>']
bands = [(160, '#E8C21E', 'Yellow', '4'), (220, '#7A3FB0', 'Violet', '7'), (280, '#7A4A1E', 'Brown', '× 10'), (370, '#C9A227', 'Gold', '± 5%')]
for x, c, a, b in bands:
    p.append('<rect x="%s" y="55" width="20" height="70" fill="%s"/>' % (x, c))
    p.append('<path d="M%s 128 V146" stroke="#3D4440" stroke-width="1.5"/>' % (x + 10)); p.append(t(x + 10, 164, a, 14, weight=700)); p.append(t(x + 10, 182, b, 14))
p.append(t(270, 30, 'Start at the end away from the gold band', 15, weight=700))
p.append(t(270, 214, '4 and 7 make 47, then × 10 = 470 Ω', 16, weight=700, fill=GREEN))
write(P('resistor-bands.svg'), svg(540, 230, ''.join(p), 'Reading a 470 ohm resistor: yellow 4, violet 7, brown times 10, gold plus or minus 5 percent'))

# 6. through-hole vs SMT
p = [panel(6, 6, 318, 208), t(165, 32, 'Through-hole', 16, weight=700), '<rect x="40" y="120" width="250" height="22" fill="%s"/>' % BOARD]
for x in (110, 220):
    p.append('<rect x="%s" y="117" width="24" height="4" fill="%s"/><rect x="%s" y="141" width="24" height="4" fill="%s"/>' % (x - 12, CU, x - 12, CU))
    p.append('<path d="M%s 75 V165" stroke="#9AA0A6" stroke-width="4"/><path d="M%s 145 Q%s 150 %s 160 L%s 160 Q%s 150 %s 145 Z" fill="%s" stroke="%s"/>' % (x, x - 12, x, x - 2, x + 2, x, x + 12, SOL, SOLD))
p.append('<path d="M110 76 H220" stroke="#9AA0A6" stroke-width="4"/><rect x="135" y="62" width="60" height="26" rx="11" fill="#E3C9A0" stroke="#8A5A2B"/>')
p.append(t(165, 190, 'Leads go through holes and are', 13)); p.append(t(165, 206, 'soldered on the bottom', 13))
ox = 330
p.append(panel(ox + 6, 6, 318, 208)); p.append(t(ox + 165, 32, 'Surface mount (SMT)', 16, weight=700))
p.append('<rect x="%s" y="120" width="250" height="22" fill="%s"/>' % (ox + 40, BOARD))
p.append('<rect x="%s" y="116" width="18" height="5" fill="%s"/><rect x="%s" y="116" width="18" height="5" fill="%s"/>' % (ox + 122, CU, ox + 190, CU))
p.append('<rect x="%s" y="104" width="66" height="14" rx="2" fill="#2B2B2B"/><path d="M%s 117 L%s 104 L%s 117 Z" fill="%s"/><path d="M%s 117 L%s 104 L%s 117 Z" fill="%s"/>' % (ox + 132, ox + 124, ox + 132, ox + 136, SOL, ox + 206, ox + 198, ox + 194, SOL))
p.append(t(ox + 165, 70, 'Actual size: about 2 mm long', 12, fill='#3D4440'))
p.append(t(ox + 165, 190, 'Tiny parts sit on pads on the', 13)); p.append(t(ox + 165, 206, 'surface; no holes needed', 13))
write(P('tht-smt.svg'), svg(660, 220, ''.join(p), 'Through-hole parts go through the board; surface-mount parts sit on pads on top'))

# 7. Ohm's law triangle
p = ['<path d="M150 20 L280 220 L20 220 Z" fill="#E7EFE9" stroke="%s" stroke-width="3"/><path d="M70 140 H230 M150 140 V220" stroke="%s" stroke-width="3"/>' % (GREEN, GREEN)]
p += [t(150, 115, 'V', 44, weight=700), t(105, 200, 'I', 40, weight=700), t(195, 200, 'R', 40, weight=700)]
p += [t(305, 70, 'Cover the one you want', 15, anchor='start', weight=700), t(305, 102, 'V = I × R  (volts)', 15, anchor='start'), t(305, 130, 'I = V ÷ R  (amps)', 15, anchor='start'), t(305, 158, 'R = V ÷ I  (ohms)', 15, anchor='start')]
write(P('ohms-law.svg'), svg(540, 240, ''.join(p), "Ohm's law triangle with V on top and I and R on the bottom"))

# 8. binary 13
p = []
for i, (v, b) in enumerate(zip([32, 16, 8, 4, 2, 1], [0, 0, 1, 1, 0, 1])):
    x = 30 + i * 80
    p.append(t(x + 32, 34, str(v), 18, weight=700, fill='#3D4440'))
    p.append('<rect x="%s" y="46" width="64" height="64" rx="8" fill="%s" stroke="%s" stroke-width="2.5"/>' % (x, '#F2C14E' if b else '#FFFFFF', GREEN))
    p.append(t(x + 32, 90, str(b), 30, weight=700))
    if b: p.append(t(x + 32, 134, '+%d' % v, 16, fill=GREEN, weight=700))
p.append(t(270, 172, '8 + 4 + 1 = 13, so 13 in binary is 1101', 17, weight=700))
write(P('binary-13.svg'), svg(540, 190, ''.join(p), 'Binary place values 32, 16, 8, 4, 2 and 1, with 13 shown as 1101'))
print('electronics figures written')
