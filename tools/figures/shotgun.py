#!/usr/bin/env python3
"""Draw the Shotgun Shooting figures: the parts of a pump-action shotgun, and a shotgun shell cut in half beside the
common gauges drawn to scale. Parts, shell and gauge facts follow the Shotgun Shooting pamphlet (2025 printing).

Run from the repository folder:  python3 tools/figures/shotgun.py
Writes assets/fig/shotgun-parts.svg and assets/fig/shotgun-shell.svg.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#1B1F1D'
WOOD, STEEL, DARK = '#8A5A36', '#56616B', '#2B3238'
# the same outline that assets/play/shotgun-shooting.js draws
STOCK = 'M10 14L196 8Q206 6 212 4V36Q196 38 190 50Q186 70 188 82L162 86Q156 70 144 58L12 92Z'


def text(x, y, t, anchor='start', size=15, bold=False, fill=INK):
    return '<text x="%g" y="%g" font-family="%s" font-size="%d"%s text-anchor="%s" fill="%s">%s</text>' % (x, y, FONT, size, ' font-weight="700"' if bold else '', anchor, fill, t)


def label(x1, y1, x2, y2, t, anchor):
    return '<path d="M%g %gL%g %g" stroke="#6B747C" stroke-width="1.5"/><circle cx="%g" cy="%g" r="3.5" fill="#6B747C"/>' % (x1, y1, x2, y2, x1, y1) + text(x2 + (6 if anchor == 'start' else -6), y2 + 5, t, anchor, 15, True)


def svg(w, h, alt, body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>%s</svg>'
            % (w, h, alt, alt, w, h, body))


def parts():
    ox, oy = 28, 150
    s = [text(400, 28, 'Parts of a pump-action shotgun', 'middle', 20, True), '<g transform="translate(%g %g)">' % (ox, oy)]
    s.append('<path d="%s" fill="%s" stroke="%s" stroke-width="2" stroke-linejoin="round"/><rect x="0" y="12" width="11" height="82" rx="3" fill="#3A3A3A"/>' % (STOCK, WOOD, INK))
    s.append('<path d="M330 2H650V14H330Z" fill="%s" stroke="%s" stroke-width="2"/><rect x="648" y="0" width="14" height="16" rx="3" fill="%s"/>' % (STEEL, INK, DARK))
    s.append('<path d="M330 -10H740V0H330Z" fill="%s" stroke="%s" stroke-width="2"/><path d="M332 -13H736" stroke="%s" stroke-width="3"/>' % (DARK, INK, STEEL))
    s.append(''.join('<path d="M%d -13V-10" stroke="%s" stroke-width="3"/>' % (x, STEEL) for x in range(350, 730, 30)))
    s.append('<circle cx="736" cy="-16" r="3.5" fill="#E9EEF2" stroke="%s" stroke-width="1.5"/>' % INK)
    s.append('<path d="M380 -1H540Q548 10 540 22H380Q372 10 380 -1Z" fill="%s" stroke="%s" stroke-width="2"/>' % (WOOD, INK))
    s.append(''.join('<path d="M%d 2V19" stroke="#6E4528" stroke-width="2"/>' % x for x in range(392, 532, 12)))
    s.append('<rect x="208" y="-14" width="124" height="40" rx="6" fill="%s" stroke="%s" stroke-width="2"/><rect x="250" y="-6" width="50" height="12" rx="2" fill="%s"/>' % (STEEL, INK, DARK))
    s.append('<path d="M232 26Q232 52 256 52Q282 52 288 26" fill="none" stroke="%s" stroke-width="4"/><path d="M256 28Q262 40 256 48" fill="none" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % (DARK, DARK))
    s.append('<rect x="276" y="24" width="10" height="6" rx="2" fill="#C8453A"/>')  # cross-bolt safety
    s.append('</g>')
    P = lambda x, y: (ox + x, oy + y)
    s.append(label(*P(5, 60), 20, 250, 'Butt pad', 'start'))
    s.append(label(*P(110, 50), 120, 250, 'Stock', 'start'))
    s.append(label(*P(120, 11), 120, 90, 'Comb', 'start'))
    s.append(label(*P(176, 72), 210, 250, 'Grip', 'start'))
    s.append(label(*P(256, 44), 290, 226, 'Trigger and guard', 'start'))
    s.append(label(*P(281, 27), 330, 200, 'Safety', 'start'))
    s.append(label(*P(270, -10), 240, 90, 'Receiver (action)', 'start'))
    s.append(label(*P(275, 0), 430, 90, 'Ejection port', 'start'))
    s.append(label(*P(460, 15), 480, 226, 'Forearm (slide)', 'start'))
    s.append(label(*P(600, 8), 620, 200, 'Magazine tube', 'start'))
    s.append(label(*P(600, -5), 640, 110, 'Barrel', 'start'))
    s.append(label(*P(520, -13), 560, 90, 'Rib', 'start'))
    s.append(label(*P(736, -16), 770, 70, 'Bead', 'end'))
    s.append(text(400, 290, 'Slide the forearm back to open the action, and forward to close it.', 'middle', 15))
    return svg(800, 306, 'A pump-action shotgun with its parts labeled: butt pad, stock, comb, grip, trigger and guard, safety, receiver, ejection port, forearm, magazine tube, barrel, rib and bead', ''.join(s))


def shell():
    s = [text(400, 28, 'Inside a shotgun shell, and the gauges', 'middle', 20, True)]
    # shell cut in half, standing up, crimp at the top
    x0, y0, w, hgt = 160, 70, 90, 250
    s.append('<rect x="%g" y="%g" width="%g" height="%g" fill="#C8453A" stroke="%s" stroke-width="3"/>' % (x0, y0, w, hgt, INK))
    s.append('<rect x="%g" y="%g" width="%g" height="%g" fill="#F6E3DF"/>' % (x0 + 6, y0 + 6, w - 12, hgt - 12))
    # star crimp: the end of the case is folded flat into the mouth, so the shell stays a plain cylinder
    s.append('<rect x="%g" y="%g" width="%g" height="12" fill="#A83A30"/>' % (x0 + 3, y0 + 3, w - 6))
    s.append(''.join('<path d="M%g %gl%g 10" stroke="#7E2A22" stroke-width="2"/>' % (x0 + 10 + k * 14, y0 + 4, 5 if k % 2 else -5) for k in range(6)))
    # wad: a cup holding the shot, on a column
    s.append('<path d="M%g %gV%gH%gV%g" fill="none" stroke="#E9EEF2" stroke-width="5"/>' % (x0 + 10, y0 + 10, y0 + 118, x0 + w - 10, y0 + 10))
    s.append('<rect x="%g" y="%g" width="%g" height="42" fill="#E9EEF2" stroke="%s" stroke-width="1.5"/><path d="M%g %gl%g 42M%g %gl%g 42" stroke="#9AA5AE" stroke-width="2"/>' % (x0 + 14, y0 + 118, w - 28, INK, x0 + 20, y0 + 118, w - 40, x0 + w - 20, y0 + 118, -(w - 40)))
    s.append('<g fill="#8C949C" stroke="#4A535C" stroke-width=".8">' + ''.join('<circle cx="%g" cy="%g" r="5"/>' % (x0 + 20 + (i % 6) * 10 + (i // 6 % 2) * 4, y0 + 18 + (i // 6) * 10) for i in range(60)) + '</g>')
    import random
    r = random.Random(3)
    s.append('<g fill="#33404A">' + ''.join('<circle cx="%.1f" cy="%.1f" r="2.2"/>' % (r.uniform(x0 + 10, x0 + w - 10), r.uniform(y0 + 166, y0 + 192)) for _ in range(46)) + '</g>')
    s.append('<rect x="%g" y="%g" width="%g" height="54" fill="#D9B34A" stroke="%s" stroke-width="3"/><rect x="%g" y="%g" width="%g" height="12" rx="3" fill="#C9A13C" stroke="%s" stroke-width="2"/>' % (x0 - 2, y0 + hgt - 54, w + 4, INK, x0 - 8, y0 + hgt, w + 16, INK))
    s.append('<rect x="%g" y="%g" width="20" height="18" fill="#9AA5AE" stroke="%s" stroke-width="2"/>' % (x0 + w / 2 - 10, y0 + hgt - 6, INK))
    s.append(label(x0 + w / 2, y0 + 8, 300, 56, 'Crimp, folded flat', 'start'))
    s.append(label(x0 + 70, y0 + 50, 300, 110, 'Shot (pellets)', 'start'))
    s.append(label(x0 + 70, y0 + 140, 300, 164, 'Wad', 'start'))
    s.append(label(x0 + 60, y0 + 180, 300, 216, 'Powder', 'start'))
    s.append(label(x0 + 3, y0 + 150, 135, 150, 'Case (hull)', 'end'))
    s.append(label(x0 + 70, y0 + hgt - 30, 300, 268, 'Head (metal base)', 'start'))
    s.append(label(x0 + w / 2, y0 + hgt + 6, 300, 330, 'Primer', 'start'))
    # gauges to scale: bore diameter in inches
    g = [('10', .775), ('12', .729), ('16', .662), ('20', .615), ('28', .550), ('.410', .410)]
    px = 100
    s.append(text(650, 80, 'Bore sizes, to scale', 'middle', 16, True))
    for i, (n, d) in enumerate(g):
        cx = 560 + (i % 3) * 90
        cy = 150 + (i // 3) * 150
        s.append('<circle cx="%g" cy="%g" r="%g" fill="#2B3238" stroke="%s" stroke-width="2"/>' % (cx, cy, d * px / 2, INK))
        s.append(text(cx, cy + 66, n + (' gauge' if n != '.410' else ' bore'), 'middle', 15, True))
        s.append(text(cx, cy + 84, '%.3f in' % d, 'middle', 13, False, '#4A535C'))
    s.append(text(400, 424, 'Gauge counts how many lead balls the size of the bore make a pound: the bigger the number, the smaller the bore.', 'middle', 14))
    return svg(800, 440, 'A shotgun shell cut in half showing the crimp, shot, wad, powder, case, metal head and primer, and the bores of 10, 12, 16, 20 and 28 gauge and .410 bore drawn as circles to scale', ''.join(s))


def main():
    out = os.path.join(ROOT, 'assets', 'fig')
    for name, body in (('shotgun-parts.svg', parts()), ('shotgun-shell.svg', shell())):
        with open(os.path.join(out, name), 'w') as f:
            f.write(body + '\n')
        print('wrote', name)


if __name__ == '__main__':
    main()
