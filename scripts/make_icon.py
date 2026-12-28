"""Generate assets/icon-180.png (original Blupy storefront art).

Requires Pillow + numpy (not needed at runtime). Run from the repo root:
    python scripts/make_icon.py
"""
from pathlib import Path
import math
import random

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
S = 4
BASE = 180
N = BASE * S

# Deep-ocean rounded tile with a soft glow behind the mascot.
y = np.linspace(0, 1, BASE)[:, None]
x = np.linspace(0, 1, BASE)[None, :]
top = np.array([13, 34, 85])
bot = np.array([5, 15, 42])
grad = top[None, None, :] * (1 - y[:, :, None]) + bot[None, None, :] * y[:, :, None]
glow = np.exp(-(((x - 0.5) / 0.48) ** 2 + ((y - 0.56) / 0.44) ** 2))
grad = grad + np.array([20, 46, 110])[None, None, :] * glow[:, :, None]
arr = np.repeat(np.repeat(np.clip(grad, 0, 255).astype("uint8"), S, axis=0), S, axis=1)
img = Image.fromarray(arr, "RGB").convert("RGBA")
d = ImageDraw.Draw(img, "RGBA")


def ellipse(cx, cy, rx, ry, fill, outline=None, width=0):
    d.ellipse([(cx - rx) * S, (cy - ry) * S, (cx + rx) * S, (cy + ry) * S],
              fill=fill, outline=outline, width=int(width * S))


def rect(x0, y0, x1, y1, fill):
    d.rectangle([x0 * S, y0 * S, x1 * S, y1 * S], fill=fill)


random.seed(17)
for _ in range(16):
    bx, by, br, a = random.uniform(8, 172), random.uniform(8, 172), random.uniform(1.2, 5.2), random.randint(12, 30)
    d.ellipse([(bx - br) * S, (by - br) * S, (bx + br) * S, (by + br) * S],
              outline=(160, 225, 255, a), width=max(1, int(0.9 * S)))

ellipse(90, 150, 58, 10, (77, 107, 254, 36))
ink, blue, dark = "#06183f", "#4d6bfe", "#2b46c9"


def rotated_ellipse(cx, cy, rx, ry, rotation_deg, fill):
    e = Image.new("RGBA", (int(rx * 2 * S + 12), int(ry * 2 * S + 12)), (0, 0, 0, 0))
    ImageDraw.Draw(e).ellipse([6, 6, e.width - 6, e.height - 6], fill=fill)
    e = e.rotate(rotation_deg, resample=Image.Resampling.BICUBIC, expand=True)
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    layer.alpha_composite(e, (int(cx * S - e.width / 2), int(cy * S - e.height / 2)))
    img.alpha_composite(layer)


# Tail behind the body.
for outline in (True, False):
    for t in [0.0, 0.2, 0.4, 0.6, 0.8, 1.0]:
        rr = 16 - 6 * t + (2.4 if outline else 0)
        ellipse(133 + 30 * t, 132 - 25 * t, rr, rr, ink if outline else "#6d8dff")

for cx, cy, rx, ry, rot in [(150, 91, 23, 11, 31.5), (166, 97, 24, 11, -18.3)]:
    rotated_ellipse(cx, cy, rx + 2.3, ry + 2.3, rot, ink)
    rotated_ellipse(cx, cy, rx, ry, rot, blue)
d = ImageDraw.Draw(img, "RGBA")

# Body, light and belly.
ellipse(90, 101, 49.5, 52.5, ink)
ellipse(90, 100.5, 47, 50, dark)
ellipse(86.5, 98.5, 43.2, 46.5, blue)
ellipse(72, 76, 17, 10, (138, 168, 255, 190))
ellipse(67, 73, 6, 3.4, (255, 255, 255, 105))
ellipse(87, 124, 26.5, 24, "#eaf4ff")
ellipse(73, 116, 8, 5, (255, 255, 255, 210))
for yy, ww in [(119, 29), (129, 25), (138, 17)]:
    ellipse(87, yy, ww / 2, 1.1, "#9dc4ff")
ellipse(62, 113, 8, 4, "#ff9ab9")
ellipse(112, 113, 8, 4, "#ff9ab9")
for ex in (70, 110):
    ellipse(ex, 94, 5.2, 9.2, ink)
    ellipse(ex, 93.5, 4.4, 8.4, "#061431")
    ellipse(ex - 1.8, 90.5, 1.7, 2.6, "#ffffff")
    ellipse(ex + 1.6, 96.2, 1.0, 1.6, "#8fc0ff")
d.arc([82 * S, 112 * S, 98 * S, 125 * S], start=18, end=162, fill="#0a1b3d", width=int(2.1 * S))
ellipse(59, 112, 1.7, 0.8, (255, 255, 255, 145))
ellipse(109, 112, 1.7, 0.8, (255, 255, 255, 145))
ellipse(90, 53, 3.4, 2.1, ink)
ellipse(90, 52, 1.8, 0.8, "#0b1f52")

# Water spout and bubbles.
for pts in [[(90, 51), (89, 43), (84, 35), (74, 27)], [(91, 51), (93, 42), (101, 34), (109, 25)], [(90, 51), (90, 42), (90, 32), (91, 22)]]:
    d.line([(px * S, py * S) for px, py in pts], fill="#7be8ff", width=int(2.7 * S), joint="curve")
for cx, cy, rr in [(74, 26, 4.3), (109, 23, 4.8), (91, 21, 3.3), (83, 36, 2.4), (100, 33, 2.7), (88, 42, 1.6), (95, 41, 1.5)]:
    ellipse(cx, cy, rr, rr, ink)
    ellipse(cx, cy, rr - 1.1, rr - 1.1, "#a9e9ff")
    ellipse(cx - rr * 0.25, cy - rr * 0.25, max(0.7, rr * 0.28), max(0.7, rr * 0.28), "#ffffff")
for sx, sy, ss in [(34, 39, 2.2), (146, 40, 1.8), (25, 108, 1.5), (154, 133, 1.6)]:
    rect(sx - ss, sy - 0.5, sx + ss, sy + 0.5, "#a9e9ff")
    rect(sx - 0.5, sy - ss, sx + 0.5, sy + ss, "#a9e9ff")
for sx, sy in [(34, 39), (146, 40)]:
    ellipse(sx, sy, 1.1, 1.1, "#ffffff")

# Rounded-square crop, then downsample for a crisp storefront icon.
mask = Image.new("L", img.size, 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, img.width - 1, img.height - 1], radius=42 * S, fill=255)
img.putalpha(mask)
out = ROOT / "assets" / "icon-180.png"
out.parent.mkdir(exist_ok=True)
img.resize((180, 180), Image.Resampling.LANCZOS).save(out, optimize=True)
print(f"wrote {out} ({out.stat().st_size} bytes)")
