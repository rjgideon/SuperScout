"""Render the Rifle Shooting guide's rifles in 3D with Blender (bpy).

Two generic youth rifles, built to real proportions in inches. A single-shot bolt-action .22 rimfire: about 34 inches
long, an 18-inch barrel, a 12-inch length of pull, open sights, a one-piece wooden stock with a pistol grip. A
break-barrel air rifle: a spring tube for an action, a barrel that hinges down at the breech to cock it, and a
muzzle shroud with the front sight. Neither copies a maker's design.

Usage (Python 3.13 with bpy):  python tools/figures/guns3d/rifle.py OUTDIR [name ...]
Writes OUTDIR/rifle-side.png, OUTDIR/airrifle-side.png and OUTDIR/rifle-hi-<part>.png, transparent, and
OUTDIR/rifle-points.json and airrifle-points.json. compose.py turns them into WebPs and saves the points.
"""
import sys, os, math, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common as C
from common import mat, tube, prim, catmull, setup, render, scene_reset, flat, rod, proj

C.OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/guns3d'
ONLY = set(sys.argv[2:])
os.makedirs(C.OUT, exist_ok=True)

HI = '#F2C14E'
WOOD = lambda: mat('wood', '#6A3E20', rough=0.4, coat=0.55)
AIRWOOD = lambda: mat('airwood', '#4E3020', rough=0.45, coat=0.4)
BLUED = lambda: mat('blued', '#3B434B', metal=0.85, rough=0.32)
BARREL = lambda: mat('barrel', '#2E353C', metal=0.9, rough=0.28)
STEEL = lambda: mat('steel', '#9AA5AE', metal=1.0, rough=0.25)
RUBBER = lambda: mat('rubber', '#1F2326', rough=0.8)
YEL = lambda: mat('hi', HI, rough=0.45)


def pick(part, hi, base):
    return YEL() if part == hi else base()


# ---------------------------------------------------------------- bolt-action .22, in inches; bore at y = 0
STOCK = [(0.3, -1.0, 'VECTOR'), (4.0, -0.8), (8.0, -0.6), (10.3, -0.42, 'VECTOR'), (26.4, -0.42, 'VECTOR'), (27.2, -0.7),
         (26.6, -1.25, 'VECTOR'), (17.0, -1.3), (13.6, -1.45, 'VECTOR'), (11.4, -1.45, 'VECTOR'), (11.1, -2.1), (10.7, -2.9),
         (10.45, -3.3, 'VECTOR'), (9.3, -3.35, 'VECTOR'), (8.9, -2.85), (6.8, -2.75), (3.4, -3.7), (0.3, -4.7, 'VECTOR')]
PAD = [(-0.5, -0.95, 'VECTOR'), (0.32, -1.0, 'VECTOR'), (0.32, -4.7, 'VECTOR'), (-0.5, -4.8, 'VECTOR'), (-0.58, -2.9)]


def bolt_rifle(hi=None):
    scene_reset()
    sm = pick('stock', hi, WOOD)
    flat(STOCK, 1.5, sm, 'stock', bevel=0.32)
    flat(PAD, 1.45, RUBBER(), 'pad', bevel=0.25)
    am = pick('action', hi, BLUED)
    rod(10.4, 17.6, 0.05, 0.5, 0.5, am, 'receiver')
    # loading port on the right side, and the bolt body inside it
    flat([(13.6, -0.05, 'VECTOR'), (16.0, -0.05, 'VECTOR'), (16.0, 0.42, 'VECTOR'), (13.6, 0.42, 'VECTOR')], 0.05, mat('port', '#14181B', rough=0.6), 'port', bevel=0.02, z=0.45)
    flat([(13.8, 0.05, 'VECTOR'), (15.8, 0.05, 'VECTOR'), (15.8, 0.32, 'VECTOR'), (13.8, 0.32, 'VECTOR')], 0.05, pick('action', hi, STEEL), 'bolt', bevel=0.02, z=0.48)
    # cocking piece at the back of the bolt
    rod(9.6, 10.4, 0.05, 0.32, 0.36, am, 'cocking')
    # bolt handle, coming out the right side and turned down, with a round knob
    bh = pick('action', hi, STEEL)
    tube(catmull([(12.3, 0.1, 0.3), (12.35, 0.0, 0.75), (12.5, -0.35, 1.05), (12.6, -0.75, 1.15)], 8), 0.11, bh, 'handle')
    prim('uv_sphere', bh, loc=(12.62, -0.82, 1.18), scale=(0.24, 0.24, 0.24))
    # trigger guard and trigger
    gm = BLUED()
    tube(catmull([(11.7, -1.45, 0), (11.6, -2.2, 0), (12.2, -2.65, 0), (13.3, -2.6, 0), (13.8, -2.1, 0), (13.9, -1.45, 0)], 8), 0.1, gm, 'guard')
    tube(catmull([(12.75, -1.45, 0), (12.7, -1.9, 0), (12.5, -2.2, 0), (12.3, -2.32, 0)], 8), 0.09, gm, 'trigger')
    # safety lever at the back of the receiver
    prim('cube', mat('safety', '#C8453A', rough=0.4), loc=(10.9, 0.62, 0.3), scale=(0.18, 0.08, 0.12), smooth=False)
    # barrel, open rear sight and a front sight on a ramp
    bm = pick('barrel', hi, BARREL)
    rod(17.6, 36.0, 0.05, 0.42, 0.34, bm, 'barrel')
    prim('cylinder', mat('bore', '#0E1113', rough=0.9), loc=(36.001, 0.05, 0), rot=(0, math.pi / 2, 0), scale=(0.14, 0.14, 0.002), vertices=24)
    sg = BLUED()
    flat([(20.2, 0.38, 'VECTOR'), (21.0, 0.38, 'VECTOR'), (21.0, 0.95, 'VECTOR'), (20.8, 0.95, 'VECTOR'), (20.6, 0.78, 'VECTOR'), (20.4, 0.95, 'VECTOR'), (20.2, 0.95, 'VECTOR')], 0.5, sg, 'rear', bevel=0.04)
    flat([(34.6, 0.3, 'VECTOR'), (35.8, 0.3, 'VECTOR'), (35.8, 0.62, 'VECTOR'), (35.0, 0.62, 'VECTOR')], 0.3, sg, 'ramp', bevel=0.04)
    flat([(35.45, 0.6, 'VECTOR'), (35.65, 0.6, 'VECTOR'), (35.65, 0.95, 'VECTOR'), (35.45, 0.95, 'VECTOR')], 0.12, sg, 'post', bevel=0.02)
    # sling swivel studs
    prim('cylinder', STEEL(), loc=(4.0, -3.85, 0), rot=(math.pi / 2, 0, 0), scale=(0.12, 0.12, 0.2), vertices=16)
    prim('cylinder', STEEL(), loc=(24.0, -1.38, 0), rot=(math.pi / 2, 0, 0), scale=(0.12, 0.12, 0.2), vertices=16)


# ---------------------------------------------------------------- break-barrel air rifle
AIRSTOCK = [(0.3, -1.1, 'VECTOR'), (4.0, -0.9), (8.0, -0.7), (10.3, -0.5, 'VECTOR'), (19.6, -0.5, 'VECTOR'), (20.4, -0.8),
            (19.8, -1.35, 'VECTOR'), (15.0, -1.45), (13.4, -1.55, 'VECTOR'), (11.4, -1.55, 'VECTOR'), (11.1, -2.2), (10.7, -3.0),
            (10.45, -3.4, 'VECTOR'), (9.3, -3.45, 'VECTOR'), (8.9, -2.95), (6.8, -2.85), (3.4, -3.8), (0.3, -4.8, 'VECTOR')]
AIRPAD = [(-0.5, -1.05, 'VECTOR'), (0.32, -1.1, 'VECTOR'), (0.32, -4.8, 'VECTOR'), (-0.5, -4.9, 'VECTOR'), (-0.58, -3.0)]


def air_rifle(hi=None):
    scene_reset()
    flat(AIRSTOCK, 1.55, pick('stock', hi, AIRWOOD), 'stock', bevel=0.32)
    flat(AIRPAD, 1.5, RUBBER(), 'pad', bevel=0.25)
    am = pick('action', hi, BLUED)
    rod(10.0, 21.6, 0.2, 0.62, 0.62, am, 'tube')
    rod(9.5, 10.0, 0.2, 0.42, 0.5, am, 'endcap')
    # breech block with its hinge pin, and the rear sight on top of it
    flat([(21.6, -0.5, 'VECTOR'), (23.2, -0.5, 'VECTOR'), (23.2, 0.55, 'VECTOR'), (21.6, 0.55, 'VECTOR')], 0.9, BLUED(), 'breech', bevel=0.12)
    prim('cylinder', STEEL(), loc=(21.95, -0.15, 0), scale=(0.2, 0.2, 0.5), vertices=24)
    flat([(22.2, 0.5, 'VECTOR'), (23.0, 0.5, 'VECTOR'), (23.0, 1.0, 'VECTOR'), (22.8, 1.0, 'VECTOR'), (22.6, 0.85, 'VECTOR'), (22.4, 1.0, 'VECTOR'), (22.2, 1.0, 'VECTOR')], 0.5, BLUED(), 'rear', bevel=0.04)
    # cocking lever line under the barrel, barrel, and a muzzle shroud with the front sight
    gm = BLUED()
    tube(catmull([(11.7, -1.55, 0), (11.6, -2.3, 0), (12.2, -2.75, 0), (13.3, -2.7, 0), (13.8, -2.2, 0), (13.9, -1.55, 0)], 8), 0.1, gm, 'guard')
    tube(catmull([(12.75, -1.55, 0), (12.7, -2.0, 0), (12.5, -2.3, 0), (12.3, -2.42, 0)], 8), 0.09, gm, 'trigger')
    bm = pick('barrel', hi, BARREL)
    rod(23.2, 34.6, 0.0, 0.32, 0.3, bm, 'barrel')
    rod(34.6, 36.4, 0.0, 0.42, 0.42, pick('barrel', hi, BLUED), 'shroud')
    flat([(35.6, 0.4, 'VECTOR'), (35.85, 0.4, 'VECTOR'), (35.85, 0.85, 'VECTOR'), (35.6, 0.85, 'VECTOR')], 0.14, BLUED(), 'post', bevel=0.02)
    prim('cylinder', mat('bore', '#0E1113', rough=0.9), loc=(36.401, 0, 0), rot=(0, math.pi / 2, 0), scale=(0.1, 0.1, 0.002), vertices=24)


VIEW = dict(target=(17.8, -1.9, 0), cam_dir=(0.0, 0.16, 1.0), ortho=39.0)
SPOTS = {
    'rifle': {'butt': (-0.1, -2.9, 0.75), 'stock': (4.5, -2.3, 0.78), 'comb': (6.5, -0.72, 0.4), 'grip': (10.1, -2.6, 0.78),
              'trigger': (12.4, -2.25, 0.1), 'bolt': (12.62, -0.82, 1.4), 'action': (16.6, 0.05, 0.5), 'rear': (20.6, 0.9, 0.25),
              'forend': (22.0, -0.9, 0.78), 'barrel': (30.0, 0.05, 0.38), 'front': (35.55, 0.95, 0.06), 'safety': (10.9, 0.7, 0.42)},
    'airrifle': {'stock': (4.5, -2.4, 0.78), 'action': (16.5, 0.2, 0.62), 'hinge': (21.95, -0.15, 0.5), 'barrel': (29.0, 0.0, 0.3),
                 'rear': (22.6, 0.95, 0.25), 'front': (35.7, 0.85, 0.07)}}
POINTS = {}


def shot(name, build, hi, spots, W, H, samples, line):
    build(hi)
    setup(VIEW['target'], VIEW['cam_dir'], VIEW['ortho'], W, H, samples=samples, line=line, sun_dir=(-0.3, 0.8, 1.0), world=0.9, sun=2.6)
    render(name)
    POINTS[name] = {k: proj(p, VIEW['target'], VIEW['cam_dir'], VIEW['ortho'], W, H) for k, p in spots.items()}
    POINTS[name]['size'] = [W, H]


SCENES = {'rifle-side': lambda: shot('rifle-side', bolt_rifle, None, SPOTS['rifle'], 1800, 400, 64, 1.6),
          'airrifle-side': lambda: shot('airrifle-side', air_rifle, None, SPOTS['airrifle'], 1800, 400, 64, 1.6)}
for part in ('stock', 'action', 'barrel'):
    SCENES['rifle-hi-' + part] = (lambda part=part: shot('rifle-hi-' + part, bolt_rifle, part, SPOTS['rifle'], 900, 200, 32, 1.0))

pf = os.path.join(C.OUT, 'rifle-points.json')
if os.path.exists(pf):
    POINTS.update(json.load(open(pf)))
for name, fn in SCENES.items():
    if ONLY and name not in ONLY:
        continue
    fn()
json.dump(POINTS, open(pf, 'w'), indent=1)
