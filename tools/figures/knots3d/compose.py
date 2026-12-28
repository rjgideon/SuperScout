"""Bake a soft shadow into each render, save knot WebPs, and rebuild each figure with the renders in place.
Usage: python compose.py <fig dir> <render dir> <out dir> name [name ...]"""
import sys, os, io, base64, re
import xml.etree.ElementTree as ET
from PIL import Image, ImageFilter
import cairosvg

NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
figdir, rdir, outdir = sys.argv[1:4]
names = sys.argv[4:]
os.makedirs(outdir, exist_ok=True)


def shadowed(path, scale_out=2 / 3):
    im = Image.open(path).convert('RGBA')
    W, H = im.size
    a = im.getchannel('A')
    sh = Image.new('RGBA', (W, H), (60, 40, 20, 0))
    blur = a.filter(ImageFilter.GaussianBlur(7))
    blur = blur.point(lambda v: int(v * 0.30))
    off = Image.new('L', (W, H), 0)
    off.paste(blur, (5, 8))
    sh.putalpha(off)
    out = Image.alpha_composite(sh, im)
    out = out.resize((round(W * scale_out), round(H * scale_out)), Image.LANCZOS)
    return out


for name in names:
    src = os.path.join(figdir, name + '.svg')
    tree = ET.parse(src)
    root = tree.getroot()
    kids = list(root)
    pi = 0
    for i, e in enumerate(kids):
        if e.tag != f'{{{NS}}}svg':
            continue
        rp = os.path.join(rdir, f'{name}-p{pi}.png')
        im = shadowed(rp)
        webp_name = f'{name}-3d-{pi + 1}.webp'
        im.save(os.path.join(outdir, webp_name), 'WEBP', quality=86, method=6)
        buf = io.BytesIO(); im.save(buf, 'PNG')
        img = ET.Element(f'{{{NS}}}image', {k: e.attrib[k] for k in ('x', 'y', 'width', 'height')})
        img.set('href', 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode())
        img.set('preserveAspectRatio', 'none')
        img.set('data-src', webp_name)
        root.remove(e)
        root.insert(i, img)
        pi += 1
    tmp = os.path.join(outdir, name + '-3d.tmp.svg')
    tree.write(tmp, encoding='utf-8', xml_declaration=False)
    # full figure at 2x
    vb = [float(v) for v in root.attrib['viewBox'].split()]
    png = cairosvg.svg2png(url=tmp, output_width=int(vb[2] * 2))
    full = Image.open(io.BytesIO(png)).convert('RGB')
    full.save(os.path.join(outdir, name + '-3d.webp'), 'WEBP', quality=86, method=6)
    # current figure at the same size, for the comparison
    png0 = cairosvg.svg2png(url=src, output_width=int(vb[2] * 2))
    Image.open(io.BytesIO(png0)).convert('RGB').save(os.path.join(outdir, name + '-current.png'))
    # a version of the SVG that links the WebPs (what a swap could look like)
    s = open(tmp, encoding='utf-8').read()
    s = re.sub(r'href="data:image/png;base64,[^"]+"([^>]*?)data-src="([^"]+)"', r'href="\2"\1', s)
    open(os.path.join(outdir, name + '.svg'), 'w', encoding='utf-8').write(s)
    os.remove(tmp)
    print(name, 'done')
