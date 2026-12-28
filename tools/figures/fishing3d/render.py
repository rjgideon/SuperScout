"""Render the Fishing guide's 3D pictures with Blender (bpy): reels, lures and the improved clinch knot steps.

Usage (Python 3.13 with bpy and pillow):  python tools/figures/fishing3d/render.py OUTDIR [name ...]
Writes OUTDIR/<name>.png for each scene, with a transparent background. compose.py turns them into WebPs in assets/fig.
"""
import sys, os, math
import bpy
from mathutils import Vector, Matrix

OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/fish3d'
ONLY = set(sys.argv[2:])
os.makedirs(OUT, exist_ok=True)


# ---------------------------------------------------------------- helpers
def lin(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c) + (1.0,)


MATS = {}


def mat(name, col, metal=0.0, rough=0.5, alpha=1.0, trans=0.0, coat=0.0):
    key = (name, col, metal, rough, alpha, trans, coat)
    if key in MATS:
        return MATS[key]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(col)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    if alpha < 1:
        b.inputs['Alpha'].default_value = alpha
    if trans:
        b.inputs['Transmission Weight'].default_value = trans
    if coat:
        b.inputs['Coat Weight'].default_value = coat
    MATS[key] = m
    return m


def link(ob):
    bpy.context.scene.collection.objects.link(ob)
    return ob


def catmull(ctrl, n=12):
    """Smooth curve through control points (Catmull-Rom)."""
    P = [Vector(p) for p in ctrl]
    if len(P) < 3:
        return P
    P = [P[0] + (P[0] - P[1])] + P + [P[-1] + (P[-1] - P[-2])]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for k in range(n):
            t = k / n
            t2, t3 = t * t, t * t * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    out.append(P[-2])
    return out


def tube(pts, r, m, name='tube', radii=None, caps=True, smooth=True):
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = r
    cu.bevel_resolution = 5
    cu.use_fill_caps = caps
    sp = cu.splines.new('POLY')
    sp.points.add(len(pts) - 1)
    for i, p in enumerate(pts):
        sp.points[i].co = (p[0], p[1], p[2], 1)
        if radii:
            sp.points[i].radius = radii[i]
    sp.use_smooth = smooth
    ob = link(bpy.data.objects.new(name, cu))
    ob.data.materials.append(m)
    return ob


def prim(kind, m, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), smooth=True, **kw):
    getattr(bpy.ops.mesh, 'primitive_' + kind + '_add')(location=loc, rotation=rot, **kw)
    ob = bpy.context.active_object
    ob.scale = scale
    ob.data.materials.append(m)
    if smooth:
        bpy.ops.object.shade_smooth()
    return ob


def surface(fn, nu, nv, m, name='surf', thick=0.0):
    """Mesh from fn(u, v) -> (x, y, z), u and v in [0, 1]."""
    verts, faces = [], []
    for i in range(nu + 1):
        for j in range(nv + 1):
            verts.append(fn(i / nu, j / nv))
    for i in range(nu):
        for j in range(nv):
            a = i * (nv + 1) + j
            faces.append((a, a + nv + 1, a + nv + 2, a + 1))
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.shade_smooth()
    ob = link(bpy.data.objects.new(name, me))
    ob.data.materials.append(m)
    if thick:
        mod = ob.modifiers.new('solid', 'SOLIDIFY')
        mod.thickness = thick
        mod.offset = 0
    return ob


def hook(origin, size, m, rot=0.0, axis='z', barb=True, point_up=True, name='hook', eye=True):
    """A J hook: eye at origin, shank down -y, bend, point back up. Rotated about the shank's axis by rot."""
    o = Vector(origin)
    R = Matrix.Rotation(rot, 3, 'Y')
    s = size
    eye_r = 0.12 * s
    pts = []
    # shank
    for k in range(8):
        pts.append(Vector((0, -eye_r - k / 7 * 0.75 * s, 0)))
    # bend: half circle of radius 0.22 s going toward +x
    br = 0.24 * s
    cy = -eye_r - 0.75 * s
    for k in range(1, 17):
        a = math.pi + k / 16 * math.pi
        pts.append(Vector((br + br * math.cos(a), cy + br * math.sin(a), 0)))
    # point rising
    for k in range(1, 6):
        pts.append(Vector((2 * br - 0.01 * s * k, cy + k / 5 * 0.38 * s, 0)))
    w = [o + R @ p for p in pts]
    obs = [tube(w, 0.022 * s, m, name)]
    # eye ring: in the same plane as the bend, so the shank runs straight up into it
    if eye:
        bpy.ops.mesh.primitive_torus_add(major_radius=eye_r, minor_radius=0.022 * s, location=o)
        er = bpy.context.active_object
        er.rotation_euler = (0, rot, 0)
        er.data.materials.append(m)
        bpy.ops.object.shade_smooth()
        obs.append(er)
    # point tip and barb as cones
    tipb = w[-1]
    d = (w[-1] - w[-2]).normalized()
    bpy.ops.mesh.primitive_cone_add(radius1=0.024 * s, radius2=0, depth=0.12 * s, location=tipb + d * 0.05 * s)
    c = bpy.context.active_object
    c.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    c.data.materials.append(m)
    obs.append(c)
    if barb:
        bdir = (R @ Vector((-0.6, -1, 0))).normalized()
        bpy.ops.mesh.primitive_cone_add(radius1=0.018 * s, radius2=0, depth=0.09 * s, location=w[-3] + bdir * 0.035 * s + (R @ Vector((-0.012 * s, 0, 0))))
        b = bpy.context.active_object
        b.rotation_euler = bdir.to_track_quat('Z', 'Y').to_euler()
        b.data.materials.append(m)
        obs.append(b)
    return obs


def treble(origin, size, m):
    """Treble hook hanging down from origin: shared shank and eye, three bends at 120 degrees."""
    obs = []
    for k in range(3):
        obs += hook(origin, size, m, rot=k * 2 * math.pi / 3 + 0.5, barb=True, name='treble', eye=(k == 0))
    return obs


def split_ring(origin, r, m):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=r * 0.18, location=origin)
    ob = bpy.context.active_object
    ob.rotation_euler = (0, math.pi / 2, 0)
    ob.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    return ob


def scene_reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()


def setup(target, cam_dir, ortho, W, H, samples=48, line=1.6, sun_dir=(-0.4, 0.6, 1.0), world=0.8, sun=2.8):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = samples
    sc.cycles.use_denoising = True
    sc.render.film_transparent = True
    sc.view_settings.view_transform = 'Standard'
    sc.render.resolution_x, sc.render.resolution_y = W, H
    sc.render.resolution_percentage = 100
    cam = bpy.data.cameras.new('cam')
    cam.type = 'ORTHO'
    cam.ortho_scale = ortho
    cam.clip_start, cam.clip_end = 0.01, 200
    co = link(bpy.data.objects.new('cam', cam))
    sc.camera = co
    t = Vector(target)
    d = Vector(cam_dir).normalized()
    co.location = t + d * 40
    f = -d
    right = f.cross(Vector((0, 1, 0))).normalized()
    up = right.cross(f).normalized()
    co.rotation_euler = Matrix((right, up, d)).transposed().to_euler()
    wd = bpy.data.worlds.new('w')
    sc.world = wd
    wd.use_nodes = True
    bg = wd.node_tree.nodes['Background']
    bg.inputs[0].default_value = (1, 1, 1, 1)
    bg.inputs[1].default_value = world
    s = bpy.data.lights.new('sun', 'SUN')
    s.energy = sun
    s.angle = math.radians(10)
    so = link(bpy.data.objects.new('sun', s))
    so.rotation_euler = Vector((0, 0, -1)).rotation_difference(-Vector(sun_dir).normalized()).to_euler()
    so.rotation_euler = (-Vector(sun_dir)).normalized().to_track_quat('-Z', 'Y').to_euler()
    sc.render.use_freestyle = True
    sc.render.line_thickness_mode = 'ABSOLUTE'
    vl = sc.view_layers[0]
    vl.use_freestyle = True
    fs = vl.freestyle_settings
    ls = fs.linesets[0] if fs.linesets else fs.linesets.new('LineSet')
    ls.select_by_visibility = True
    ls.select_by_edge_types = True
    ls.select_silhouette = True
    ls.select_border = True
    ls.select_crease = False
    ls.select_external_contour = True
    lst = ls.linestyle or bpy.data.linestyles.new('LS')
    ls.linestyle = lst
    lst.color = lin('#2B2F33')[:3]
    lst.thickness = line


def to_mesh():
    for ob in list(bpy.context.scene.objects):
        if ob.type == 'CURVE':
            bpy.ops.object.select_all(action='DESELECT')
            ob.select_set(True)
            bpy.context.view_layer.objects.active = ob
            bpy.ops.object.convert(target='MESH')


def refocus(target, ortho):
    co = bpy.context.scene.camera
    bpy.context.view_layer.update()
    d = co.matrix_world.to_3x3() @ Vector((0, 0, 1))
    co.location = Vector(target) + d * 40
    co.data.ortho_scale = ortho


def render(name):
    to_mesh()
    sc = bpy.context.scene
    sc.render.filepath = os.path.join(OUT, name + '.png')
    bpy.ops.render.render(write_still=True)
    print('wrote', sc.render.filepath, flush=True)


# ---------------------------------------------------------------- shared parts
STEEL = lambda: mat('steel', '#B9C2C9', metal=1.0, rough=0.28)
DARKSTEEL = lambda: mat('darksteel', '#4A535C', metal=1.0, rough=0.35)
GOLD = lambda: mat('gold', '#D9A93A', metal=1.0, rough=0.25)
BLACK = lambda: mat('black', '#23292E', rough=0.35, coat=0.4)
ROD = lambda: mat('rod', '#2E3A44', rough=0.3, coat=0.6)
CORK = lambda: mat('cork', '#C99A62', rough=0.85)


def rod_section(x0, x1, y=0.0, r=0.09):
    tube([(x0, y, 0), (x1, y, 0)], r, ROD(), 'rod')


def reel_seat(x, y=0.0):
    prim('cylinder', DARKSTEEL(), loc=(x, y, 0), rot=(0, math.pi / 2, 0), vertices=32, radius=0.15, depth=1.2)


# ---------------------------------------------------------------- reels
def reel_spinning(close=False):
    scene_reset()
    rod_section(-4.5, 5.0)
    prim('cylinder', CORK(), loc=(-3.2, 0, 0), rot=(0, math.pi / 2, 0), vertices=32, radius=0.2, depth=2.4)
    reel_seat(-0.6)
    body = BLACK()
    # foot and stem
    prim('cube', body, loc=(-0.6, -0.2, 0), scale=(0.55, 0.05, 0.12))
    tube(catmull([(-0.6, -0.22, 0), (-0.5, -0.6, 0), (-0.3, -1.05, 0)], 8), 0.09, body, 'stem')
    # gear body
    prim('uv_sphere', body, loc=(-0.45, -1.35, 0), scale=(0.55, 0.45, 0.42), segments=40, ring_count=20)
    prim('cylinder', GOLD(), loc=(-0.45, -1.35, 0.42), vertices=32, radius=0.12, depth=0.06)
    # rotor cup
    prim('cone', mat('rotor', '#3A434C', rough=0.35, coat=0.4), loc=(0.25, -1.35, 0), rot=(0, math.pi / 2, 0), vertices=40, radius1=0.38, radius2=0.5, depth=0.45)
    # spool with line
    prim('cylinder', STEEL(), loc=(0.82, -1.35, 0), rot=(0, math.pi / 2, 0), vertices=40, radius=0.4, depth=0.6)
    prim('cylinder', mat('line', '#8CC6E8', rough=0.25), loc=(0.82, -1.35, 0), rot=(0, math.pi / 2, 0), vertices=40, radius=0.36, depth=0.5)
    prim('cylinder', STEEL(), loc=(1.13, -1.35, 0), rot=(0, math.pi / 2, 0), vertices=40, radius=0.44, depth=0.06)
    # drag knob
    prim('cylinder', mat('drag', '#C8453A', rough=0.4), loc=(1.3, -1.35, 0), rot=(0, math.pi / 2, 0), vertices=24, radius=0.2, depth=0.28)
    # bail wire arcing over the spool
    tube(catmull([(0.3, -0.92, 0.35), (0.8, -0.82, 0.38), (1.25, -1.0, 0.1), (1.2, -1.4, -0.38), (0.3, -1.78, -0.35)], 10), 0.025, STEEL(), 'bail')
    prim('cylinder', GOLD(), loc=(0.3, -0.92, 0.35), rot=(0, math.pi / 2, 0), vertices=20, radius=0.07, depth=0.12)
    # crank handle on the near side
    tube([(-0.45, -1.35, 0.42), (-0.45, -1.35, 0.6), (-0.95, -2.1, 0.62)], 0.05, body, 'crank')
    prim('uv_sphere', mat('knob', '#4A535C', rough=0.5), loc=(-0.95, -2.1, 0.85), scale=(0.13, 0.13, 0.2))
    # line to the first guide
    tube([(0.3, -0.92, 0.35), (3.0, -0.25, 0)], 0.008, mat('line', '#8CC6E8', rough=0.25), 'line')
    guide(3.0)
    guide(4.4, 0.12)
    setup((0.3, -0.8, 0), (0.25, 0.35, 1.0), 9.6, 720, 252)
    if close:
        refocus((0.2, -1.0, 0), 6.8)
    render('reel-spinning' + ('-close' if close else ''))


def guide(x, r=0.18):
    tube([(x - 0.1, -0.08, 0), (x, -0.1 - r, 0), (x + 0.1, -0.08, 0)], 0.02, DARKSTEEL(), 'gfoot')
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=0.025, location=(x, -0.12 - 2 * r, 0))
    g = bpy.context.active_object
    g.rotation_euler = (0, math.pi / 2, 0)
    g.data.materials.append(DARKSTEEL())


def reel_spincast(close=False):
    scene_reset()
    rod_section(-4.5, 5.0)
    prim('cylinder', CORK(), loc=(-3.2, 0, 0), rot=(0, math.pi / 2, 0), vertices=32, radius=0.2, depth=2.4)
    reel_seat(-0.8)
    body = mat('scbody', '#5E6B75', metal=0.6, rough=0.3)
    # rear body cylinder sitting on top of the rod
    prim('cylinder', body, loc=(-0.9, 0.72, 0), rot=(0, math.pi / 2, 0), vertices=48, radius=0.55, depth=0.9)
    prim('uv_sphere', body, loc=(-1.35, 0.72, 0), scale=(0.25, 0.55, 0.55), segments=40, ring_count=20)
    # front cone covering the spool
    prim('cone', mat('sccone', '#8A969F', metal=0.8, rough=0.22), loc=(-0.05, 0.72, 0), rot=(0, math.pi / 2, 0), vertices=48, radius1=0.55, radius2=0.18, depth=0.8)
    prim('torus', BLACK(), loc=(0.36, 0.72, 0), rot=(0, math.pi / 2, 0), major_radius=0.12, minor_radius=0.04)
    # foot down to the seat
    prim('cube', body, loc=(-0.85, 0.14, 0), scale=(0.35, 0.12, 0.1))
    # thumb button at the back
    prim('uv_sphere', mat('button', '#C8453A', rough=0.35), loc=(-1.62, 0.9, 0), scale=(0.18, 0.12, 0.22))
    # crank handle on the near side
    tube([(-0.9, 0.72, 0.55), (-0.9, 0.72, 0.75), (-0.9, 0.05, 0.78)], 0.05, BLACK(), 'crank')
    prim('uv_sphere', mat('knob', '#23292E', rough=0.5), loc=(-0.9, 0.05, 1.0), scale=(0.12, 0.12, 0.2))
    # line out of the nose to the first guide
    tube([(0.4, 0.72, 0), (3.0, -0.25, 0)], 0.008, mat('line', '#8CC6E8', rough=0.25), 'line')
    guide(3.0)
    guide(4.4, 0.12)
    setup((0.3, 0.35, 0), (0.25, 0.35, 1.0), 9.6, 720, 252)
    if close:
        refocus((-0.1, 0.3, 0), 6.6)
    render('reel-spincast' + ('-close' if close else ''))


def reel_baitcast(close=False):
    scene_reset()
    rod_section(-4.5, 5.0)
    prim('cylinder', CORK(), loc=(-3.2, 0, 0), rot=(0, math.pi / 2, 0), vertices=32, radius=0.2, depth=2.4)
    reel_seat(-0.6)
    side = mat('bcside', '#2F6FA8', metal=0.5, rough=0.3, coat=0.5)
    # two side plates (rounded) either side of the spool, low over the rod
    for z in (0.52, -0.52):
        prim('cylinder', side, loc=(-0.55, 0.6, z), vertices=48, radius=0.55, depth=0.16, scale=(1.35, 1.0, 1.0))
    # spool between the plates, axis across the rod
    prim('cylinder', STEEL(), loc=(-0.55, 0.6, 0), vertices=40, radius=0.42, depth=0.9)
    prim('cylinder', mat('line', '#8CC6E8', rough=0.25), loc=(-0.55, 0.6, 0), vertices=40, radius=0.38, depth=0.82)
    # thumb bar at the back, level wind at the front
    tube([(-1.2, 0.9, 0.48), (-1.25, 0.95, 0), (-1.2, 0.9, -0.48)], 0.07, BLACK(), 'thumbbar')
    tube([(0.15, 0.4, 0.48), (0.15, 0.4, -0.48)], 0.05, STEEL(), 'levelwind')
    prim('cube', BLACK(), loc=(0.15, 0.4, 0), scale=(0.06, 0.06, 0.12))
    # feet to the seat
    prim('cube', side, loc=(-0.55, 0.12, 0), scale=(0.5, 0.1, 0.12))
    # star drag and power handle on the near side
    hub = (-0.4, 0.55, 0.62)
    for k in range(5):
        a = k * 2 * math.pi / 5
        tube([hub, (hub[0] + 0.28 * math.cos(a), hub[1] + 0.28 * math.sin(a), 0.63)], 0.04, STEEL(), 'star')
    tube([(hub[0] - 0.6, hub[1] - 0.15, 0.72), (hub[0] + 0.6, hub[1] + 0.15, 0.72)], 0.05, BLACK(), 'handle')
    for dx, dy in ((-0.6, -0.15), (0.6, 0.15)):
        prim('uv_sphere', mat('knob', '#23292E', rough=0.5), loc=(hub[0] + dx, hub[1] + dy, 0.85), scale=(0.17, 0.11, 0.15))
    tube([(0.15, 0.4, 0), (3.0, 0.32, 0)], 0.008, mat('line', '#8CC6E8', rough=0.25), 'line')
    for x, r in ((3.0, 0.16), (4.4, 0.11)):
        tube([(x - 0.1, 0.08, 0), (x, 0.1 + r, 0), (x + 0.1, 0.08, 0)], 0.02, DARKSTEEL(), 'gfoot')
        bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=0.025, location=(x, 0.12 + 2 * r, 0))
        g = bpy.context.active_object
        g.rotation_euler = (0, math.pi / 2, 0)
        g.data.materials.append(DARKSTEEL())
    setup((0.3, 0.4, 0), (0.25, 0.4, 1.0), 9.6, 720, 252)
    if close:
        refocus((-0.1, 0.35, 0), 6.6)
    render('reel-baitcast' + ('-close' if close else ''))


def reel_fly(close=False):
    scene_reset()
    rod_section(-4.0, 5.0)
    prim('cylinder', CORK(), loc=(-2.4, 0, 0), rot=(0, math.pi / 2, 0), vertices=32, radius=0.2, depth=2.2)
    # reel seat at the very end, reel hangs below
    reel_seat(-3.9)
    frame = mat('flyframe', '#3F4850', metal=0.8, rough=0.3)
    prim('cube', frame, loc=(-3.9, -0.2, 0), scale=(0.4, 0.05, 0.1))
    c = (-3.9, -1.25, 0)
    prim('cylinder', frame, loc=c, vertices=64, radius=1.0, depth=0.12, rot=(0, 0, 0))
    o = bpy.context.active_object
    o.location.z = 0.25
    for k in range(6):
        a = k * math.pi / 3 + 0.3
        prim('cylinder', mat('hole', '#9AA5AE', metal=1.0, rough=0.3), loc=(c[0] + 0.6 * math.cos(a), c[1] + 0.6 * math.sin(a), 0.32), vertices=24, radius=0.17, depth=0.02)
    prim('cylinder', mat('fline', '#E8743B', rough=0.5), loc=c, vertices=48, radius=0.82, depth=0.36)
    prim('cylinder', frame, loc=(c[0], c[1], -0.25), vertices=64, radius=1.0, depth=0.12)
    prim('cylinder', STEEL(), loc=(c[0], c[1], 0.35), vertices=24, radius=0.12, depth=0.08)
    prim('cylinder', mat('knob', '#23292E', rough=0.5), loc=(c[0] + 0.62, c[1] - 0.3, 0.55), vertices=24, radius=0.1, depth=0.42)
    # thick orange fly line up to the first guide
    tube([(c[0] + 0.5, c[1] + 0.7, 0), (-2.0, -0.4, 0), (1.0, -0.3, 0)], 0.03, mat('fline', '#E8743B', rough=0.5), 'fline')
    for x in (1.0, 3.0, 4.5):
        tube([(x - 0.12, -0.08, 0), (x, -0.32, 0), (x + 0.12, -0.08, 0)], 0.025, DARKSTEEL(), 'snake')
    setup((-0.3, -1.0, 0), (0.25, 0.35, 1.0), 10.6, 720, 252)
    if close:
        refocus((-2.3, -1.05, 0), 7.0)
    render('reel-fly' + ('-close' if close else ''))


# ---------------------------------------------------------------- lures
def lure_scene(name, target=(0, 0, 0), ortho=5.4):
    setup(target, (0.18, 0.42, 1.0), ortho, 720, 252, sun_dir=(-0.3, 0.8, 0.7))
    render(name)


def leader(x0, y=0.0):
    tube([(x0 - 2.0, y, 0), (x0, y, 0)], 0.01, mat('mono', '#5FA8D8', rough=0.2), 'leader')


def lure_spinner():
    scene_reset()
    w = STEEL()
    tube([(-2.0, 0, 0), (1.3, 0, 0)], 0.022, w, 'shaft')
    prim('torus', w, loc=(-2.05, 0, 0), rot=(math.pi / 2, 0, 0), major_radius=0.1, minor_radius=0.022)
    leader(-2.15)
    # clevis and blade (Colorado style), angled out from the shaft
    blade = surface(lambda u, v: (
        -1.55 + 1.0 * u,
        0.42 * math.sin(math.pi * u) ** 0.8 * (2 * v - 1) * (1.0 if u > 0.15 else 0.7) + 0.35,
        0.18 * (1 - (2 * v - 1) ** 2) * math.sin(math.pi * u)), 24, 12, mat('blade', '#D8DEE3', metal=1.0, rough=0.12), 'blade', 0.02)
    blade.rotation_euler = (0.9, 0, 0)
    # beads and brass body
    for x, col in ((-0.35, '#C8453A'), (-0.15, '#C8453A')):
        prim('uv_sphere', mat('bead', col, rough=0.25, coat=0.6), loc=(x, 0, 0), scale=(0.1, 0.1, 0.1))
    prim('uv_sphere', GOLD(), loc=(0.35, 0, 0), scale=(0.4, 0.17, 0.17))
    # treble with an orange tail
    treble((1.4, 0, 0), 1.0, STEEL())
    for k in range(9):
        a = (k - 4) * 0.12
        tube(catmull([(1.35, -0.05, 0), (1.6, -0.25 + a, 0.05 * (k % 3 - 1)), (1.95, -0.55 + 2 * a, 0.08 * (k % 3 - 1))], 6), 0.025, mat('tail', '#E8743B', rough=0.7), 'tail')
    lure_scene('lure-spinner', (0.1, -0.6, 0), 6.6)


def lure_spoon():
    scene_reset()
    L = 2.6
    sp = surface(lambda u, v: (
        -1.4 + L * u,
        0.62 * (math.sin(math.pi * u) ** 0.9) * (0.6 + 0.4 * u) * (2 * v - 1),
        0.3 * (1 - (2 * v - 1) ** 2) * math.sin(math.pi * u) + 0.25 * (u - 0.5) ** 2), 36, 14, mat('spoon', '#E0B451', metal=1.0, rough=0.18), 'spoon', 0.03)
    sp.rotation_euler = (-0.15, 0, -0.12)
    split_ring((-1.43, 0.17, 0), 0.1, STEEL())
    leader(-1.53, 0.17)
    split_ring((1.25, -0.18, 0), 0.12, STEEL())
    treble((1.35, -0.3, 0), 0.95, STEEL())
    lure_scene('lure-spoon', (0, -0.3, 0), 6.2)


def lure_crank():
    scene_reset()
    body = mat('crank', '#6FA04B', rough=0.25, coat=0.8)
    back = mat('crankback', '#2F5A1E', rough=0.25, coat=0.8)
    prim('uv_sphere', body, loc=(0, 0, 0), scale=(1.45, 0.58, 0.48), segments=48, ring_count=24)
    prim('uv_sphere', back, loc=(0.1, 0.22, 0), scale=(1.25, 0.38, 0.36), segments=48, ring_count=24)
    prim('uv_sphere', mat('belly', '#F2E7A8', rough=0.3, coat=0.6), loc=(0.0, -0.22, 0), scale=(1.2, 0.32, 0.36), segments=48, ring_count=24)
    for z in (0.4, -0.4):
        prim('uv_sphere', mat('eye', '#F2C14E', rough=0.2, coat=1.0), loc=(-0.95, 0.12, z), scale=(0.15, 0.15, 0.06))
        prim('uv_sphere', mat('pupil', '#111111', rough=0.2, coat=1.0), loc=(-0.97, 0.12, z * 1.08), scale=(0.08, 0.08, 0.04))
    # clear diving lip
    lip = surface(lambda u, v: (-1.35 - 0.75 * u, -0.15 - 0.45 * u, 0.32 * (2 * v - 1) * (1 - 0.3 * u)), 8, 8, mat('lip', '#E6F2F8', rough=0.05, trans=0.9), 'lip', 0.04)
    prim('torus', STEEL(), loc=(-1.6, -0.35, 0), rot=(math.pi / 2, 0, 0), major_radius=0.08, minor_radius=0.02)
    leader(-1.7, -0.35)
    for x in (-0.3, 1.05):
        split_ring((x, -0.6, 0), 0.09, STEEL())
        treble((x, -0.68, 0), 0.75, STEEL())
    lure_scene('lure-crank', (-0.1, -0.55, 0), 5.6)


def lure_jig():
    scene_reset()
    prim('uv_sphere', mat('jighead', '#2B3238', rough=0.3, coat=0.7), loc=(-0.9, 0, 0), scale=(0.42, 0.4, 0.38))
    for z in (0.3, -0.3):
        prim('uv_sphere', mat('eye', '#F2C14E', rough=0.2, coat=1.0), loc=(-1.12, 0.12, z), scale=(0.11, 0.11, 0.05))
        prim('uv_sphere', mat('pupil', '#111111', rough=0.2, coat=1.0), loc=(-1.14, 0.12, z * 1.1), scale=(0.055, 0.055, 0.03))
    # line tie on top of the head
    prim('torus', STEEL(), loc=(-0.85, 0.48, 0), rot=(math.pi / 2, 0, 0), major_radius=0.09, minor_radius=0.025)
    leader(-0.85, 0.48)
    # soft plastic curly tail on the hook
    pts = catmull([(-0.55, 0, 0), (0.2, 0.02, 0), (0.9, -0.05, 0), (1.35, -0.3, 0), (1.25, -0.6, 0), (0.95, -0.55, 0), (1.05, -0.3, 0)], 10)
    n = len(pts)
    radii = [max(0.25, 1 - (i / n) ** 1.4 * 0.9) for i in range(n)]
    tube(pts, 0.22, mat('plastic', '#8E44AD', rough=0.45, trans=0.15), 'grub', radii=radii)
    # hook point coming up out of the back
    tube(catmull([(0.35, -0.05, 0), (0.45, 0.25, 0), (0.42, 0.45, 0)], 6), 0.03, STEEL(), 'jhook')
    lure_scene('lure-jig', (0, -0.05, 0))


def lure_worm():
    scene_reset()
    pts = catmull([(-1.6, 0.05, 0), (-0.9, 0.25, 0), (-0.2, -0.05, 0.1), (0.5, -0.3, 0), (1.1, -0.05, -0.1), (1.7, 0.25, 0), (2.1, 0.1, 0)], 12)
    n = len(pts)
    radii = [0.75 + 0.25 * math.sin(math.pi * min(1, i / (n * 0.3))) if i < n * 0.3 else max(0.3, 1 - (i - n * 0.3) / (n * 0.7) * 0.7) for i in range(n)]
    tube(pts, 0.15, mat('worm', '#5B3A8E', rough=0.45, trans=0.2), 'worm', radii=radii)
    # ring band near the head
    prim('torus', mat('band', '#4A2E74', rough=0.5), loc=(-1.0, 0.22, 0), rot=(0, math.pi / 2, 0), major_radius=0.14, minor_radius=0.04)
    # Texas rig: hook eye at the nose, bend through the body, point buried in the back
    tube(catmull([(-1.65, 0.05, 0), (-1.75, 0.05, 0), (-1.85, 0.1, 0)], 4), 0.025, STEEL(), 'eyeshank')
    prim('torus', STEEL(), loc=(-1.95, 0.12, 0), rot=(math.pi / 2, 0, 0), major_radius=0.08, minor_radius=0.022)
    leader(-2.03, 0.12)
    tube(catmull([(-0.55, 0.02, 0.0), (-0.45, -0.18, 0.0), (-0.25, -0.2, 0), (-0.15, 0.02, 0)], 6), 0.025, STEEL(), 'bend')
    lure_scene('lure-worm', (0.2, 0, 0))


def lure_popper():
    scene_reset()
    body = mat('popper', '#F2C14E', rough=0.25, coat=0.8)
    # body: tapered, with a cupped face at the front (left)
    def f(u, v):
        x = -1.3 + 2.4 * u
        r = 0.5 * (0.55 + 0.45 * math.sin(math.pi * (0.25 + 0.75 * u))) * (1 - 0.65 * u ** 2)
        a = 2 * math.pi * v
        return (x, r * math.cos(a), r * math.sin(a))
    surface(f, 40, 32, body, 'popper')
    prim('cylinder', mat('cup', '#C8453A', rough=0.4), loc=(-1.28, 0.0, 0), rot=(0, math.pi / 2, 0), vertices=40, radius=0.41, depth=0.04)
    prim('uv_sphere', mat('cupin', '#9E2F27', rough=0.5), loc=(-1.24, 0, 0), scale=(0.08, 0.32, 0.32))
    for z in (0.33, -0.33):
        prim('uv_sphere', mat('eye', '#FFFFFF', rough=0.2, coat=1.0), loc=(-0.9, 0.12, z), scale=(0.13, 0.13, 0.05))
        prim('uv_sphere', mat('pupil', '#111111', rough=0.2, coat=1.0), loc=(-0.92, 0.12, z * 1.1), scale=(0.07, 0.07, 0.03))
    prim('torus', STEEL(), loc=(-1.4, 0, 0), rot=(math.pi / 2, 0, 0), major_radius=0.08, minor_radius=0.02)
    leader(-1.48)
    split_ring((-0.1, -0.5, 0), 0.09, STEEL())
    treble((-0.1, -0.58, 0), 0.7, STEEL())
    split_ring((1.15, 0, 0), 0.09, STEEL())
    treble((1.2, -0.08, 0), 0.7, STEEL())
    for k in range(8):
        a = (k - 3.5) * 0.08
        tube(catmull([(1.2, -0.6, 0), (1.45, -0.85 + a, 0.04 * (k % 3 - 1)), (1.75, -1.0 + 2 * a, 0.06 * (k % 3 - 1))], 6), 0.025, mat('feather', '#FFFFFF', rough=0.8), 'feather')
    lure_scene('lure-popper', (0.1, -0.45, 0), 6.6)


# ---------------------------------------------------------------- improved clinch knot
BLUE = lambda: mat('standing', '#2F6FA8', rough=0.3, coat=0.5)
RED = lambda: mat('tag', '#C8453A', rough=0.3, coat=0.5)
LR = 0.06   # line radius
ER = 0.24   # eye radius


def knot_hook():
    """A plain J hook lying flat: a small ring eye at the origin (hole facing the camera), a long straight shank
    to the left, a round bend, and a short point running back parallel to the shank with the barb on its inside."""
    m = mat('hookmetal', '#4A535C', metal=1.0, rough=0.3)
    w = 0.065
    bpy.ops.mesh.primitive_torus_add(major_radius=ER, minor_radius=w, location=(0, 0, 0))
    e = bpy.context.active_object
    e.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    R, cx, cy = 0.5, -1.75, -0.5
    pts = [Vector((-ER + 0.02, 0, 0)), Vector((-1.0, 0, 0))]
    pts += [Vector((cx + R * math.cos(a), cy + R * math.sin(a), 0)) for a in [math.pi / 2 + k * math.pi / 16 for k in range(17)]]
    pts += [Vector((-1.45, -1.0, 0)), Vector((-1.15, -0.97, 0))]
    tube(catmull(pts, 6), w, m, 'shank')
    tip = Vector((-1.15, -0.97, 0))
    d = Vector((1.0, 0.1, 0)).normalized()
    bpy.ops.mesh.primitive_cone_add(radius1=w * 1.05, radius2=0, depth=0.3, location=tip + d * 0.14)
    c = bpy.context.active_object
    c.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    c.data.materials.append(m)
    # barb: a small spike on the inside of the point, slanting back toward the bend
    bd = Vector((-0.75, 0.66, 0)).normalized()
    bpy.ops.mesh.primitive_cone_add(radius1=0.045, radius2=0, depth=0.2, location=tip + Vector((0.08, 0.04, 0)) + bd * 0.08)
    bb = bpy.context.active_object
    bb.rotation_euler = bd.to_track_quat('Z', 'Y').to_euler()
    bb.data.materials.append(m)


def helix(x0, x1, turns, r, phase=0.0, n=120):
    pts = []
    for i in range(n + 1):
        t = i / n
        a = phase + 2 * math.pi * turns * t
        pts.append(Vector((x0 + (x1 - x0) * t, r * math.cos(a), r * math.sin(a))))
    return pts


def knot(step):
    """The improved clinch knot. The line comes from the reel (right), passes through the eye toward the back,
    and comes back out below as the tag end. The small loop is the opening between the standing line and the tag,
    right beside the eye. Step 3: the tag goes through the small loop from front to back. Step 4: it comes forward
    through the big loop it just made."""
    scene_reset()
    knot_hook()
    tight = step >= 5
    red = RED()
    # standing line: from the reel, in front of the eye, through the hole at its centre
    tube(catmull([(7.0, 0, 0), (2.0, 0, 0.03), (0.8, 0, 0.1), (0.3, 0, 0.13), (0.06, -0.01, 0.12), (-0.05, -0.04, 0.04), (-0.06, -0.08, -0.08), (0.06, -0.15, -0.15), (ER - 0.02, -0.12, -0.15)], 12), LR, BLUE(), 'standing')
    # tag: out of the back of the eye, then forward again below the standing line
    if tight:
        lead0 = [(ER - 0.02, -0.12, -0.15), (0.4, -0.2, -0.08), (0.62, -0.17, 0.0)]
    else:
        lead0 = [(ER - 0.02, -0.12, -0.15), (0.42, -0.32, -0.12), (0.62, -0.62, -0.04), (1.0, -0.6, 0.0), (1.12, -0.3, -0.08)]
    if step == 1:
        tube(catmull(lead0[:4] + [(1.6, -0.62, 0), (3.0, -0.62, 0), (4.6, -0.62, 0)], 10), LR, red, 'tag')
        setup((0.9, -0.55, 0), (0.12, 0.22, 1.0), 7.4, 660, 282, line=1.4)
        render('clinch-%d' % step)
        return
    x0, x1, hr = (0.78, 1.55, 0.12) if tight else (1.3, 3.2, 0.2)
    H = helix(x0, x1, 5, hr, phase=-math.pi / 2)
    pts = catmull(lead0 + [(x0 - 0.1, -0.12, -hr * 0.8)], 10) + H[1:]
    e = H[-1]
    if step == 2:
        pts += catmull([e, e + Vector((0.4, -0.3, 0)), e + Vector((1.0, -0.8, 0))], 8)[1:]
    elif not tight:
        sx = 0.72   # where the tag passes through the small loop
        mid = (x0 + x1) / 2 + 0.1
        back = [e, Vector((x1 + 0.35, -0.3, 0.25)), Vector((x1 - 0.1, -1.05, 0.45)), Vector((mid, -1.25, 0.5)),
                Vector((sx + 0.45, -1.05, 0.5)), Vector((sx + 0.05, -0.62, 0.45)), Vector((sx, -0.32, 0.25)),
                Vector((sx, -0.3, 0.0))]
        if step == 3:
            # through the small loop to the back, poking up behind the standing line
            back += [Vector((sx - 0.05, -0.15, -0.35)), Vector((sx - 0.18, 0.18, -0.5)), Vector((sx - 0.3, 0.5, -0.55)), Vector((sx - 0.4, 0.75, -0.55))]
        else:
            # through the small loop to the back, then forward through the big loop and out over its bottom edge
            back += [Vector((sx - 0.02, -0.25, -0.3)), Vector((sx + 0.3, -0.5, -0.55)), Vector((1.45, -0.72, -0.5)), Vector((1.9, -0.82, -0.1)),
                     Vector((2.15, -0.95, 0.5)), Vector((2.5, -1.4, 0.85)), Vector((2.75, -1.78, 0.9))]
        pts += catmull(back, 10)[1:]
    else:
        # pulled snug: the tag lies back along the wraps, through the small loop, and out through the big loop
        tail = [Vector((1.15, -0.4, 0.3)), Vector((1.6, -0.62, 0.4))] if step == 5 else [Vector((0.95, -0.3, 0.2))]
        back = [e, Vector((x1 + 0.12, -0.12, 0.12)), Vector((x1 - 0.2, -0.24, 0.17)), Vector((0.85, -0.24, 0.17)),
                Vector((0.66, -0.1, 0.12)), Vector((0.64, -0.08, -0.12)), Vector((0.74, -0.22, -0.18)), Vector((0.84, -0.27, 0.05))] + tail
        pts += catmull(back, 10)[1:]
    tube(pts, LR, red, 'tag')
    if step == 5:
        for (x, y, z, sz) in ((1.05, 0.35, 0.3, 0.07), (1.4, 0.45, 0.2, 0.05), (0.7, 0.32, 0.3, 0.05)):
            prim('uv_sphere', mat('water', '#8CC6E8', rough=0.05, trans=0.8, alpha=0.8), loc=(x, y, z), scale=(sz, sz * 1.3, sz))
    if tight:
        setup((0.1, -0.35, 0), (0.12, 0.22, 1.0), 5.0, 660, 282, line=1.4)
    else:
        setup((0.9, -0.55, 0), (0.12, 0.22, 1.0), 7.4, 660, 282, line=1.4)
    render('clinch-%d' % step)


SCENES = {
    'reel-spinning': reel_spinning, 'reel-spincast': reel_spincast, 'reel-baitcast': reel_baitcast, 'reel-fly': reel_fly,
    'lure-spinner': lure_spinner, 'lure-spoon': lure_spoon, 'lure-crank': lure_crank, 'lure-jig': lure_jig, 'lure-worm': lure_worm, 'lure-popper': lure_popper,
}
for r, f in [('reel-spinning', reel_spinning), ('reel-spincast', reel_spincast), ('reel-baitcast', reel_baitcast), ('reel-fly', reel_fly)]:
    SCENES[r + '-close'] = (lambda f=f: f(True))
for k in range(1, 7):
    SCENES['clinch-%d' % k] = (lambda k=k: knot(k))

for name, fn in SCENES.items():
    if ONLY and name not in ONLY:
        continue
    fn()
