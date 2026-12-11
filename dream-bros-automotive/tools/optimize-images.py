#!/usr/bin/env python3
"""Turn the originals in assets-src/ into the web-ready files in src/assets/img/.

Run after adding or replacing any photo or the logo:

    python3 tools/optimize-images.py

Needs Pillow (pip install pillow). Output is WebP at two widths plus a JPEG
fallback for social sharing, and a manifest (src/data/images.json) holding each
image's intrinsic size so pages can reserve space and avoid layout shift.
"""
import json
import os
import sys

from PIL import Image, ImageDraw, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "assets-src")
OUT = os.path.join(ROOT, "src", "assets", "img")
DATA = os.path.join(ROOT, "src", "data")
WIDTHS = (800, 1600)


def save_webp(im, path, quality=78):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, "WEBP", quality=quality, method=6)


def photo(group, name, manifest):
    src = os.path.join(SRC, group, name)
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    stem = os.path.splitext(name)[0]
    entry = {"w": im.width, "h": im.height, "srcs": {}}
    for w in WIDTHS:
        if im.width <= w and w != WIDTHS[0]:
            continue
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        rel = f"{group}/{stem}-{r.width}.webp"
        save_webp(r, os.path.join(OUT, rel))
        entry["srcs"][str(r.width)] = rel
    # tiny blurred placeholder colour (average) for the loading state
    entry["color"] = "#%02x%02x%02x" % im.resize((1, 1), Image.BOX).getpixel((0, 0))
    manifest[f"{group}/{stem}"] = entry


def logo():
    path = os.path.join(SRC, "brand", "logo-original.png")
    if not os.path.exists(path):
        print("no logo-original.png, skipping logo")
        return
    im = Image.open(path).convert("RGBA")
    im = im.crop(im.getbbox())
    os.makedirs(os.path.join(OUT, "brand"), exist_ok=True)

    def scaled(img, w):
        return img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)

    # as supplied: red wordmark, black "AUTOMOTIVE" (for light backgrounds)
    scaled(im, 900).save(os.path.join(OUT, "brand", "logo.png"), optimize=True)

    # dark-background version: every near-black pixel becomes white, red is kept
    px = im.load()
    dark = im.copy()
    dpx = dark.load()
    mono = im.copy()
    mpx = mono.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            if r < 110 and g < 110 and b < 110:
                dpx[x, y] = (255, 255, 255, a)
            mpx[x, y] = (255, 255, 255, a)
    for w in (480, 900):
        scaled(dark, w).save(os.path.join(OUT, "brand", f"logo-on-dark-{w}.png"), optimize=True)
        save_webp(scaled(dark, w), os.path.join(OUT, "brand", f"logo-on-dark-{w}.webp"), 90)
    save_webp(scaled(mono, 900), os.path.join(OUT, "brand", "logo-white-900.webp"), 90)

    # favicon / app icon: the tread arc + wordmark on black
    for size, name in ((512, "icon-512.png"), (180, "apple-touch-icon.png"), (48, "favicon-48.png")):
        canvas = Image.new("RGBA", (size, size), (10, 10, 11, 255))
        inner = scaled(dark, round(size * 0.84))
        canvas.alpha_composite(inner, ((size - inner.width) // 2, (size - inner.height) // 2))
        canvas.convert("RGB").save(os.path.join(OUT, "brand", name), optimize=True)
    return dark


def og_image(dark_logo, manifest):
    """1200x630 share card: hero photo, darkened, with the logo."""
    hero = os.path.join(SRC, "stock", "hero.jpg")
    card = Image.new("RGB", (1200, 630), (10, 10, 11))
    if os.path.exists(hero):
        im = ImageOps.fit(Image.open(hero).convert("RGB"), (1200, 630), Image.LANCZOS)
        card = Image.blend(im, card, 0.55)
    if dark_logo is not None:
        lg = dark_logo.resize((620, round(dark_logo.height * 620 / dark_logo.width)), Image.LANCZOS)
        card.paste(lg, ((1200 - lg.width) // 2, (630 - lg.height) // 2), lg)
    d = ImageDraw.Draw(card)
    d.rectangle((0, 622, 1200, 630), fill=(228, 20, 40))
    card.save(os.path.join(OUT, "brand", "og-card.jpg"), quality=86)


def main():
    manifest = {}
    for group in ("shop", "stock"):
        folder = os.path.join(SRC, group)
        if not os.path.isdir(folder):
            continue
        for name in sorted(os.listdir(folder)):
            if name.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
                photo(group, name, manifest)
                print("ok", group, name)
    dark = logo()
    og_image(dark, manifest)
    os.makedirs(DATA, exist_ok=True)
    with open(os.path.join(DATA, "images.json"), "w") as f:
        json.dump(manifest, f, indent=2, sort_keys=True)
    print(f"{len(manifest)} photos -> {OUT}")


if __name__ == "__main__":
    sys.exit(main())
