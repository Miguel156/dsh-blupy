#!/usr/bin/env python3
"""Assemble the README demo GIF from frames rendered by render-demo-frames.mjs.

Usage:
  node scripts/render-demo-frames.mjs release/demo-frames
  python scripts/make_demo_gif.py release/demo-frames docs/art/blupy-animacoes.gif

Requires Pillow and numpy (already used by scripts/make_icon.py).
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
demo_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "release" / "demo-frames"
out_path = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / "docs" / "art" / "blupy-animacoes.gif"
meta = json.loads((demo_dir / "demo.json").read_text(encoding="utf-8"))
W, H, COUNT, FPS = meta["width"], meta["height"], meta["frames"], meta["fps"]
raw = np.fromfile(demo_dir / "demo.rgba", dtype=np.uint8).reshape(COUNT, H, W, 4).astype(np.float32) / 255.0

# Soft dark card with a vertical gradient and a restrained cyan glow. It works
# on both GitHub light and dark themes and keeps every pixel-art colour crisp.
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
t = yy / (H - 1)
top = np.array([9, 15, 29], dtype=np.float32) / 255.0
bottom = np.array([16, 27, 49], dtype=np.float32) / 255.0
bg = top[None, None, :] * (1 - t[:, :, None]) + bottom[None, None, :] * t[:, :, None]
cx, cy = W * 0.50, H * 0.58
dist = np.sqrt(((xx - cx) / 150.0) ** 2 + ((yy - cy) / 34.0) ** 2)
glow = np.exp(-dist * dist * 2.2)
glow_rgb = np.array([52, 160, 235], dtype=np.float32) / 255.0
bg = 1 - (1 - bg) * (1 - glow_rgb[None, None, :] * (glow[:, :, None] * 0.16))

rgb = raw[:, :, :, :3] + bg[None, :, :, :] * (1 - raw[:, :, :, 3:4])
rgb = np.clip(rgb, 0, 1)
frames_rgb = [(rgb[i] * 255.0 + 0.5).astype(np.uint8) for i in range(COUNT)]

# One shared palette sampled from the whole loop avoids inter-frame colour
# flicker. No dithering: pixel art stays crisp.
sample = np.concatenate(frames_rgb[::3], axis=0)
palette_source = Image.fromarray(sample, "RGB").quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)

frames = []
for arr in frames_rgb:
    q = Image.fromarray(arr, "RGB").quantize(palette=palette_source, dither=Image.Dither.NONE)
    # 2× nearest-neighbour: 896×120, still crisp in the GitHub README.
    frames.append(q.resize((W * 2, H * 2), Image.Resampling.NEAREST))

out_path.parent.mkdir(parents=True, exist_ok=True)
delay_ms = round(1000 / FPS)
frames[0].save(
    out_path,
    format="GIF",
    save_all=True,
    append_images=frames[1:],
    duration=delay_ms,
    loop=0,
    optimize=True,
    disposal=1,
)
print(f"GIF: {out_path} ({out_path.stat().st_size / 1024:.0f} KiB, {COUNT} frames, {delay_ms} ms/frame, {W * 2}x{H * 2})")
