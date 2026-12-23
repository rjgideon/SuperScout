#!/usr/bin/env python3
"""Draw the Digital Technology guide figures. Run: python3 tools/figures/digital.py assets/fig"""
import os, sys, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
BLUE = '#2E6DA4'

# 1. digitizing text, pictures and sound
p = [t(390, 26, 'Computers store everything as numbers', 17, weight=700)]
# text
p.append(panel(6, 44, 250, 250)); p.append(t(131, 70, 'Text', 16, weight=700))
for i, (ch, code) in enumerate([('S', 83), ('C', 67), ('O', 79), ('U', 85), ('T', 84)]):
    y = 90 + i * 34
    p.append('<rect x="40" y="%d" width="34" height="28" rx="4" fill="#E7EFE9" stroke="%s"/>' % (y, GREEN) + t(57, y + 21, ch, 18, weight=700))
    p.append(t(90, y + 20, '\u2192 %d \u2192 %s' % (code, format(code, '08b')), 14, anchor='start'))
p.append(t(131, 284, 'Each letter has a code (ASCII)', 12))
# picture
ox = 264
p.append(panel(ox + 6, 44, 250, 250)); p.append(t(ox + 131, 70, 'Pictures', 16, weight=700))
smile = ['.XX...XX.', 'XXXX.XXXX', 'XXXXXXXXX', 'XXXXXXXXX', '.XXXXXXX.', '..XXXXX..', '...XXX...', '....X....']
for r, row in enumerate(smile):
    for c, ch in enumerate(row):
        p.append('<rect x="%d" y="%d" width="16" height="16" fill="%s" stroke="#D9D4C7"/>' % (ox + 22 + c * 16, 96 + r * 16, '#B4531A' if ch == 'X' else '#FFFFFF'))
p.append(t(ox + 212, 150, '1 = red', 13)); p.append(t(ox + 212, 170, '0 = white', 13))
p.append(t(ox + 131, 268, 'Tiny squares called pixels;', 12)); p.append(t(ox + 131, 284, 'color pictures store a number for each color', 12))
# sound
ox = 528
p.append(panel(ox + 6, 44, 250, 250)); p.append(t(ox + 131, 70, 'Sound', 16, weight=700))
pts = []
for i in range(0, 201, 2):
    x = ox + 30 + i; y = 170 - 50 * math.sin(i / 200 * 3 * math.pi) * (0.6 + 0.4 * math.cos(i / 60))
    pts.append('%.1f,%.1f' % (x, y))
p.append('<polyline points="%s" fill="none" stroke="#9AA0A6" stroke-width="2"/>' % ' '.join(pts))
for i in range(0, 201, 20):
    x = ox + 30 + i; y = 170 - 50 * math.sin(i / 200 * 3 * math.pi) * (0.6 + 0.4 * math.cos(i / 60))
    p.append('<path d="M%d 170 V%.1f" stroke="%s" stroke-width="2"/><circle cx="%d" cy="%.1f" r="4" fill="#B4531A"/>' % (x, y, GREEN, x, y))
p.append(t(ox + 131, 252, 'Measure the wave thousands of', 12)); p.append(t(ox + 131, 268, 'times a second (samples) and', 12)); p.append(t(ox + 131, 284, 'store each height as a number', 12))
write(P('digitize.svg'), svg(790, 304, ''.join(p), 'Text stored as letter codes, a picture stored as pixels, and sound stored as measured samples'))

# 2. lossless vs lossy
random.seed(4)
p = [panel(6, 6, 300, 250), t(156, 34, 'Original', 16, weight=700)]
def tree(ox, oy, block=1):
    g = []
    for r in range(16):
        for c in range(16):
            x, y = c, r
            dx = abs(x - 7.5); inside = (y < 12 and dx < (y + 1) * 0.55) or (12 <= y < 16 and dx < 1.2)
            col = '#2E7D4F' if (inside and y < 12) else ('#7A4A1E' if inside else '#CFE3F2')
            g.append((c, r, col))
    if block > 1:
        out = []
        for r in range(0, 16, block):
            for c in range(0, 16, block):
                cols = [col for (cc, rr, col) in g if r <= rr < r + block and c <= cc < c + block]
                main = max(set(cols), key=cols.count)
                out.append((c, r, main, block))
        return ''.join('<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>' % (ox + c * 10, oy + r * 10, b * 10, b * 10, col) for (c, r, col, b) in out)
    return ''.join('<rect x="%d" y="%d" width="10" height="10" fill="%s"/>' % (ox + c * 10, oy + r * 10, col) for (c, r, col) in g)
p.append(tree(76, 50))
p.append(t(156, 232, '100% of the detail', 13))
p += [panel(316, 6, 300, 250), t(466, 34, 'Lossless (PNG, ZIP)', 16, weight=700, fill=GREEN), tree(386, 50), t(466, 232, 'Smaller file, every detail kept', 13)]
p += [panel(626, 6, 300, 250), t(776, 34, 'Lossy (JPEG, MP3)', 16, weight=700, fill=RUST), tree(696, 50, 2), t(776, 232, 'Much smaller, some detail lost', 13)]
write(P('lossy-lossless.svg'), svg(932, 262, ''.join(p), 'An original picture, a lossless copy that looks identical, and a lossy copy that is blocky'))

# 3. LAN vs WAN
p = [arrow_defs(), t(400, 26, 'LAN and WAN', 17, weight=700)]
def house(x, y, label):
    return ('<path d="M%d %d l90 -60 l90 60 v110 h-180 z" fill="%s" stroke="%s" stroke-width="2"/>' % (x, y, PANEL, GREEN)) + t(x + 90, y + 100, label, 13, weight=700)
p.append(house(20, 110, 'Your home LAN'))
p.append('<rect x="92" y="120" width="36" height="22" rx="3" fill="%s"/>' % GREEN + t(110, 136, 'router', 10, fill='#fff'))
for (x, y, lb) in [(40, 170, 'laptop'), (98, 180, 'phone'), (150, 170, 'TV')]:
    p.append('<rect x="%d" y="%d" width="30" height="20" rx="3" fill="#CFE3F2" stroke="#2E4E6B"/><path d="M110 142 L%d %d" stroke="#B4531A" stroke-width="1.5" stroke-dasharray="3 3"/>' % (x, y, x + 15, y))
p.append(house(600, 110, 'School LAN'))
p.append('<rect x="672" y="120" width="36" height="22" rx="3" fill="%s"/>' % GREEN + t(690, 136, 'router', 10, fill='#fff'))
p.append('<ellipse cx="400" cy="150" rx="150" ry="70" fill="#E7EFE9" stroke="%s" stroke-width="2"/>' % GREEN)
p.append(t(400, 140, 'WAN: the internet', 16, weight=700, fill=GREEN)); p.append(t(400, 162, 'connects networks across', 13)); p.append(t(400, 178, 'cities and countries', 13))
p.append('<path d="M130 131 H250 M550 131 H670" stroke="#B4531A" stroke-width="3"/>')
p.append(t(400, 260, 'A local area network (LAN) covers one home, school or building.', 13))
p.append(t(400, 278, 'A wide area network (WAN) links many LANs over long distances.', 13))
write(P('lan-wan.svg'), svg(800, 290, ''.join(p), 'A home network and a school network, each a LAN, connected through the internet, a WAN'))

# 4. CPU and memory
p = [arrow_defs(), t(380, 26, 'How a computer runs an app', 17, weight=700)]
blocks = [(90, 'Storage', 'Drive or flash: the app', 'is saved here when off', '#E7E9EB'), (290, 'Memory (RAM)', 'App is loaded here', 'to run fast', '#E7EFE9'), (490, 'CPU', 'Runs instructions,', 'billions a second', '#F2C14E'), (680, 'Screen, speaker', 'Shows the results', '', '#FBEBD9')]
for x, a, b, c, col in blocks:
    p.append('<rect x="%d" y="54" width="160" height="96" rx="12" fill="%s" stroke="%s" stroke-width="2"/>' % (x - 80, col, GREEN))
    p += [t(x, 84, a, 15, weight=700), t(x, 108, b, 12), t(x, 126, c, 12)]
for x1, x2 in ((170, 210), (370, 410), (570, 600)):
    p.append('<path d="M%d 102 H%d" stroke="#B4531A" stroke-width="3" marker-end="url(#ah)"/>' % (x1 + 2, x2 - 4))
p.append(t(380, 180, 'Fetch an instruction from memory, decode it, execute it, repeat.', 14, weight=700))
write(P('cpu-memory.svg'), svg(760, 196, ''.join(p), 'An app moves from storage into memory, the CPU runs its instructions, and the results show on the screen'))

# 5. barcode, QR, RFID
p = [panel(6, 6, 250, 250), t(131, 34, 'Barcode', 16, weight=700)]
random.seed(7); x = 40
while x < 220:
    w = random.choice([2, 2, 3, 4]); p.append('<rect x="%d" y="54" width="%d" height="100" fill="#1B1F1D"/>' % (x, w)); x += w + random.choice([2, 3, 4])
p += [t(131, 172, '0 12345 67890 5', 13), t(131, 202, 'Holds a short number', 13), t(131, 220, 'Groceries, library books', 13, weight=700)]
ox = 262
p += [panel(ox + 6, 6, 250, 250), t(ox + 131, 34, 'QR code', 16, weight=700)]
random.seed(3)
for r in range(21):
    for c in range(21):
        finder = (r < 7 and c < 7) or (r < 7 and c > 13) or (r > 13 and c < 7)
        if finder:
            rr = r if r < 7 else r - 14; cc = c if c < 7 else c - 14
            on = rr in (0, 6) or cc in (0, 6) or (2 <= rr <= 4 and 2 <= cc <= 4)
        else:
            on = random.random() < 0.45
        if on: p.append('<rect x="%d" y="%d" width="6" height="6" fill="#1B1F1D"/>' % (ox + 68 + c * 6, 48 + r * 6))
p += [t(ox + 131, 202, 'Holds a web address or text', 13), t(ox + 131, 220, 'Menus, tickets, links', 13, weight=700)]
ox = 524
p += [panel(ox + 6, 6, 250, 250), t(ox + 131, 34, 'RFID tag', 16, weight=700)]
p.append('<rect x="%d" y="60" width="150" height="96" rx="10" fill="#FFFFFF" stroke="#9AA0A6" stroke-width="2"/>' % (ox + 56))
p.append('<rect x="%d" y="72" width="126" height="72" rx="6" fill="none" stroke="#C87533" stroke-width="3"/><rect x="%d" y="82" width="106" height="52" rx="5" fill="none" stroke="#C87533" stroke-width="3"/><rect x="%d" y="100" width="20" height="16" fill="#2B2B2B"/>' % (ox + 68, ox + 78, ox + 121))
p += [t(ox + 131, 184, 'A tiny chip and antenna', 13), t(ox + 131, 202, 'answer a reader by radio', 13), t(ox + 131, 220, 'Toll tags, ID badges, race bibs', 13, weight=700)]
write(P('barcode-qr-rfid.svg'), svg(786, 262, ''.join(p), 'A barcode, a QR code and an RFID tag, with what each holds and where it is used'))

# 6. packets
p = [arrow_defs(), t(400, 26, 'Data travels the internet in small packets', 17, weight=700)]
p.append('<rect x="20" y="90" width="110" height="70" rx="8" fill="#CFE3F2" stroke="#2E4E6B"/>' + t(75, 130, 'Your photo', 13, weight=700))
p.append('<rect x="664" y="90" width="130" height="70" rx="8" fill="#CFE3F2" stroke="#2E4E6B"/>' + t(729, 130, 'Friend\u2019s phone', 13, weight=700))
routers = [(260, 70), (260, 180), (420, 60), (420, 190), (560, 120)]
for x, y in routers: p.append('<circle cx="%d" cy="%d" r="16" fill="%s"/>' % (x, y, GREEN))
paths = [[(130, 110), (260, 70), (420, 60), (560, 120), (664, 115)], [(130, 140), (260, 180), (420, 190), (560, 120), (664, 135)]]
for path in paths:
    p.append('<polyline points="%s" fill="none" stroke="#9AA0A6" stroke-width="2"/>' % ' '.join('%d,%d' % q for q in path))
for i, (x, y) in enumerate([(195, 82), (340, 58), (340, 192), (490, 92), (490, 160)]):
    p.append('<rect x="%d" y="%d" width="28" height="20" rx="3" fill="#F2C14E" stroke="#8A6D12"/>' % (x - 14, y - 10) + t(x, y + 5, str(i + 1), 12, weight=700))
p.append(t(400, 240, 'Packets can take different routes through routers, then get put back in order.', 14))
p.append(t(400, 260, 'Wi-Fi, cell signals, copper cables and fiber-optic light all carry packets.', 14))
write(P('packets.svg'), svg(800, 276, ''.join(p), 'A photo split into numbered packets that take different routes through routers and are reassembled'))
print('digital figures written')
