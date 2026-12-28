#!/usr/bin/env python3
"""Make the UK copies of US figures: the same picture with UK words, spelling and numbers.

Run: python3 tools/figures/uk_copies.py assets/fig

Each entry reads assets/fig/<us>.svg and writes assets/fig/uk-<name>.svg with exact text swaps. The build stops if a
swap no longer matches, so a later change to the US picture can't silently leave US wording in a UK guide. If you
redraw a US picture, run this again. Ids inside the SVG are made unique per page by the builder.
"""
import os, re, sys
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'

COPIES = {
    'knots-reef-granny': ('knots-granny', [('Square knot', 'Reef knot'), ('square knot', 'reef knot')]),
    'lashings': ('lashings', [('Shear lashing', 'Sheer lashing'), ('into an A-frame or shears.', 'into an A-frame or sheer legs.'),
                              ('Square, shear and diagonal', 'Square, sheer and diagonal')]),
    'cpr': ('cpr', [('push at least', 'push down'), ('2 inches deep', '5 to 6 cm'),
                    ('Call 911 and send someone for an AED.', 'Call 999, speaker on. Send for a defibrillator.'),
                    ('Push hard and fast in the center of the', 'Push hard and fast in the middle of the'),
                    ('Use the AED as soon as it arrives; follow', 'Use the defibrillator as soon as it comes;'),
                    ('>its voice.<', '>follow its voice.<'),
                    ('Heel of one hand on the center of the chest, on the lower half of the', 'Heel of one hand in the middle of the chest, on the lower half of the'),
                    ('the center of the chest and the other hand on top', 'the middle of the chest and the other hand on top')]),
    'choking': ('fam-choking', [('Fist just above the navel, other hand over it.', 'Fist above the belly button, other hand over it.'),
                                ("Pregnant, or can't reach around: chest thrusts.", 'Still stuck? Call 999, and keep repeating.'),
                                ("Repeat until it comes out.", 'Repeat until it comes out.'), ('a fist just above the navel', 'a fist just above the belly button')]),
    'burns': ('fam-burns', [('Call 911. Nerves are damaged.', 'Call 999. Nerves are damaged.'), ('Cool it. Most heal at home.', 'Cool it for 20 minutes.'), ('change the color', 'change the colour')]),
    'sling': ('fam-sling', [('Arm sling and swathe', 'Arm sling, then a band round the body'), ('Add a swathe', 'Add a broad band'),
                            ('usual color', 'usual colour')]),
    'heat': ('hi-heat', [('Not better soon, or throwing up? 911', 'Not better in 30 minutes? Call 999'), ('Heatstroke: call 911', 'Heatstroke: call 999'), ('911 first, then cool', '999 first, then cool'), ('Call 911, then cool', 'Call 999, then cool')]),
    'clothing-layers': ('clothing-layers', [('jacket and pants keep', 'jacket and trousers keep'), ('light-colored', 'light-coloured')]),
    'clouds': ('clouds', [('When thunder roars, go indoors. Wait 30 minutes after the last thunder.',
                           'Hear thunder? Lightning can reach you. Get off tops and ridges, away from water and lone trees.'),
                          ('a low gray sheet', 'a low grey sheet')]),
    'fire-methods': ('fire-methods', [('>Ferro rod<', '>Fire steel<'), ('Practice only where fires are allowed, with an adult and water ready.',
                                                                     'Practise only where fires are allowed, with a leader and water ready. Never use any fuel to start it.'),
                                      ('scraping a ferro rod', 'scraping a fire steel')]),
    'survival-shelters': ('survival-shelters', [('Tarp or poncho tent', 'Tarp or poncho bivvy')]),
    'ground-air': ('ground-air-signals', [('Make each one at least 10 feet tall with logs, rocks, clothing or trenches, in a big open area.',
                                          'Make each one big, about 3 m wide and 10 m long, with logs, rocks or rucksacks, in a big open area.')]),
    'knife-safety': ('knife-safety', [('Know the rules: earn your Totin’ Chip.', 'Follow your Scout group’s knife rules.')]),
    'direction': ('direction-no-compass', [('>Big Dipper<', '>the Plough<'), ('end of the Big Dipper’s cup, about five', 'end of the Plough, about five'),
                                           ('the end of the Big Dipper’s cup lead', 'the end of the Plough lead')]),
    'reach-throw': ('reach-throw', [('like a ring buoy.', 'like a lifebuoy.')]),
    'bike-parts': ('bk-parts', [('>Tires<', '>Tyres<')]),
    'survival-priorities': ('survival-priorities', [('bright colors', 'bright colours')]),
    'sleep': ('ca-sleep', [('Ground cloth, tucked under the tent edges', 'Groundsheet, tucked under the tent edges'), ('a ground cloth', 'a groundsheet')]),
    'stoves': ('ca-stoves', [('Empties are trash to', 'Empty canisters go'), ('pack out. Can be tippy.', 'home with you. Can tip.'),
                              ('empties must be packed out', 'empty canisters go home with you'), ('near the van.', 'near the car.')]),
    'four-stroke': ('four-stroke', [('gasoline engine', 'petrol engine')]),
    'budget': ('pm-budget', [('$', '\u00a3'), ('Every dollar gets a job', 'Every pound gets a job'), ('wages, allowance', 'wages, pocket money'), ('bus fare, dues', 'bus fare, subs')]),
    'compound': ('pm-compound', [('$', '\u00a3'), ('100 dollars', '100 pounds')]),
    'energy-sources': ('energy-sources', [('Nonrenewable', 'Non-renewable'), ('>Petroleum<', '>Oil<')]),
    'water-treatment': ('water-treatment', [('(3 minutes above 6,500 feet).', '(3 minutes above 2,000 m).')]),
}

US_WORDS = ('911', '°F', 'feet tall', 'inch', 'Totin', 'Big Dipper', ' pants', 'color', 'center', 'gray', 'Practice only', 'ring buoy', 'Tires', '$', 'dollar', 'gasoline', 'trash', '6,500', 'allowance')

for name, (src, swaps) in COPIES.items():
    s = open(os.path.join(out, src + '.svg'), encoding='utf-8').read()
    for a, b in swaps:
        if a not in s:
            sys.exit('uk-%s: %r is no longer in %s.svg' % (name, a, src))
        s = s.replace(a, b)
    words = ' '.join(re.findall(r'>([^<]+)<', s) + re.findall(r'aria-label="([^"]*)"', s))
    left = [w for w in US_WORDS if w in words]
    if left:
        sys.exit('uk-%s still has %s' % (name, ', '.join(left)))
    open(os.path.join(out, 'uk-%s.svg' % name), 'w', encoding='utf-8').write(s)
print('UK copies: %d' % len(COPIES))
