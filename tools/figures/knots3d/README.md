# 3D knot pictures

The four knot figures (`knots-basic`, `knots-granny`, `knots-bowline-sheetbend`, `knots-timber-clove`) are rendered in Blender. Each figure's SVG in `assets/fig` keeps its titles, labels and panels as text, and shows one WebP per knot panel (`<name>-3d-1.webp` and so on), which sit beside it.

`src/` holds the flat drawings they were made from. Every rope follows the path and the over and under of those drawings, so to change a knot, fix the drawing in `src/` and render again.

To render again (Python 3.13 with the `bpy`, `svgpathtools`, `scipy`, `pillow` and `cairosvg` packages):

1. `python lift.py src/<name>.svg <name>.json` lifts each panel's ropes into 3D, using drawing order for over and under, and posts or logs as round wood.
2. `python render.py <name>.json renders <name> opts-<name>.json` renders each panel with Cycles and an outline that matches the site. The options file tilts the camera for panels with wood (use `{}` when there is none).
3. `python compose.py src renders out <name>` adds a soft shadow, saves the WebPs and writes the new SVG. Copy `out/<name>.svg` and `out/<name>-3d-*.webp` to `assets/fig`, then build.
