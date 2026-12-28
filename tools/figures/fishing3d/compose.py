"""Crop each render to its content, center it on a canvas of the same shape, and save a WebP in assets/fig.

Usage: python tools/figures/fishing3d/compose.py RENDERDIR
"""
import sys, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
src = sys.argv[1]
for f in sorted(os.listdir(src)):
    if not f.endswith('.png'):
        continue
    im = Image.open(os.path.join(src, f)).convert('RGBA')
    W, H = im.size
    box = im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
    im = im.crop(box)
    pad = 0.06
    s = min(W * (1 - 2 * pad) / im.width, H * (1 - 2 * pad) / im.height)
    im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    out = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    out.paste(im, ((W - im.width) // 2, (H - im.height) // 2), im)
    name = 'fishing-' + f[:-4] + '.webp'
    out.save(os.path.join(ROOT, 'assets', 'fig', name), 'WEBP', quality=86, method=6)
    print('wrote', name)
