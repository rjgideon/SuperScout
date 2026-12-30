#!/usr/bin/env python3
"""Draw the Space Exploration figure: a model rocket cut open with its parts labeled. The parts are the nine the
requirements name. assets/play/space-exploration.js draws the same rocket, small and in grays, for Inside a model rocket.

Run from the repository folder:  python3 tools/figures/space.py
Writes assets/fig/space-rocket.svg.
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#1B1F1D'


def text(x, y, t, anchor='start', size=15, bold=False, fill=INK):
    return '<text x="%g" y="%g" font-family="%s" font-size="%d"%s text-anchor="%s" fill="%s">%s</text>' % (
        x, y, FONT, size, ' font-weight="700"' if bold else '', anchor, fill, t)


def label(x1, y1, x2, y2, t, anchor):
    return ('<path d="M%g %gL%g %g" stroke="#6B747C" stroke-width="1.5"/><circle cx="%g" cy="%g" r="3.5" fill="#6B747C"/>' % (x1, y1, x2, y2, x1, y1)
            + text(x2 + (6 if anchor == 'start' else -6), y2 + 5, t, anchor, 15, True))


def svg(w, h, alt, body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>%s</svg>'
            % (w, h, alt, alt, w, h, body))


def rocket():
    """The same shapes as rocket() in assets/play/space-exploration.js, in its 220-wide units, in color."""
    s = []
    s.append('<path d="M44 14L74 14L80 2L52 2Z" fill="#C8453A" stroke="#7A2A22" stroke-width=".8"/><path d="M44 46L74 46L80 58L52 58Z" fill="#C8453A" stroke="#7A2A22" stroke-width=".8"/>')
    s.append('<rect x="40" y="14" width="132" height="32" rx="2" fill="#EEF1F4" stroke="#6B747C" stroke-width="1"/>')  # body tube
    s.append('<rect x="44" y="18" width="124" height="24" fill="#FBF8F1" stroke="#C9B08A" stroke-width=".6"/>')  # inside, cut open
    s.append('<path d="M40 14H172M40 46H172" stroke="#C9B08A" stroke-width="2"/>')  # cardboard wall
    s.append('<rect x="44" y="19" width="38" height="22" fill="#E8D5B5" stroke="#9A7A4E" stroke-width=".8"/><path d="M50 18v24M76 18v24" stroke="#9A7A4E" stroke-width="2.5"/>')  # engine mount and centering rings
    s.append('<rect x="36" y="22" width="34" height="16" rx="2" fill="#5E6E7E" stroke="#2B3238" stroke-width=".8"/><path d="M36 25L32 27V33L36 35Z" fill="#3A4550"/>'
             '<path d="M40 22v16M66 22v16" stroke="#8A97A3" stroke-width=".8"/>')  # rocket engine and nozzle
    s.append('<path d="M33 30H20M20 30l-4 -5M20 30l-4 5" fill="none" stroke="#B7791F" stroke-width="1.6"/>')  # igniter and its leads
    s.append('<path d="M100 21Q112 18 128 22Q132 30 128 38Q112 42 100 39Z" fill="#F07D24" stroke="#A3501A" stroke-width=".8"/><path d="M104 25Q116 23 126 26M104 35Q116 37 126 34" stroke="#A3501A" stroke-width=".6" fill="none"/>'
             '<path d="M84 30Q92 25 100 30" fill="none" stroke="#6B747C" stroke-width="1.2"/>')  # parachute and shock cord
    s.append('<rect x="138" y="18" width="30" height="24" fill="#D7ECF7" fill-opacity=".8" stroke="#6B9CB8" stroke-width=".8"/><rect x="148" y="24" width="10" height="12" rx="2" fill="#2B3238"/><circle cx="153" cy="28" r="1.4" fill="#5BC06A"/>')  # payload bay with altimeter
    s.append('<path d="M172 14Q206 18 214 30Q206 42 172 46Z" fill="#C8453A" stroke="#7A2A22" stroke-width=".8"/>')  # nose cone
    s.append('<rect x="96" y="9" width="20" height="5" rx="1.5" fill="#9AA5AE" stroke="#56616B" stroke-width=".6"/>')  # launch lug
    return ''.join(s)


def figure():
    k, ox, oy = 4.0, 40, 120  # scale and where the rocket's (0, 0) lands
    at = lambda x, y: (ox + x * k, oy + y * k)
    s = [text(500, 32, 'Inside a model rocket', 'middle', 20, True),
         '<g transform="translate(%g %g) scale(%g)">%s</g>' % (ox, oy, k, rocket())]
    above = [((96, 18), 'Engine mount', 150, 'end'), ((106, 11), 'Launch lug', 330, 'start'), ((116, 21), 'Recovery system', 470, 'start'),
             ((153, 19), 'Payload', 640, 'start'), ((196, 22), 'Nose cone', 860, 'start')]
    below = [((22, 30), 'Igniter', 60, 'start'), ((50, 35), 'Rocket engine', 150, 'start'), ((62, 52), 'Fins', 300, 'start'),
             ((150, 45), 'Body tube', 620, 'start')]
    # the mount's label point sits on the mount itself
    above[0] = ((62, 20), 'Engine mount', 150, 'end')
    for (x, y), t, tx, anchor in above:
        px, py = at(x, y)
        s.append(label(px, py, tx, 84, t, anchor))
    for (x, y), t, tx, anchor in below:
        px, py = at(x, y)
        s.append(label(px, py, tx, 400, t, anchor))
    s.append(text(500, 446, 'The parachute is folded inside, tied to the rocket by a shock cord. The launch lug slides over the launch rod.', 'middle', 15))
    return svg(1000, 466, 'A model rocket shown cut open, with its parts labeled: nose cone, payload bay, recovery system with parachute and shock cord, body tube, launch lug, fins, engine mount, rocket engine and igniter', ''.join(s))


if __name__ == '__main__':
    with open(os.path.join(ROOT, 'assets', 'fig', 'space-rocket.svg'), 'w', encoding='utf-8') as f:
        f.write(figure())
