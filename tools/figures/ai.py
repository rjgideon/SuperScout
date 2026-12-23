#!/usr/bin/env python3
"""Draw the Artificial Intelligence guide figures. Run: python3 tools/figures/ai.py assets/fig"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)

# 1. AI family (nested)
p = ['<rect x="20" y="20" width="440" height="300" rx="20" fill="#E7EFE9" stroke="%s" stroke-width="2.5"/>' % GREEN]
p += [t(240, 52, 'Artificial intelligence (AI)', 18, weight=700, fill=GREEN), t(240, 74, 'Computers doing tasks that usually need human thinking', 13)]
p.append('<rect x="60" y="94" width="360" height="206" rx="18" fill="#FBEBD9" stroke="#B4531A" stroke-width="2.5"/>')
p += [t(240, 124, 'Machine learning (ML)', 17, weight=700, fill=RUST), t(240, 146, 'Learns patterns from data instead of', 13), t(240, 162, 'following hand-written rules', 13)]
p.append('<rect x="110" y="182" width="260" height="100" rx="16" fill="#FFFFFF" stroke="#2E6DA4" stroke-width="2.5"/>')
p += [t(240, 214, 'Deep learning', 16, weight=700, fill='#2E6DA4'), t(240, 236, 'Huge networks of math "neurons":', 13), t(240, 254, 'chatbots, image and voice AI', 13)]
ox = 490
p.append(t(ox, 52, 'How powerful?', 17, anchor='start', weight=700))
rows = [('Narrow AI', 'Does one job well. Every AI today.', GREEN, 'Spam filter, maps, chatbots'), ('General AI', 'Could learn any task like a person.', '#B4531A', 'Doesn\u2019t exist yet'), ('Superintelligent AI', 'Smarter than people at everything.', '#8A3E12', 'Only an idea so far')]
for i, (a, b, c, d) in enumerate(rows):
    y = 80 + i * 80
    p.append('<rect x="%d" y="%d" width="10" height="60" rx="3" fill="%s"/>' % (ox, y, c))
    p += [t(ox + 20, y + 18, a, 15, anchor='start', weight=700), t(ox + 20, y + 38, b, 13, anchor='start'), t(ox + 20, y + 56, d, 13, anchor='start', fill='#3D4440')]
write(P('ai-family.svg'), svg(760, 340, ''.join(p), 'AI contains machine learning, which contains deep learning; narrow AI exists today while general and superintelligent AI do not'))

# 2. automation: trigger -> tasks -> workflow
p = [arrow_defs(), t(380, 30, 'Automation: a trigger starts a workflow of tasks', 17, weight=700)]
boxes = [(90, 'Trigger', 'It\u2019s 6:30 a.m.', '#F2C14E'), (270, 'Task 1', 'Turn on lights', '#E7EFE9'), (450, 'Task 2', 'Start coffee maker', '#E7EFE9'), (630, 'Task 3', 'Read the weather', '#E7EFE9')]
for x, a, b, c in boxes:
    p.append('<rect x="%d" y="60" width="150" height="84" rx="12" fill="%s" stroke="%s" stroke-width="2"/>' % (x - 75, c, GREEN))
    p += [t(x, 92, a, 16, weight=700), t(x, 118, b, 14)]
for x in (165, 345, 525):
    p.append('<path d="M%d 102 H%d" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>' % (x + 2, x + 28))
p.append('<path d="M15 160 H705" stroke="%s" stroke-width="2" stroke-dasharray="6 5"/>' % GREEN)
p.append(t(360, 184, 'The whole chain is the workflow. A variable (like today\u2019s date or the temperature)', 14))
p.append(t(360, 204, 'is a value that can change each time it runs. No human needs to press anything.', 14))
write(P('automation-flow.svg'), svg(720, 220, ''.join(p), 'An automation workflow: a 6:30 a.m. trigger starts three tasks, turning on lights, starting coffee and reading the weather'))

# 3. AI timeline
items = [(1950, 'Alan Turing asks', '"Can machines think?"'), (1956, 'The name "artificial', 'intelligence" is coined'), (1997, 'Deep Blue beats', 'the chess champion'), (2011, 'Watson wins', 'Jeopardy!'), (2016, 'AlphaGo beats', 'a Go champion'), (2022, 'Chatbots like ChatGPT', 'reach the public')]
p = [t(420, 26, 'Some milestones in AI', 17, weight=700), '<path d="M30 130 H810" stroke="%s" stroke-width="4"/>' % GREEN]
for i, (yr, a, b) in enumerate(items):
    x = 100 + i * 128
    up = i % 2 == 0
    p.append('<circle cx="%d" cy="130" r="9" fill="#F2C14E" stroke="%s" stroke-width="2.5"/>' % (x, GREEN))
    if up:
        p += [t(x, 110, str(yr), 16, weight=700, fill=GREEN), t(x, 66, a, 13), t(x, 84, b, 13)]
    else:
        p += [t(x, 162, str(yr), 16, weight=700, fill=GREEN), t(x, 188, a, 13), t(x, 206, b, 13)]
write(P('ai-timeline.svg'), svg(840, 224, ''.join(p), 'AI timeline: 1950 Turing, 1956 the term AI, 1997 Deep Blue, 2011 Watson, 2016 AlphaGo, 2022 public chatbots'))

# 4. prompts: vague vs clear
p = [panel(6, 6, 338, 230), t(175, 34, 'Vague prompt', 17, weight=700, fill=RUST)]
p.append('<rect x="30" y="52" width="290" height="44" rx="10" fill="#FBEBD9" stroke="#B4531A"/>' + t(175, 80, '"Help with my essay."', 15))
for i, ln in enumerate(['The AI has to guess the topic, length,', 'grade level and what kind of help', 'you want. You get a generic answer.']):
    p.append(t(175, 130 + i * 20, ln, 13))
ox = 350
p += [panel(ox + 6, 6, 398, 230), t(ox + 205, 34, 'Clear prompt', 17, weight=700, fill=GREEN)]
lines = ['"I\u2019m in 8th grade writing a 300-word', 'essay on why national parks matter.', 'Give me 3 ideas for a strong opening', 'sentence. Don\u2019t write the essay for me."']
p.append('<rect x="%d" y="52" width="370" height="100" rx="10" fill="#E7EFE9" stroke="%s"/>' % (ox + 20, GREEN))
for i, ln in enumerate(lines): p.append(t(ox + 205, 76 + i * 20, ln, 14))
for i, ln in enumerate(['Who you are, the task, the details,', 'the format you want and the limits.']):
    p.append(t(ox + 205, 182 + i * 20, ln, 13, weight=700))
write(P('prompts.svg'), svg(760, 242, ''.join(p), 'A vague prompt compared with a clear prompt that gives the role, task, details, format and limits'))

# 5. deepfake warning signs
p = [t(380, 28, 'Clues that a video or photo might be a deepfake', 17, weight=700)]
p.append('<rect x="30" y="50" width="250" height="230" rx="12" fill="#E7E9EB" stroke="#9AA0A6"/>')
p.append('<ellipse cx="155" cy="150" rx="62" ry="78" fill="#E8C4A0" stroke="#8A5A2B" stroke-width="2"/><ellipse cx="132" cy="135" rx="10" ry="6" fill="#fff" stroke="#3A3F44"/><ellipse cx="178" cy="138" rx="10" ry="6" fill="#fff" stroke="#3A3F44"/><circle cx="132" cy="135" r="4" fill="#3A3F44"/><circle cx="180" cy="138" r="4" fill="#3A3F44"/><path d="M135 188 Q155 200 178 186" stroke="#8A3E12" stroke-width="3" fill="none"/><path d="M93 120 Q100 60 160 64 Q215 66 218 125" fill="#5B3A1E"/>')
p.append('<path d="M92 160 q-12 6 -4 18 M218 160 q12 6 4 18" stroke="#B4531A" stroke-width="2" fill="none" stroke-dasharray="3 3"/>')
clues = ['Blinking looks odd, or eyes don\u2019t move naturally', 'Lips don\u2019t match the words', 'Blurry or flickering edges around the face or hair', 'Skin too smooth, or lighting and shadows don\u2019t match', 'The voice sounds flat or robotic', 'It shows someone saying something shocking: check', 'trusted news sources before you believe or share it']
for i, c in enumerate(clues): p.append(t(300, 76 + i * 30, ('\u2022 ' if i < 6 else '   ') + c, 14, anchor='start', weight=700 if i >= 5 else 400))
write(P('deepfake-clues.svg'), svg(760, 300, ''.join(p), 'A face with warning signs of a deepfake: odd blinking, lips not matching words, blurry edges, mismatched lighting'))
print('ai figures written')
