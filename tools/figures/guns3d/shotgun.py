"""Render the Shotgun Shooting guide's pump shotgun in 3D with Blender (bpy).

A generic youth 20-gauge pump-action shotgun, built to real proportions in inches: about 38 inches long overall,
a 22-inch barrel with a vent rib and a front bead, a 13-inch length of pull, a magazine tube under the barrel and a
grooved forearm around it. It copies no maker's design.

Usage (Python 3.13 with bpy):  python tools/figures/guns3d/shotgun.py OUTDIR [name ...]
Writes OUTDIR/shotgun-side.png (the whole gun) and OUTDIR/shotgun-hi-<part>.png (one part yellow) with transparent
backgrounds, and OUTDIR/shotgun-points.json: where each part sits in those pictures, for the labels and arrows.
compose.py turns them into assets/fig/shotgun-*.webp and assets/fig/shotgun-parts.svg.
"""
import sys, os, math, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common as C
from common import mat, tube, prim, surface, catmull, link, setup, render, scene_reset
import bpy
from mathutils import Vector

C.OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/guns3d'
ONLY = set(sys.argv[2:])
os.makedirs(C.OUT, exist_ok=True)

HI = '#F2C14E'
WOOD = lambda: mat('wood', '#6E3F22', rough=0.38, coat=0.6)
BLUED = lambda: mat('blued', '#3B434B', metal=0.85, rough=0.32)
BARREL = lambda: mat('barrel', '#2E353C', metal=0.9, rough=0.28)
RUBBER = lambda: mat('rubber', '#1F2326', rough=0.8)
YEL = lambda: mat('hi', HI, rough=0.45)


def pick(part, hi, base):
    return YEL() if part == hi else base()


def flat(points, thick, m, name, bevel=0.12, z=0.0):
    """A smooth closed outline in the XY plane, extruded to a thickness and rounded at the edges."""
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions = '2D'
    cu.fill_mode = 'BOTH'
    cu.extrude = thick / 2 - bevel
    cu.bevel_depth = bevel
    cu.bevel_resolution = 4
    cu.resolution_u = 16
    sp = cu.splines.new('BEZIER')
    sp.bezier_points.add(len(points) - 1)
    for i, p in enumerate(points):
        bp = sp.bezier_points[i]
        bp.co = (p[0], p[1], 0)
        kind = p[2] if len(p) > 2 else 'AUTO'
        bp.handle_left_type = bp.handle_right_type = kind
    sp.use_cyclic_u = True
    ob = link(bpy.data.objects.new(name, cu))
    ob.location.z = z
    ob.data.materials.append(m)
    return ob


def rod(x0, x1, y, r0, r1, m, name, z=0.0, seg=48):
    """A round bar along X from x0 to x1, its radius going from r0 to r1."""
    def f(u, v):
        x = x0 + (x1 - x0) * u
        r = r0 + (r1 - r0) * u
        a = v * 2 * math.pi
        return (x, y + r * math.cos(a), z + r * math.sin(a))
    ob = surface(f, 24, seg, m, name)
    for x, r in ((x0, r0), (x1, r1)):
        prim('cylinder', m, loc=(x, y, z), rot=(0, math.pi / 2, 0), scale=(r, r, 0.001), vertices=seg)
    return ob


# ---------------------------------------------------------------- the shotgun, in inches; bore line at y = 0
STOCK = [(0.3, -1.55, 'VECTOR'), (4.5, -1.3), (9.0, -0.95), (11.2, -0.55), (12.55, -0.1, 'VECTOR'),
         (12.55, -1.45, 'VECTOR'), (12.35, -2.1), (12.0, -3.0), (11.75, -3.6, 'VECTOR'), (10.55, -3.7, 'VECTOR'),
         (10.1, -3.2), (7.5, -3.2), (3.5, -4.3), (0.3, -5.4, 'VECTOR')]
PAD = [(-0.75, -1.5, 'VECTOR'), (0.32, -1.55, 'VECTOR'), (0.32, -5.4, 'VECTOR'), (-0.75, -5.5, 'VECTOR'), (-0.85, -3.5)]
RECEIVER = [(12.5, -0.05, 'VECTOR'), (13.4, 0.55), (15.0, 0.72, 'VECTOR'), (20.0, 0.72, 'VECTOR'), (20.0, -1.45, 'VECTOR'), (12.5, -1.45, 'VECTOR')]
FORE = (23.0, 31.0)
MAG = (20.0, 35.4)
POINTS = {}


def gun(hi=None):
    scene_reset()
    flat(STOCK, 1.65, pick('stock', hi, WOOD), 'stock', bevel=0.35)
    flat(PAD, 1.6, RUBBER(), 'pad', bevel=0.3)
    flat(RECEIVER, 1.15, pick('receiver', hi, BLUED), 'receiver', bevel=0.12)
    # ejection port on the right side, with the bolt showing through it
    flat([(14.7, -0.25, 'VECTOR'), (17.7, -0.25, 'VECTOR'), (17.7, 0.42, 'VECTOR'), (14.7, 0.42, 'VECTOR')], 0.06,
         mat('port', '#14181B', rough=0.6), 'port', bevel=0.02, z=0.58)
    flat([(15.4, -0.12, 'VECTOR'), (17.2, -0.12, 'VECTOR'), (17.2, 0.3, 'VECTOR'), (15.4, 0.3, 'VECTOR')], 0.06,
         mat('bolt', '#9AA5AE', metal=1.0, rough=0.25), 'bolt', bevel=0.02, z=0.61)
    # trigger guard, trigger and cross-bolt safety
    gm = BLUED()
    tube(catmull([(13.05, -1.4, 0), (12.95, -2.15, 0), (13.5, -2.6, 0), (14.6, -2.55, 0), (15.2, -2.1, 0), (15.3, -1.4, 0)], 8), 0.11, gm, 'guard')
    tube(catmull([(14.05, -1.4, 0), (14.0, -1.85, 0), (13.8, -2.15, 0), (13.6, -2.3, 0)], 8), 0.1, pick('trigger', hi, BLUED), 'trigger')
    prim('cylinder', pick('safety', hi, BLUED), loc=(13.4, -1.68, 0), scale=(0.16, 0.16, 0.7), vertices=24)
    prim('cylinder', pick('safety', hi, lambda: mat('safety', '#C8453A', rough=0.4)), loc=(13.4, -1.68, 0.66), scale=(0.165, 0.165, 0.05), vertices=24)
    # barrel, vent rib and bead
    rod(20.0, 42.0, 0.0, 0.46, 0.38, pick('barrel', hi, BARREL), 'barrel')
    rm = pick('rib', hi, BLUED)
    prim('cube', rm, loc=(31.0, 0.6, 0), scale=(10.9, 0.04, 0.15), smooth=False)
    for k in range(15):
        x = 20.6 + k * 1.5
        prim('cube', rm, loc=(x, 0.5, 0), scale=(0.12, 0.1, 0.1), smooth=False)
    prim('uv_sphere', pick('bead', hi, lambda: mat('beadm', '#E9EEF2', metal=0.6, rough=0.2)), loc=(41.75, 0.74, 0), scale=(0.11, 0.11, 0.11))
    # muzzle: dark bore
    prim('cylinder', mat('bore', '#0E1113', rough=0.9), loc=(42.001, 0, 0), rot=(0, math.pi / 2, 0), scale=(0.3, 0.3, 0.002), vertices=32)
    # magazine tube, its cap, and the barrel ring that ties barrel and magazine together
    rod(MAG[0], MAG[1], -0.88, 0.4, 0.4, pick('magazine', hi, BLUED), 'mag')
    rod(MAG[1], MAG[1] + 1.2, -0.88, 0.46, 0.44, BLUED(), 'magcap')
    flat([(34.3, 0.2, 'VECTOR'), (35.3, 0.2, 'VECTOR'), (35.3, -1.3, 'VECTOR'), (34.3, -1.3, 'VECTOR')], 0.7, BLUED(), 'ring', bevel=0.1)
    # forearm around the magazine tube, with grip grooves
    x0, x1 = FORE
    fm = pick('forearm', hi, WOOD)

    def fore(u, v):
        x = x0 + (x1 - x0) * u
        a = v * 2 * math.pi
        end = min(1.0, min(u, 1 - u) * 9)
        groove = 0.93 if (0.18 < u < 0.82 and int((u - 0.18) * 40) % 2 == 1) else 1.0
        ry = (0.72 + 0.18 * end) * groove
        rz = (0.58 + 0.12 * end) * groove
        return (x, -0.95 + ry * math.cos(a), rz * math.sin(a))
    surface(fore, 160, 40, fm, 'forearm')


def proj(p, target, cam_dir, ortho, W, H):
    d = Vector(cam_dir).normalized()
    f = -d
    right = f.cross(Vector((0, 1, 0))).normalized()
    up = right.cross(f).normalized()
    q = Vector(p) - Vector(target)
    s = W / ortho
    return [round(W / 2 + q.dot(right) * s, 1), round(H / 2 - q.dot(up) * s, 1)]


VIEW = dict(target=(20.6, -2.35, 0), cam_dir=(0.0, 0.16, 1.0), ortho=45.0)
# where to point at each part, on the side that faces the camera (z = +0.6)
SPOTS = {
    'pad': (-0.3, -3.6, 0.8), 'stock': (5.0, -2.8, 0.82), 'comb': (6.5, -1.12, 0.2), 'grip': (11.6, -2.8, 0.85),
    'trigger': (13.75, -2.25, 0.1), 'safety': (13.4, -1.68, 0.7), 'receiver': (18.6, -0.95, 0.58),
    'port': (16.2, 0.36, 0.62), 'forearm': (27.0, -0.95, 0.7), 'magazine': (33.0, -0.88, 0.4), 'barrel': (38.0, 0.0, 0.4),
    'rib': (24.0, 0.62, 0.1), 'bead': (41.75, 0.74, 0.1)}


def shot(name, hi, W, H, samples, line):
    gun(hi)
    setup(VIEW['target'], VIEW['cam_dir'], VIEW['ortho'], W, H, samples=samples, line=line, sun_dir=(-0.3, 0.8, 1.0), world=0.9, sun=2.6)
    render(name)
    POINTS[name] = {k: proj(p, VIEW['target'], VIEW['cam_dir'], VIEW['ortho'], W, H) for k, p in SPOTS.items()}
    POINTS[name]['size'] = [W, H]


SCENES = {'shotgun-side': lambda: shot('shotgun-side', None, 1800, 400, 64, 1.6)}
for part in ('stock', 'receiver', 'forearm', 'magazine', 'barrel', 'rib', 'bead', 'trigger', 'safety'):
    SCENES['shotgun-hi-' + part] = (lambda part=part: shot('shotgun-hi-' + part, part, 900, 200, 32, 1.0))

pf = os.path.join(C.OUT, 'shotgun-points.json')
if os.path.exists(pf):
    POINTS.update(json.load(open(pf)))
for name, fn in SCENES.items():
    if ONLY and name not in ONLY:
        continue
    fn()
json.dump(POINTS, open(pf, 'w'), indent=1)
