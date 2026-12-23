#!/usr/bin/env python3
"""Draw the Welding guide figures. Run: python3 tools/figures/welding.py assets/fig"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; STEEL = '#9AA0A6'; LEATHER = '#8B5A2B'; ARC = '#FFF3A6'; HOT = '#F28C28'

def label(x, y, tx, ty, txt, anchor='start'):
    return '<path d="M%d %d L%d %d" stroke="#B4531A" stroke-width="1.5"/><circle cx="%d" cy="%d" r="3" fill="#B4531A"/>' % (x, y, tx, ty, x, y) + t(tx + (6 if anchor == 'start' else -6), ty + 5, txt, 13, anchor=anchor, weight=700)

# 1. PPE
p = [t(400, 24, 'Dressed to weld', 17, weight=700)]
cx = 400
p.append('<path d="M%d 96 q-46 0 -50 46 v34 h100 v-34 q-4 -46 -50 -46 z" fill="#2B2F33"/>' % cx)
p.append('<rect x="%d" y="128" width="58" height="22" rx="3" fill="#1B5E3B" stroke="#111"/>' % (cx - 29))
p.append('<path d="M%d 178 h120 l18 170 h-156 z" fill="#4A5A6A"/>' % (cx - 60))
p.append('<path d="M%d 186 l-40 120 l24 8 l34 -100 M%d 186 l40 120 l-24 8 l-34 -100" fill="#4A5A6A"/>' % (cx - 60, cx + 60))
p.append('<rect x="%d" y="300" width="40" height="44" rx="8" fill="%s"/><rect x="%d" y="300" width="40" height="44" rx="8" fill="%s"/>' % (cx - 116, LEATHER, cx + 76, LEATHER))
p.append('<path d="M%d 348 h60 v110 h-60 z M%d 348 h60 v110 h-60 z" fill="#2F4F6F"/>' % (cx - 64, cx + 4))
p.append('<path d="M%d 456 h70 v22 h-82 q0 -12 12 -22 z M%d 456 h70 q12 10 12 22 h-82 z" fill="%s"/>' % (cx - 72, cx + 2, LEATHER))
p.append(label(cx, 116, 520, 80, 'Welding helmet, shade 10 to 13'))
p.append(label(cx + 20, 140, 520, 116, 'Safety glasses under the helmet'))
p.append(label(cx + 40, 220, 520, 190, 'Flame-resistant jacket') + t(526, 212, 'heavy cotton or leather', 12, anchor='start'))
p.append(label(cx + 96, 320, 520, 290, 'Leather welding gloves'))
p.append(label(cx + 30, 420, 520, 400, 'Cuffless cotton pants over boots'))
p.append(label(cx + 40, 466, 520, 460, 'Leather boots with steel toes'))
p.append(label(cx - 10, 186, 260, 170, 'Buttoned collar and cuffs', 'end'))
p.append(label(cx - 30, 260, 260, 250, 'No synthetic fabrics:', 'end') + t(254, 274, 'nylon and polyester melt', 12, anchor='end'))
p.append(label(cx - 20, 350, 260, 340, 'Nothing flammable in pockets', 'end') + t(254, 364, '(no lighters)', 12, anchor='end'))
write(P('welding-ppe.svg'), svg(800, 492, ''.join(p), 'A welder in helmet, safety glasses, flame-resistant jacket, leather gloves, cuffless pants and leather boots'))

# 2. Arc cross-section
p = [t(440, 24, 'What happens at the arc (stick welding)', 17, weight=700)]
p.append('<rect x="40" y="300" width="720" height="90" fill="#B9BEC5" stroke="%s"/>' % DARK)
p.append('<path d="M40 300 H330 Q340 270 380 268 H560 Q600 270 610 300" fill="#8E949C" stroke="%s"/>' % DARK)
p.append('<path d="M330 300 Q340 284 380 282 H560 Q600 284 610 300 Z" fill="#5C5248"/>')
p.append('<path d="M150 300 Q160 288 200 286 H330 Q340 288 345 300 Z" fill="#5C5248" opacity="0.6"/>')
p.append('<ellipse cx="640" cy="306" rx="44" ry="18" fill="%s"/>' % HOT)
p.append('<g transform="rotate(20 650 150)"><rect x="632" y="40" width="36" height="230" rx="4" fill="#D8C9A8" stroke="%s"/><rect x="644" y="20" width="12" height="40" fill="%s"/></g>' % (DARK, STEEL))
p.append('<path d="M630 270 L634 286 L626 292 L640 300" stroke="#FFFFFF" stroke-width="5" fill="none"/><circle cx="636" cy="286" r="26" fill="%s" opacity="0.55"/>' % ARC)
p.append('<ellipse cx="620" cy="262" rx="78" ry="34" fill="#BFD7EA" opacity="0.5"/>')
p.append(label(612, 130, 470, 90, 'Electrode with flux coating', 'end'))
p.append(label(690, 270, 720, 210, 'Arc: thousands') + t(726, 232, 'of degrees', 13, anchor='start', weight=700))
p.append(label(570, 250, 470, 200, 'Shielding gas from burning flux', 'end'))
p.append(label(660, 312, 700, 420, 'Molten pool'))
p.append(label(450, 278, 420, 240, 'Slag: hardened flux on top', 'end'))
p.append(label(250, 294, 300, 430, 'Finished bead (slag chipped off)'))
p.append(label(120, 350, 90, 420, 'Base metal', 'start'))
p.append('<path d="M60 110 H180" stroke="#B4531A" stroke-width="3"/><path d="M180 110 l-10 -6 v12 z" fill="#B4531A"/>' + t(60, 98, 'Direction of travel', 12, anchor='start', weight=700))
p.append(t(440, 470, 'The arc melts the electrode and the base metal together. Gas and slag keep oxygen out until it cools.', 13, weight=700))
write(P('weld-arc.svg'), svg(880, 486, ''.join(p), 'Cross-section of stick welding: coated electrode, arc, shielding gas, molten weld pool, slag and finished bead on base metal'))

# 3. MIG setup
p = [arrow_defs(), t(400, 24, 'Setting up a MIG (wire-feed) welder', 17, weight=700)]
p.append('<rect x="60" y="150" width="180" height="170" rx="10" fill="#1F5FA8" stroke="%s" stroke-width="2"/>' % DARK + '<rect x="80" y="170" width="70" height="40" rx="4" fill="#0E2A4A"/>' + t(115, 196, '18 V', 14, weight=700, fill='#7FE07F'))
p.append('<circle cx="190" cy="190" r="16" fill="#DDD" stroke="%s"/><circle cx="190" cy="250" r="16" fill="#DDD" stroke="%s"/>' % (DARK, DARK) + t(190, 222, 'volts', 10, fill='#FFFFFF') + t(190, 282, 'wire speed', 10, fill='#FFFFFF'))
p.append('<circle cx="110" cy="260" r="34" fill="#C9CDD1" stroke="%s"/><circle cx="110" cy="260" r="10" fill="%s"/>' % (DARK, DARK) + t(110, 312, 'wire spool inside', 10, fill='#FFFFFF'))
p.append(t(60, 140, 'Power source and wire feeder', 13, weight=700, anchor='start'))
p.append('<rect x="290" y="80" width="56" height="240" rx="26" fill="#6B8F71" stroke="%s" stroke-width="2"/><rect x="304" y="54" width="28" height="30" fill="%s"/><circle cx="318" cy="50" r="12" fill="#C9A227" stroke="%s"/>' % (DARK, STEEL, DARK))
p.append(t(356, 250, 'Shielding gas', 13, weight=700, anchor='start') + t(356, 266, '(chained upright)', 12, anchor='start'))
p.append('<path d="M346 120 H380 M380 116 V124" stroke="#111" stroke-width="3"/>' + t(392, 112, 'Regulator: set flow', 12, anchor='start', weight=700) + t(392, 128, 'about 20\u201330 cubic feet/hour', 12, anchor='start'))
p.append('<path d="M330 50 C 300 20, 220 40, 200 150" stroke="#6B8F71" stroke-width="4" fill="none" stroke-dasharray="6 4"/>')
p.append('<path d="M240 200 C 420 220, 480 230, 560 246" stroke="#111" stroke-width="8" fill="none"/>')
p.append('<g transform="translate(0,46) rotate(30 590 210)"><rect x="560" y="200" width="80" height="22" rx="8" fill="#2B2F33"/><path d="M640 205 L680 208 L680 214 L640 217 Z" fill="#B87333"/></g>')
p.append(t(560, 220, 'MIG gun', 13, weight=700))
p.append('<rect x="560" y="300" width="200" height="20" fill="#B9BEC5" stroke="%s"/>' % DARK + t(700, 340, 'Workpiece', 12, weight=700))
p.append('<path d="M240 300 C 280 400, 560 400, 600 326" stroke="#111" stroke-width="8" fill="none"/><rect x="590" y="312" width="26" height="16" fill="#C0392B"/>' + t(620, 360, 'Work clamp (ground)', 12, weight=700, anchor='start') + t(620, 376, 'on clean, bare metal', 12, anchor='start'))
p.append(t(400, 420, 'Check: cylinder chained, hoses and cables undamaged, area clear of anything that burns, fire extinguisher ready.', 12))
write(P('mig-setup.svg'), svg(800, 432, ''.join(p), 'A MIG welder setup: power source with wire feeder, shielding gas cylinder with regulator, gun and cable, and work clamp on the workpiece'))

# 4. Joints
p = [t(400, 24, 'The joints you\u2019ll weld', 17, weight=700)]
def plate(x, y, w, h, c='#B9BEC5'):
    return '<rect x="%d" y="%d" width="%d" height="%d" fill="%s" stroke="%s"/>' % (x, y, w, h, c, DARK)
WELD = '#6E6258'
p.append(panel(6, 40, 256, 240) + t(134, 66, 'Square-groove butt joint', 14, weight=700))
p.append(plate(30, 140, 98, 30) + plate(132, 140, 98, 30) + '<path d="M120 140 q10 -12 20 0 z" fill="%s"/><path d="M120 170 q10 12 20 0 z" fill="%s"/>' % (WELD, WELD))
p.append(t(134, 220, 'Plates edge to edge with a', 12) + t(134, 236, 'small gap; weld both sides.', 12))
p.append(panel(272, 40, 256, 240) + t(400, 66, 'T joint (fillet welds)', 14, weight=700))
p.append(plate(300, 170, 200, 26) + plate(387, 90, 26, 80) + '<path d="M387 170 L387 152 L369 170 Z M413 170 L413 152 L431 170 Z" fill="%s"/>' % WELD)
p.append(t(400, 220, 'One plate stands on another.', 12) + t(400, 236, 'Triangle-shaped fillet welds.', 12))
p.append(panel(538, 40, 256, 240) + t(666, 66, 'Lap joint (fillet welds)', 14, weight=700))
p.append(plate(560, 150, 140, 22) + plate(630, 128, 140, 22) + '<path d="M630 150 L630 136 L616 150 Z M700 150 L700 164 L714 150 Z" fill="%s"/>' % WELD)
p.append(t(666, 220, 'Plates overlap. Weld the edge', 12) + t(666, 236, 'on top and the edge underneath.', 12))
p.append(t(400, 300, 'Tack first: short welds at each end hold the plates in place so they don\u2019t move as they heat.', 13, weight=700))
write(P('weld-joints.svg'), svg(800, 314, ''.join(p), 'End views of a square-groove butt joint, a T joint and a lap joint with weld shapes'))

# 5. Beads and angles
p = [t(400, 24, 'Running beads', 17, weight=700)]
p.append(panel(6, 40, 386, 260) + t(199, 66, 'Your initial, then a padded plate', 14, weight=700))
p.append('<rect x="30" y="90" width="150" height="150" fill="#B9BEC5" stroke="%s"/>' % DARK)
p.append('<path d="M60 110 V220 H150" stroke="#6E6258" stroke-width="14" stroke-linecap="round" fill="none"/>')
p.append(t(105, 262, 'Trace a letter in soapstone,', 11) + t(105, 276, 'then weld over it.', 11))
p.append('<rect x="214" y="90" width="150" height="150" fill="#B9BEC5" stroke="%s"/>' % DARK)
for i in range(7):
    p.append('<rect x="220" y="%d" width="138" height="20" rx="9" fill="#6E6258" stroke="#4E4640"/>' % (96 + i * 20))
p.append(t(289, 262, 'Each bead overlaps the last', 11) + t(289, 276, 'by about a third to a half.', 11))
p.append(panel(408, 40, 386, 260) + t(601, 66, 'Hold the gun or rod at the right angles', 14, weight=700))
p.append('<rect x="430" y="210" width="340" height="16" fill="#B9BEC5" stroke="%s"/>' % DARK)
p.append('<g transform="rotate(15 600 210)"><rect x="592" y="100" width="16" height="110" rx="4" fill="#2B2F33"/></g>')
p.append('<path d="M600 210 V110" stroke="#B4531A" stroke-dasharray="4 4"/>' + '<path d="M600 140 A70 70 0 0 1 618 142" stroke="#B4531A" stroke-width="2" fill="none"/>')
p.append(t(640, 120, '10\u201315\u00b0', 13, weight=700, anchor='start') + t(640, 136, 'travel angle', 12, anchor='start'))
p.append('<path d="M500 250 H700" stroke="#B4531A" stroke-width="3"/><path d="M700 250 l-10 -6 v12 z" fill="#B4531A"/>' + t(600, 270, 'steady speed, steady distance', 12, weight=700))
p.append(t(601, 290, 'Stick: drag. MIG on steel: push or drag. Listen for a steady sizzle.', 11))
write(P('weld-beads.svg'), svg(800, 308, ''.join(p), 'A welded initial, a plate covered with overlapping beads, and the travel angle for holding the gun'))
print('welding figures written')
