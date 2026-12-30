"""Cut the supplied SKANOVA logo (scripts/logo-source.png) into transparent brand PNGs.

Requires Pillow, numpy and scipy. Run: python scripts/build_brand.py
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
BRAND = PUBLIC / "brand"

src = np.asarray(Image.open(ROOT / "scripts" / "logo-source.png").convert("RGB")).astype(np.float64)
dark = 255 - src.min(axis=2)


def cutout(region):
    """Separate artwork from its white background, keeping the original colours."""
    d = 255 - region.min(axis=2)
    solid = d > 110
    labels, count = ndimage.label(solid)
    sizes = ndimage.sum(solid, labels, range(1, count + 1))
    solid = np.isin(labels, [i + 1 for i, s in enumerate(sizes) if s > 60])
    core = ndimage.binary_erosion(solid, iterations=2)
    _, (iy, ix) = ndimage.distance_transform_edt(~core, return_indices=True)
    near = region[iy, ix]

    # Alpha of an edge pixel = how far it sits between white and the nearby ink.
    ink = 255 - near
    alpha = ((255 - region) * ink).sum(axis=2) / np.maximum((ink * ink).sum(axis=2), 1)
    alpha = np.clip((alpha - 0.06) / 0.88, 0, 1)
    alpha[core] = 1
    alpha[~ndimage.binary_dilation(solid, iterations=4)] = 0

    rgb = np.where(core[..., None], region, near)
    return rgb, alpha


def to_image(rgb, alpha):
    out = np.dstack([rgb, alpha * 255]).round().clip(0, 255).astype(np.uint8)
    img = Image.fromarray(out, "RGBA")
    return img.crop(img.getbbox())


rows = np.where((dark > 110).sum(axis=1) > 0)[0]
split = rows[np.argmax(np.diff(rows))] + 1 + np.diff(rows).max() // 2

mark_rgb, mark_a = cutout(src[:split])
word_rgb, word_a = cutout(src[split:])

mark = to_image(mark_rgb, mark_a)
word = to_image(word_rgb, word_a)
word_light = to_image(np.full_like(word_rgb, 255.0), word_a)


def lighten(rgb):
    """Lift the darkest blues so the mark stays visible on a dark footer."""
    lum = rgb.mean(axis=2, keepdims=True)
    lift = np.clip((160 - lum) / 160, 0, 1) * 0.8
    return rgb + (np.array([110.0, 175.0, 255.0]) - rgb) * lift


mark_light = to_image(lighten(mark_rgb), mark_a)


def horizontal(m, w):
    word_h = w.height
    height = round(word_h / 0.52)
    m = m.resize((round(m.width * height / m.height), height), Image.LANCZOS)
    gap = round(height * 0.16)
    canvas = Image.new("RGBA", (m.width + gap + w.width, height), (0, 0, 0, 0))
    canvas.alpha_composite(m, (0, 0))
    canvas.alpha_composite(w, (m.width + gap, (height - word_h) // 2 + round(height * 0.02)))
    return canvas


stacked = to_image(np.vstack([mark_rgb, word_rgb]), np.vstack([mark_a, word_a]))


def square(m, size, pad):
    inner = size - 2 * pad
    scale = inner / max(m.size)
    fitted = m.resize((round(m.width * scale), round(m.height * scale)), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.alpha_composite(fitted, ((size - fitted.width) // 2, (size - fitted.height) // 2))
    return canvas


outputs = {
    "skanova-mark.png": mark,
    "skanova-mark-light.png": mark_light,
    "skanova-wordmark.png": word,
    "skanova-wordmark-light.png": word_light,
    "skanova-logo.png": horizontal(mark, word),
    "skanova-logo-light.png": horizontal(mark_light, word_light),
    "skanova-logo-stacked.png": stacked,
}
for name, img in outputs.items():
    img.save(BRAND / name, optimize=True)
    print(name, img.size)

square(mark, 128, 6).save(PUBLIC / "favicon.png", optimize=True)
