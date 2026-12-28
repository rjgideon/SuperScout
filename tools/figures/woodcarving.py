#!/usr/bin/env python3
"""Draw the Wood Carving figure: five carving tools named in the Wood Carving pamphlet (2025 printing) and the cut each makes.

Run from the repository folder:  python3 tools/figures/woodcarving.py
Writes assets/fig/carving-tools.svg.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#1B1F1D'
HANDLE, BRASS, STEEL, EDGE = '#A0673F', '#C9A24A', '#A9B4BC', '#E8EDF1'
WOOD, WOOD_DARK = '#E9CFA0', '#B98E55'


def text(x, y, t, anchor='start', size=15, bold=False, fill=INK):
    return '<text x="%g" y="%g" font-family="%s" font-size="%d"%s text-anchor="%s" fill="%s">%s</text>' % (x, y, FONT, size, ' font-weight="700"' if bold else '', anchor, fill, t)


def svg(w, h, alt, body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>%s</svg>'
            % (w, h, alt, alt, w, h, body))


def pocketknife(y):
    return ('<rect x="40" y="%g" width="150" height="28" rx="14" fill="#8E2F2A" stroke="%s" stroke-width="2"/>' % (y - 14, INK) +
            '<circle cx="56" cy="%g" r="4" fill="%s"/><circle cx="174" cy="%g" r="4" fill="%s"/>' % (y, BRASS, y, BRASS) +
            '<path d="M184 %g L290 %g Q300 %g 288 %g L232 %g Q206 %g 184 %g Z" fill="%s" stroke="%s" stroke-width="2"/>' % (y - 8, y - 6, y - 2, y + 2, y + 10, y + 10, y + 6, STEEL, INK))


def fixed_knife(y):
    return ('<path d="M40 %g Q40 %g 60 %g H180 Q194 %g 194 %g Q194 %g 180 %g H60 Q40 %g 40 %g Z" fill="%s" stroke="%s" stroke-width="2"/>' % (y, y - 13, y - 13, y - 13, y, y + 13, y + 13, y + 13, y, HANDLE, INK, ) +
            '<path d="M194 %g H246 L270 %g Q262 %g 246 %g H194 Z" fill="%s" stroke="%s" stroke-width="2"/>' % (y - 6, y + 2, y + 7, y + 7, STEEL, INK))


def chisel_tool(y, tip):
    s = '<path d="M40 %g Q40 %g 58 %g H170 L180 %g V%g L170 %g H58 Q40 %g 40 %g Z" fill="%s" stroke="%s" stroke-width="2"/>' % (y, y - 14, y - 14, y - 8, y + 8, y + 14, y + 14, y, HANDLE, INK)
    s += '<rect x="180" y="%g" width="14" height="16" fill="%s" stroke="%s" stroke-width="1.5"/>' % (y - 8, BRASS, INK)
    s += '<path d="M194 %g H270 L292 %g V%g L270 %g H194 Z" fill="%s" stroke="%s" stroke-width="2"/>' % (y - 4, y - 7, y + 7, y + 4, STEEL, INK)
    # end view of the tip
    if tip == 'v':
        s += '<path d="M318 %g L332 %g L346 %g" fill="none" stroke="%s" stroke-width="5" stroke-linejoin="round"/>' % (y - 10, y + 8, y - 10, '#4A535C')
    else:
        s += '<path d="M316 %g Q332 %g 348 %g" fill="none" stroke="%s" stroke-width="5"/>' % (y - 8, y + 16, y - 8, '#4A535C')
    s += text(332, y + 28, 'tip', 'middle', 12, False, '#6B747C')
    return s


def chip_knife(y):
    return ('<path d="M100 %g Q100 %g 116 %g H190 Q202 %g 202 %g Q202 %g 190 %g H116 Q100 %g 100 %g Z" fill="%s" stroke="%s" stroke-width="2"/>' % (y, y - 14, y - 14, y - 14, y, y + 14, y + 14, y + 14, y, HANDLE, INK) +
            '<path d="M202 %g H238 L252 %g L238 %g H202 Z" fill="%s" stroke="%s" stroke-width="2"/>' % (y - 5, y + 9, y + 5, STEEL, INK))


def block(x, y, cut):
    """A small block of wood seen from the end, with the groove or pocket the tool makes."""
    s = '<rect x="%g" y="%g" width="110" height="44" rx="3" fill="%s" stroke="%s" stroke-width="2"/>' % (x, y - 22, WOOD, WOOD_DARK)
    for i in range(3):
        s += '<path d="M%g %gq30 -4 60 0t50 0" fill="none" stroke="%s" stroke-width="1"/>' % (x, y - 10 + i * 10, WOOD_DARK)
    if cut == 'v':
        s += '<path d="M%g %gL%g %gL%g %gZ" fill="#FFFFFF" stroke="%s" stroke-width="2"/>' % (x + 40, y - 22, x + 55, y, x + 70, y - 22, WOOD_DARK)
    elif cut == 'u':
        s += '<path d="M%g %gQ%g %g %g %gZ" fill="#FFFFFF" stroke="%s" stroke-width="2"/>' % (x + 34, y - 22, x + 55, y + 18, x + 76, y - 22, WOOD_DARK)
    elif cut == 'chip':
        s += '<path d="M%g %gL%g %gL%g %gZ" fill="#C9A06A" stroke="%s" stroke-width="2"/><path d="M%g %gL%g %g" stroke="%s" stroke-width="1.5"/>' % (x + 30, y + 14, x + 55, y - 16, x + 80, y + 14, WOOD_DARK, x + 55, y - 16, x + 55, y + 6, WOOD_DARK)
    elif cut == 'shave':
        s += '<path d="M%g %gQ%g %g %g %g" fill="none" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % (x + 20, y - 24, x + 60, y - 50, x + 96, y - 30, WOOD_DARK)
    return s


def tools():
    rows = [
        ('Whittling pocketknife', 'Most carving; the main blade does the work', pocketknife, 'shave'),
        ('Straight carving knife', 'Fixed blade for shaping and roughing out', fixed_knife, 'shave'),
        ('V-tool', 'V-shaped grooves: outlines, feathers', lambda y: chisel_tool(y, 'v'), 'v'),
        ('Straight gouge', 'Scoops curved hollows and backgrounds', lambda y: chisel_tool(y, 'u'), 'u'),
        ('Chip carving knife', 'Lifts out the triangles of chip carving', chip_knife, 'chip'),
    ]
    s = [text(400, 30, 'Five carving tools and the cuts they make', 'middle', 20, True)]
    for i, (name, use, f, cut) in enumerate(rows):
        y = 84 + i * 78
        if i:
            s.append('<path d="M30 %gH770" stroke="#E2E6EA" stroke-width="1"/>' % (y - 39))
        s.append(f(y))
        s.append(text(372, y - 4, name, 'start', 17, True))
        s.append(text(372, y + 18, use, 'start', 14, False, '#3A4148'))
        s.append(block(672, y + 6, cut))
    s.append(text(400, 470, 'Sharp is safe; dull is dangerous. Keep every edge covered or in a tool roll when it isn\u2019t cutting.', 'middle', 15))
    return svg(800, 486, 'Five carving tools, each with a small block of wood showing its cut: a whittling pocketknife and a straight carving knife shave wood away, a V-tool cuts a V groove, a straight gouge scoops a rounded hollow, and a chip carving knife lifts out triangles', ''.join(s))


def main():
    open(os.path.join(ROOT, 'assets', 'fig', 'carving-tools.svg'), 'w', encoding='utf-8').write(tools())


if __name__ == '__main__':
    main()
