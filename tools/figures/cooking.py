#!/usr/bin/env python3
"""Draw the Cooking guide figures. Run: python3 tools/figures/cooking.py assets/fig"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; RED = '#C0392B'

def wedge(cx, cy, r, a0, a1, col):
    x0, y0 = cx + r * math.cos(math.radians(a0)), cy + r * math.sin(math.radians(a0))
    x1, y1 = cx + r * math.cos(math.radians(a1)), cy + r * math.sin(math.radians(a1))
    large = 1 if a1 - a0 > 180 else 0
    return '<path d="M%d %d L%.1f %.1f A%d %d 0 %d 1 %.1f %.1f Z" fill="%s" stroke="#FFFFFF" stroke-width="4"/>' % (cx, cy, x0, y0, r, r, large, x1, y1, col)

# 1. MyPlate
p = [t(400, 24, 'MyPlate: what a balanced meal looks like', 17, weight=700)]
cx, cy, r = 260, 200, 140
p.append('<circle cx="%d" cy="%d" r="%d" fill="#EEF2F4" stroke="%s" stroke-width="2"/>' % (cx, cy, r + 14, DARK))
parts = [(-90, 0, '#E0533D', 'Fruits'), (0, 110, '#8A5FA8', 'Protein'), (110, 200, '#E58F2A', 'Grains'), (200, 270, '#4E9A47', 'Vegetables')]
parts = [(-180 + 90, -90 + 90 - 90, '', '')]
segs = [(180, 270, '#E0533D', 'Fruits', -45), (270, 360, '#E58F2A', 'Grains', 45), (0, 80, '#8A5FA8', 'Protein', 135), (80, 180, '#4E9A47', 'Vegetables', 225)]
segs = [(180, 260, '#E0533D', 'Fruits'), (260, 360, '#E58F2A', 'Grains'), (0, 80, '#8A5FA8', 'Protein'), (80, 180, '#4E9A47', 'Vegetables')]
for a0, a1, col, name in segs:
    p.append(wedge(cx, cy, r, a0, a1, col))
    mid = math.radians((a0 + a1) / 2)
    p.append(t('%.0f' % (cx + r * 0.55 * math.cos(mid)), '%.0f' % (cy + r * 0.55 * math.sin(mid) + 6), name, 16, weight=700, fill='#FFFFFF'))
p.append('<circle cx="450" cy="90" r="40" fill="#3E7CB1"/>' + t(450, 96, 'Dairy', 15, weight=700, fill='#FFFFFF'))
tips = ['Make half your plate fruits and vegetables.', 'Make at least half your grains whole grains.', 'Vary your protein: beans, fish, eggs, nuts, meat.', 'Choose low-fat or fat-free milk, yogurt or cheese.', 'Drink water instead of sugary drinks.']
for i, tip in enumerate(tips):
    p.append(t(520, 170 + i * 26, '\u2022 ' + tip, 13, anchor='start'))
write(P('myplate.svg'), svg(900, 370, ''.join(p), 'A MyPlate diagram with fruits, vegetables, grains, protein and dairy, and tips for a balanced meal'))

# 2. Danger zone and safe temperatures
p = [t(400, 24, 'Keep food out of the danger zone', 17, weight=700)]
tx = 140
p.append('<rect x="%d" y="50" width="40" height="300" rx="20" fill="#FFFFFF" stroke="%s" stroke-width="3"/>' % (tx, DARK))
p.append('<rect x="%d" y="140" width="28" height="120" fill="#F2C14E"/>' % (tx + 6))
p.append('<rect x="%d" y="60" width="28" height="80" rx="10" fill="%s"/>' % (tx + 6, RED) + '<rect x="%d" y="260" width="28" height="80" rx="10" fill="#4E9AD0"/>' % (tx + 6))
for y, lab in ((140, '140\u00b0F'), (260, '40\u00b0F')):
    p.append('<path d="M%d %d h30" stroke="%s" stroke-width="2"/>' % (tx + 40, y, DARK) + t(tx + 76, y + 5, lab, 14, anchor='start', weight=700))
p.append(t(tx - 12, 100, 'Hot food stays', 12, anchor='end') + t(tx - 12, 116, 'above 140\u00b0F', 12, anchor='end'))
p.append(t(tx - 12, 196, 'DANGER ZONE', 13, anchor='end', weight=700, fill='#B4531A') + t(tx - 12, 212, 'germs grow fast', 12, anchor='end'))
p.append(t(tx - 12, 300, 'Cold food stays', 12, anchor='end') + t(tx - 12, 316, 'at 40\u00b0F or below', 12, anchor='end'))
p.append(panel(330, 50, 450, 300) + t(555, 78, 'Cook to a safe inside temperature', 15, weight=700))
temps = [('165\u00b0F', 'Chicken, turkey, leftovers'), ('160\u00b0F', 'Ground beef, ground pork, egg dishes'), ('145\u00b0F', 'Steaks, chops, roasts (rest 3 minutes)'), ('145\u00b0F', 'Fish')]
for i, (a, b) in enumerate(temps):
    y = 120 + i * 42
    p.append('<rect x="350" y="%d" width="76" height="30" rx="6" fill="%s"/>' % (y - 20, RED) + t(388, y, a, 14, weight=700, fill='#FFFFFF') + t(440, y, b, 13, anchor='start'))
p.append(t(555, 300, 'Use a food thermometer in the thickest part.', 12, weight=700) + t(555, 320, 'Color doesn\u2019t tell you a burger is done.', 12))
p.append(t(400, 376, 'Two-hour rule: don\u2019t leave food out more than 2 hours (1 hour above 90\u00b0F outside).', 13, weight=700))
write(P('danger-zone.svg'), svg(800, 390, ''.join(p), 'A thermometer showing the 40 to 140 degree danger zone, and safe cooking temperatures for meats'))

# 3. Nutrition label
p = [t(400, 24, 'Reading a Nutrition Facts label', 17, weight=700)]
x0 = 60
p.append('<rect x="%d" y="44" width="270" height="380" fill="#FFFFFF" stroke="#111" stroke-width="2"/>' % x0)
rows = [('Nutrition Facts', '', 22, 700, 72), ('8 servings per container', '', 11, 400, 92), ('Serving size', '2/3 cup (55g)', 12, 700, 110), ('Calories', '230', 18, 700, 146), ('', '% Daily Value*', 11, 700, 170), ('Total Fat 8g', '10%', 12, 400, 192), ('    Saturated Fat 1g', '5%', 12, 400, 212), ('Sodium 160mg', '7%', 12, 400, 234), ('Total Carbohydrate 37g', '13%', 12, 400, 256), ('    Dietary Fiber 4g', '14%', 12, 400, 276), ('    Total Sugars 12g', '', 12, 400, 296), ('        Includes 10g Added Sugars', '20%', 11, 400, 316), ('Protein 3g', '', 12, 400, 338), ('Vitamin D 2mcg', '10%', 11, 400, 362), ('Calcium 260mg', '20%', 11, 400, 382)]
for txt, val, sz, w, y in rows:
    p.append('<text x="%d" y="%d" font-family="Source Sans 3, Arial, sans-serif" font-size="%d" font-weight="%d" fill="#111" xml:space="preserve">%s</text>' % (x0 + 10, y, sz, w, txt))
    if val: p.append(t(x0 + 260, y, val, sz, anchor='end', weight=700 if sz > 12 or y in (110, 170) else 400, fill='#111'))
for y, wgt in ((118, 8), (154, 4), (176, 1), (344, 6)):
    p.append('<path d="M%d %d h250" stroke="#111" stroke-width="%d"/>' % (x0 + 10, y, wgt))
notes = [(110, '1. Serving size: the numbers are for this much.'), (146, '2. Calories: the energy in one serving.'), (170, '3. % Daily Value: 5% or less is low, 20% or more is high.'), (212, '4. Limit these: saturated fat, sodium, added sugars.'), (276, '5. Get enough: fiber, vitamin D, calcium, iron, potassium.')]
for y, n in notes:
    p.append('<path d="M%d %d H380" stroke="#B4531A" stroke-width="1.5"/>' % (x0 + 262, y - 4) + t(388, y, n, 12, anchor='start'))
p.append(t(400, 446, 'Also read the ingredient list for allergens like peanuts, milk, eggs, wheat and soy.', 13, weight=700))
write(P('nutrition-label.svg'), svg(800, 460, ''.join(p), 'A sample Nutrition Facts label with notes on serving size, calories, nutrients to limit and the percent daily value'))

# 4. Dutch oven
p = [t(400, 24, 'Dutch oven baking with charcoal', 17, weight=700)]
cx = 230
p.append('<ellipse cx="%d" cy="120" rx="130" ry="18" fill="#2B2F33"/><rect x="%d" y="118" width="230" height="110" rx="12" fill="#3A3F44"/><path d="M%d 96 h40 v-12 h-40 z" fill="#2B2F33"/>' % (cx, cx - 115, cx - 20))
for i in range(15):
    p.append('<rect x="%d" y="%d" width="14" height="10" rx="3" fill="#6B6B6B" stroke="%s"/>' % (cx - 110 + i * 15, 100 + (i % 2) * 4, '#E46A2E'))
p.append('<path d="M%d 240 l-10 36 M%d 240 l10 36 M%d 240 v36" stroke="#2B2F33" stroke-width="5"/>' % (cx - 80, cx + 80, cx))
for i in range(9):
    p.append('<rect x="%d" y="250" width="14" height="10" rx="3" fill="#6B6B6B" stroke="#E46A2E"/>' % (cx - 70 + i * 16))
p.append('<path d="M60 282 H400" stroke="#8E949C" stroke-width="6"/>' + t(cx, 304, 'Set it on a fire pan or bare dirt, never on grass.', 11))
p.append(t(cx - 150, 90, '15 on top', 13, weight=700, anchor='start') + t(cx - 120, 262, '9 underneath', 13, weight=700, anchor='end'))
p.append(panel(440, 50, 340, 250) + t(610, 78, 'The 350\u00b0F rule of thumb', 15, weight=700))
lines = ['For a 12-inch oven:', '\u2022 Total briquettes: 2 \u00d7 12 = 24', '\u2022 Top: 12 + 3 = 15', '\u2022 Bottom: 12 \u2212 3 = 9', '', 'More heat on top for baking,', 'more underneath for frying and stews.', 'Add about 2 coals for every 25\u00b0F more.', 'Rotate the lid and oven a quarter turn', 'every 15 minutes so nothing burns.']
for i, l in enumerate(lines):
    if l: p.append(t(460, 108 + i * 19, l, 12, anchor='start', weight=700 if i == 0 else 400))
write(P('dutch-oven.svg'), svg(800, 316, ''.join(p), 'A 12-inch Dutch oven with 15 charcoal briquettes on the lid and 9 underneath, and the rule of thumb for 350 degrees'))

# 5. Three-pot dishwashing
p = [t(400, 24, 'Camp dishwashing: the three-pot method', 17, weight=700)]
pots = [('1. Wash', 'Hot, soapy water.', 'Scrape food into the trash first.', '#F2C14E'), ('2. Rinse', 'Hot, clean water.', 'Gets the soap off.', '#CFE3F2'), ('3. Sanitize', 'Water with a little bleach', 'or sanitizing tablets.', '#BFE3C8')]
for i, (a, b, c, col) in enumerate(pots):
    x = 130 + i * 270
    p.append('<path d="M%d 90 h140 l-14 110 h-112 z" fill="#8E949C" stroke="%s" stroke-width="2"/><path d="M%d 104 h130" stroke="%s" stroke-width="10"/>' % (x - 70, DARK, x - 65, col))
    for j in range(3):
        p.append('<path d="M%d 80 q6 -10 0 -20 q-6 -10 0 -20" stroke="#B9BEC5" stroke-width="2" fill="none"/>' % (x - 30 + j * 30))
    p += [t(x, 230, a, 16, weight=700), t(x, 252, b, 12), t(x, 270, c, 12)]
    if i < 2: p.append('<path d="M%d 150 H%d" stroke="#B4531A" stroke-width="3"/><path d="M%d 150 l-10 -6 v12 z" fill="#B4531A"/>' % (x + 84, x + 186, x + 186))
p.append(t(400, 304, 'Air-dry dishes in a mesh bag. Strain dishwater and scatter it 200 feet from camp and water.', 12, weight=700))
write(P('three-pot.svg'), svg(800, 318, ''.join(p), 'Three pots for camp dishwashing: wash in soapy water, rinse in clean water, sanitize'))
print('cooking figures written')
