#!/usr/bin/env python3
"""Draw the Canoeing figures: the parts of a canoe from above and from the side, and the parts of a canoe paddle.
Parts follow the Canoeing pamphlet (2024 printing).

Run from the repository folder:  python3 tools/figures/canoeing.py
Writes assets/fig/canoe-parts.svg and assets/fig/canoe-paddle.svg.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#1B1F1D'
HULL, INSIDE, RAIL, WOOD = '#2F7D5B', '#C9D9CF', '#1E5A40', '#A0673F'


def text(x, y, t, anchor='start', size=15, bold=False, fill=INK):
    return '<text x="%g" y="%g" font-family="%s" font-size="%d"%s text-anchor="%s" fill="%s">%s</text>' % (x, y, FONT, size, ' font-weight="700"' if bold else '', anchor, fill, t)


def label(x1, y1, x2, y2, t, anchor):
    return '<path d="M%g %gL%g %g" stroke="#6B747C" stroke-width="1.5"/><circle cx="%g" cy="%g" r="3.5" fill="#6B747C"/>' % (x1, y1, x2, y2, x1, y1) + text(x2 + (6 if anchor == 'start' else -6), y2 + 5, t, anchor, 15, True)


def svg(w, h, alt, body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>%s</svg>'
            % (w, h, alt, alt, w, h, body))


def parts():
    s = [text(400, 28, 'Parts of a canoe', 'middle', 20, True)]
    cy = 150
    # top view, bow to the right
    s.append('<path d="M70 %g Q130 %g 400 %g Q670 %g 730 %g Q670 %g 400 %g Q130 %g 70 %g Z" fill="%s" stroke="%s" stroke-width="2.5"/>' % (cy, cy - 58, cy - 62, cy - 58, cy, cy + 58, cy + 62, cy + 58, cy, HULL, INK))
    s.append('<path d="M86 %g Q140 %g 400 %g Q660 %g 714 %g Q660 %g 400 %g Q140 %g 86 %g Z" fill="%s" stroke="%s" stroke-width="5"/>' % (cy, cy - 48, cy - 52, cy - 48, cy, cy + 48, cy + 52, cy + 48, cy, INSIDE, RAIL))
    s.append('<path d="M86 %gl36 -16v32z" fill="%s"/><path d="M714 %gl-36 -16v32z" fill="%s"/>' % (cy, RAIL, cy, RAIL))  # deck plates
    s.append('<rect x="190" y="%g" width="34" height="78" rx="4" fill="%s" stroke="%s" stroke-width="2"/>' % (cy - 39, WOOD, INK))  # stern seat
    s.append('<rect x="588" y="%g" width="34" height="70" rx="4" fill="%s" stroke="%s" stroke-width="2"/>' % (cy - 35, WOOD, INK))  # bow seat
    s.append('<path d="M396 %g Q408 %g 396 %g" fill="none" stroke="%s" stroke-width="14"/>' % (cy - 50, cy, cy + 50, WOOD))  # center thwart
    s.append('<rect x="300" y="%g" width="10" height="100" fill="%s" stroke="%s"/><rect x="494" y="%g" width="10" height="100" fill="%s" stroke="%s"/>' % (cy - 50, WOOD, INK, cy - 50, WOOD, INK))
    s.append('<path d="M70 %g q-30 4 -40 26" fill="none" stroke="#4A535C" stroke-width="3"/>' % cy)  # painter
    s.append(label(680, cy, 790, 64, 'Bow (front)', 'end'))
    s.append(label(120, cy, 120, 64, 'Stern (back)', 'end'))
    s.append(label(560, cy - 50, 560, 64, 'Gunwale', 'start'))
    s.append(label(305, cy - 30, 300, 64, 'Thwart', 'end'))
    s.append(label(402, cy + 20, 420, 246, 'Center thwart', 'start'))
    s.append(label(605, cy + 20, 640, 246, 'Bow seat', 'start'))
    s.append(label(207, cy + 25, 240, 246, 'Stern seat', 'start'))
    s.append(label(700, cy, 780, 200, 'Deck plate', 'end'))
    s.append(label(36, cy + 24, 40, 246, 'Painter', 'start'))
    # side view
    sy = 330
    s.append('<path d="M0 %gH800" stroke="#7FB5D1" stroke-width="2"/><rect x="0" y="%g" width="800" height="70" fill="#E3F1F8"/>' % (sy + 28, sy + 28))
    s.append('<path d="M80 %g Q90 %g 130 %g Q400 %g 670 %g Q710 %g 720 %g L700 %g Q400 %g 100 %g Z" fill="%s" stroke="%s" stroke-width="2.5"/>' % (sy - 34, sy + 30, sy + 40, sy + 44, sy + 40, sy + 30, sy - 34, sy - 20, sy - 16, sy - 20, HULL, INK))
    s.append('<path d="M100 %g Q400 %g 700 %g" fill="none" stroke="%s" stroke-width="5"/>' % (sy - 20, sy - 16, sy - 20, RAIL))
    s.append('<path d="M140 %g Q400 %g 660 %g" fill="none" stroke="#6B747C" stroke-width="1.5" stroke-dasharray="5 5"/>' % (sy + 42, sy + 46, sy + 42))
    s.append(label(330, sy - 17, 300, sy - 60, 'Gunwale', 'end'))
    s.append('<path d="M110 %gH690" stroke="#2F6FA8" stroke-width="2" stroke-dasharray="7 5"/>' % (sy + 28))
    s.append(text(8, sy + 22, 'Waterline', 'start', 14, True, '#2F6FA8'))
    s.append('<path d="M250 %gV%g" stroke="%s" stroke-width="2"/><path d="M244 %gh12M244 %gh12" stroke="%s" stroke-width="2"/>' % (sy - 17, sy + 28, INK, sy - 17, sy + 28, INK))
    s.append(text(262, sy + 12, 'Freeboard', 'start', 14, True))
    s.append('<path d="M250 %gV%g" stroke="#FFFFFF" stroke-width="2"/>' % (sy + 30, sy + 43))
    s.append(label(250, sy + 40, 200, sy + 84, 'Draft: how deep it sits', 'end'))
    s.append(label(560, sy + 40, 560, sy + 84, 'Keel line', 'start'))
    s.append(label(700, sy - 30, 640, sy - 60, 'Rocker: the ends curve up', 'end'))
    return svg(800, 440, 'A canoe seen from above with the bow, stern, gunwales, thwarts, seats, deck plates and painter labeled, and from the side with the gunwale, freeboard, waterline, draft, keel line and rocker labeled', ''.join(s))


def paddle():
    s = [text(400, 28, 'Parts of a canoe paddle', 'middle', 20, True)]
    py = 110
    s.append('<path d="M100 %g q-30 0 -30 -10 v-12 q0 -10 30 -10 h20 v32 z" fill="%s" stroke="%s" stroke-width="2"/>' % (py + 16, WOOD, INK))  # T-grip
    s.append('<rect x="118" y="%g" width="380" height="14" rx="6" fill="%s" stroke="%s" stroke-width="2"/>' % (py - 7, WOOD, INK))
    s.append('<path d="M496 %g Q540 %g 560 %g H720 Q740 %g 740 %g Q740 %g 720 %g H560 Q540 %g 496 %g Z" fill="#C58B57" stroke="%s" stroke-width="2"/>' % (py - 7, py - 7, py - 30, py - 30, py, py + 30, py + 30, py + 7, py + 7, INK))
    s.append(label(84, py - 10, 84, 60, 'Grip', 'start'))
    s.append(label(300, py, 300, 60, 'Shaft', 'start'))
    s.append(label(520, py, 470, 180, 'Throat', 'end'))
    s.append(label(640, py, 640, 60, 'Blade', 'start'))
    s.append(label(738, py, 740, 180, 'Tip', 'end'))
    s.append(text(400, 236, 'To size it, sit or kneel in the canoe and hold the paddle upright, blade in the water up to the throat.', 'middle', 15))
    s.append(text(400, 260, 'The grip should come between your shoulder and your chin. Kneeling paddlers need a little more length.', 'middle', 15))
    return svg(800, 280, 'A canoe paddle with the grip, shaft, throat, blade and tip labeled, and how to size it: blade in the water up to the throat, grip between shoulder and chin', ''.join(s))


def main():
    out = os.path.join(ROOT, 'assets', 'fig')
    for name, body in (('canoe-parts.svg', parts()), ('canoe-paddle.svg', paddle())):
        with open(os.path.join(out, name), 'w') as f:
            f.write(body + '\n')
        print('wrote', name)


if __name__ == '__main__':
    main()
