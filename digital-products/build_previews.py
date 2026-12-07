#!/usr/bin/env python3
"""Render silent, product-specific motion previews for the TekVex catalog."""
from pathlib import Path
import subprocess
from PIL import Image, ImageDraw, ImageFont
from build_materials import P, DEEP

ROOT = Path(__file__).parent
OUT = ROOT / "previews"
W, H, FPS, SECONDS = 960, 540, 24, 10
BG = (10, 12, 11)
GREEN = (60, 242, 156)
MUTED = (156, 169, 160)
WHITE = (240, 245, 241)
FONT = Path("/usr/share/fonts/open-sans")
REG = ImageFont.truetype(str(FONT / "OpenSans-Regular.ttf"), 20)
SMALL = ImageFont.truetype(str(FONT / "OpenSans-Regular.ttf"), 15)
MED = ImageFont.truetype(str(FONT / "OpenSans-Semibold.ttf"), 21)
BOLD = ImageFont.truetype(str(FONT / "OpenSans-Bold.ttf"), 36)
MONO = ImageFont.truetype("/usr/share/fonts/dejavu-sans-mono-fonts/DejaVuSansMono.ttf", 14)


def wrap(draw, text, font, max_width):
    lines, current = [], ""
    for word in text.split():
        test = (current + " " + word).strip()
        if draw.textlength(test, font=font) <= max_width:
            current = test
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines[:2]


def frame(product, topics, n):
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    for x in range(0, W, 40):
        d.line((x, 0, x, H), fill=(20, 25, 22), width=1)
    for y in range(0, H, 40):
        d.line((0, y, W, y), fill=(20, 25, 22), width=1)
    d.rectangle((54, 50, 66, 62), fill=GREEN)
    d.text((80, 47), "TEKVEX  /  FIELD GUIDE SERIES", font=MONO, fill=MUTED)
    d.text((W - 54, 48), "MOTION PREVIEW  ·  NO AUDIO", font=MONO, fill=MUTED, anchor="ra")
    d.line((54, 78, W - 54, 78), fill=(48, 64, 53), width=1)
    title_lines = wrap(d, product["name"], BOLD, 780)
    for i, line in enumerate(title_lines):
        d.text((54, 118 + i * 46), line, font=BOLD, fill=WHITE)
    d.text((56, 212), product["lab_title"].upper(), font=MONO, fill=GREEN)

    active = min(2, int(n / FPS / 3.15))
    centers = [180, 480, 780]
    y = 346
    d.line((centers[0], y, centers[-1], y), fill=(61, 80, 67), width=2)
    progress = (n % (FPS * 3)) / (FPS * 3)
    seg_x = centers[active] + (centers[min(2, active + 1)] - centers[active]) * progress if active < 2 else centers[2]
    for idx, x in enumerate(centers):
        is_active = idx == active
        radius = 12 if is_active else 7
        d.ellipse((x-radius, y-radius, x+radius, y+radius), fill=GREEN if is_active else (74, 99, 81))
        node_title, _ = topics[idx]
        lines = wrap(d, node_title, MED if is_active else SMALL, 238)
        for line_i, line in enumerate(lines):
            d.text((x, y + 38 + line_i * 24), line, font=MED if is_active else SMALL,
                   fill=WHITE if is_active else MUTED, anchor="ma")
    r = 5
    d.ellipse((int(seg_x-r), y-r, int(seg_x+r), y+r), fill=WHITE)
    d.text((54, 488), f"{product['level'].upper()}   /   TECHNICAL GUIDE + PRACTICAL LAB", font=MONO, fill=MUTED)
    d.text((W-54, 488), f"{n // FPS:02d} / {SECONDS:02d} SEC", font=MONO, fill=GREEN, anchor="ra")
    return im


def render(product):
    dest = OUT / (product["slug"] + ".mp4")
    poster = OUT / (product["slug"] + ".jpg")
    deep = DEEP[product["slug"]]
    topics = deep["modules"][:3]
    poster_im = frame(product, topics, 0)
    poster_im.save(poster, quality=88, optimize=True)
    command = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
               "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
               "-an", "-c:v", "libopenh264", "-b:v", "420k", "-pix_fmt", "yuv420p",
               "-movflags", "+faststart", str(dest)]
    proc = subprocess.Popen(command, stdin=subprocess.PIPE)
    try:
        for n in range(FPS * SECONDS):
            proc.stdin.write(frame(product, topics, n).tobytes())
        proc.stdin.close()
        code = proc.wait()
    except Exception:
        proc.kill()
        raise
    if code:
        raise RuntimeError(f"ffmpeg failed for {product['slug']} ({code})")
    return dest


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for product in P:
        target = render(product)
        print(f"{product['slug']} {target.stat().st_size}")
