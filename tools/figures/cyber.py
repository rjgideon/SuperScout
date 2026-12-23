#!/usr/bin/env python3
"""Draw the Cybersecurity guide figures. Run: python3 tools/figures/cyber.py assets/fig"""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
BLUE = '#2E6DA4'

# 1. CIA triad
p = [t(300, 34, 'The C.I.A. Triad', 20, weight=700), t(300, 58, 'Three things cybersecurity protects', 15, fill='#3D4440')]
p.append('<path d="M300 130 L150 300 M300 130 L450 300 M150 300 H450" stroke="%s" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/>' % GREEN)
for (x, y, name, l1, l2) in [(300, 120, 'Confidentiality', 'Only the right people', 'can see it'), (150, 300, 'Integrity', 'Nobody changed it', 'without permission'), (450, 300, 'Availability', 'It works when', 'you need it')]:
    p.append('<rect x="%d" y="%d" width="200" height="86" rx="14" fill="#E7EFE9" stroke="%s" stroke-width="2.5"/>' % (x - 100, y - 43, GREEN))
    p += [t(x, y - 14, name, 17, weight=700, fill=GREEN), t(x, y + 8, l1, 14), t(x, y + 26, l2, 14)]
p += [t(300, 380, 'Example: a hacker reading your messages breaks confidentiality, changing your', 13, fill='#3D4440'), t(300, 398, 'grades breaks integrity, and knocking a website offline breaks availability.', 13, fill='#3D4440')]
write(P('cia-triad.svg'), svg(600, 412, ''.join(p), 'The CIA triad: confidentiality, integrity and availability'))

# 2. phishing email with red flags (fictional)
p = ['<rect x="20" y="20" width="460" height="330" rx="10" fill="#FFFFFF" stroke="#9AA0A6" stroke-width="2"/>', '<rect x="20" y="20" width="460" height="40" rx="10" fill="#E7E9EB"/>']
p += [t(36, 46, 'From: GameZone Support &lt;support@gamezone-prizes.co&gt;', 14, anchor='start')]
p += [t(36, 84, 'Subject: URGENT!!! Your account will be DELETED', 15, anchor='start', weight=700)]
lines = ['Dear Player,', 'We detected strange activity. Verify your', 'account in 24 HOURS or lose all your skins!', '', 'Log in here: gamezone-login-verify.net', '', 'Also enter your password and your parent\u2019s', 'card number to claim your FREE 5,000 coins.']
for i, ln in enumerate(lines): p.append(t(36, 120 + i * 24, ln, 14, anchor='start', fill=BLUE if 'verify.net' in ln else INK))
flags = [(110, 46, 'Odd sender address'), (150, 84, 'Panic and urgency'), (150, 120, 'No real name'), (160, 216, 'Link to a look-alike site'), (176, 276, 'Asks for passwords or money')]
for i, (yy, ay, txt) in enumerate(flags):
    y = 40 + i * 64
    p.append('<circle cx="520" cy="%d" r="14" fill="#E5484D"/>' % y + t(520, y + 5, str(i + 1), 14, fill='#fff', weight=700))
    p.append(t(542, y + 5, txt, 14, anchor='start', weight=700, fill=RUST))
p.append(t(250, 375, 'A made-up example. Real phishing can look much more polished.', 13, fill='#3D4440'))
write(P('phishing.svg'), svg(800, 390, ''.join(p), 'A made-up phishing email with five warning signs numbered: odd sender, urgency, no real name, look-alike link, asks for passwords or money'))

# 3. HTTPS padlock
p = ['<rect x="20" y="20" width="620" height="60" rx="30" fill="#F1F3F4" stroke="#C7CBD0"/>']
p.append('<g transform="translate(52,50)"><rect x="-9" y="-3" width="18" height="15" rx="2" fill="%s"/><path d="M-5 -3 V-8 A5 5 0 0 1 5 -8 V-3" fill="none" stroke="%s" stroke-width="2.5"/></g>' % (GREEN, GREEN))
p.append(t(74, 56, '<tspan font-weight="700" fill="#1F4D3A">https://</tspan>www.scouting.org', 18, anchor='start'))
p.append(t(36, 120, 'Look for both:', 16, anchor='start', weight=700))
p.append(t(36, 146, '1. The padlock (or a "tune" icon) next to the address', 15, anchor='start'))
p.append(t(36, 170, '2. An address that starts with https:// (the s means secure)', 15, anchor='start'))
p.append(t(36, 200, 'HTTPS means the connection is encrypted. It does not prove the site is honest,', 14, anchor='start', fill=RUST))
p.append(t(36, 220, 'so still check that the address is spelled right.', 14, anchor='start', fill=RUST))
write(P('https-padlock.svg'), svg(660, 240, ''.join(p), 'A browser address bar showing a padlock and an https address'))

# 4. passwords
p = [panel(6, 6, 318, 200), t(165, 34, 'Weak', 18, weight=700, fill=RUST)]
for i, w in enumerate(['password123', 'Fluffy2012', 'qwerty']):
    p.append('<rect x="60" y="%d" width="210" height="32" rx="6" fill="#FBEBD9" stroke="#B4531A"/>' % (52 + i * 42) + t(165, 74 + i * 42, w, 16))
ox = 330
p += [panel(ox + 6, 6, 318, 200), t(ox + 165, 34, 'Strong', 18, weight=700, fill=GREEN)]
p.append('<rect x="%d" y="52" width="270" height="32" rx="6" fill="#E7EFE9" stroke="#1F4D3A"/>' % (ox + 30) + t(ox + 165, 74, 'canoe-maple-lantern-42', 16))
p.append(t(ox + 165, 112, 'Long passphrase: 4 random words', 14)); p.append(t(ox + 165, 132, 'plus a number. Easy to remember,', 14)); p.append(t(ox + 165, 152, 'very hard to guess.', 14))
p.append(t(ox + 165, 186, 'Use a different one for every account.', 13, weight=700))
p.append(t(165, 186, 'Short, common, or about you', 13, weight=700))
write(P('passwords.svg'), svg(660, 212, ''.join(p), 'Weak passwords compared with a strong passphrase of four random words and a number'))

# 5. MFA
p = [t(330, 28, 'Multi-factor authentication: two kinds of proof', 17, weight=700)]
boxes = [(110, 'Something you know', 'Password'), (330, 'Something you have', 'Phone app code'), (550, 'Something you are', 'Fingerprint or face')]
for x, a, b in boxes:
    p.append('<rect x="%d" y="50" width="190" height="150" rx="12" fill="%s" stroke="%s"/>' % (x - 95, PANEL, LINE))
    p.append(t(x, 76, a, 15, weight=700)); p.append(t(x, 188, b, 14))
p.append('<rect x="70" y="110" width="80" height="26" rx="5" fill="#fff" stroke="#1B1F1D"/>' + t(110, 129, '\u2022\u2022\u2022\u2022\u2022\u2022', 18))
p.append('<rect x="298" y="88" width="64" height="92" rx="9" fill="#2B2B2B"/><rect x="303" y="96" width="54" height="72" fill="#E7EFE9"/>' + t(330, 128, '482', 14, weight=700) + t(330, 146, '913', 14, weight=700))
p.append('<g transform="translate(550,134)" fill="none" stroke="#1F4D3A" stroke-width="2.2">' + ''.join('<ellipse rx="%d" ry="%d"/>' % (8 + i * 6, 11 + i * 7) for i in range(4)) + '</g>')
p.append(t(330, 226, 'A thief who steals your password still can\u2019t get in without the second factor.', 14, fill=GREEN, weight=700))
write(P('mfa.svg'), svg(660, 240, ''.join(p), 'Three kinds of proof for multi-factor authentication: a password, a code from a phone, a fingerprint'))

# 6. Caesar cipher wheel (shift 3)
p = []
cx, cy = 200, 200
p.append('<circle cx="%d" cy="%d" r="170" fill="#E7EFE9" stroke="%s" stroke-width="3"/><circle cx="%d" cy="%d" r="120" fill="#FFFFFF" stroke="%s" stroke-width="3"/><circle cx="%d" cy="%d" r="70" fill="#E7EFE9" stroke="%s" stroke-width="2"/>' % (cx, cy, GREEN, cx, cy, GREEN, cx, cy, GREEN))
for i in range(26):
    a = -math.pi / 2 + i * 2 * math.pi / 26
    p.append(t(round(cx + 145 * math.cos(a), 1), round(cy + 145 * math.sin(a) + 6, 1), chr(65 + i), 17, weight=700))
    p.append(t(round(cx + 95 * math.cos(a), 1), round(cy + 95 * math.sin(a) + 6, 1), chr(65 + (i + 3) % 26), 17, weight=700, fill=RUST))
p.append(t(cx, cy - 6, 'Shift 3', 16, weight=700)); p.append(t(cx, cy + 16, 'A becomes D', 13))
p.append(t(410, 120, 'Plain message:', 15, anchor='start', weight=700)); p.append(t(410, 146, 'BE PREPARED', 22, anchor='start'))
p.append(t(410, 196, 'Encrypted:', 15, anchor='start', weight=700, fill=RUST)); p.append(t(410, 222, 'EH SUHSDUHG', 22, anchor='start', fill=RUST))
p.append(t(410, 272, 'Weakness: there are only', 14, anchor='start')); p.append(t(410, 292, '25 possible shifts, so a', 14, anchor='start')); p.append(t(410, 312, 'computer cracks it instantly.', 14, anchor='start'))
write(P('caesar-wheel.svg'), svg(640, 400, ''.join(p), 'A Caesar cipher wheel with a shift of 3, turning BE PREPARED into EH SUHSDUHG'))

# 7. hash integrity
p = [t(330, 28, 'A checksum (hash) is a fingerprint for a file', 17, weight=700)]
rows = [('Meet at the trailhead at 7', '3f9a\u2026c21e', GREEN), ('Meet at the trailhead at 8', 'b07d\u20264a90', RUST)]
for i, (msg, h, col) in enumerate(rows):
    y = 60 + i * 90
    p.append('<rect x="20" y="%d" width="270" height="50" rx="8" fill="%s" stroke="%s"/>' % (y, PANEL, LINE) + t(155, y + 31, msg, 15))
    p.append('<path d="M300 %d H380" stroke="%s" stroke-width="3" marker-end="url(#ah)"/>' % (y + 25, '#B4531A'))
    p.append('<rect x="390" y="%d" width="110" height="50" rx="8" fill="#2B2B2B"/>' % y + t(445, y + 31, 'SHA-256', 14, fill='#fff', weight=700))
    p.append(t(520, y + 31, h, 16, anchor='start', weight=700, fill=col))
p.insert(0, arrow_defs())
p.append(t(330, 245, 'Change one character and the whole checksum changes,', 14)); p.append(t(330, 265, 'so you can tell the file was altered.', 14))
write(P('hash-check.svg'), svg(660, 280, ''.join(p), 'Two messages that differ by one character produce completely different SHA-256 checksums'))

# 8. public wifi
p = [t(330, 28, 'Public Wi-Fi: who else is listening?', 17, weight=700)]
p.append('<g transform="translate(330,150)" fill="none" stroke="#1F4D3A" stroke-width="4" stroke-linecap="round"><path d="M-40 -20 A57 57 0 0 1 40 -20"/><path d="M-26 -6 A37 37 0 0 1 26 -6"/><path d="M-12 8 A17 17 0 0 1 12 8"/></g><circle cx="330" cy="166" r="6" fill="#1F4D3A"/>')
p.append(t(330, 200, 'Free_Cafe_WiFi', 14, weight=700))
p.append('<rect x="60" y="90" width="120" height="80" rx="6" fill="#2B2B2B"/><rect x="66" y="96" width="108" height="62" fill="#CFE3F2"/><rect x="40" y="170" width="160" height="10" rx="3" fill="#6B7075"/>' + t(120, 205, 'You', 14, weight=700))
p.append('<circle cx="540" cy="110" r="22" fill="#3A3F44"/><path d="M500 180 Q540 120 580 180 Z" fill="#3A3F44"/><path d="M520 104 h40" stroke="#E5484D" stroke-width="6"/>' + t(540, 205, 'Fake hotspot or snooper', 14, weight=700, fill=RUST))
p.append('<path d="M190 120 H270 M390 120 H490" stroke="#B4531A" stroke-width="2.5" stroke-dasharray="6 5"/>')
tips = ['Risk 1: a fake hotspot with a real-sounding name', 'Risk 2: others on the network may see unencrypted traffic', 'Safer: use your phone\u2019s hotspot or a VPN, stick to https sites,', 'and save banking and passwords for a trusted network']
for i, tip in enumerate(tips): p.append(t(330, 240 + i * 20, tip, 14, weight=700 if i < 2 else 400))
write(P('public-wifi.svg'), svg(660, 330, ''.join(p), 'A laptop on free cafe Wi-Fi with a snooper or fake hotspot nearby, and tips for staying safe'))
print('cyber figures written')
