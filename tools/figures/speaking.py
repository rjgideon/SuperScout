#!/usr/bin/env python3
"""Draw the Public Speaking guide figures. Run: python3 tools/figures/speaking.py assets/fig"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; BLUE = '#2E6DA4'; GOLD = '#F2C14E'

def person(x, y, s=1.0, col=GREEN, arms='down'):
    g = '<circle cx="%d" cy="%d" r="%d" fill="%s"/>' % (x, y, 14 * s, col)
    g += '<path d="M%d %d V%d" stroke="%s" stroke-width="%d" stroke-linecap="round"/>' % (x, y + 16 * s, y + 60 * s, col, 10 * s)
    g += '<path d="M%d %d L%d %d M%d %d L%d %d" stroke="%s" stroke-width="%d" stroke-linecap="round"/>' % (x, y + 60 * s, x - 14 * s, y + 100 * s, x, y + 60 * s, x + 14 * s, y + 100 * s, col, 9 * s)
    if arms == 'open':
        g += '<path d="M%d %d L%d %d M%d %d L%d %d" stroke="%s" stroke-width="%d" stroke-linecap="round"/>' % (x, y + 26 * s, x - 30 * s, y + 46 * s, x, y + 26 * s, x + 30 * s, y + 46 * s, col, 8 * s)
    elif arms == 'crossed':
        g += '<path d="M%d %d L%d %d M%d %d L%d %d" stroke="%s" stroke-width="%d" stroke-linecap="round"/>' % (x - 12 * s, y + 30 * s, x + 14 * s, y + 42 * s, x + 12 * s, y + 30 * s, x - 14 * s, y + 42 * s, col, 8 * s)
    elif arms == 'pockets':
        g += '<path d="M%d %d L%d %d M%d %d L%d %d" stroke="%s" stroke-width="%d" stroke-linecap="round"/>' % (x, y + 26 * s, x - 10 * s, y + 58 * s, x, y + 26 * s, x + 10 * s, y + 58 * s, col, 8 * s)
    else:
        g += '<path d="M%d %d L%d %d M%d %d L%d %d" stroke="%s" stroke-width="%d" stroke-linecap="round"/>' % (x, y + 26 * s, x - 18 * s, y + 62 * s, x, y + 26 * s, x + 18 * s, y + 62 * s, col, 8 * s)
    return g

# 1. Speech structure
p = [arrow_defs(), t(400, 24, 'Every speech has three parts', 17, weight=700)]
parts = [('Opening', 'Grab attention: a question,', 'a story or a surprising fact.', 'Say what you\u2019ll talk about.', '#FBEBD9', 85),
         ('Body', 'Two or three main points,', 'each with an example, story', 'or picture. Use transitions.', '#E7EFE9', 130),
         ('Closing', 'Sum up your main points.', 'End with a strong line or', 'something to do. Then stop.', '#E3ECF7', 85)]
x = 20
for name, a, b, c, col, w in parts:
    wpx = 760 * w / 300
    p.append('<rect x="%d" y="48" width="%d" height="140" rx="12" fill="%s" stroke="%s" stroke-width="2"/>' % (x, wpx - 8, col, GREEN))
    p += [t(x + (wpx - 8) / 2, 80, name, 17, weight=700), t(x + (wpx - 8) / 2, 112, a, 12), t(x + (wpx - 8) / 2, 130, b, 12), t(x + (wpx - 8) / 2, 148, c, 12)]
    x += wpx
p.append(t(400, 214, 'About 10% of your time on the opening, 80% on the body, 10% on the closing.', 13, weight=700))
p.append(t(400, 236, 'Old rule that still works: tell them what you\u2019ll tell them, tell them, then tell them what you told them.', 12))
write(P('speech-structure.svg'), svg(800, 250, ''.join(p), 'A speech split into opening, body and closing, with the body taking most of the time'))

# 2. Body language
p = [t(400, 24, 'Body language: what the audience sees', 17, weight=700)]
p.append(panel(6, 40, 386, 230) + t(199, 66, 'Do', 16, weight=700, fill=GREEN))
p.append(person(110, 100, 1.1, GREEN, 'open'))
for i, l in enumerate(['Stand tall, feet apart', 'Hands relaxed or gesturing', 'Look at one person, then', '  another, around the room', 'Smile when it fits', 'Move with a purpose']):
    p.append(t(190 if not l.startswith('  ') else 204, 110 + i * 24, ('' if l.startswith('  ') else '\u2713 ') + l.strip(), 13, anchor='start'))
p.append(panel(408, 40, 386, 230) + t(601, 66, 'Avoid', 16, weight=700, fill=RUST))
p.append(person(470, 100, 1.1, '#8E949C', 'crossed'))
p.append(person(540, 100, 1.1, '#8E949C', 'pockets'))
for i, l in enumerate(['Crossed arms', 'Hands in pockets', 'Staring at notes', '  or the floor', 'Rocking, swaying, pacing', 'Fidgeting with a pen']):
    p.append(t(596 if not l.startswith('  ') else 610, 110 + i * 24, ('' if l.startswith('  ') else '\u2717 ') + l.strip(), 13, anchor='start'))
p.append(t(400, 294, 'Eye contact: pick friendly faces in the left, middle and right of the room and rotate between them.', 13, weight=700))
write(P('body-language.svg'), svg(800, 308, ''.join(p), 'Good and poor speaking posture: stand tall with open gestures, and avoid crossed arms or hands in pockets'))

# 3. Impromptu PREP
p = [arrow_defs(), t(400, 24, 'No time to prepare? Use PREP', 17, weight=700)]
steps = [('P', 'Point', 'Say your answer', 'in one sentence.', 'Camping is the best part of Scouts.'),
         ('R', 'Reason', 'Give the main', 'reason why.', 'You learn skills you can\u2019t learn indoors.'),
         ('E', 'Example', 'Tell a short story', 'or example.', 'At summer camp I cooked for my patrol\u2026'),
         ('P', 'Point', 'Repeat your point', 'to finish strong.', 'That\u2019s why camping is the best part.')]
for i, (L, name, a, b, ex) in enumerate(steps):
    x = 20 + i * 195
    p.append('<rect x="%d" y="44" width="175" height="200" rx="12" fill="#F7F5EF" stroke="%s"/>' % (x, LINE))
    p.append('<circle cx="%d" cy="82" r="26" fill="%s"/>' % (x + 87, GREEN) + t(x + 87, 92, L, 26, weight=700, fill='#FFFFFF'))
    p += [t(x + 87, 132, name, 16, weight=700), t(x + 87, 154, a, 12), t(x + 87, 170, b, 12)]
    words = ex.split(' '); l1 = ' '.join(words[:len(words) // 2]); l2 = ' '.join(words[len(words) // 2:])
    p += [t(x + 87, 206, '\u201c' + l1, 11, fill=RUST), t(x + 87, 222, l2 + '\u201d', 11, fill=RUST)]
    if i < 3: p.append('<path d="M%d 82 H%d" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>' % (x + 116, x + 190))
p.append(t(400, 270, 'Take a breath, pick your point, and go. Two minutes of PREP is easy to fill.', 13, weight=700))
write(P('prep-method.svg'), svg(800, 284, ''.join(p), 'The PREP method for impromptu speaking: point, reason, example, point, with a sample answer'))

# 4. Outline to note cards
p = [arrow_defs(), t(400, 24, 'From research to outline to note cards', 17, weight=700)]
p.append('<rect x="20" y="44" width="360" height="300" rx="8" fill="#FFFFFF" stroke="%s"/>' % DARK)
outline = [('I.', 'Opening: "Have you ever been lost in the woods?"', 0), ('II.', 'Why everyone should carry the Ten Essentials', 0), ('A.', 'Weather can change fast', 1), ('B.', 'Story: our patrol\u2019s rainy hike', 1), ('III.', 'The items that matter most', 0), ('A.', 'Map, compass and light', 1), ('B.', 'Water, food and rain gear', 1), ('IV.', 'Closing: pack it before every hike', 0)]
for i, (n, txt, lv) in enumerate(outline):
    y = 76 + i * 32
    p.append(t(40 + lv * 26, y, n, 13, anchor='start', weight=700) + t(70 + lv * 26, y, txt, 12, anchor='start'))
p.append('<path d="M392 190 H440" stroke="#B4531A" stroke-width="4" marker-end="url(#ah)"/>')
for i, (title, lines) in enumerate([('Card 2', ['Ten Essentials', '\u2022 Weather changes', '\u2022 Rainy hike story']), ('Card 3', ['Most important', '\u2022 Map, compass, light', '\u2022 Water, food, rain gear'])]):
    x = 460 + i * 22; y = 60 + i * 140
    p.append('<rect x="%d" y="%d" width="300" height="130" rx="6" fill="#FFFDF5" stroke="%s"/><path d="M%d %d h284" stroke="#E7A6A6"/>' % (x, y, DARK, x + 8, y + 34))
    p.append(t(x + 290, y + 24, title, 11, anchor='end', fill='#6B7075'))
    for j, l in enumerate(lines):
        p.append(t(x + 16, y + 26 + j * 30 + (8 if j else 0), l, 15 if j == 0 else 14, anchor='start', weight=700 if j == 0 else 400))
p.append(t(400, 366, 'Write key words, not full sentences, in big letters. Number your cards.', 13, weight=700))
write(P('outline-cards.svg'), svg(800, 380, ''.join(p), 'A speech outline with numbered main points turned into short note cards'))

# 5. Making a motion
p = [arrow_defs(), t(400, 24, 'How a motion moves through a meeting', 17, weight=700)]
steps = [('1', 'Member is recognized', '\u201cMr./Madam Chair\u2026\u201d'), ('2', 'Makes a motion', '\u201cI move that\u2026\u201d'), ('3', 'Someone seconds', '\u201cSecond.\u201d'), ('4', 'Chair states the motion', '\u201cIt is moved and seconded\u2026\u201d'), ('5', 'Discussion (debate)', 'One speaker at a time'), ('6', 'Chair calls the vote', '\u201cAll in favor\u2026 opposed\u2026\u201d'), ('7', 'Chair announces result', '\u201cThe motion carries.\u201d')]
for i, (n, a, b) in enumerate(steps):
    col = i % 4; row = i // 4
    x = 20 + col * 192 + (96 if row else 0); y = 50 + row * 130
    p.append('<rect x="%d" y="%d" width="178" height="96" rx="10" fill="#F7F5EF" stroke="%s"/>' % (x, y, GREEN))
    p.append('<circle cx="%d" cy="%d" r="15" fill="%s"/>' % (x + 22, y + 24, GREEN) + t(x + 22, y + 30, n, 15, weight=700, fill='#FFFFFF'))
    p += [t(x + 89, y + 58, a, 12, weight=700), t(x + 89, y + 80, b, 11, fill=RUST)]
    if i in (0, 1, 2, 4, 5): p.append('<path d="M%d %d H%d" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>' % (x + 179, y + 24, x + 190))
p.append('<path d="M710 148 C 710 166, 175 162, 175 176" stroke="#B4531A" stroke-width="3" fill="none" marker-end="url(#ah)"/>')
p.append(t(400, 308, 'Majority wins for most motions. The chair stays neutral and keeps order.', 13, weight=700))
write(P('motion-steps.svg'), svg(800, 322, ''.join(p), 'Seven steps of a motion under rules of order: recognized, move, second, chair states, debate, vote, announce'))
print('speaking figures written')
