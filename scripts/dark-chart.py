# Makes a dark-mode variant of a transparent chart PNG: thin ink outside the bars
# (labels, legend, divider) is recolored light; the bars are untouched.
# Usage: python3 scripts/dark-chart.py in.png public/plunk/name-dark.webp
import sys, colorsys
import numpy as np
from PIL import Image
from PIL import ImageFilter
src, dst = sys.argv[1], sys.argv[2]
im = np.asarray(Image.open(src).convert('RGBA')).astype(float)/255
rgb, a = im[...,:3], im[...,3]
# "outside a bar": some transparent pixel within 10px (labels, legend, divider tail)
transparent = (a < 0.1).astype(np.uint8)
opaque = Image.fromarray(((a > 0.5)*255).astype(np.uint8))
bars = opaque.filter(ImageFilter.MinFilter(21)).filter(ImageFilter.MaxFilter(27))  # big filled shapes only, plus their edges
near_clear = np.asarray(bars) == 0  # i.e. thin ink: labels, legend, divider
mx, mn = rgb.max(-1), rgb.min(-1)
l = (mx+mn)/2
s = np.where(mx-mn == 0, 0, (mx-mn)/(1-np.abs(2*l-1)+1e-6))
out = rgb.copy()
stone200 = np.array([0xde,0xda,0xd2])/255
neutral = (s < 0.18) & near_clear & (a > 0)
# neutral ink outside bars: invert lightness toward stone-200
out[neutral] = stone200 * (1 - 0.35*l[neutral][:,None])
# colored ink outside bars (legend words): raise lightness to at least 0.68, keep hue
col = (s >= 0.18) & near_clear & (a > 0) & (l < 0.68)
for y,x in zip(*np.nonzero(col)):
    h,ll,ss = colorsys.rgb_to_hls(*rgb[y,x]); out[y,x] = colorsys.hls_to_rgb(h, 0.68, min(ss,0.75))
res=Image.fromarray((np.dstack([out,a])*255).round().astype(np.uint8),'RGBA')
res=res.resize((1280,round(res.height*1280/res.width)),Image.LANCZOS) if res.width>1280 else res
res.save(dst,'WEBP',quality=90,method=6)
