"""Shared helpers for the hand-drawn SVG figures in assets/fig/."""
F = 'font-family="Source Sans 3, Arial, sans-serif"'
BOARD = '#2E7D4F'; CU = '#C87533'; SOL = '#B9BEC5'; SOLD = '#8E949C'
INK = '#1B1F1D'; GREEN = '#1F4D3A'; RUST = '#8A3E12'; PANEL = '#F7F5EF'; LINE = '#D9D4C7'

def svg(w, h, body, title):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" role="img" aria-label="%s"><title>%s</title>'
            '<rect width="%d" height="%d" fill="#FFFFFF"/>%s</svg>\n') % (w, h, title, title, w, h, body)

def t(x, y, s, size=15, anchor='middle', weight=400, fill=INK):
    return '<text x="%s" y="%s" %s font-size="%s" font-weight="%s" text-anchor="%s" fill="%s">%s</text>' % (x, y, F, size, weight, anchor, fill, s)

def panel(x, y, w, h):
    return '<rect x="%s" y="%s" width="%s" height="%s" rx="10" fill="%s" stroke="%s"/>' % (x, y, w, h, PANEL, LINE)

def iron(x, y, ang=-35, s=0.7):
    """Soldering iron with its tip at (x, y)."""
    return ('<g transform="translate(%s,%s) rotate(%s) scale(%s)"><path d="M0 0 L-6 -40 L6 -40 Z" fill="#6B7075"/>'
            '<rect x="-9" y="-110" width="18" height="70" rx="4" fill="#3A3F44"/><rect x="-12" y="-170" width="24" height="62" rx="8" fill="#1F4D3A"/></g>') % (x, y, ang, s)

def arrow_defs(color='#B4531A', id='ah'):
    return '<defs><marker id="%s" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="%s"/></marker></defs>' % (id, color)

def write(path, content):
    open(path, 'w', encoding='utf-8').write(content)
