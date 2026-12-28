#!/usr/bin/env python3
"""Draw the Archery figures: parts of a recurve and a compound bow, parts of an arrow, and the three target faces.

Run from the repository folder:  python3 tools/figures/archery.py
Writes assets/fig/archery-bows.svg, archery-arrow.svg and archery-faces.svg.
Target proportions: World Archery faces have ten rings of equal width. NFAA field and blue indoor faces have five rings of
equal width (the field face's 13 cm spot is one fifth of its 65 cm width).
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#1B1F1D'
WOOD, LIMB, STRING = '#8A5A3B', '#2F3B45', '#C8453A'


def text(x, y, t, anchor='start', size=15, bold=False, fill=INK):
    return '<text x="%g" y="%g" font-family="%s" font-size="%d"%s text-anchor="%s" fill="%s">%s</text>' % (x, y, FONT, size, ' font-weight="700"' if bold else '', anchor, fill, t)


def label(x1, y1, x2, y2, t, anchor):
    return '<path d="M%g %gL%g %g" stroke="#6B747C" stroke-width="1.5"/><circle cx="%g" cy="%g" r="3" fill="#6B747C"/>' % (x1, y1, x2, y2, x1, y1) + text(x2 + (6 if anchor == 'start' else -6), y2 + 5, t, anchor)


def svg(w, h, alt, body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>%s</svg>'
            % (w, h, alt, alt, w, h, body))


def bows():
    s = [text(400, 26, 'Parts of a bow', 'middle', 19, True)]
    # recurve: the target is to the right, the archer and the string to the left
    s.append('<g transform="translate(66 0)">' + text(150, 60, 'Recurve', 'middle', 17, True))
    s.append('<path d="M150 230C150 180 124 140 112 108C104 86 110 74 124 70" fill="none" stroke="%s" stroke-width="9" stroke-linecap="round"/>' % LIMB)
    s.append('<path d="M150 380C150 430 124 470 112 502C104 524 110 536 124 540" fill="none" stroke="%s" stroke-width="9" stroke-linecap="round"/>' % LIMB)
    s.append('<path d="M140 222h20l8 50h-12v66h12l-8 50h-20z" fill="%s" stroke="%s" stroke-width="2"/>' % (WOOD, INK))
    s.append('<path d="M140 286h10v38h-10z" fill="#5E3D27"/>')  # grip, on the archer's side
    s.append('<path d="M156 300h14" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % INK)  # rest
    s.append('<path d="M108 92V518" fill="none" stroke="%s" stroke-width="2.5"/>' % STRING)
    s.append('<path d="M108 270V336" stroke="%s" stroke-width="5"/>' % STRING)  # serving
    s.append('<circle cx="108" cy="295" r="4.5" fill="#F2C14E" stroke="%s"/>' % INK)  # nocking point
    s.append(label(122, 72, 236, 90, 'Limb tip', 'start'))
    s.append(label(136, 160, 236, 160, 'Upper limb', 'start'))
    s.append(label(158, 245, 236, 230, 'Riser', 'start'))
    s.append(label(168, 300, 236, 290, 'Arrow rest', 'start'))
    s.append(label(145, 315, 236, 330, 'Grip', 'start'))
    s.append(label(136, 450, 236, 450, 'Lower limb', 'start'))
    s.append(label(108, 200, 60, 200, 'String', 'end'))
    s.append(label(108, 295, 60, 280, 'Nocking point', 'end'))
    s.append(label(108, 325, 60, 340, 'Serving', 'end'))
    s.append('</g>')
    # compound: limbs lean toward the archer, cams at the tips, cables pulled aside by the cable guard
    s.append('<g transform="translate(430 0)">' + text(150, 60, 'Compound', 'middle', 17, True))
    s.append('<path d="M150 240L136 140M150 370L136 470" stroke="%s" stroke-width="12" stroke-linecap="round"/>' % LIMB)
    s.append('<circle cx="134" cy="126" r="20" fill="#C9D2DA" stroke="%s" stroke-width="2.5"/><circle cx="134" cy="484" r="20" fill="#C9D2DA" stroke="%s" stroke-width="2.5"/>' % (INK, INK))
    s.append('<path d="M140 220h22l6 60h-10v50h10l-6 60h-22z" fill="#55616B" stroke="%s" stroke-width="2"/>' % INK)
    s.append('<path d="M140 288h10v38h-10z" fill="#2B3239"/>')
    s.append('<path d="M158 300h16" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % INK)
    s.append('<path d="M114 126V484" fill="none" stroke="%s" stroke-width="2.5"/>' % STRING)
    s.append('<path d="M150 134L176 300 152 476M154 138L180 300 156 472" fill="none" stroke="#6B747C" stroke-width="2"/>')  # cables
    s.append('<path d="M168 300h14" stroke="#6B747C" stroke-width="4"/>')  # cable guard
    s.append('<path d="M114 288q-12 8 0 16" fill="none" stroke="%s" stroke-width="3"/>' % INK)  # d loop
    s.append('<ellipse cx="114" cy="240" rx="4" ry="7" fill="#F2C14E" stroke="%s"/>' % INK)  # peep
    s.append('<path d="M166 262h44v10h-44zM210 256h10v22h-10z" fill="#7F8C96" stroke="%s"/>' % INK)  # sight
    s.append(label(150, 120, 246, 100, 'Cam', 'start'))
    s.append(label(142, 190, 246, 180, 'Limb', 'start'))
    s.append(label(220, 262, 246, 240, 'Sight', 'start'))
    s.append(label(166, 298, 246, 290, 'Arrow rest', 'start'))
    s.append(label(180, 302, 246, 330, 'Cable guard', 'start'))
    s.append(label(152, 360, 246, 380, 'Riser', 'start'))
    s.append(label(170, 400, 246, 430, 'Cables', 'start'))
    s.append(label(114, 240, 50, 220, 'Peep sight', 'end'))
    s.append(label(104, 296, 50, 290, 'D-loop', 'end'))
    s.append(label(114, 160, 50, 150, 'String', 'end'))
    s.append('</g>')
    s.append(text(400, 580, 'A recurve’s tips curve away from the archer. A compound’s cams let off part of the weight at full draw.', 'middle', 15))
    return svg(800, 600, 'A recurve bow and a compound bow with their parts labeled: limbs, riser, grip, arrow rest, string, nocking point, serving, cams, cables, cable guard, sight, peep sight and D-loop', ''.join(s))


def arrow():
    s = [text(400, 26, 'Parts of an arrow', 'middle', 19, True)]
    s.append('<path d="M70 110h560" stroke="#3E5F7A" stroke-width="9" stroke-linecap="round"/>')
    s.append('<path d="M628 101l52 9-52 9z" fill="#9AA5AE" stroke="%s" stroke-width="2"/>' % INK)  # point
    s.append('<path d="M52 101h22v18H52q-6 0-6-9t6-9z" fill="#F2C14E" stroke="%s" stroke-width="2"/><path d="M40 106h12v8H40z" fill="#FFFFFF" stroke="%s"/>' % (INK, INK))  # nock
    # side view: index vane straight up; the other two sit at 4 and 8 o'clock, so both show below the shaft, one behind the other
    s.append('<path d="M100 113L104 134Q130 140 204 113z" fill="#C9D2DA" stroke="%s" stroke-width="1.5"/>' % INK)  # far vane
    s.append('<path d="M92 114L95 138Q124 145 200 114z" fill="#E8EDF1" stroke="%s" stroke-width="2"/>' % INK)  # near vane
    s.append('<path d="M92 106L95 76Q124 68 200 106z" fill="#C8453A" stroke="%s" stroke-width="2"/>' % INK)  # index vane
    s.append('<path d="M214 104h56v12h-56z" fill="#2F6FA8"/>')  # crest
    s.append(label(46, 118, 46, 180, 'Nock', 'start'))
    s.append(label(116, 86, 40, 45, 'Index vane (odd color)', 'start'))
    s.append(label(128, 128, 180, 180, 'Fletching (vanes or feathers)', 'start'))
    s.append(label(242, 110, 300, 64, 'Crest', 'start'))
    s.append(label(450, 110, 450, 160, 'Shaft', 'start'))
    s.append(label(655, 110, 640, 60, 'Point', 'end'))
    s.append(text(400, 215, 'Wood, aluminum, fiberglass and carbon are the four main shaft materials.', 'middle', 15))
    return svg(800, 230, 'An arrow with its parts labeled: nock, index vane, fletching, crest, shaft and point', ''.join(s))


def faces():
    s = [text(400, 26, 'Three target faces and how they score', 'middle', 19, True)]
    # World Archery 10-ring
    cols = ['#F2C14E', '#F2C14E', '#D64541', '#D64541', '#3A8FD0', '#3A8FD0', '#1B1F1D', '#1B1F1D', '#FFFFFF', '#FFFFFF']
    cx, cy, R = 140, 190, 110
    g = []
    for i in range(10, 0, -1):
        r = R * i / 10
        line = '#FFFFFF' if cols[i - 1] == '#1B1F1D' else INK
        g.append('<circle cx="%g" cy="%g" r="%g" fill="%s" stroke="%s" stroke-width="1"/>' % (cx, cy, r, cols[i - 1], line))
    for i in range(10):
        v = 10 - i
        y = cy - R * (i + 0.5) / 10
        if v == 10:
            g.append(text(cx, y + 4.5, str(v), 'middle', 12, True, '#FFFFFF' if cols[i] in ('#1B1F1D', '#3A8FD0', '#D64541') else INK))
    s.append(''.join(g))
    s.append(text(cx, 330, 'World Archery 5-color', 'middle', 16, True))
    s.append(text(cx, 350, 'Gold 10 and 9, red 8 and 7,', 'middle', 14))
    s.append(text(cx, 368, 'blue 6 and 5, black 4 and 3,', 'middle', 14))
    s.append(text(cx, 386, 'white 2 and 1', 'middle', 14))
    # NFAA field: spot (5), two white rings (4), two black rings (3)
    cx = 400
    for i, (col, line) in enumerate([('#1B1F1D', '#FFFFFF'), ('#1B1F1D', '#FFFFFF'), ('#FFFFFF', INK), ('#FFFFFF', INK), ('#1B1F1D', '#FFFFFF')]):
        r = R * (5 - i) / 5
        s.append('<circle cx="%g" cy="%g" r="%g" fill="%s" stroke="%s" stroke-width="1.2"/>' % (cx, cy, r, col, line))
    s.append('<circle cx="%g" cy="%g" r="%g" fill="#FFFFFF"/>' % (cx, cy, R / 12))
    s.append(text(cx, cy - R * 0.8 + 5, '3', 'middle', 13, True, '#FFFFFF') + text(cx, cy - R * 0.5 + 5, '4', 'middle', 13, True) + text(cx, cy - R * 0.12 + 1, '5', 'middle', 11, True, '#FFFFFF'))
    s.append(text(cx, 330, 'NFAA field', 'middle', 16, True))
    s.append(text(cx, 350, 'Spot 5, white 4, black 3', 'middle', 14))
    s.append(text(cx, 368, 'Shot on a course at many distances', 'middle', 14))
    # NFAA blue indoor
    cx = 660
    for i in range(5):
        r = R * (5 - i) / 5
        s.append('<circle cx="%g" cy="%g" r="%g" fill="%s" stroke="#FFFFFF" stroke-width="1.5"/>' % (cx, cy, r, '#FFFFFF' if i == 4 else '#2B5FA8'))
    s.append('<circle cx="%g" cy="%g" r="%g" fill="none" stroke="%s" stroke-width="1"/>' % (cx, cy, R / 5, INK))
    for v in range(1, 6):
        s.append(text(cx, cy - R * (5 - v + 0.5) / 5 + 5, str(v), 'middle', 13, True, '#FFFFFF' if v < 5 else INK))
    s.append(text(cx, 330, 'NFAA blue indoor', 'middle', 16, True))
    s.append(text(cx, 350, 'White spot 5, then 4, 3, 2, 1', 'middle', 14))
    s.append(text(cx, 368, '60 arrows, 20 yards, 300 points top', 'middle', 14))
    s.append(text(400, 418, 'On every face, an arrow that touches a line takes the higher score.', 'middle', 15, True))
    return svg(800, 434, 'Three archery target faces: the World Archery five-color face scored 10 to 1, the NFAA black and white field face scored 5, 4 and 3, and the NFAA blue indoor face scored 5 to 1', ''.join(s))


def main():
    fig = os.path.join(ROOT, 'assets', 'fig')
    for name, f in [('archery-bows', bows), ('archery-arrow', arrow), ('archery-faces', faces)]:
        open(os.path.join(fig, name + '.svg'), 'w', encoding='utf-8').write(f())


if __name__ == '__main__':
    main()
