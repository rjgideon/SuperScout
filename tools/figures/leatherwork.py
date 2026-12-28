#!/usr/bin/env python3
"""Draw the Leatherwork figure: the parts of a cowhide and a slice through it.

Run from the repository folder:  python3 tools/figures/leatherwork.py
Writes assets/fig/leather-hide.svg.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#1B1F1D'


def text(x, y, t, anchor='start', size=15, bold=False, fill=INK):
    return '<text x="%g" y="%g" font-family="%s" font-size="%d"%s text-anchor="%s" fill="%s">%s</text>' % (x, y, FONT, size, ' font-weight="700"' if bold else '', anchor, fill, t)


def hide():
    s = [text(400, 26, 'Where leather comes from', 'middle', 19, True)]
    # a whole hide, seen from above, head at the top
    out = 'M200 52C182 52 170 62 168 78C140 80 104 88 86 104C70 120 78 150 72 170C66 200 52 220 56 250C60 290 74 330 92 360C104 380 130 392 150 402C170 412 186 420 200 420C214 420 230 412 250 402C270 392 296 380 308 360C326 330 340 290 344 250C348 220 334 200 328 170C322 150 330 120 314 104C296 88 260 80 232 78C230 62 218 52 200 52Z'
    s.append('<g transform="translate(20 0)">')
    s.append('<clipPath id="h"><path d="%s"/></clipPath>' % out)
    s.append('<g clip-path="url(#h)"><rect x="40" y="40" width="320" height="400" fill="#E3C49A"/>')
    s.append('<rect x="40" y="40" width="320" height="100" fill="#D4AE7E"/>')  # shoulder
    s.append('<path d="M40 140H134V440H40zM266 140H360V440H266z" fill="#C9A06E"/>')  # bellies
    s.append('<path d="M134 140H266V440H134z" fill="#EBD3AE"/>')  # back and bend
    s.append('</g><path d="%s" fill="none" stroke="#7A5A3A" stroke-width="3"/>' % out)
    s.append('<path d="M200 70V410" stroke="#7A5A3A" stroke-width="1.5" stroke-dasharray="6 6"/>')
    s.append(text(200, 112, 'Shoulder', 'middle', 15, True) + text(200, 128, 'firm, a little wrinkled', 'middle', 13))
    s.append(text(200, 270, 'Back and bend', 'middle', 15, True) + text(200, 288, 'the best, most even', 'middle', 13) + text(200, 304, 'leather: belts', 'middle', 13))
    s.append(text(87, 290, 'Belly', 'middle', 15, True) + text(87, 306, 'stretchy,', 'middle', 13) + text(87, 322, 'uneven', 'middle', 13))
    s.append(text(313, 290, 'Belly', 'middle', 15, True))
    s.append(text(200, 450, 'A side is half a hide, cut down the backbone line.', 'middle', 14))
    s.append('</g>')
    # a slice through the skin
    s.append('<g transform="translate(450 120)">' + text(150, -20, 'A slice through the hide', 'middle', 16, True))
    s.append('<rect x="0" y="0" width="300" height="40" fill="#C98F62"/><path d="M0 0h300" stroke="#7A5A3A" stroke-width="3"/>')
    for x in range(10, 300, 22):
        s.append('<path d="M%d 6q6 10 0 20t0 14" fill="none" stroke="#A66F48" stroke-width="2"/>' % x)
    s.append('<rect x="0" y="40" width="300" height="110" fill="#E8C9A4"/>')
    for i in range(14):
        x = 8 + i * 21
        s.append('<path d="M%d 46c10 12-8 22 4 34s-6 22 6 34s-4 20 2 30" fill="none" stroke="#C4A07A" stroke-width="2.5"/>' % x)
    s.append('<path d="M0 150h300" stroke="#9C7A58" stroke-width="2"/><rect x="0" y="150" width="300" height="14" fill="#D9B48E"/>')
    s.append('<path d="M-6 66H306" stroke="%s" stroke-width="2.5" stroke-dasharray="8 6"/>' % '#C0392B')
    s.append(text(310, 24, 'Grain', 'start', 15, True) + text(310, 40, 'the smooth outside', 'start', 13))
    s.append(text(310, 100, 'Corium', 'start', 15, True) + text(310, 116, 'tough, woven fibers', 'start', 13))
    s.append(text(310, 162, 'Flesh side', 'start', 15, True))
    s.append(text(150, 196, 'A machine can split a thick hide along the red line.', 'middle', 13))
    s.append(text(150, 214, 'The top piece keeps the grain. The fuzzy lower', 'middle', 13))
    s.append(text(150, 232, 'piece is a split, which can be sueded.', 'middle', 13))
    s.append('</g>')
    alt = 'A cowhide seen from above with its shoulder, back and bend, and belly marked, and a slice through the hide showing the grain, the fibers of the corium and the flesh side, with the line where a hide is split'
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 470" role="img" aria-label="%s"><title>%s</title><rect width="900" height="470" fill="#FFFFFF"/>%s</svg>' % (alt, alt, ''.join(s))


def main():
    open(os.path.join(ROOT, 'assets', 'fig', 'leather-hide.svg'), 'w', encoding='utf-8').write(hide())


if __name__ == '__main__':
    main()
