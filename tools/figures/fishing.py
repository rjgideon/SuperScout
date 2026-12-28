#!/usr/bin/env python3
"""Draw the Fishing figures: the parts of a fishhook and a hook in the skin, and a spinning outfit with the other reel types.

Run from the repository folder:  python3 tools/figures/fishing.py
Writes assets/fig/fishhook.svg and assets/fig/fishing-outfits.svg.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#1B1F1D'
METAL, DARK = '#7F8C96', '#33404A'
SKIN, SKIN_DARK = '#E0AC7E', '#B07B52'


def text(x, y, t, anchor='start', size=15, bold=False, fill=INK):
    return '<text x="%g" y="%g" font-family="%s" font-size="%d"%s text-anchor="%s" fill="%s">%s</text>' % (x, y, FONT, size, ' font-weight="700"' if bold else '', anchor, fill, t)


def label(x1, y1, x2, y2, t, anchor):
    return '<path d="M%g %gL%g %g" stroke="#6B747C" stroke-width="1.5"/><circle cx="%g" cy="%g" r="3.5" fill="#C8453A"/>' % (x1, y1, x2, y2, x1, y1) + text(x2 + (6 if anchor == 'start' else -6), y2 + 5, t, anchor, 15, True)


def svg(w, h, alt, body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>%s</svg>'
            % (w, h, alt, alt, w, h, body))


def hook_path(ox, oy, k):
    """Eye at the top, shank down, bend, point up with a barb. Returns path data scaled by k from (ox, oy) at the eye."""
    def P(x, y):
        return '%g %g' % (ox + x * k, oy + y * k)
    return ('M' + P(0, 18) + ' L' + P(0, 150) + ' C' + P(0, 196) + ' ' + P(-70, 196) + ' ' + P(-70, 150) + ' L' + P(-70, 104))


def tip(x, y):
    """The point rising from (x, y), with a barb spurring back toward the shank."""
    return ('<path d="M%g %gL%g %gL%g %gZ" fill="%s"/>' % (x - 3.5, y + 2, x, y - 28, x + 3.5, y + 2, DARK) +
            '<path d="M%g %gL%g %gL%g %gZ" fill="%s"/>' % (x + 1.5, y - 18, x + 16, y + 8, x + 3.5, y - 4, DARK))


def hook():
    s = [text(400, 28, 'Parts of a fishhook', 'middle', 20, True)]
    k = 1.0
    ox, oy = 230, 60
    s.append('<circle cx="%g" cy="%g" r="14" fill="none" stroke="%s" stroke-width="7"/>' % (ox, oy + 2, DARK))
    s.append('<path d="%s" fill="none" stroke="%s" stroke-width="7" stroke-linecap="round"/>' % (hook_path(ox, oy, k), DARK))
    s.append(tip(ox - 70, oy + 104))
    s.append(label(ox + 10, oy - 6, ox + 90, oy - 10, 'Eye: the line ties on here', 'start'))
    s.append(label(ox, oy + 100, ox + 90, oy + 100, 'Shank', 'start'))
    s.append(label(ox - 35, oy + 184, ox + 90, oy + 196, 'Bend', 'start'))
    s.append(label(ox - 70, oy + 80, ox - 150, oy + 60, 'Point', 'end'))
    s.append(label(ox - 62, oy + 100, ox - 150, oy + 134, 'Barb', 'end'))
    # hook in skin, cut away
    bx, by = 600, 150
    s.append(text(bx, 62, 'Stuck past the barb', 'middle', 17, True))
    s.append('<path d="M%g %g H%g V%g H%g Z" fill="%s" stroke="%s" stroke-width="2"/>' % (bx - 140, by, bx + 140, by + 90, bx - 140, SKIN, SKIN_DARK))
    s.append('<path d="M%g %g H%g" stroke="%s" stroke-width="4"/>' % (bx - 140, by, bx + 140, SKIN_DARK))
    s.append('<path d="M%g %g L%g %g C%g %g %g %g %g %g L%g %g" fill="none" stroke="%s" stroke-width="7" stroke-linecap="round"/>' % (bx + 40, by - 50, bx + 40, by + 20, bx + 40, by + 62, bx - 30, by + 62, bx - 30, by + 30, bx - 30, by + 26, DARK))
    s.append(tip(bx - 30, by + 26))
    s.append('<circle cx="%g" cy="%g" r="13" fill="none" stroke="%s" stroke-width="7"/>' % (bx + 40, by - 62, DARK))
    s.append(text(bx, by + 120, 'The barb catches when you pull back.', 'middle', 15))
    s.append(text(bx, by + 140, 'Deep, or near an eye or joint: leave it for a doctor.', 'middle', 15, True))
    return svg(800, 320, 'A fishhook with its parts labeled: eye, shank, bend, point and barb. Beside it, a hook stuck in skin past the barb.', ''.join(s))


def outfits():
    s = [text(400, 28, 'A spinning outfit, and three other reels', 'middle', 20, True)]
    y = 110
    # rod
    s.append('<path d="M60 %g L760 %g" stroke="%s" stroke-width="6" stroke-linecap="round"/>' % (y - 3, y + 3, DARK))
    s.append('<path d="M760 %g l14 2" stroke="%s" stroke-width="3"/>' % (y + 3, DARK))
    s.append('<rect x="40" y="%g" width="150" height="20" rx="10" fill="#D8B07A" stroke="%s" stroke-width="2"/>' % (y - 10, INK))  # cork handle
    s.append('<rect x="190" y="%g" width="44" height="16" rx="4" fill="%s" stroke="%s" stroke-width="2"/>' % (y - 8, METAL, INK))  # reel seat
    for gx, r in [(330, 14), (450, 10), (560, 8), (650, 6), (720, 5)]:
        s.append('<path d="M%g %g v%g" stroke="%s" stroke-width="2"/><circle cx="%g" cy="%g" r="%g" fill="none" stroke="%s" stroke-width="2.5"/>' % (gx, y, r + 6, INK, gx, y + r + 6 + r, r, INK))
    s.append('<circle cx="774" cy="%g" r="4" fill="none" stroke="%s" stroke-width="2.5"/>' % (y + 6, INK))  # tip-top
    # spinning reel hanging below the seat
    rx = 212
    s.append('<path d="M%g %g v26" stroke="%s" stroke-width="6"/>' % (rx, y + 8, DARK))
    s.append('<ellipse cx="%g" cy="%g" rx="34" ry="26" fill="%s" stroke="%s" stroke-width="2"/>' % (rx, y + 58, DARK, INK))  # body
    s.append('<rect x="%g" y="%g" width="30" height="34" rx="4" fill="#9AA5AE" stroke="%s" stroke-width="2"/>' % (rx + 30, y + 40, INK))  # spool
    s.append('<path d="M%g %g q30 -30 60 0" fill="none" stroke="#C9D2DA" stroke-width="4"/>' % (rx + 26, y + 46))  # bail
    s.append('<circle cx="%g" cy="%g" r="7" fill="#C8453A" stroke="%s" stroke-width="2"/>' % (rx + 64, y + 57, INK))  # drag knob
    s.append('<path d="M%g %g l-30 24" stroke="%s" stroke-width="4"/><circle cx="%g" cy="%g" r="7" fill="%s"/>' % (rx - 20, y + 60, INK, rx - 50, y + 84, '#4A535C'))  # crank handle
    s.append(label(100, y, 90, 60, 'Handle', 'start'))
    s.append(label(212, y, 230, 60, 'Reel seat', 'start'))
    s.append(label(450, y + 26, 450, 60, 'Guides', 'start'))
    s.append(label(774, y + 6, 740, 60, 'Tip-top', 'end'))
    s.append(label(rx + 50, y + 34, 360, 200, 'Bail: flip it open to cast', 'start'))
    s.append(label(rx + 45, y + 70, 360, 228, 'Spool: holds the line', 'start'))
    s.append(label(rx + 64, y + 57, 360, 256, 'Drag knob: lets a big fish pull line', 'start'))
    s.append(label(rx - 50, y + 84, 90, 250, 'Reel handle', 'start'))
    # other reels
    yy = 330
    s.append('<path d="M30 %gH770" stroke="#E2E6EA"/>' % (yy - 40))
    # spincast: closed cone on top of the rod
    x = 140
    s.append('<path d="M%g %gH%g" stroke="%s" stroke-width="5"/>' % (x - 90, yy + 30, x + 90, DARK))
    s.append('<path d="M%g %g Q%g %g %g %g L%g %g Q%g %g %g %g Z" fill="#5E6B75" stroke="%s" stroke-width="2"/>' % (x - 40, yy + 24, x - 40, yy - 12, x, yy - 12, x + 44, yy + 4, x + 44, yy + 20, x, yy + 24, INK))
    s.append('<rect x="%g" y="%g" width="14" height="8" rx="3" fill="#C8453A"/>' % (x - 52, yy + 14))
    s.append(text(x, yy + 64, 'Spincast', 'middle', 16, True) + text(x, yy + 84, 'Closed, on top. Push the', 'middle', 14) + text(x, yy + 102, 'button to cast. Easiest.', 'middle', 14))
    # baitcasting
    x = 400
    s.append('<path d="M%g %gH%g" stroke="%s" stroke-width="5"/>' % (x - 90, yy + 30, x + 90, DARK))
    s.append('<rect x="%g" y="%g" width="80" height="34" rx="14" fill="#2F6FA8" stroke="%s" stroke-width="2"/><rect x="%g" y="%g" width="44" height="22" rx="4" fill="#9AA5AE" stroke="%s"/>' % (x - 40, yy - 8, INK, x - 22, yy - 2, INK))
    s.append(text(x, yy + 64, 'Baitcasting', 'middle', 16, True) + text(x, yy + 84, 'On top; your thumb slows', 'middle', 14) + text(x, yy + 102, 'the spool. Takes practice.', 'middle', 14))
    # fly reel at the end of the handle
    x = 660
    s.append('<path d="M%g %gH%g" stroke="%s" stroke-width="5"/>' % (x - 90, yy - 4, x + 90, DARK))
    s.append('<circle cx="%g" cy="%g" r="26" fill="#4A535C" stroke="%s" stroke-width="2"/><circle cx="%g" cy="%g" r="10" fill="#9AA5AE"/>' % (x - 40, yy + 26, INK, x - 40, yy + 26))
    s.append(text(x, yy + 64, 'Fly', 'middle', 16, True) + text(x, yy + 84, 'Below, at the very end.', 'middle', 14) + text(x, yy + 102, 'The heavy line does the cast.', 'middle', 14))
    return svg(800, 446, 'A spinning rod and reel with its parts labeled: handle, reel seat, guides, tip-top, bail, spool, drag knob and reel handle. Below it, a spincast reel, a baitcasting reel and a fly reel.', ''.join(s))


def main():
    fig = os.path.join(ROOT, 'assets', 'fig')
    for name, f in [('fishhook', hook), ('fishing-outfits', outfits)]:
        open(os.path.join(fig, name + '.svg'), 'w', encoding='utf-8').write(f())


if __name__ == '__main__':
    main()
