#!/usr/bin/env python3
"""Draw the Communication guide figures. Run: python3 tools/figures/communication.py assets/fig"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'

def head(x, y, col):
    return '<circle cx="%d" cy="%d" r="22" fill="%s"/><path d="M%d %d q30 -40 60 0 v20 h-60 z" fill="%s"/>' % (x, y, col, x - 30, y + 64, col)

# 1. Communication loop
p = [arrow_defs(), arrow_defs('#2E6DA4', 'ab'), t(400, 24, 'Every message makes a loop', 17, weight=700)]
p.append(head(110, 100, GREEN) + t(110, 196, 'Sender', 15, weight=700) + t(110, 214, 'has an idea', 12))
p.append(head(690, 100, '#2E6DA4') + t(690, 196, 'Receiver', 15, weight=700) + t(690, 214, 'figures out what it means', 12))
p.append('<rect x="290" y="80" width="220" height="60" rx="12" fill="#F7F5EF" stroke="%s"/>' % LINE + t(400, 106, 'Message', 15, weight=700) + t(400, 126, 'words, tone, face, hands', 12))
p.append('<path d="M150 110 H284" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/><path d="M516 110 H650" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>')
p.append(t(217, 100, 'channel', 11) + t(583, 100, 'talk, text, letter', 11))
p.append('<path d="M690 230 C 690 280, 110 280, 110 230" stroke="#2E6DA4" stroke-width="3" fill="none" marker-end="url(#ab)"/>' + t(400, 300, 'Feedback: a nod, a question, a reply', 13, weight=700, fill='#2E6DA4'))
p.append('<path d="M380 160 l10 14 l10 -14 l10 14 l10 -14" stroke="#9AA0A6" stroke-width="2" fill="none"/>' + t(400, 196, 'Noise: distractions, a bad connection,', 11) + t(400, 210, 'feelings, words that mean different things', 11))
p.append(t(400, 330, 'In person, your tone of voice and body language say as much as your words.', 12, weight=700))
write(P('comm-loop.svg'), svg(800, 344, ''.join(p), 'A sender sends a message through a channel to a receiver, who sends feedback back, with noise getting in the way'))

# 2. Pitch
p = [arrow_defs(), t(400, 24, 'A four-part pitch', 17, weight=700)]
steps = [('Hook', '\u201cHow many times have', 'you lost your house key', 'this year?\u201d', '#FBEBD9'), ('Problem', 'Locked out, late,', 'waiting for a parent', 'with the spare.', '#F3E1E1'), ('Solution', 'A key tracker on your', 'ring. Benefit: never', 'locked out again.', '#E7EFE9'), ('Ask', '\u201cTry one for a week.', 'If it doesn\u2019t help,', 'I\u2019ll buy it back.\u201d', '#E3ECF7')]
for i, (a, b, c, d, col) in enumerate(steps):
    x = 20 + i * 195
    p.append('<rect x="%d" y="44" width="175" height="160" rx="12" fill="%s" stroke="%s"/>' % (x, col, GREEN))
    p += [t(x + 87, 76, a, 17, weight=700), t(x + 87, 112, b, 12), t(x + 87, 130, c, 12), t(x + 87, 148, d, 12)]
    if i < 3: p.append('<path d="M%d 124 H%d" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>' % (x + 177, x + 193))
p.append(t(400, 230, 'Plan answers to the two objections you\u2019re most likely to hear, like \u201cIt costs too much.\u201d', 13, weight=700))
write(P('pitch-steps.svg'), svg(800, 244, ''.join(p), 'A four-part pitch: hook, problem, solution with benefits, and ask, with a key tracker example'))

# 3. EDGE
p = [arrow_defs(), t(400, 24, 'Teach with EDGE', 17, weight=700)]
steps = [('E', 'Explain', 'Tell how it\u2019s done', 'and why it matters.'), ('D', 'Demonstrate', 'Show it slowly while', 'you explain each step.'), ('G', 'Guide', 'They try it while you', 'coach and correct.'), ('E', 'Enable', 'They do it alone.', 'You check the result.')]
for i, (L, a, b, c) in enumerate(steps):
    x = 20 + i * 195
    p.append('<rect x="%d" y="44" width="175" height="190" rx="12" fill="#F7F5EF" stroke="%s"/>' % (x, LINE))
    p.append('<circle cx="%d" cy="84" r="28" fill="%s"/>' % (x + 87, GREEN) + t(x + 87, 95, L, 28, weight=700, fill='#FFFFFF'))
    p += [t(x + 87, 140, a, 16, weight=700), t(x + 87, 170, b, 12), t(x + 87, 188, c, 12)]
    who = ['You talk', 'You do, they watch', 'They do, you watch', 'They do it'][i]
    p.append(t(x + 87, 220, who, 11, fill='#B4531A', weight=700))
    if i < 3: p.append('<path d="M%d 84 H%d" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>' % (x + 177, x + 193))
p.append(t(400, 258, 'Decide before you start how you\u2019ll know they learned it: they show you, or explain it back.', 13, weight=700))
write(P('edge-method.svg'), svg(800, 272, ''.join(p), 'The EDGE teaching method: explain, demonstrate, guide, enable'))

# 4. Letter to the editor
p = [t(400, 24, 'Parts of a letter to the editor', 17, weight=700)]
p.append('<rect x="40" y="44" width="360" height="380" rx="6" fill="#FFFFFF" stroke="%s" stroke-width="2"/>' % DARK)
blocks = [(66, 'To the editor:', 13, True), (96, 'Our town should add a crosswalk at Oak and', 12, False), (114, '5th, next to the park.', 12, False), (150, 'Last month, I counted 40 kids crossing', 12, False), (168, 'there in one hour after school. Drivers', 12, False), (186, 'don\u2019t slow down, and two of my friends', 12, False), (204, 'were almost hit.', 12, False), (240, 'A painted crosswalk and a sign cost little', 12, False), (258, 'and could prevent a tragedy. Please bring', 12, False), (276, 'this to the next city council meeting.', 12, False), (330, 'Alex Rivera', 12, True), (348, 'Lakeside, age 14', 12, False)]
for y, txt, sz, b in blocks:
    p.append(t(64, y + 10, txt, sz, anchor='start', weight=700 if b else 400))
notes = [(110, 'Your point, in the first sentence'), (186, 'One fact or story that backs it up'), (264, 'What you want readers to do'), (344, 'Name and town (papers check)')]
for y, n in notes:
    p.append('<path d="M404 %d H460" stroke="#B4531A" stroke-width="2"/>' % y + t(468, y + 5, n, 13, anchor='start', weight=700))
p.append(t(560, 400, '150 to 250 words. Be polite, stick to one', 12) + t(560, 416, 'point, and check the paper\u2019s rules first.', 12))
write(P('letter-editor.svg'), svg(800, 436, ''.join(p), 'A sample letter to the editor with its opening point, supporting fact, request and signature labeled'))

# 5. Court of honor run sheet
p = [t(400, 24, 'A master of ceremonies run sheet', 17, weight=700)]
rows = [('7:00', 'Opening: flag ceremony', 'Color guard (Patrol 1)'), ('7:05', 'Welcome and introductions', 'MC'), ('7:10', 'Scout ranks', 'Scoutmaster'), ('7:25', 'Merit badges', 'Advancement chair'), ('7:40', 'Skit', 'Patrol 2 (backup: Patrol 3 song)'), ('7:50', 'Thank-yous and announcements', 'MC'), ('7:55', 'Closing: Scoutmaster minute', 'Scoutmaster')]
p.append('<rect x="40" y="44" width="720" height="34" fill="%s"/>' % GREEN + t(80, 66, 'Time', 13, weight=700, fill='#FFFFFF') + t(150, 66, 'Part', 13, weight=700, fill='#FFFFFF', anchor='start') + t(470, 66, 'Who', 13, weight=700, fill='#FFFFFF', anchor='start'))
for i, (a, b, c) in enumerate(rows):
    y = 78 + i * 34
    p.append('<rect x="40" y="%d" width="720" height="34" fill="%s" stroke="%s"/>' % (y, '#F7F5EF' if i % 2 else '#FFFFFF', LINE))
    p.append(t(80, y + 22, a, 13, weight=700) + t(150, y + 22, b, 13, anchor='start') + t(470, y + 22, c, 13, anchor='start'))
p.append(t(400, 340, 'Write your exact words between parts on note cards, and keep an eye on the clock.', 13, weight=700))
write(P('run-sheet.svg'), svg(800, 354, ''.join(p), 'A sample court of honor run sheet with times, parts and who leads each part'))
print('communication figures written')
