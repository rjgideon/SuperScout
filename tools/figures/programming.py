#!/usr/bin/env python3
"""Draw the Programming guide figures. Run: python3 tools/figures/programming.py assets/fig"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; BLUE = '#2E6DA4'

# 1. Timeline
p = [t(400, 24, 'How programming got closer to human language', 17, weight=700)]
p.append('<path d="M40 150 H760" stroke="%s" stroke-width="4"/>' % DARK)
ev = [(1843, 'Ada Lovelace', 'first program'), (1946, 'ENIAC', 'rewired by hand'), (1957, 'FORTRAN', 'first big language'), (1959, 'COBOL', 'Grace Hopper\u2019s team'), (1972, 'C', 'still runs systems'), (1991, 'Python', 'easy to read'), (1995, 'JavaScript', 'the web comes alive'), (2007, 'Scratch', 'drag-and-drop blocks'), (2023, 'AI helpers', 'help write code')]
for i, (yr, a, b) in enumerate(ev):
    x = 60 + i * 85
    up = i % 2 == 0
    p.append('<circle cx="%d" cy="150" r="8" fill="%s"/>' % (x, GREEN if i else RUST))
    p.append('<path d="M%d 150 V%d" stroke="%s"/>' % (x, 100 if up else 200, LINE))
    y = 64 if up else 214
    p += [t(x, y, str(yr) if yr != 2023 else '2020s', 13, weight=700, fill='#B4531A'), t(x, y + 18, a, 12, weight=700), t(x, y + 34, b, 10)]
p.append(t(60, 286, '1s and 0s', 12, anchor='start', fill='#6B7075') + t(740, 286, 'plain English', 12, anchor='end', fill='#6B7075') + '<path d="M140 282 H650" stroke="#9AA0A6" stroke-dasharray="5 4"/><path d="M650 282 l-8 -5 v10 z" fill="#9AA0A6"/>')
write(P('prog-timeline.svg'), svg(800, 300, ''.join(p), 'A timeline of programming from Ada Lovelace in 1843 through FORTRAN, C, Python, JavaScript and Scratch to AI coding assistants'))

# 2. Flowchart
p = [arrow_defs(), t(400, 24, 'Every requirement 5 program: input, compute, decide, output', 17, weight=700)]
def para(x, y, w, h, txt, col):
    return '<path d="M%d %d h%d l-20 %d h-%d z" fill="%s" stroke="%s" stroke-width="2"/>' % (x - w / 2 + 10, y, w, h, w, col, DARK) + t(x, y + h / 2 + 5, txt, 12, weight=700)
def box(x, y, w, h, txt, col):
    return '<rect x="%d" y="%d" width="%d" height="%d" rx="6" fill="%s" stroke="%s" stroke-width="2"/>' % (x - w / 2, y, w, h, col, DARK) + t(x, y + h / 2 + 5, txt, 12, weight=700)
p.append('<rect x="340" y="44" width="120" height="34" rx="17" fill="#E7EFE9" stroke="%s" stroke-width="2"/>' % DARK + t(400, 66, 'Start', 13, weight=700))
p.append(para(400, 98, 220, 40, 'Input: Scouts and days', '#E3ECF7'))
p.append(box(400, 158, 290, 40, 'Compute: liters = Scouts \u00d7 days \u00d7 3', '#FBEBD9'))
p.append('<path d="M400 218 L480 258 L400 298 L320 258 Z" fill="#F7E3A1" stroke="%s" stroke-width="2"/>' % DARK + t(400, 263, 'liters > 50?', 12, weight=700))
p.append(para(200, 318, 220, 40, 'Output: check for camp water', '#E3ECF7'))
p.append(para(600, 318, 220, 40, 'Output: carry it in jugs', '#E3ECF7'))
for y1, y2 in ((78, 96), (138, 156), (198, 216)):
    p.append('<path d="M400 %d V%d" stroke="#B4531A" stroke-width="2" marker-end="url(#ah)"/>' % (y1, y2))
p.append('<path d="M320 258 H200 V314" stroke="#B4531A" stroke-width="2" fill="none" marker-end="url(#ah)"/>' + t(260, 250, 'yes', 12, weight=700))
p.append('<path d="M480 258 H600 V314" stroke="#B4531A" stroke-width="2" fill="none" marker-end="url(#ah)"/>' + t(540, 250, 'no', 12, weight=700))
p.append(t(400, 390, 'Sketch your program like this before you code it in any language.', 13, weight=700))
write(P('flowchart.svg'), svg(800, 404, ''.join(p), 'A flowchart for the water planner program: input, compute, a yes or no decision, and two outputs'))

# 3. Blocks
p = [t(400, 24, 'The same idea as drag-and-drop blocks', 17, weight=700)]
blocks = [('when the green flag is clicked', '#E5A61B', 0), ('ask  How many Scouts?  and wait', '#4A90D9', 0), ('set  scouts  to  answer', '#E8743B', 0), ('ask  How many days?  and wait', '#4A90D9', 0), ('set  liters  to  scouts \u00d7 answer \u00d7 3', '#E8743B', 0), ('if  liters > 50  then', '#E0A030', 0), ('say  Check for camp water!', '#9A6BD8', 1), ('else', '#E0A030', 0), ('say  You can carry it in jugs.', '#9A6BD8', 1)]
for i, (txt, col, ind) in enumerate(blocks):
    x = 200 + ind * 30; y = 50 + i * 38
    p.append('<path d="M%d %d h20 l6 6 h16 l6 -6 h%d v32 h-%d l-6 6 h-16 l-6 -6 h-20 z" fill="%s" stroke="#00000033"/>' % (x, y, 352 - ind * 30, 352 - ind * 30, col) + t(x + 14, y + 21, txt, 13, anchor='start', weight=700, fill='#FFFFFF'))
p.append(t(400, 412, 'Block languages let you snap commands together without typing, so there are no spelling errors.', 12, weight=700))
write(P('code-blocks.svg'), svg(800, 426, ''.join(p), 'Colored drag-and-drop code blocks that ask for Scouts and days, compute liters and choose a message'))

# 4. Licenses
p = [t(400, 24, 'Software licenses: what you\u2019re allowed to do', 17, weight=700)]
cols = [('Public domain', 'No owner. Use it any way you like.', '#2E7D4F'), ('Open source', 'Free; see and change the code; follow the license (give credit, share changes).', '#6AA84F'), ('Freeware', 'Free to use, but the code is closed and you can\u2019t resell it.', '#E5A61B'), ('Commercial', 'Paid license with rules; the company keeps ownership.', '#C0392B')]
for i, (a, b, col) in enumerate(cols):
    x = 20 + i * 195
    p.append('<rect x="%d" y="44" width="175" height="40" rx="8" fill="%s"/>' % (x, col) + t(x + 87, 70, a, 15, weight=700, fill='#FFFFFF'))
    words = b.split(' '); lines = []; cur = ''
    for w in words:
        if len(cur) + len(w) > 24: lines.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    lines.append(cur)
    for j, l in enumerate(lines): p.append(t(x + 87, 108 + j * 17, l, 12))
p.append('<path d="M40 210 H760" stroke="#9AA0A6" stroke-width="3"/><path d="M760 210 l-10 -6 v12 z" fill="#9AA0A6"/>' + t(40, 232, 'more freedom', 12, anchor='start', fill='#6B7075') + t(760, 232, 'more restrictions', 12, anchor='end', fill='#6B7075'))
p.append(t(400, 262, 'Copying paid software without a license breaks the law and the Scout Law.', 13, weight=700))
write(P('licenses.svg'), svg(800, 276, ''.join(p), 'Four kinds of software licenses from public domain and open source to freeware and commercial'))
print('programming figures written')
