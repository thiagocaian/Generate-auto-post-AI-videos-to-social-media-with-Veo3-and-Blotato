"""Generates public/home-contours.svg: the static contour-line frame used when
WebGL is unavailable or motion is reduced. Our own noise field (seeded), logo
soft colour #A5A6FF. Run: python3 scripts/make-home-contours.py"""
import numpy as np
from scipy.ndimage import gaussian_filter
from skimage import measure
rng = np.random.default_rng(7)
W, H = 1600, 1000
f = sum(gaussian_filter(rng.standard_normal((H // 4, W // 4)), s) * w for s, w in [(38, 1.0), (16, 0.45), (7, 0.18)])
f = (f - f.min()) / (f.max() - f.min())
paths = []
for lv in np.linspace(0.14, 0.86, 18):
    for c in measure.find_contours(f, lv):
        if len(c) < 30: continue
        pts = c[::6]
        d = "M" + " L".join(f"{x*4:.0f} {y*4:.0f}" for y, x in pts)
        paths.append(f'<path d="{d}"/>')
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#A5A6FF" stroke-width="1.1" stroke-linejoin="round" opacity="0.5">{"".join(paths)}</g></svg>'
open("public/home-contours.svg", "w").write(svg)
print(len(paths), "paths", len(svg) // 1024, "KB")
