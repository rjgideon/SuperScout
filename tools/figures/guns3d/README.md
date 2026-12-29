# Gun pictures in 3D

`shotgun.py` builds a generic youth 20-gauge pump shotgun in Blender, to real proportions in inches, and renders it from the side: once whole, and once for each part with that part in yellow.

    python3.13 tools/figures/guns3d/shotgun.py /tmp/guns3d
    python3 tools/figures/guns3d/compose.py /tmp/guns3d shotgun
    python3 tools/figures/shotgun.py

`compose.py` crops the renders to the gun, writes `assets/fig/shotgun-*.webp`, and saves where each part sits in `shotgun-points.json`. `tools/figures/shotgun.py` reads those points to draw the labels on `shotgun-parts.svg`, and `assets/play/shotgun-shooting.js` copies them for the arrows in Name the shotgun's parts. Needs `pip install bpy` on Python 3.13. `common.py` holds the Blender helpers.

`rifle.py` does the same for the Rifle Shooting guide: a generic single-shot bolt-action .22 youth rifle (whole, and with the stock, action or barrel in yellow) and a break-barrel air rifle. It writes the points of both into `rifle-points.json`; split the air rifle's out before composing.

    python3.13 tools/figures/guns3d/rifle.py /tmp/guns3d
    python3 -c "import json; d=json.load(open('/tmp/guns3d/rifle-points.json')); json.dump({k: v for k, v in d.items() if k.startswith('airrifle')}, open('/tmp/guns3d/airrifle-points.json', 'w'))"
    python3 tools/figures/guns3d/compose.py /tmp/guns3d rifle
    python3 tools/figures/guns3d/compose.py /tmp/guns3d airrifle
    python3 tools/figures/rifle.py
