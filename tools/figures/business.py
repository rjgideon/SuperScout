#!/usr/bin/env python3
"""Draw the American Business guide figures. Run: python3 tools/figures/business.py assets/fig"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
out = sys.argv[1] if len(sys.argv) > 1 else 'assets/fig'
P = lambda n: os.path.join(out, n)
DARK = '#3A3F44'; BLUE = '#2E6DA4'

# 1. Circular flow
p = [arrow_defs(), arrow_defs('#2E7D4F', 'ag'), t(400, 24, 'How money and goods flow in free enterprise', 17, weight=700)]
p.append('<rect x="40" y="130" width="200" height="90" rx="14" fill="#E3ECF7" stroke="%s" stroke-width="2"/>' % BLUE + t(140, 170, 'Households', 16, weight=700) + t(140, 192, 'you and your family', 12))
p.append('<rect x="560" y="130" width="200" height="90" rx="14" fill="#FBEBD9" stroke="#B4531A" stroke-width="2"/>' + t(660, 170, 'Businesses', 16, weight=700) + t(660, 192, 'stores, factories, farms', 12))
p.append('<path d="M240 140 C 330 70, 470 70, 556 140" stroke="#2E7D4F" stroke-width="3" fill="none" marker-end="url(#ag)"/>' + t(400, 80, '$ spending on goods and services', 13, weight=700, fill='#2E7D4F'))
p.append('<path d="M560 156 C 470 110, 330 110, 244 156" stroke="#B4531A" stroke-width="3" fill="none" marker-end="url(#ah)"/>' + t(400, 146, 'goods and services', 12, fill='#B4531A'))
p.append('<path d="M560 196 C 470 240, 330 240, 244 196" stroke="#2E7D4F" stroke-width="3" fill="none" marker-end="url(#ag)"/>' + t(400, 216, '$ wages and profits', 12, fill='#2E7D4F', weight=700))
p.append('<path d="M240 212 C 330 290, 470 290, 556 212" stroke="#B4531A" stroke-width="3" fill="none" marker-end="url(#ah)"/>' + t(400, 290, 'work, ideas and savings (labor and capital)', 12, fill='#B4531A'))
p.append(t(400, 326, 'Private ownership, profit, competition and free choice keep the circle moving.', 13, weight=700))
write(P('circular-flow.svg'), svg(800, 340, ''.join(p), 'Money flows from households to businesses for goods, and from businesses to households as wages and profits'))

# 2. Five areas
p = [t(400, 24, 'The five areas of business, at a pizza shop', 17, weight=700)]
areas = [('Accounting', 'looks back', 'Recorded sales and bills', '#2E6DA4'), ('Finance', 'looks ahead', 'A loan for a new oven', '#2E7D4F'), ('Economics', 'looks around', 'Cheese prices are rising', '#B4531A'), ('Marketing', 'looks at customers', 'Tuesday specials', '#7A3B8F'), ('Management', 'looks at the team', 'Schedules and training', '#E5A61B')]
p.append('<circle cx="400" cy="200" r="54" fill="#F7F5EF" stroke="%s" stroke-width="2"/>' % DARK + t(400, 196, 'Pizza', 16, weight=700) + t(400, 216, 'shop', 16, weight=700))
import math
for i, (a, b, c, col) in enumerate(areas):
    ang = math.radians(-90 + i * 72)
    x = 400 + 210 * math.cos(ang); y = 200 + 130 * math.sin(ang)
    p.append('<path d="M%.0f %.0f L%.0f %.0f" stroke="%s" stroke-width="2"/>' % (400 + 56 * math.cos(ang), 200 + 56 * math.sin(ang), x - 60 * math.cos(ang), y - 30 * math.sin(ang), col))
    p.append('<rect x="%.0f" y="%.0f" width="170" height="64" rx="10" fill="#FFFFFF" stroke="%s" stroke-width="2"/>' % (x - 85, y - 32, col))
    p += [t('%.0f' % x, '%.0f' % (y - 10), a, 14, weight=700, fill=col), t('%.0f' % x, '%.0f' % (y + 6), b, 11, weight=700), t('%.0f' % x, '%.0f' % (y + 22), c, 11)]
write(P('five-areas.svg'), svg(800, 380, ''.join(p), 'Accounting, finance, economics, marketing and management around a pizza shop, with what each looks at'))

# 3. Financial statements
p = [t(400, 24, 'Three financial statements, one lemonade stand', 17, weight=700)]
def card(x, title, q, rows, total, col):
    g = [panel(x, 44, 248, 270), t(x + 124, 70, title, 15, weight=700, fill=col), t(x + 124, 90, q, 11)]
    for i, (a, b) in enumerate(rows):
        y = 124 + i * 26
        g.append(t(x + 18, y, a, 12, anchor='start') + t(x + 230, y, b, 12, anchor='end'))
    g.append('<path d="M%d 250 h212" stroke="%s" stroke-width="2"/>' % (x + 18, DARK) + t(x + 18, 274, total[0], 13, anchor='start', weight=700) + t(x + 230, 274, total[1], 13, anchor='end', weight=700))
    return ''.join(g)
p.append(card(16, 'Income statement', 'Did we make money?', [('Sales', '$300'), ('Lemons and sugar', '\u2212$90'), ('Cups', '\u2212$20'), ('Stand rental', '\u2212$40')], ('Profit', '$150'), '#2E7D4F'))
p.append(card(276, 'Balance sheet', 'What do we own and owe?', [('Cash', '$170'), ('Pitchers and table', '$60'), ('Owe Mom (loan)', '$50'), ('Owner\u2019s equity', '$180')], ('Assets $230', '= $50 + $180'), '#2E6DA4'))
p.append(card(536, 'Cash flow', 'Where did the cash go?', [('Started with', '$20'), ('Cash from sales', '+$300'), ('Paid suppliers', '\u2212$150'), ('Borrowed from Mom', '+$50'), ('Bought pitchers', '\u2212$50')], ('Cash now', '$170'), '#B4531A'))
p.append(t(400, 336, 'A business can show a profit and still run short of cash if customers pay late or it buys too much equipment.', 12, weight=700))
write(P('financial-statements.svg'), svg(800, 350, ''.join(p), 'A sample income statement, balance sheet and cash flow statement for a lemonade stand'))

# 4. Stock vs bond
p = [t(400, 24, 'Two ways a corporation raises money', 17, weight=700)]
p.append(panel(6, 40, 386, 240) + t(199, 66, 'Stock: you own a slice', 15, weight=700, fill='#2E7D4F'))
import math
for i in range(8):
    a0 = math.radians(i * 45 - 90); a1 = math.radians((i + 1) * 45 - 90)
    col = '#E5A61B' if i == 0 else '#F7D9A0'
    p.append('<path d="M199 160 L%.1f %.1f A70 70 0 0 1 %.1f %.1f Z" fill="%s" stroke="#FFFFFF" stroke-width="3"/>' % (199 + 70 * math.cos(a0), 160 + 70 * math.sin(a0), 199 + 70 * math.cos(a1), 160 + 70 * math.sin(a1), col))
p.append(t(199, 254, 'Shares go up or down with the company.', 11) + t(199, 270, 'You may get dividends. No promise of repayment.', 11))
p.append(panel(408, 40, 386, 240) + t(601, 66, 'Bond: you lend money', 15, weight=700, fill='#2E6DA4'))
p.append('<rect x="500" y="96" width="200" height="120" rx="8" fill="#F3EFE3" stroke="%s" stroke-width="2"/>' % DARK + t(600, 128, 'BOND', 16, weight=700) + t(600, 152, 'Pays $1,000 in 10 years', 12) + t(600, 172, 'plus 5% interest each year', 12))
p.append(t(601, 254, 'The company must pay you back with interest.', 11) + t(601, 270, 'Lower risk, but you don\u2019t own any of it.', 11))
write(P('stock-bond.svg'), svg(800, 290, ''.join(p), 'Stock as owning a slice of a company compared with a bond as a loan paid back with interest'))

# 5. Profit bar
p = [t(400, 24, 'Where a snack stand\u2019s $500 went', 17, weight=700)]
parts = [('Snacks and supplies', 350, '#B9BEC5'), ('Profit', 150, '#2E7D4F')]
x = 60
for name, amt, col in parts:
    w = 680 * amt / 500
    p.append('<rect x="%.0f" y="60" width="%.0f" height="70" fill="%s"/>' % (x, w, col) + t('%.0f' % (x + w / 2), 92, name, 14, weight=700, fill='#FFFFFF' if col != '#B9BEC5' else INK) + t('%.0f' % (x + w / 2), 114, '$%d' % amt, 14, weight=700, fill='#FFFFFF' if col != '#B9BEC5' else INK))
    x += w
p.append(t(400, 160, 'Profit = revenue \u2212 costs = $500 \u2212 $350 = $150', 14, weight=700))
p.append(t(400, 184, 'Profit margin = profit \u00f7 revenue = $150 \u00f7 $500 = 30%', 14, weight=700))
write(P('profit-bar.svg'), svg(800, 200, ''.join(p), 'A bar showing $350 of costs and $150 of profit from $500 of sales, a 30 percent profit margin'))
print('business figures written')
