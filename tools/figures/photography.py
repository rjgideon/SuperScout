#!/usr/bin/env python3
"""Draw the Photography figure: the three exposure scales (aperture, shutter speed and ISO), each step doubling or
halving the light, and the side effect of each. Facts follow the Photography pamphlet.

Run from the repository folder:  python3 tools/figures/photography.py
Writes assets/fig/photo-exposure.svg.
"""
import os
import random

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FONT = "'Source Sans 3', Arial, sans-serif"
INK = '#1B1F1D'


def text(x, y, t, anchor='start', size=15, bold=False, fill=INK):
    return '<text x="%g" y="%g" font-family="%s" font-size="%d"%s text-anchor="%s" fill="%s">%s</text>' % (x, y, FONT, size, ' font-weight="700"' if bold else '', anchor, fill, t)


def svg(w, h, alt, body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title><rect width="%d" height="%d" fill="#FFFFFF"/>%s</svg>'
            % (w, h, alt, alt, w, h, body))


def exposure():
    s = [text(400, 28, 'Three ways to control the light', 'middle', 20, True)]
    xs = [130 + i * 90 for i in range(7)]
    # aperture: the opening shrinks as the f-number grows
    y = 92
    s.append(text(20, y - 34, 'Aperture', 'start', 17, True))
    for x, f, r in zip(xs, ['f/2', 'f/2.8', 'f/4', 'f/5.6', 'f/8', 'f/11', 'f/16'], [26, 21, 17, 13, 10, 7.5, 5.5]):
        s.append('<circle cx="%g" cy="%g" r="30" fill="#33404A"/><circle cx="%g" cy="%g" r="%g" fill="#F2E7B8"/>' % (x, y, x, y, r))
        s.append(text(x, y + 50, f, 'middle', 15, True))
    s.append(text(130, y + 72, 'More light, blurry background', 'middle', 14, False, '#2B6FA8'))
    s.append(text(670, y + 72, 'Less light, all sharp', 'middle', 14, False, '#A3332E'))
    # shutter: longer time, longer blur streak
    y = 250
    s.append(text(20, y - 34, 'Shutter speed (seconds)', 'start', 17, True))
    for k, (x, t) in enumerate(zip(xs, ['1/1000', '1/500', '1/250', '1/125', '1/60', '1/30', '1/15'])):
        streak = 2 + k * 6
        s.append('<rect x="%g" y="%g" width="%g" height="16" rx="8" fill="#9AA5AE" opacity=".6"/>' % (x - 8 - streak, y - 8, streak + 8))
        s.append('<circle cx="%g" cy="%g" r="9" fill="#FFFFFF" stroke="%s" stroke-width="2"/>' % (x, y, INK))
        s.append(text(x, y + 38, t, 'middle', 15, True))
    s.append(text(130, y + 60, 'Less light, freezes motion', 'middle', 14, False, '#A3332E'))
    s.append(text(670, y + 60, 'More light, blurs motion', 'middle', 14, False, '#2B6FA8'))
    # ISO: grain grows
    y = 386
    s.append(text(20, y - 40, 'ISO', 'start', 17, True))
    rnd = random.Random(4)
    for k, (x, iso) in enumerate(zip(xs[:6], ['100', '200', '400', '800', '1600', '3200'])):
        s.append('<rect x="%g" y="%g" width="56" height="40" rx="4" fill="#7FAE5A"/>' % (x - 28, y - 22))
        dots = []
        for _ in range(int(3 + k * k * 4)):
            dots.append('<circle cx="%.1f" cy="%.1f" r="1.1"/>' % (rnd.uniform(x - 26, x + 26), rnd.uniform(y - 20, y + 16)))
        s.append('<g fill="#FFFFFF" opacity=".8">' + ''.join(dots) + '</g>')
        s.append(text(x, y + 40, iso, 'middle', 15, True))
    s.append(text(130, y + 62, 'Less light, clean', 'middle', 14, False, '#A3332E'))
    s.append(text(580, y + 62, 'More light, grainy', 'middle', 14, False, '#2B6FA8'))
    s.append(text(400, 486, 'Each step left or right lets in half or twice as much light.', 'middle', 15))
    return svg(800, 500, 'Three scales. Aperture from f/2, a wide opening that lets in more light and blurs the background, to f/16, a small opening with everything sharp. Shutter speed from 1/1000 second, which freezes motion, to 1/15 second, which blurs it. ISO from 100, clean, to 3200, grainy. Each step lets in half or twice as much light.', ''.join(s))


def main():
    with open(os.path.join(ROOT, 'assets', 'fig', 'photo-exposure.svg'), 'w') as f:
        f.write(exposure() + '\n')
    print('wrote photo-exposure.svg')


if __name__ == '__main__':
    main()
