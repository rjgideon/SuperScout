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


# A single-shot bolt-action .22 youth rifle, drawn from the right side, muzzle to the right, at 18 units to the inch
# (about 39 inches long). The bore runs along y = 0. assets/play/rifle-shooting.js draws the same outline.
BOLT_STOCK = ('M8 12L200 9Q218 7 230 5V4H356V5L560 7Q574 10 570 18Q565 25 550 25L322 34L264 38Q250 42 246 56'
              'Q241 74 242 84L216 88Q210 72 196 60L10 90Z')
BOLT_BARREL = 'M354 -7L700 -5V5L354 7Z'


def bolt_rifle(ox, oy):
    """Returns the drawing and the points used for labels."""
    s = ['<g transform="translate(%g %g)">' % (ox, oy)]
    s.append('<path d="%s" fill="%s" stroke="%s" stroke-width="2" stroke-linejoin="round"/>' % (BOLT_STOCK, WOOD, INK))
    s.append('<path d="M30 30Q120 26 190 30" fill="none" stroke="#B97E52" stroke-width="2" opacity=".7"/><path d="M380 16Q460 14 540 16" fill="none" stroke="#B97E52" stroke-width="2" opacity=".7"/>')  # grain
    s.append('<path d="M2 11L10 11L12 90L3 90Z" fill="%s"/>' % DARK)  # butt plate
    s.append('<path d="M242 84L216 88" fill="none" stroke="%s" stroke-width="4" opacity=".5"/>' % DARK)  # grip cap
    s.append('<rect x="216" y="-8" width="14" height="13" rx="4" fill="%s" stroke="%s" stroke-width="1.5"/>' % (DARK, INK))  # cocking piece
    s.append('<path d="M219 -6v9M223 -6v9M227 -6v9" stroke="#6B747C" stroke-width="1"/>')
    s.append('<rect x="228" y="-11" width="128" height="16" rx="7" fill="%s" stroke="%s" stroke-width="2"/>' % (STEEL, INK))  # receiver
    s.append('<path d="M236 -8H348" stroke="#9AA5AE" stroke-width="2"/><path d="M300 -9h36v7h-36z" fill="%s" rx="2"/>' % DARK)  # top and loading port
    s.append('<path d="M262 -2L272 22" stroke="%s" stroke-width="6" stroke-linecap="round"/><circle cx="273" cy="26" r="7" fill="%s" stroke="%s" stroke-width="1.5"/>' % (STEEL, STEEL, INK))  # bolt handle
    s.append('<path d="M264 38Q262 64 290 64Q316 64 320 34" fill="none" stroke="%s" stroke-width="4"/>' % DARK)  # trigger guard
    s.append('<path d="M286 38Q292 50 285 58" fill="none" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % DARK)  # trigger
    s.append('<path d="%s" fill="%s" stroke="%s" stroke-width="2"/>' % (BOLT_BARREL, DARK, INK))
    s.append('<path d="M410 -6h24v-4h-24zM413 -10v-7h18v7z" fill="%s"/><path d="M420 -17v-4h4v4z" fill="#FFFFFF"/>' % DARK)  # rear sight with its notch
    s.append('<path d="M664 -5L677 -12H690L693 -5Z" fill="%s"/><rect x="683" y="-20" width="4" height="9" fill="%s"/>' % (DARK, DARK))  # front sight on a ramp
    s.append('<circle cx="70" cy="84" r="3.5" fill="#9AA5AE" stroke="%s"/><circle cx="500" cy="27" r="3.5" fill="#9AA5AE" stroke="%s"/>' % (INK, INK))  # sling studs
    s.append('</g>')
    pts = {'stock': (ox + 110, oy + 45), 'comb': (ox + 120, oy + 11), 'grip': (ox + 230, oy + 70), 'forend': (ox + 450, oy + 20), 'action': (ox + 320, oy - 5),
           'bolt': (ox + 273, oy + 26), 'barrel': (ox + 560, oy + 0), 'trigger': (ox + 290, oy + 60), 'rear': (ox + 422, oy - 14), 'front': (ox + 685, oy - 18),
           'muzzle': (ox + 700, oy + 0), 'butt': (ox + 6, oy + 50)}
    return ''.join(s), pts


def air_rifle(ox, oy):
    """A break-barrel air rifle: the barrel hinges down to cock the spring and load a pellet."""
    s = ['<g transform="translate(%g %g)">' % (ox, oy)]
    s.append('<path d="M8 16L190 12Q206 10 214 8V10H470L452 26L300 34L250 38Q236 44 232 60Q228 84 229 96L204 100Q198 80 184 66L10 98Z" fill="%s" stroke="%s" stroke-width="2" stroke-linejoin="round"/>' % ('#7A5235', INK))
    s.append('<path d="M2 15L10 15L12 98L3 98Z" fill="%s"/>' % DARK)
    s.append('<rect x="214" y="-14" width="256" height="24" rx="10" fill="%s" stroke="%s" stroke-width="2"/><path d="M224 -10H460" stroke="#9AA5AE" stroke-width="2"/>' % (STEEL, INK))  # compression tube
    s.append('<path d="M248 36Q246 62 272 62Q296 62 300 32" fill="none" stroke="%s" stroke-width="4"/><path d="M268 36Q274 48 267 56" fill="none" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % (DARK, DARK))
    s.append('<rect x="470" y="-10" width="40" height="20" rx="4" fill="%s" stroke="%s" stroke-width="2"/><circle cx="486" cy="4" r="5" fill="#9AA5AE" stroke="%s"/>' % (DARK, INK, INK))  # breech block and hinge pin
    s.append('<path d="M478 -10v-8h20v8z" fill="%s"/><path d="M486 -18v-3h4v3z" fill="#FFFFFF"/>' % DARK)  # rear sight
    s.append('<path d="M510 -5H664V5H510Z" fill="%s" stroke="%s" stroke-width="2"/><rect x="664" y="-9" width="36" height="18" rx="4" fill="%s" stroke="%s" stroke-width="2"/><rect x="686" y="-18" width="4" height="9" fill="%s"/>' % (DARK, INK, '#3E4A52', INK, DARK))  # barrel, muzzle weight, front sight
    s.append('</g>')
    pts = {'stock': (ox + 100, oy + 50), 'action': (ox + 340, oy - 2), 'barrel': (ox + 590, oy), 'hinge': (ox + 486, oy + 4)}
    return ''.join(s), pts


def parts():
    """The labeled rifles: 3D renders from tools/figures/guns3d/rifle.py, with leader lines to each part."""
    import json
    G = os.path.join(ROOT, 'tools', 'figures', 'guns3d')
    P = json.load(open(os.path.join(G, 'rifle-points.json')))['rifle-side']
    A = json.load(open(os.path.join(G, 'airrifle-points.json')))['airrifle-side']
    W = 1000
    s = [text(500, 28, 'Parts of a rifle', 'middle', 20, True)]

    def place(Q, img, top):
        k = W / Q['size'][0]
        s.append('<image href="%s" x="0" y="%g" width="%g" height="%g"/>' % (img, top, W, Q['size'][1] * k))
        return lambda key: (Q[key][0] * k, top + Q[key][1] * k)
    at = place(P, 'rifle-side.webp', 110)
    s.append(text(20, 58, 'Single-shot bolt-action .22 rimfire rifle', 'start', 15, True, '#4A535C'))
    for key, t, tx, ty, anchor, col in (
            ('comb', 'Comb (cheek rest)', 130, 92, 'start', '#B4831A'), ('safety', 'Safety', 300, 82, 'start', '#6B747C'),
            ('action', 'Action (receiver and bolt)', 420, 92, 'start', '#2B6FA8'), ('rear', 'Rear sight', 640, 72, 'start', '#6B747C'),
            ('front', 'Front sight', 985, 72, 'end', '#6B747C'), ('barrel', 'Barrel', 860, 92, 'start', '#A3332E'),
            ('butt', 'Butt plate', 20, 334, 'start', '#6B747C'), ('stock', 'Stock', 150, 312, 'start', '#B4831A'),
            ('grip', 'Grip', 250, 334, 'start', '#B4831A'), ('trigger', 'Trigger and trigger guard', 420, 334, 'start', '#6B747C'),
            ('bolt', 'Bolt handle', 520, 300, 'start', '#6B747C'), ('forend', 'Forend', 700, 300, 'start', '#B4831A')):
        x, y = at(key)
        s.append(label(x, y, tx + (6 if anchor == 'end' else -6), ty, t, anchor, col))
    at = place(A, 'airrifle-side.webp', 420)
    s.append(text(20, 382, 'Break-barrel air rifle', 'start', 15, True, '#4A535C'))
    for key, t, tx, ty, anchor, col in (
            ('action', 'Action (spring and piston inside)', 300, 404, 'start', '#2B6FA8'), ('stock', 'Stock', 150, 640, 'start', '#B4831A'),
            ('hinge', 'Hinge: tips down to cock it', 700, 640, 'end', '#6B747C'), ('barrel', 'Barrel', 820, 640, 'start', '#A3332E')):
        x, y = at(key)
        s.append(label(x, y, tx + (6 if anchor == 'end' else -6), ty, t, anchor, col))
    s.append(text(500, 682, 'Every rifle has three main parts: the stock you hold, the action that loads and fires, and the barrel.', 'middle', 15))
    return svg(W, 698, 'A single-shot bolt-action .22 rifle with its parts labeled: stock, comb, grip, butt plate, forend, action, safety, bolt handle, trigger and guard, barrel, rear sight and front sight; and a break-barrel air rifle with its stock, action, barrel and the hinge where it tips down to cock', ''.join(s))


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
