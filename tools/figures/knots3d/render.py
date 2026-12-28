"""Render lifted knot panels with Blender (bpy). Usage: python render.py lifted.json outdir name [panel_opts.json]"""
import sys, json, math, os
import numpy as np
import bpy, bmesh
from mathutils import Vector, Matrix

SC = 0.01  # svg unit -> blender unit
SCALE_PX = 3.0  # render px per css px


def hex2lin(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c) + (1.0,)


def to3(q, z):
    return Vector((q[0] * SC, -q[1] * SC, z * SC))


def frames(P):
    T = np.gradient(P, axis=0)
    T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-12
    N = np.zeros_like(P)
    a = np.array([0, 0, 1.0]) if abs(T[0][2]) < 0.9 else np.array([1.0, 0, 0])
    n = np.cross(T[0], a); n /= np.linalg.norm(n)
    N[0] = n
    for i in range(1, len(P)):
        b = np.cross(T[i - 1], T[i])
        if np.linalg.norm(b) > 1e-9:
            b /= np.linalg.norm(b)
            ang = math.acos(max(-1, min(1, float(np.dot(T[i - 1], T[i])))))
            n = np.array(Matrix.Rotation(ang, 3, Vector(b)) @ Vector(n))
        n = n - np.dot(n, T[i]) * T[i]; n /= np.linalg.norm(n)
        N[i] = n
    B = np.cross(T, N)
    return T, N, B


def rope_material(name, hexcol, whip=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    bsdf.inputs['Roughness'].default_value = 0.75
    nt.links.new(bsdf.outputs[0], out.inputs[0])
    uv = nt.nodes.new('ShaderNodeUVMap'); uv.uv_map = 'UVMap'
    sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(uv.outputs[0], sep.inputs[0])
    base = nt.nodes.new('ShaderNodeRGB'); base.outputs[0].default_value = hex2lin(hexcol)
    if whip:
        # thin dark rings across the whipping
        mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = 9.0
        nt.links.new(sep.outputs['X'], mul.inputs[0])
        sin = nt.nodes.new('ShaderNodeMath'); sin.operation = 'SINE'
        nt.links.new(mul.outputs[0], sin.inputs[0])
        stripe = nt.nodes.new('ShaderNodeMath'); stripe.operation = 'GREATER_THAN'; stripe.inputs[1].default_value = 0.93
        nt.links.new(sin.outputs[0], stripe.inputs[0])
    else:
        # three laid strands: phase = 3*(v - u*k)
        mu = nt.nodes.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = -1.6
        nt.links.new(sep.outputs['X'], mu.inputs[0])
        add = nt.nodes.new('ShaderNodeMath'); add.operation = 'ADD'
        nt.links.new(sep.outputs['Y'], add.inputs[0]); nt.links.new(mu.outputs[0], add.inputs[1])
        m3 = nt.nodes.new('ShaderNodeMath'); m3.operation = 'MULTIPLY'; m3.inputs[1].default_value = 3 * 2 * math.pi
        nt.links.new(add.outputs[0], m3.inputs[0])
        sin = nt.nodes.new('ShaderNodeMath'); sin.operation = 'SINE'
        nt.links.new(m3.outputs[0], sin.inputs[0])
        # groove where sin near -1
        stripe = nt.nodes.new('ShaderNodeMapRange')
        stripe.inputs['From Min'].default_value = -1.0; stripe.inputs['From Max'].default_value = -0.55
        stripe.inputs['To Min'].default_value = 1.0; stripe.inputs['To Max'].default_value = 0.0
        nt.links.new(sin.outputs[0], stripe.inputs['Value'])
        bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.35
        bump.inputs['Distance'].default_value = 0.002
        inv = nt.nodes.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1.0
        nt.links.new(stripe.outputs[0], inv.inputs[1])
        nt.links.new(inv.outputs[0], bump.inputs['Height'])
        nt.links.new(bump.outputs[0], bsdf.inputs['Normal'])
    dark = nt.nodes.new('ShaderNodeMix'); dark.data_type = 'RGBA'; dark.blend_type = 'MULTIPLY'
    nt.links.new(stripe.outputs[0], dark.inputs['Factor'])
    nt.links.new(base.outputs[0], dark.inputs[6])
    dark.inputs[7].default_value = (0.55, 0.52, 0.5, 1) if not whip else (0.12, 0.12, 0.13, 1)
    nt.links.new(dark.outputs[2], bsdf.inputs['Base Color'])
    return m


def wood_material(name, hexcol, end=False):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes['Principled BSDF']
    bsdf.inputs['Roughness'].default_value = 0.85
    tc = nt.nodes.new('ShaderNodeTexCoord')
    if end:
        # concentric rings on the cut face
        grad = nt.nodes.new('ShaderNodeTexGradient'); grad.gradient_type = 'SPHERICAL'
        mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Location'].default_value = (0, 0, 0)
        nt.links.new(tc.outputs['Object'], mp.inputs[0])
        ln = nt.nodes.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'
        nt.links.new(mp.outputs[0], ln.inputs[0])
        mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = 60.0
        nt.links.new(ln.outputs['Value'], mul.inputs[0])
        sin = nt.nodes.new('ShaderNodeMath'); sin.operation = 'SINE'
        nt.links.new(mul.outputs[0], sin.inputs[0])
        mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.7
        nt.links.new(sin.outputs[0], mr.inputs['Value'])
        mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'
        mix.inputs[6].default_value = hex2lin(hexcol); mix.inputs[7].default_value = hex2lin('#9A6A35')
        nt.links.new(mr.outputs[0], mix.inputs['Factor'])
        nt.links.new(mix.outputs[2], bsdf.inputs['Base Color'])
    else:
        mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (9.0, 9.0, 0.35)
        nt.links.new(tc.outputs['Object'], mp.inputs[0])
        noise = nt.nodes.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value = 4.0
        noise.inputs['Detail'].default_value = 8.0
        nt.links.new(mp.outputs[0], noise.inputs['Vector'])
        mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.5; mr.inputs['From Max'].default_value = 0.72
        nt.links.new(noise.outputs['Fac'], mr.inputs['Value'])
        mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'
        mix.inputs[6].default_value = hex2lin(hexcol); mix.inputs[7].default_value = hex2lin('#6E4420')
        nt.links.new(mr.outputs[0], mix.inputs['Factor'])
        nt.links.new(mix.outputs[2], bsdf.inputs['Base Color'])
        bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.25
        nt.links.new(mr.outputs[0], bump.inputs['Height'])
        nt.links.new(bump.outputs[0], bsdf.inputs['Normal'])
    return m


def build_rope(R, mats, whip_ends, idx):
    Q = np.array(R['Q']); Z = np.array(R['Z'])
    # light smoothing of xy
    P = np.c_[Q[:, 0] * SC, -Q[:, 1] * SC, Z * SC]
    r = R['r'] * SC
    cols = R['color']
    n = len(P)
    T, N, B = frames(P)
    seg = 24
    s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    circ = 2 * math.pi * r
    verts, faces, uvs, fmat = [], [], [], []
    names = []
    def matidx(key):
        if key not in names:
            names.append(key)
        return names.index(key)
    # whipped point ranges
    whip_len = 14 * SC
    whipped = np.zeros(n, bool)
    if 0 in whip_ends:
        whipped |= s <= whip_len
    if 1 in whip_ends:
        whipped |= s >= s[-1] - whip_len
    for i in range(n):
        for k in range(seg):
            a = 2 * math.pi * k / seg
            v = P[i] + r * (math.cos(a) * N[i] + math.sin(a) * B[i])
            verts.append(tuple(v))
    for i in range(n - 1):
        key = 'WHIP' if (whipped[i] and whipped[i + 1]) else cols[i]
        mi = matidx(key)
        for k in range(seg):
            k2 = (k + 1) % seg
            faces.append((i * seg + k, (i + 1) * seg + k, (i + 1) * seg + k2, i * seg + k2))
            fmat.append(mi)
            uvs.append([(s[i] / circ, k / seg), (s[i + 1] / circ, k / seg), (s[i + 1] / circ, (k + 1) / seg), (s[i] / circ, (k + 1) / seg)])
    # end caps (domed)
    for end, i, sgn in ((0, 0, -1), (1, n - 1, 1)):
        key = 'WHIP' if whipped[i] else cols[i]
        mi = matidx(key)
        base = len(verts)
        rings = 4
        ring_ids = [[i * seg + k for k in range(seg)]]
        for j in range(1, rings):
            ang = (math.pi / 2) * j / rings
            rr = r * math.cos(ang) * 1.0
            off = r * 0.55 * math.sin(ang) * sgn
            ids = []
            for k in range(seg):
                a = 2 * math.pi * k / seg
                v = P[i] + off * T[i] + rr * (math.cos(a) * N[i] + math.sin(a) * B[i])
                ids.append(len(verts)); verts.append(tuple(v))
            ring_ids.append(ids)
        tip = len(verts); verts.append(tuple(P[i] + r * 0.55 * sgn * T[i]))
        for j in range(rings - 1):
            A, Bb = ring_ids[j], ring_ids[j + 1]
            for k in range(seg):
                k2 = (k + 1) % seg
                f = (A[k], Bb[k], Bb[k2], A[k2])
                faces.append(f if sgn > 0 else f[::-1]); fmat.append(mi)
                uvs.append([(0, 0)] * 4)
        A = ring_ids[-1]
        for k in range(seg):
            k2 = (k + 1) % seg
            f = (A[k], tip, A[k2])
            faces.append(f if sgn > 0 else f[::-1]); fmat.append(mi); uvs.append([(0, 0)] * 3)
    me = bpy.data.meshes.new(f'rope{idx}')
    me.from_pydata(verts, [], faces)
    uvl = me.uv_layers.new(name='UVMap')
    li = 0
    for fi, poly in enumerate(me.polygons):
        for j, l in enumerate(poly.loop_indices):
            uvl.data[l].uv = uvs[fi][j]
    for key in names:
        me.materials.append(mats[key])
    me.polygons.foreach_set('material_index', fmat)
    me.shade_smooth()
    ob = bpy.data.objects.new(f'rope{idx}', me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def build_wood(W, mats, ellipses, vb):
    R = W['R'] * SC
    L = (W['hi'] - W['lo']) * SC
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=R, depth=L)
    ob = bpy.context.active_object
    ob.data.materials.append(mats['wood'])
    ob.data.materials.append(mats['woodend'])
    # cap faces -> end material
    for p in ob.data.polygons:
        if abs(p.normal.z) > 0.9:
            p.material_index = 1
    bpy.ops.object.shade_auto_smooth(angle=0.6)
    mid = (W['lo'] + W['hi']) / 2 * SC
    if W['dir'] == 'y':
        ob.rotation_euler = (math.pi / 2, 0, 0)
        ob.location = (W['c'] * SC, -mid, 0)
    else:
        ob.rotation_euler = (0, math.pi / 2, 0)
        ob.location = (mid, -W['c'] * SC, 0)
    return ob


def setup_scene(vb, place, opts, zmin):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = opts.get('samples', 64)
    sc.cycles.use_denoising = True
    try:
        sc.cycles.denoiser = 'OPENIMAGEDENOISE'
    except Exception:
        pass
    sc.render.film_transparent = True
    sc.view_settings.view_transform = 'Standard'
    sc.view_settings.look = 'None'
    W = int(round(place[2] * SCALE_PX)); H = int(round(place[3] * SCALE_PX))
    sc.render.resolution_x = W; sc.render.resolution_y = H
    sc.render.resolution_percentage = 100
    # camera
    cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'
    cam.ortho_scale = max(vb[2], vb[3] * W / H) * SC
    cam.sensor_fit = 'HORIZONTAL' if W >= H else 'VERTICAL'
    if W < H:
        cam.ortho_scale = vb[3] * SC
    cam.clip_start = 0.01; cam.clip_end = 100
    co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
    cx, cy = (vb[0] + vb[2] / 2) * SC, -(vb[1] + vb[3] / 2) * SC
    tilt_x = math.radians(opts.get('tilt_x', 0))  # positive: look from below? we want from above: rotate about X
    tilt_y = math.radians(opts.get('tilt_y', 0))
    rot = Matrix.Rotation(tilt_y, 4, 'Y') @ Matrix.Rotation(-tilt_x, 4, 'X')
    dist = 20
    d = rot @ Vector((0, 0, dist))
    co.location = Vector((cx, cy, 0)) + d.to_3d()
    co.rotation_euler = rot.to_euler()
    # world
    wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True
    bg = wd.node_tree.nodes['Background']; bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = opts.get('world', 0.75)
    # sun from upper-left-front
    sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = opts.get('sun', 2.6); sun.angle = math.radians(12)
    so = bpy.data.objects.new('sun', sun); sc.collection.objects.link(so)
    so.rotation_euler = Vector((0.0, 0.0, -1.0)).rotation_difference(Vector((-0.45, 0.55, 1.0)).normalized()).to_euler()
    # shadow catcher
    if opts.get('catcher', False):
        bpy.ops.mesh.primitive_plane_add(size=50, location=(cx, cy, zmin - opts.get('catcher_gap', 0.02)))
        pl = bpy.context.active_object
        pl.is_shadow_catcher = True
    # freestyle outline
    sc.render.use_freestyle = True
    sc.render.line_thickness_mode = 'ABSOLUTE'
    vl = sc.view_layers[0]
    vl.use_freestyle = True
    fs = vl.freestyle_settings
    ls = fs.linesets[0] if fs.linesets else fs.linesets.new('LineSet')
    ls.select_by_visibility = True; ls.visibility = 'VISIBLE'
    ls.select_by_edge_types = True
    ls.select_silhouette = True; ls.select_border = True; ls.select_crease = False
    ls.select_external_contour = True
    ls.select_by_collection = False
    lst = ls.linestyle or bpy.data.linestyles.new('LS')
    ls.linestyle = lst
    lst.color = hex2lin('#2B2F33')[:3]
    lst.thickness = opts.get('line', 2.2) * SCALE_PX / 2.0
    lst.chaining = 'PLAIN'
    if opts.get('catcher', False):
        # keep the catcher plane out of the lines
        col = bpy.data.collections.new('noline'); sc.collection.children.link(col)
        sc.collection.objects.unlink(pl); col.objects.link(pl)
        ls.select_by_collection = True; ls.collection = col; ls.collection_negation = 'EXCLUSIVE'


def main():
    data = json.load(open(sys.argv[1]))
    outdir = sys.argv[2]; name = sys.argv[3]
    allopts = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}
    only = sys.argv[5].split(',') if len(sys.argv) > 5 else None
    os.makedirs(outdir, exist_ok=True)
    for P in data['panels']:
        if only and str(P['index']) not in only:
            continue
        opts = allopts.get(str(P['index']), {})
        bpy.ops.wm.read_factory_settings(use_empty=True)
        mats = {}
        cols = set(c for R in P['ropes'] for c in R['color'])
        for c in cols:
            mats[c] = rope_material(c, c)
        mats['WHIP'] = rope_material('whip', '#FFF6DF', whip=True)
        mats['wood'] = wood_material('wood', '#8B5A2B')
        mats['woodend'] = wood_material('woodend', '#D9AE76', end=True)
        # whips: which rope end
        whip_map = {}
        for w in P['whips']:
            best = None
            for ri, R in enumerate(P['ropes']):
                for e, q in ((0, R['Q'][0]), (1, R['Q'][-1])):
                    d = math.hypot(q[0] - w['x'], q[1] - w['y'])
                    if best is None or d < best[0]:
                        best = (d, ri, e)
            if best and best[0] < 30:
                whip_map.setdefault(best[1], set()).add(best[2])
        zmin = 0
        for ri, R in enumerate(P['ropes']):
            build_rope(R, mats, whip_map.get(ri, set()), ri)
            zmin = min(zmin, (min(R['Z']) - R['r']) * SC)
        for W in P['woods']:
            build_wood(W, mats, P['ellipses'], P['viewBox'])
            zmin = min(zmin, -W['R'] * SC)
        setup_scene(P['viewBox'], P['place'], opts, zmin)
        out = os.path.join(outdir, f'{name}-p{P["index"]}.png')
        bpy.context.scene.render.filepath = out
        bpy.ops.render.render(write_still=True)
        print('wrote', out, flush=True)


main()
