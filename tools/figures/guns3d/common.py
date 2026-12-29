"""Blender helpers shared by the gun pictures (copied from tools/figures/fishing3d/render.py)."""
import os, math
import bpy
from mathutils import Vector, Matrix

OUT = '/tmp/guns3d'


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




# ---------------------------------------------------------------- shared by the gun scripts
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


def proj(p, target, cam_dir, ortho, W, H):
    d = Vector(cam_dir).normalized()
    f = -d
    right = f.cross(Vector((0, 1, 0))).normalized()
    up = right.cross(f).normalized()
    q = Vector(p) - Vector(target)
    s = W / ortho
    return [round(W / 2 + q.dot(right) * s, 1), round(H / 2 - q.dot(up) * s, 1)]


