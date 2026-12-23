#!/usr/bin/env python3
"""Draw the Wilderness Survival guide figures. Run: python3 tools/figures/survival.py assets/fig"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; BROWN = '#7A4A1E'; LEAF = '#9C7A3C'; GREEN2 = '#3E7D4F'; BLUE = '#2E6DA4'; FIRE = '#F2A93B'; RED = '#C0392B'

# 1. Seven priorities
p = [t(400, 24, 'Seven priorities when you\u2019re lost or stranded', 17, weight=700)]
items = [('STOP', 'Stay put, Think, Observe, Plan. Sit down and calm down.'), ('First aid', 'Treat injuries first, even small ones.'), ('Shelter', 'Get out of wind, rain, sun or cold. Losing body heat kills fastest.'), ('Fire', 'Warmth, light, boiling water, signaling, and a big morale boost.'), ('Signal', 'Help searchers find you: whistle, mirror, bright colors, ground signals.'), ('Water', 'You can last only about three days without it. Treat it first.'), ('Food', 'Least urgent. People last weeks without food.')]
for i, (a, b) in enumerate(items):
    y = 44 + i * 50
    w = 760 - i * 40
    p.append('<rect x="%d" y="%d" width="%d" height="42" rx="8" fill="%s" stroke="%s"/>' % (20, y, w, ['#1F4D3A', '#2B5E48', '#3A6F56', '#4E8166', '#6A9478', '#88A98E', '#A8BFA9'][i], DARK))
    p.append('<circle cx="42" cy="%d" r="14" fill="#FFFFFF"/>' % (y + 21) + t(42, y + 27, str(i + 1), 14, weight=700))
    p.append(t(66, y + 27, a, 15, anchor='start', weight=700, fill='#FFFFFF' if i < 5 else INK) + t(176, y + 27, b, 12, anchor='start', fill='#FFFFFF' if i < 5 else INK))
p.append(t(400, 412, 'Most urgent at the top. Hug a tree: stay in one place so searchers can find you.', 13, weight=700))
write(P('survival-priorities.svg'), svg(800, 424, ''.join(p), 'The seven survival priorities in order: STOP, first aid, shelter, fire, signal, water, food'))

# 2. Shelters
p = [t(400, 24, 'Survival shelters you can build', 17, weight=700)]
def ground(x0, x1, y): return '<path d="M%d %d H%d" stroke="%s" stroke-width="3"/>' % (x0, y, x1, BROWN)
p.append(panel(6, 40, 386, 220) + t(199, 64, 'Debris hut', 15, weight=700))
p.append(ground(30, 370, 200) + '<path d="M60 200 L120 110 L340 200" fill="none" stroke="%s" stroke-width="5"/><path d="M120 110 L100 200 M120 110 L150 200" stroke="%s" stroke-width="4"/>' % (BROWN, BROWN))
for i in range(14):
    x = 130 + i * 15
    p.append('<path d="M%d %d L%d 200" stroke="%s" stroke-width="2"/>' % (x, 110 + (x - 120) * 90 / 220, x - 6, BROWN))
p.append('<path d="M48 200 Q 110 80 360 200 Z" fill="%s" opacity="0.55"/>' % LEAF + t(380, 126, 'leaf pile, an arm deep', 11, anchor='end'))
p.append(t(199, 236, 'Ridgepole on a stump, ribs, then pile on leaves.', 11) + t(199, 250, 'Crawl in feet first. Leaves under you too.', 11))
p.append(panel(408, 40, 386, 220) + t(601, 64, 'Lean-to', 15, weight=700))
p.append(ground(430, 770, 200) + '<path d="M450 200 V112 M752 200 V112" stroke="%s" stroke-width="6"/><path d="M440 116 H762" stroke="%s" stroke-width="8"/>' % (BROWN, BROWN))
for i in range(10):
    x = 460 + i * 28
    p.append('<path d="M%d 116 L%d 200" stroke="%s" stroke-width="4"/>' % (x, x + 40, '#8E6A3A'))
p.append('<path d="M456 116 L752 116 L770 200 L496 200 Z" fill="%s" opacity="0.35"/>' % GREEN2 + t(601, 98, 'ridgepole on two forked sticks, poles and boughs behind', 11))
p.append(t(601, 236, 'Covered side faces the wind.', 11) + t(601, 250, 'Keep it small: less space to heat.', 11))
p.append(panel(6, 270, 386, 220) + t(199, 294, 'Tarp or poncho tent', 15, weight=700))
p.append(ground(30, 370, 440) + '<path d="M50 440 V330 M350 440 V330" stroke="%s" stroke-width="8"/>' % BROWN)
p.append('<path d="M50 350 H350" stroke="#111" stroke-width="2"/><path d="M80 440 L200 350 L320 440 Z" fill="#2E6DA4" opacity="0.8"/>')
p.append(t(199, 466, 'Line between two trees, tarp over it,', 11) + t(199, 480, 'edges held down with rocks or logs.', 11))
p.append(panel(408, 270, 386, 220) + t(601, 294, 'Tree-well shelter in snow', 15, weight=700))
p.append('<path d="M430 360 H770 V450 H430 Z" fill="#EAF2FA"/>')
p.append('<path d="M530 360 Q 601 450 672 360 Z" fill="#FFFFFF" stroke="#9FB7CC" stroke-width="2"/>')
p.append('<path d="M601 300 V450" stroke="%s" stroke-width="10"/>' % BROWN)
for i, w in enumerate((70, 110)):
    p.append('<path d="M601 %d L%d %d L%d %d Z" fill="%s"/>' % (306 + i * 22, 601 - w, 338 + i * 22, 601 + w, 338 + i * 22, GREEN2))
p.append('<path d="M640 400 L690 410" stroke="#B4531A" stroke-width="1.5"/>' + t(694, 414, 'pit', 11, anchor='start', weight=700))
p.append(t(601, 466, 'Snow is shallow under evergreen branches.', 11) + t(601, 480, 'Dig down and line the floor with boughs.', 11))
write(P('survival-shelters.svg'), svg(800, 498, ''.join(p), 'Four survival shelters: a debris hut, a lean-to against a log, a tarp tent and a tree-well shelter in snow'))

# 3. Ground-to-air signals
p = [t(400, 24, 'Ground-to-air signals', 17, weight=700)]
sig = [('V', 'Need help'), ('X', 'Need medical help'), ('N', 'No'), ('Y', 'Yes'), ('\u2192', 'Going this way')]
for i, (s, m) in enumerate(sig):
    x = 20 + i * 154
    p.append('<rect x="%d" y="44" width="142" height="170" rx="10" fill="#C9B48A"/>' % x)
    p.append(t(x + 71, 150, s, 96, weight=700, fill='#FFFFFF'))
    p.append(t(x + 71, 240, m, 14, weight=700))
p.append(t(400, 272, 'Make each one at least 10 feet tall with logs, rocks, clothing or trenches, in a big open area.', 13, weight=700))
p.append(t(400, 292, 'Contrast matters: dark branches on snow, bright clothing on brown ground. Three of anything means distress.', 12))
write(P('ground-air-signals.svg'), svg(800, 304, ''.join(p), 'Five ground-to-air signals: V need help, X need medical help, N no, Y yes, and an arrow for going this way'))

# 4. Signal mirror
p = [t(400, 24, 'Aiming a signal mirror', 17, weight=700)]
p.append('<circle cx="700" cy="90" r="30" fill="#F7D774"/>' + t(700, 140, 'sun', 12))
p.append('<path d="M560 70 h40 l10 -6 l-10 -6 h-40 z" fill="#6B7075"/><path d="M590 76 l-8 8 h26 z" fill="#6B7075"/>' + t(580, 50, 'aircraft', 12))
p.append('<rect x="140" y="150" width="70" height="50" rx="6" fill="#C9D6E3" stroke="%s" stroke-width="2"/>' % DARK + t(175, 222, 'mirror at your eye', 12))
p.append('<path d="M250 190 l20 -60 l10 4 l-14 56 M290 190 l26 -56 l10 4 l-20 54" fill="#E3B98E" stroke="%s"/>' % DARK + t(300, 216, 'V of your fingers', 12))
p.append('<path d="M685 108 L210 170" stroke="#F2C14E" stroke-width="2" stroke-dasharray="6 4"/><path d="M210 170 L580 70" stroke="#F2C14E" stroke-width="3"/>')
p.append(t(400, 260, '1. Hold the mirror near your eye. Stretch your other arm out and make a V with two fingers.', 12, weight=700))
p.append(t(400, 280, '2. Put the aircraft or boat in the V. 3. Tilt the mirror until the spot of sunlight lands in the V.', 12, weight=700))
p.append(t(400, 300, 'A flash can be seen for miles. Sweep the horizon even when you don\u2019t see anyone.', 12))
write(P('signal-mirror.svg'), svg(800, 312, ''.join(p), 'Aiming a signal mirror: reflect sunlight through the V of your fingers onto an aircraft'))

# 5. Fire methods
p = [t(400, 24, 'Fire without matches', 17, weight=700)]
p.append(panel(6, 40, 788, 196) + t(400, 64, 'Build the fire lay first: tinder, kindling, fuel', 14, weight=700))
p.append('<ellipse cx="160" cy="190" rx="34" ry="12" fill="#D9C08A"/>' + t(160, 214, 'Tinder: dry grass, bark shavings,', 11) + t(160, 226, 'cotton balls with petroleum jelly', 11))
for i in range(7):
    a = math.radians(-90 + (i - 3) * 14)
    p.append('<path d="M%.0f 190 L%.0f %.0f" stroke="%s" stroke-width="3"/>' % (400 + (i - 3) * 12, 400 + 70 * math.cos(a) * 0.2, 190 - 70, '#A87C4F'))
p.append(t(400, 214, 'Kindling: pencil-thick sticks', 11) + t(400, 226, 'in a teepee over the tinder', 11))
for i in range(5):
    p.append('<rect x="%d" y="%d" width="120" height="14" rx="7" fill="%s"/>' % (580, 120 + i * 16, BROWN))
p.append(t(640, 214, 'Fuel: wrist-thick wood,', 11) + t(640, 226, 'added once the kindling catches', 11))
methods = [('Ferro rod', 'Scrape hard with the back of a knife; sparks land in tinder.'), ('Flint and steel', 'Strike steel on flint to throw sparks onto char cloth.'), ('Magnifying lens', 'Focus sunlight to a tiny bright dot on dark tinder.'), ('Battery and steel wool', 'Touch both terminals of a 9-volt to fine steel wool.'), ('Bow drill', 'Spin a spindle on a fireboard until a coal forms.')]
for i, (a, b) in enumerate(methods):
    y = 262 + i * 34
    p.append('<circle cx="34" cy="%d" r="12" fill="%s"/>' % (y - 5, FIRE) + t(34, y, str(i + 1), 12, weight=700))
    p.append(t(56, y, a, 14, anchor='start', weight=700) + t(250, y, b, 12, anchor='start'))
p.append(t(400, 440, 'Practice only where fires are allowed, with an adult and water ready. Put it dead out: cold to the touch.', 12, weight=700))
write(P('fire-methods.svg'), svg(800, 452, ''.join(p), 'A fire lay of tinder, kindling and fuel, and five ways to light a fire without matches'))

# 6. Water treatment
p = [t(400, 24, 'Three ways to make water safe to drink', 17, weight=700)]
cards = [('Boil', 'Bring to a rolling boil for 1 minute', '(3 minutes above 6,500 feet).', 'Kills germs. Uses fuel.'), ('Filter', 'Pump or squeeze through a filter', 'made for backpacking.', 'Most don\u2019t remove viruses.'), ('Chemical', 'Chlorine dioxide or iodine tablets.', 'Follow the wait time on the label.', 'Takes 30 minutes to 4 hours.')]
for i, (a, b, c, d) in enumerate(cards):
    x = 20 + i * 262
    p.append(panel(x, 40, 248, 250) + t(x + 124, 66, a, 16, weight=700))
    if i == 0:
        p.append('<path d="M%d 150 h100 l-10 60 h-80 z" fill="#6B7075"/><path d="M%d 152 h96" stroke="%s" stroke-width="4"/>' % (x + 74, x + 76, BLUE))
        for j in range(3): p.append('<path d="M%d 140 q6 -12 0 -24 q-6 -12 0 -24" stroke="#9AA0A6" stroke-width="2" fill="none"/>' % (x + 100 + j * 24))
        p.append('<path d="M%d 210 l10 -18 l10 18 l10 -14 l10 14 z" fill="%s"/>' % (x + 99, FIRE))
    if i == 1:
        p.append('<rect x="%d" y="90" width="40" height="70" rx="8" fill="#CFE3F2" stroke="%s"/><rect x="%d" y="160" width="24" height="44" fill="#2B2F33"/><rect x="%d" y="204" width="56" height="16" rx="4" fill="#FFFFFF" stroke="%s"/>' % (x + 104, DARK, x + 112, x + 96, DARK))
        p.append(t(x + 170, 130, 'dirty', 11, anchor='start') + t(x + 170, 214, 'clean', 11, anchor='start'))
    if i == 2:
        p.append('<rect x="%d" y="92" width="56" height="110" rx="12" fill="#CFE3F2" stroke="%s"/><circle cx="%d" cy="80" r="10" fill="#FFFFFF" stroke="%s"/><path d="M%d 100 v16" stroke="#B4531A" stroke-width="2"/>' % (x + 96, DARK, x + 124, DARK, x + 124))
    p += [t(x + 124, 238, b, 11), t(x + 124, 254, c, 11), t(x + 124, 276, d, 11, weight=700)]
p.append(t(400, 312, 'Snow and ice need treating too. Start with the clearest water you can find, and strain out dirt through a cloth first.', 12, weight=700))
write(P('water-treatment.svg'), svg(800, 326, ''.join(p), 'Boiling, filtering and chemical treatment to make outdoor water safe to drink'))

# 7. Clothing layers
p = [t(400, 24, 'Dress in layers', 17, weight=700)]
layers = [('Base layer', 'Wool or synthetic, pulls sweat off your skin. No cotton.', '#E3ECF7'), ('Insulating layer', 'Fleece, wool sweater or puffy jacket traps warm air.', '#F7E3C7'), ('Shell', 'Wind and rain jacket and pants keep the other layers dry.', '#D6E7DA')]
for i, (a, b, c) in enumerate(layers):
    y = 50 + i * 70
    p.append('<rect x="%d" y="%d" width="%d" height="60" rx="10" fill="%s" stroke="%s"/>' % (20 + i * 20, y, 420 - i * 40, c, DARK))
    p.append(t(40 + i * 20, y + 26, a, 15, anchor='start', weight=700) + t(40 + i * 20, y + 46, b, 11, anchor='start'))
rules = [('Cold', 'All three layers, hat and gloves. Take a layer off before you sweat.'), ('Wet', 'Shell on early. Keep a dry set of clothes in a bag for camp.'), ('Hot', 'Light, loose, light-colored, a wide-brim hat, sunscreen, extra water.')]
for i, (a, b) in enumerate(rules):
    y = 70 + i * 66
    p.append(t(480, y, a, 15, anchor='start', weight=700, fill=[BLUE, '#2E7D4F', RUST][i]))
    words = b.split(' '); half = len(words) // 2
    p.append(t(480, y + 18, ' '.join(words[:half]), 12, anchor='start') + t(480, y + 34, ' '.join(words[half:]), 12, anchor='start'))
p.append(t(400, 272, 'Cotton kills: wet cotton stops keeping you warm and takes forever to dry.', 13, weight=700))
write(P('clothing-layers.svg'), svg(800, 286, ''.join(p), 'Base, insulating and shell clothing layers, with what to wear in cold, wet and hot weather'))
print('survival figures written')
