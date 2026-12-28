# Fishing 3D pictures

The reels, lures and improved clinch knot steps in the Fishing guide are rendered in Blender.

To render again (Python 3.13 with the `bpy` and `pillow` packages):

1. `python tools/figures/fishing3d/render.py /tmp/fish3d` renders every scene to a PNG with a transparent background. Add scene names (for example `reel-spincast lure-jig clinch-3`) to render only those.
2. `python tools/figures/fishing3d/compose.py /tmp/fish3d` crops each one to its content, centers it and saves `assets/fig/fishing-<scene>.webp`.
3. `python tools/figures/fishing.py`, then build. The outfits figure links the spincast, baitcasting and fly reel WebPs, and `assets/play/fishing.js` shows the rest in its activities.
