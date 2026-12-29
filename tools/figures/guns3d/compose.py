"""Turn the gun renders into WebPs for the site, cropped to the gun, and save where each part now sits.

Usage:  python3 tools/figures/guns3d/compose.py RENDERDIR GUN
Reads RENDERDIR/<GUN>-side.png, <GUN>-hi-*.png and <GUN>-points.json; writes assets/fig/<GUN>-side.webp,
assets/fig/<GUN>-hi-*.webp and tools/figures/guns3d/<GUN>-points.json (points in the cropped pictures).
"""
import sys, os, json, glob
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
src, gun = sys.argv[1], sys.argv[2]
pts = json.load(open(os.path.join(src, gun + '-points.json')))
out = {}
side = Image.open(os.path.join(src, gun + '-side.png'))
x0, y0, x1, y1 = side.getbbox()
W, H = side.size
pad = 12
box = (max(0, x0 - pad), max(0, y0 - pad), min(W, x1 + pad), min(H, y1 + pad))
fx, fy = box[0] / W, box[1] / H
for path in sorted(glob.glob(os.path.join(src, gun + '-*.png'))):
    name = os.path.basename(path)[:-4]
    if name not in pts:
        continue
    im = Image.open(path)
    w, h = im.size
    b = (round(fx * w), round(fy * h), round(box[2] / W * w), round(box[3] / H * h))
    im.crop(b).save(os.path.join(ROOT, 'assets', 'fig', name + '.webp'), quality=84, method=6)
    out[name] = {k: ([round(v[0] - b[0], 1), round(v[1] - b[1], 1)] if k != 'size' else [b[2] - b[0], b[3] - b[1]]) for k, v in pts[name].items()}
json.dump(out, open(os.path.join(ROOT, 'tools', 'figures', 'guns3d', gun + '-points.json'), 'w'), indent=1)
print({k: v['size'] for k, v in out.items()})
