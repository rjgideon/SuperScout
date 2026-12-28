"""Lift Super Scout knot SVG panels into 3D rope centerlines.

For each nested <svg> panel in a figure: collect rope segments (a <g> holding an
outline path + a coloured fill path), obstacles (posts/logs/poles: brown fill),
and whipping tabs. Draw order gives over/under. Output JSON per panel.
"""
import sys, json, re, math
import xml.etree.ElementTree as ET
import numpy as np
from svgpathtools import parse_path

NS = '{http://www.w3.org/2000/svg}'
OUTLINE = '#2B2F33'
WOOD = '#8B5A2B'


def poly_from_d(d, step=2.0):
    p = parse_path(d)
    pts = []
    for seg in p:
        L = seg.length()
        n = max(2, int(math.ceil(L / step)) + 1)
        for i, t in enumerate(np.linspace(0, 1, n)):
            if pts and i == 0:
                continue
            c = seg.point(t)
            pts.append((c.real, c.imag))
    return np.array(pts)


def parse_transform(tr):
    m = re.match(r'translate\(([-\d.]+)[ ,]+([-\d.]+)\)\s*rotate\(([-\d.]+)\)', tr or '')
    if not m:
        return None
    return float(m.group(1)), float(m.group(2)), float(m.group(3))


def panel_items(psvg):
    items = []
    for idx, e in enumerate(list(psvg)):
        tag = e.tag.replace(NS, '')
        if tag == 'g' and e.attrib.get('transform'):
            tr = parse_transform(e.attrib['transform'])
            items.append(dict(kind='whip', order=idx, x=tr[0], y=tr[1], rot=tr[2]))
            continue
        if tag == 'g':
            paths = [c for c in e if c.tag == NS + 'path']
            if len(paths) == 2 and paths[0].attrib.get('stroke') == OUTLINE:
                pts = poly_from_d(paths[1].attrib['d'])
                items.append(dict(kind='rope', order=idx, pts=pts,
                                  color=paths[1].attrib['stroke'],
                                  w_out=float(paths[0].attrib['stroke-width']),
                                  w_in=float(paths[1].attrib['stroke-width'])))
            continue
        fill = e.attrib.get('fill')
        if fill == WOOD:
            if tag == 'rect':
                x, y, w, h = (float(e.attrib[k]) for k in ('x', 'y', 'width', 'height'))
            else:
                pts = poly_from_d(e.attrib['d'])
                x, y = pts[:, 0].min(), pts[:, 1].min()
                w, h = pts[:, 0].max() - x, pts[:, 1].max() - y
            items.append(dict(kind='wood', order=idx, x=x, y=y, w=w, h=h, tag=tag))
        elif tag == 'ellipse':
            items.append(dict(kind='ellipse', order=idx, **{k: float(e.attrib[k]) for k in ('cx', 'cy', 'rx', 'ry')},
                              fill=e.attrib.get('fill')))
    return items


def seg_intersections(a, b):
    """All intersections between polylines a (N,2) and b (M,2). Returns list of (ia, ta, ib, tb, point)."""
    out = []
    a0, a1 = a[:-1], a[1:]
    b0, b1 = b[:-1], b[1:]
    # bbox prefilter
    for i in range(len(a0)):
        p, r = a0[i], a1[i] - a0[i]
        q = b0
        s = b1 - b0
        rxs = r[0] * s[:, 1] - r[1] * s[:, 0]
        qp = q - p
        with np.errstate(divide='ignore', invalid='ignore'):
            t = (qp[:, 0] * s[:, 1] - qp[:, 1] * s[:, 0]) / rxs
            u = (qp[:, 0] * r[1] - qp[:, 1] * r[0]) / rxs
        ok = (np.abs(rxs) > 1e-9) & (t >= 0) & (t < 1) & (u >= 0) & (u < 1)
        for j in np.nonzero(ok)[0]:
            out.append((i, t[j], j, u[j], p + t[j] * r))
    return out


def chain(ropes, tol=16.0):
    """Join rope segments whose ends meet or overlap. Returns list of point lists of (seg_idx, pts)."""
    n = len(ropes)
    used = [False] * n
    def near_end(pt, excl):
        best, bd = None, tol
        for j in range(n):
            if used[j] or j in excl:
                continue
            P = ropes[j]['pts']
            for e, q in ((0, P[0]), (1, P[-1])):
                dd = np.linalg.norm(q - pt)
                if dd < bd:
                    best, bd = (j, e), dd
        return best
    chains = []
    for i in range(n):
        if used[i]:
            continue
        used[i] = True
        parts = [(i, ropes[i]['pts'])]
        # forward
        while True:
            j0, pts = parts[-1]
            f = near_end(pts[-1], {k for k, _ in parts})
            if not f:
                break
            j, e = f
            used[j] = True
            q = ropes[j]['pts'] if e == 0 else ropes[j]['pts'][::-1]
            # trim overlap: cut the earlier part at the point nearest q[0], start q after it
            k = int(np.argmin(np.linalg.norm(pts - q[0], axis=1)))
            mid = (k + len(pts)) // 2
            # split the overlap in half: keep pts up to mid of overlap, then q from matching point
            cut = pts[mid] if mid < len(pts) else pts[-1]
            kq = int(np.argmin(np.linalg.norm(q - cut, axis=1)))
            parts[-1] = (j0, pts[:mid + 1])
            parts.append((j, q[kq + 1:]))
        # backward
        while True:
            j0, pts = parts[0]
            f = near_end(pts[0], {k for k, _ in parts})
            if not f:
                break
            j, e = f
            used[j] = True
            q = ropes[j]['pts'] if e == 1 else ropes[j]['pts'][::-1]
            k = int(np.argmin(np.linalg.norm(pts - q[-1], axis=1)))
            mid = k // 2
            cut = pts[mid]
            kq = int(np.argmin(np.linalg.norm(q - cut, axis=1)))
            parts[0] = (j0, pts[mid:])
            parts.insert(0, (j, q[:kq]))
        chains.append(parts)
    return chains


def resample(pts, step):
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]
    n = max(2, int(d[-1] / step) + 1)
    s = np.linspace(0, d[-1], n)
    return np.c_[np.interp(s, d, pts[:, 0]), np.interp(s, d, pts[:, 1])], s


def lift_panel(items, zscale=1.0):
    ropes = [it for it in items if it['kind'] == 'rope']
    woods = [it for it in items if it['kind'] == 'wood']
    chains = chain(ropes)
    out_ropes = []
    for c in chains:
        P, col, order, segid = [], [], [], []
        for si, pts in c:
            if len(pts) == 0:
                continue
            P.append(pts)
            col += [ropes[si]['color']] * len(pts)
            order += [ropes[si]['order']] * len(pts)
            segid += [si] * len(pts)
        P = np.vstack(P)
        r = ropes[c[0][0]]['w_in'] / 2.0 + 0.75
        out_ropes.append(dict(P=P, color=np.array(col), order=np.array(order), seg=np.array(segid), r=r))
    # resample uniformly, carry attributes by nearest original index
    step = 1.5
    for R in out_ropes:
        d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(R['P'], axis=0), axis=1))]
        n = max(2, int(d[-1] / step) + 1)
        s = np.linspace(0, d[-1], n)
        idx = np.clip(np.searchsorted(d, s), 0, len(d) - 1)
        R['Q'] = np.c_[np.interp(s, d, R['P'][:, 0]), np.interp(s, d, R['P'][:, 1])]
        R['s'] = s
        R['qcolor'] = R['color'][idx]
        R['qorder'] = R['order'][idx]
        R['qseg'] = R['seg'][idx]
    # constraints
    cons = [dict() for _ in out_ropes]  # index -> (z, weight)
    crossings = []
    for a in range(len(out_ropes)):
        for b in range(a, len(out_ropes)):
            A, B = out_ropes[a], out_ropes[b]
            for (ia, ta, ib, tb, pt) in seg_intersections(A['Q'], B['Q']):
                if a == b and abs(ia - ib) < 12:
                    continue  # neighbouring points, not a real crossing
                oa, ob = A['qorder'][ia], B['qorder'][ib]
                if oa == ob:
                    # same drawn segment crossing itself: unknown
                    print('  WARN self crossing in one drawn segment', file=sys.stderr)
                    continue
                h = (A['r'] + B['r']) / 2.0 * 1.02
                za, zb = (h, -h) if oa > ob else (-h, h)
                cons[a][ia] = za
                cons[b][ib] = zb
                crossings.append(dict(a=a, ia=int(ia), b=b, ib=int(ib), a_over=bool(oa > ob), pt=list(map(float, pt))))
    # wood
    wood_out = []
    for W in woods:
        vertical = W['h'] > W['w']
        if vertical:
            R0 = W['w'] / 2.0
            axis = dict(dir='y', c=W['x'] + R0, lo=W['y'], hi=W['y'] + W['h'])
        else:
            R0 = W['h'] / 2.0
            axis = dict(dir='x', c=W['y'] + R0, lo=W['x'], hi=W['x'] + W['w'])
        wood_out.append(dict(R=R0, order=W['order'], **axis))
    # solve z per rope
    for k, R in enumerate(out_ropes):
        Q = R['Q']
        n = len(Q)
        target = {}
        target.update(cons[k])
        Z = np.zeros(n)
        for it in range(25):
            hard = dict(target)
            for W in wood_out:
                if W['dir'] == 'y':
                    d = np.abs(Q[:, 0] - W['c']); inside = (Q[:, 1] > W['lo']) & (Q[:, 1] < W['hi'])
                else:
                    d = np.abs(Q[:, 1] - W['c']); inside = (Q[:, 0] > W['lo']) & (Q[:, 0] < W['hi'])
                RR = W['R'] + R['r'] * 1.02
                m = inside & (d < RR)
                zneed = np.sqrt(np.maximum(RR ** 2 - d ** 2, 0))
                front = R['qorder'] > W['order']
                for i in np.nonzero(m)[0]:
                    s_ = 1.0 if front[i] else -1.0
                    if it == 0 or s_ * Z[i] < zneed[i] - 0.05:
                        hard[i] = s_ * zneed[i]
            # least squares: minimise curvature + lambda*z^2 + W*(z-target)^2
            import scipy.sparse as sp
            import scipy.sparse.linalg as spl
            D2 = sp.diags([1.0, -2.0, 1.0], [0, 1, 2], shape=(n - 2, n))
            lam = 1e-4
            idx = np.array(sorted(hard.keys()), dtype=int)
            wv = np.zeros(n); tv = np.zeros(n)
            wv[idx] = 50.0
            tv[idx] = [hard[i] for i in idx]
            Amat = (D2.T @ D2) * 1.0 + sp.diags(lam + wv)
            Z = spl.spsolve(Amat.tocsc(), wv * tv)
            target = {i: hard[i] for i in idx if i in cons[k]}
            # keep wood constraints sticky
            for i in idx:
                target[i] = hard[i]
        R['Z'] = Z * zscale
    # rope-rope separation pass: only where strands genuinely overlap in 2D
    for it in range(30):
        moved = 0
        for a in range(len(out_ropes)):
            for b in range(a, len(out_ropes)):
                A, B = out_ropes[a], out_ropes[b]
                need = A['r'] + B['r']
                QA, QB = A['Q'], B['Q']
                dA = np.zeros(len(QA)); dB = np.zeros(len(QB))
                for i in range(len(QA)):
                    d2 = np.linalg.norm(QB - QA[i], axis=1)
                    if a == b:
                        w = int(2.5 * need / 1.5)
                        d2[max(0, i - w):i + w] = 1e9
                    j = int(np.argmin(d2))
                    if d2[j] > 0.8 * need:
                        continue
                    dz = A['Z'][i] - B['Z'][j]
                    req = math.sqrt(max(need ** 2 - d2[j] ** 2, 0)) * 0.98
                    if abs(dz) >= req:
                        continue
                    if A['qorder'][i] != B['qorder'][j]:
                        over_a = A['qorder'][i] > B['qorder'][j]
                    else:
                        over_a = dz >= 0
                    sgn = 1.0 if over_a else -1.0
                    gap = req - sgn * dz
                    if gap <= 0:
                        continue
                    dA[i] += sgn * gap * 0.25
                    dB[j] -= sgn * gap * 0.25
                    moved += 1
                if a == b:
                    A['Z'] += dA + dB
                else:
                    A['Z'] += dA; B['Z'] += dB
        for R in out_ropes:
            # smooth corrections a little
            k = np.array([1, 2, 3, 2, 1], float); k /= k.sum()
            R['Z'] = np.convolve(np.pad(R['Z'], 2, mode='edge'), k, mode='valid')
        if not moved:
            break
    return out_ropes, wood_out, crossings


def main(svgfile, outjson):
    root = ET.parse(svgfile).getroot()
    panels = []
    # whipping tabs are inside the panels
    for pi, psvg in enumerate([e for e in root if e.tag == NS + 'svg']):
        vb = [float(v) for v in psvg.attrib['viewBox'].split()]
        place = [float(psvg.attrib[k]) for k in ('x', 'y', 'width', 'height')]
        items = panel_items(psvg)
        ropes, woods, crossings = lift_panel(items)
        whips = [it for it in items if it['kind'] == 'whip']
        ells = [it for it in items if it['kind'] == 'ellipse']
        panels.append(dict(index=pi, viewBox=vb, place=place,
                           ropes=[dict(Q=R['Q'].tolist(), Z=R['Z'].tolist(), color=R['qcolor'].tolist(), r=R['r'])
                                  for R in ropes],
                           woods=woods, whips=whips, ellipses=ells, crossings=crossings))
        print(f'panel {pi}: {len(ropes)} ropes, {len(woods)} wood, {len(crossings)} crossings, '
              f'z range {min(min(R["Z"]) for R in ropes):.1f}..{max(max(R["Z"]) for R in ropes):.1f}', file=sys.stderr)
    json.dump(dict(file=svgfile, panels=panels), open(outjson, 'w'))


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
