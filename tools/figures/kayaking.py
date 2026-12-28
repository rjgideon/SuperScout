#!/usr/bin/env python3
"""Draw the Kayaking figures: the parts of a kayak and paddle, and side views of three kayak designs. Parts and design
facts follow the Kayaking pamphlet (2025 printing).

Run from the repository folder:  python3 tools/figures/kayaking.py
Writes assets/fig/kayak-parts.svg and assets/fig/kayak-types.svg.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#1B1F1D'
HULL, DECK, COCK = '#E8743B', '#F29A62', '#33404A'


def text(x, y, t, anchor='start', size=15, bold=False, fill=INK):
    return '<text x="%g" y="%g" font-family="%s" font-size="%d"%s text-anchor="%s" fill="%s">%s</text>' % (x, y, FONT, size, ' font-weight="700"' if bold else '', anchor, fill, t)


def label(x1, y1, x2, y2, t, anchor):
    return '<path d="M%g %gL%g %g" stroke="#6B747C" stroke-width="1.5"/><circle cx="%g" cy="%g" r="3.5" fill="#6B747C"/>' % (x1, y1, x2, y2, x1, y1) + text(x2 + (6 if anchor == 'start' else -6), y2 + 5, t, anchor, 15, True)


def svg(w, h, alt, body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>%s</svg>'
            % (w, h, alt, alt, w, h, body))


def parts():
    s = [text(400, 28, 'Parts of a kayak and paddle', 'middle', 20, True)]
    cy = 140
    # top view, bow to the right
    s.append('<path d="M70 %g Q120 %g 400 %g Q640 %g 730 %g Q640 %g 400 %g Q120 %g 70 %g Z" fill="%s" stroke="%s" stroke-width="2.5"/>' % (cy, cy - 44, cy - 50, cy - 40, cy, cy + 40, cy + 50, cy + 44, cy, DECK, INK))
    s.append('<path d="M90 %gH710" stroke="#C85E2A" stroke-width="1.5" stroke-dasharray="6 6"/>' % cy)
    s.append('<path d="M330 %g Q330 %g 380 %g H470 Q500 %g 500 %g Q500 %g 470 %g H380 Q330 %g 330 %g Z" fill="%s" stroke="%s" stroke-width="2.5"/>' % (cy, cy - 32, cy - 32, cy - 32, cy, cy + 32, cy + 32, cy + 32, cy, COCK, INK))
    s.append('<path d="M346 %g q-10 0 -10 20 t10 20 h24 v-40 z" fill="#5E6B75" stroke="%s" stroke-width="1.5"/>' % (cy - 20, INK))  # seat back
    s.append('<rect x="372" y="%g" width="40" height="36" rx="6" fill="#6F7C86"/>' % (cy - 18))  # seat
    s.append('<rect x="476" y="%g" width="14" height="16" rx="2" fill="#F2C14E" stroke="%s"/><rect x="476" y="%g" width="14" height="16" rx="2" fill="#F2C14E" stroke="%s"/>' % (cy - 28, INK, cy + 12, INK))  # foot braces
    s.append('<path d="M70 %g q-16 -14 -26 0 q10 14 26 0" fill="none" stroke="%s" stroke-width="4"/>' % (cy, INK))
    s.append('<path d="M730 %g q16 -14 26 0 q-10 14 -26 0" fill="none" stroke="%s" stroke-width="4"/>' % (cy, INK))
    s.append(label(640, cy, 680, 72, 'Bow (front)', 'start'))
    s.append(label(140, cy, 120, 72, 'Stern (back)', 'start'))
    s.append(label(440, cy - 30, 470, 72, 'Cockpit', 'start'))
    s.append(label(392, cy + 10, 330, 226, 'Seat', 'end'))
    s.append(label(483, cy + 20, 530, 226, 'Foot braces', 'start'))
    s.append(label(44, cy, 40, 226, 'Grab loop', 'start'))
    # paddle
    py = 300
    s.append('<path d="M150 %gH650" stroke="#4A535C" stroke-width="8" stroke-linecap="round"/>' % py)
    s.append('<path d="M150 %g Q120 %g 60 %g Q40 %g 40 %g Q40 %g 60 %g Q120 %g 150 %g Z" fill="#3A8FD0" stroke="%s" stroke-width="2"/>' % (py - 6, py - 24, py - 24, py - 24, py, py + 22, py + 22, py + 20, py + 6, INK))
    s.append('<path d="M650 %g Q680 %g 740 %g Q760 %g 760 %g Q760 %g 740 %g Q680 %g 650 %g Z" fill="#2F6FA8" stroke="%s" stroke-width="2"/>' % (py - 6, py - 22, py - 22, py - 22, py, py + 24, py + 24, py + 24, py + 6, INK))
    s.append(label(90, py, 100, 360, 'Blade', 'start'))
    s.append(label(44, py, 40, 250, 'Tip', 'start'))
    s.append(label(150, py, 200, 250, 'Throat', 'start'))
    s.append(label(400, py, 400, 360, 'Shaft', 'start'))
    s.append(label(730, py, 780, 360, 'Power face (toward you)', 'end'))
    s.append(text(400, 404, 'Hold the paddle overhead, elbows bent at right angles, hands a little in from each throat.', 'middle', 15))
    return svg(800, 420, 'A kayak seen from above with the bow, stern, cockpit, seat, foot braces and grab loop labeled, and a kayak paddle with the blade, tip, throat, shaft and power face labeled', ''.join(s))


def profile(x0, y, length, rocker, deck, label_t, note):
    """Side view of a hull. length in px; rocker lifts the ends."""
    x1 = x0 + length
    s = '<path d="M%g %g Q%g %g %g %g Q%g %g %g %g Q%g %g %g %g Z" fill="%s" stroke="%s" stroke-width="2.5"/>' % (
        x0, y - rocker, x0 + length * 0.25, y + 18, x0 + length / 2, y + 18, x0 + length * 0.75, y + 18, x1, y - rocker, x0 + length / 2, y - deck, x0, y - rocker, HULL, INK)
    s += '<path d="M%g %gH%g" stroke="#3A8FD0" stroke-width="2" stroke-dasharray="6 5"/>' % (x0 - 20, y + 12, x1 + 20)
    s += text(x0, y - deck - 12, label_t, 'start', 17, True) + text(x0, y + 46, note, 'start', 14, False, '#3A4148')
    return s


def types():
    s = [text(400, 28, 'Three kayak designs, from the side', 'middle', 20, True)]
    s.append(profile(60, 110, 289, 22, 30, 'Whitewater', 'About 8\u00bd ft: under 10 ft, lots of rocker; turns fast, tracks poorly'))
    s.append(profile(60, 230, 374, 12, 26, 'Recreational', 'About 11 ft: usually under 12 ft, wide and steady; calm water'))
    s.append(profile(60, 350, 578, 6, 22, 'Sea or touring', 'About 17 ft: 16 ft or more, narrow, little rocker; fast and straight'))
    s.append(text(740, 120, 'Rocker:', 'end', 14, True))
    s.append(text(740, 138, 'the curve of the hull', 'end', 14))
    s.append(text(740, 156, 'from end to end', 'end', 14))
    s.append(text(400, 420, 'The dashed line is the waterline. The three lengths are drawn to the same scale.', 'middle', 14))
    return svg(800, 436, 'Side views of three kayaks: a short whitewater kayak with lots of rocker, a recreational kayak with a little rocker, and a long sea or touring kayak with little rocker', ''.join(s))


def main():
    fig = os.path.join(ROOT, 'assets', 'fig')
    for name, f in [('kayak-parts', parts), ('kayak-types', types)]:
        open(os.path.join(fig, name + '.svg'), 'w', encoding='utf-8').write(f())


if __name__ == '__main__':
    main()
