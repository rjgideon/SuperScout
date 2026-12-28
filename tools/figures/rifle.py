#!/usr/bin/env python3
"""Draw the Rifle Shooting figures: the three main parts of a rifle and an air rifle, and inside a rimfire and a
centerfire cartridge. Parts follow the Rifle Shooting pamphlet (2025): stock, action and barrel; case, primer, powder
and bullet.

Run from the repository folder:  python3 tools/figures/rifle.py
Writes assets/fig/rifle-parts.svg and assets/fig/rifle-cartridge.svg.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#1B1F1D'
WOOD, STEEL, DARK = '#A0673F', '#56616B', '#2B3238'
STOCK_C, ACTION_C, BARREL_C = '#F2C14E', '#3A8FD0', '#C8453A'


def text(x, y, t, anchor='start', size=15, bold=False, fill=INK):
    return '<text x="%g" y="%g" font-family="%s" font-size="%d"%s text-anchor="%s" fill="%s">%s</text>' % (x, y, FONT, size, ' font-weight="700"' if bold else '', anchor, fill, t)


def label(x1, y1, x2, y2, t, anchor, color='#6B747C'):
    return '<path d="M%g %gL%g %g" stroke="%s" stroke-width="1.5"/><circle cx="%g" cy="%g" r="3.5" fill="%s"/>' % (x1, y1, x2, y2, color, x1, y1, color) + text(x2 + (6 if anchor == 'start' else -6), y2 + 5, t, anchor, 15, True)


def svg(w, h, alt, body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>%s</svg>'
            % (w, h, alt, alt, w, h, body))


def bolt_rifle(ox, oy):
    """A bolt-action .22 rifle, muzzle to the right. Returns the drawing and the points used for labels."""
    t = 'translate(%g %g)' % (ox, oy)
    s = ['<g transform="%s">' % t]
    # stock: butt, comb, wrist, forend
    s.append('<path d="M0 22L6 4Q80 0 190 10L238 14L238 34L410 34L410 44Q340 50 276 48Q258 70 236 68Q214 60 190 60L70 84Q24 92 4 86Z" fill="%s" stroke="%s" stroke-width="2"/>' % (WOOD, INK))
    s.append('<path d="M0 22L6 4L14 4L8 88L4 86Z" fill="%s"/>' % DARK)  # butt plate
    # action: receiver, bolt and handle, trigger and guard
    s.append('<rect x="232" y="14" width="128" height="22" rx="4" fill="%s" stroke="%s" stroke-width="2"/>' % (STEEL, INK))
    s.append('<path d="M262 22h40" stroke="#9AA5AE" stroke-width="5" stroke-linecap="round"/><path d="M262 24l-6 22" stroke="%s" stroke-width="5" stroke-linecap="round"/><circle cx="255" cy="49" r="6" fill="%s"/>' % (STEEL, DARK))
    s.append('<path d="M276 48q0 18 22 18h18q8-2 6-14" fill="none" stroke="%s" stroke-width="3.5"/><path d="M294 48q4 8 -2 14" stroke="%s" stroke-width="4" fill="none" stroke-linecap="round"/>' % (DARK, DARK))
    # barrel and sights
    s.append('<path d="M360 17h330v12H360z" fill="%s" stroke="%s" stroke-width="2"/>' % (DARK, INK))
    s.append('<path d="M400 17l4-8h10l4 8z" fill="%s"/><path d="M676 17l2-9h6l2 9z" fill="%s"/>' % (DARK, DARK))
    s.append('</g>')
    pts = {'stock': (ox + 110, oy + 40), 'action': (ox + 300, oy + 25), 'barrel': (ox + 560, oy + 23), 'trigger': (ox + 293, oy + 58), 'bolt': (ox + 255, oy + 49), 'muzzle': (ox + 690, oy + 23)}
    return ''.join(s), pts


def air_rifle(ox, oy):
    """A break-barrel air rifle: the barrel hinges down to cock the spring and load a pellet."""
    s = ['<g transform="translate(%g %g)">' % (ox, oy)]
    s.append('<path d="M0 20L5 4Q70 0 160 8L200 12L200 32L330 32L330 40Q280 46 236 44Q222 62 204 60Q186 54 164 54L60 74Q20 82 3 76Z" fill="#3E4A52" stroke="%s" stroke-width="2"/>' % INK)
    s.append('<rect x="196" y="12" width="104" height="20" rx="6" fill="%s" stroke="%s" stroke-width="2"/>' % (STEEL, INK))
    s.append('<path d="M240 44q0 14 18 14h12q6-2 5-12" fill="none" stroke="%s" stroke-width="3"/><path d="M254 44q3 7 -2 11" stroke="%s" stroke-width="3.5" fill="none"/>' % (DARK, DARK))
    s.append('<circle cx="300" cy="22" r="5" fill="#9AA5AE" stroke="%s"/>' % INK)  # hinge pin
    s.append('<path d="M300 16h250v12H300z" fill="%s" stroke="%s" stroke-width="2"/><path d="M536 16l2-8h6l2 8z" fill="%s"/>' % (DARK, INK, DARK))
    s.append('</g>')
    pts = {'stock': (ox + 90, oy + 36), 'action': (ox + 230, oy + 22), 'barrel': (ox + 440, oy + 22), 'hinge': (ox + 300, oy + 22)}
    return ''.join(s), pts


def parts():
    s = [text(400, 28, 'Three main parts', 'middle', 20, True)]
    r, p = bolt_rifle(40, 84)
    s.append(r)
    s.append(text(40, 70, 'Bolt-action .22 rimfire rifle', 'start', 15, True, '#4A535C'))
    s.append(label(*p['stock'], 120, 220, 'Stock: holds it together; you hold it', 'start', '#B4831A'))
    s.append(label(*p['action'], 360, 56, 'Action: loads, fires and unloads', 'start', '#2B6FA8'))
    s.append(label(*p['barrel'], 650, 62, 'Barrel', 'start', '#A3332E'))
    s.append(label(*p['trigger'], 380, 176, 'Trigger and trigger guard', 'start'))
    r, p = air_rifle(120, 262)
    s.append(r)
    s.append(text(120, 250, 'Break-barrel air rifle', 'start', 15, True, '#4A535C'))
    s.append(label(*p['stock'], 150, 380, 'Stock', 'start', '#B4831A'))
    s.append(label(*p['action'], 330, 380, 'Action', 'start', '#2B6FA8'))
    s.append(label(*p['barrel'], 560, 380, 'Barrel', 'start', '#A3332E'))
    s.append(label(*p['hinge'], 430, 246, 'Hinge: the barrel tips down to cock it', 'start'))
    s.append(text(400, 418, 'The action holds the bolt, trigger and safety. An air rifle\u2019s action holds its spring or air.', 'middle', 15))
    return svg(800, 432, 'A bolt-action .22 rifle and a break-barrel air rifle with their three main parts labeled: stock, action and barrel, plus the trigger, bolt handle and the air rifle\u2019s hinge', ''.join(s))


def cartridge(ox, oy, rim):
    """A cartridge cut in half, bullet up. rim=True puts the primer in the hollow rim."""
    s = ['<g transform="translate(%g %g)">' % (ox, oy)]
    w = 60 if not rim else 46
    h = 150 if not rim else 90
    hw = w / 2
    # case
    if rim:
        s.append('<path d="M-%g 0V%gH-%gV%gH%gV%gH%gV0" fill="#E0B451" stroke="%s" stroke-width="3"/>' % (hw, h, hw + 6, h + 12, hw + 6, h, hw, INK))
        s.append('<path d="M-%g %gH%g" stroke="%s" stroke-width="3"/>' % (hw, h, hw, INK))
        s.append('<rect x="-%g" y="%g" width="%g" height="8" fill="#C8453A"/><rect x="%g" y="%g" width="%g" height="8" fill="#C8453A"/>' % (hw + 5, h + 2, 9, hw - 4, h + 2, 9))
    else:
        s.append('<path d="M-%g -20L-%g 0V%gH-%gV%gH%gV%gH%gV0L%g -20Z" fill="#E0B451" stroke="%s" stroke-width="3"/>' % (hw - 12, hw, h - 10, hw - 4, h + 6, hw - 4, h - 10, hw, hw - 12, INK))
        s.append('<rect x="-9" y="%g" width="18" height="12" fill="#C8453A" stroke="%s" stroke-width="2"/>' % (h - 6, INK))
    # powder
    top = 6 if rim else -14
    bot = h - 3 if rim else h - 12
    dots = []
    import random
    rnd = random.Random(7 if rim else 9)
    for _ in range(60 if not rim else 34):
        x = rnd.uniform(-hw + 6, hw - 6)
        y = rnd.uniform(top + 6, bot - 4)
        dots.append('<circle cx="%.1f" cy="%.1f" r="2.2"/>' % (x, y))
    s.append('<g fill="#4A535C">' + ''.join(dots) + '</g>')
    # bullet
    bw = hw - 1 if rim else hw - 13
    s.append('<path d="M-%g %gV-%gQ-%g -%g 0 -%gQ%g -%g %g -%gV%gZ" fill="#B9763F" stroke="%s" stroke-width="3"/>' % (bw, top + 4, 26 if rim else 50, bw, 60 if rim else 110, 70 if rim else 128, bw, 60 if rim else 110, bw, 26 if rim else 50, top + 4, INK))
    s.append('</g>')
    return ''.join(s)


def cartridges():
    s = [text(400, 28, 'Inside two kinds of cartridge', 'middle', 20, True)]
    s.append(cartridge(220, 150, True))
    s.append(cartridge(560, 170, False))
    s.append(text(220, 300, 'Rimfire (.22)', 'middle', 17, True))
    s.append(text(220, 322, 'Primer packed inside the hollow rim.', 'middle', 15))
    s.append(text(220, 342, 'The firing pin crushes the rim.', 'middle', 15))
    s.append(text(560, 360, 'Centerfire', 'middle', 17, True))
    s.append(text(560, 382, 'A separate primer in the middle', 'middle', 15))
    s.append(text(560, 402, 'of the base. Stronger case.', 'middle', 15))
    s.append(label(220, 110, 100, 90, 'Bullet', 'end'))
    s.append(label(230, 200, 100, 200, 'Powder', 'end'))
    s.append(label(206, 246, 100, 270, 'Case', 'end'))
    s.append(label(248, 246, 330, 270, 'Primer (in the rim)', 'start'))
    s.append(label(560, 80, 680, 70, 'Bullet', 'start'))
    s.append(label(575, 230, 680, 220, 'Powder', 'start'))
    s.append(label(588, 290, 680, 280, 'Case', 'start'))
    s.append(label(560, 320, 680, 330, 'Primer', 'start'))
    return svg(800, 420, 'Two cartridges cut in half. A .22 rimfire with its primer in the rim, and a centerfire with a separate primer in the middle of its base. Each has a case, primer, powder and bullet.', ''.join(s))


def main():
    fig = os.path.join(ROOT, 'assets', 'fig')
    for name, f in [('rifle-parts', parts), ('rifle-cartridge', cartridges)]:
        open(os.path.join(fig, name + '.svg'), 'w', encoding='utf-8').write(f())


if __name__ == '__main__':
    main()
