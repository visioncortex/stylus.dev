"""Draws the knowledge base's figures and clips from the files in assets/.

    python3 scripts/kb-figures.py            # everything
    python3 scripts/kb-figures.py welcome    # names starting with "welcome"

assets/screenshots/<name>.png  →  public/kb/images/<name>.webp
assets/recordings/<name>.mov   →  public/kb/clips/<name>.mp4, <name>-poster.jpg
assets/examples/<name>.xsvg    →  public/kb/images/<name>.webp

It also records every figure's size in src/kb/media.json, the site's own demo
clips included, so pages can reserve the space before they load.

A screenshot loses its macOS shadow, is cropped if FIGURES says so, and gets a
numbered marker for each box listed. The images carry only numbers; the
captions in content/kb/ say what each one is. Needs Pillow and ffmpeg.

The examples are typeset by the engine Stylus uses. Redrawing them needs macOS
fonts, resvg, and the xsvg command: on the PATH, or built in ../xsvg.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, "assets/screenshots")
RECORDINGS = os.path.join(ROOT, "assets/recordings")
IMAGES = os.path.join(ROOT, "public/kb/images")
EXAMPLES = os.path.join(ROOT, "assets/examples")
XSVG = shutil.which("xsvg") or os.path.join(ROOT, "../xsvg/target/release/xsvg")
FONTS = "/System/Library/Fonts/Supplemental"
CLIPS = os.path.join(ROOT, "public/kb/clips")

MARK = (91, 71, 214)  # --accent in src/index.css
WINDOW = (56, 38, 1496, 938)  # the app window in a 1552 × 1012 screenshot
SS = 4  # markers are drawn this much larger, then scaled down to smooth them

# name, crop, boxes: all in pixels of the app window. Boxes are numbered in
# order. sketch-cleanup is a photo beside
# what VTracer made of it. agent-annotate-canvas and
# agent-redraw-thread are frames of the site's own demo videos. The logo-*
# and mockup-* figures come from the Purrfect Cup project in the hero film,
# and the clipart-* ones from the sketch in the sketch-to-vector demo.
# upscale-detail is the same crop of upscale-photo-original.jpeg and
# upscale-photo-4x.jpeg, exported from Stylus.
FIGURES = [
    ("welcome-1-account", (279, 173, 1161, 726), [(501, 342, 864, 378), (306, 235, 475, 376), (990, 669, 1054, 702)]),
    ("welcome-2-vtracer", (279, 173, 1161, 726), []),
    ("welcome-3-local-models", (279, 173, 1161, 726), [(497, 604, 940, 652), (1045, 492, 1115, 526)]),
    ("welcome-4-agents", (279, 173, 1161, 726), [(494, 335, 711, 394), (494, 413, 864, 438), (494, 458, 682, 514), (501, 532, 655, 567)]),
    ("sketch-cleanup", None, []),
    ("upscale-detail", None, []),
    ("stylus-tour", None, [(6, 109, 44, 347), (56, 103, 347, 864), (364, 257, 416, 714), (18, 59, 379, 93), (1390, 59, 1425, 91), (6, 785, 44, 861)]),
    ("settings-vtracer", (279, 235, 1161, 664), [(497, 303, 793, 331), (497, 398, 1131, 426), (1077, 436, 1130, 467), (1002, 357, 1128, 386)]),
    ("settings-generative-models", (279, 154, 1161, 746), [(943, 226, 1128, 256), (511, 264, 632, 294), (497, 545, 940, 589), (1062, 431, 1130, 463)]),
    ("panel-element-inspector", None, [(1099, 135, 1428, 479)]),
    ("panel-arrange", None, [(1105, 206, 1340, 234), (1105, 309, 1176, 336), (1105, 379, 1217, 408), (1105, 451, 1176, 479)]),
    ("panel-typography", None, [(1099, 137, 1422, 441), (1099, 450, 1422, 635), (1099, 647, 1422, 843)]),
    ("panel-geometry-boolean", None, [(1105, 285, 1249, 319), (1104, 350, 1215, 382), (1104, 417, 1384, 478), (1104, 479, 1231, 510)]),
    ("panel-geometry-offset", None, [(1099, 351, 1428, 417)]),
    ("panel-distort-warp", None, [(1099, 331, 1428, 432), (1099, 467, 1428, 530), (1104, 535, 1180, 564)]),
    ("panel-distort-text-on-path", None, [(1099, 392, 1428, 570)]),
    ("panel-chart-bar", None, [(1102, 103, 1411, 279), (1106, 289, 1275, 316), (1099, 326, 1411, 696)]),
    ("panel-chart-line", None, []),
    ("panel-chart-donut", None, []),
    ("panel-effects-adjustments", None, [(1099, 241, 1414, 373), (1104, 382, 1234, 413), (1099, 619, 1414, 816)]),
    ("panel-effects-drop-shadow", None, [(1099, 564, 1414, 761)]),
    ("panel-transform", None, [(1099, 469, 1425, 544), (1099, 551, 1390, 623)]),
    ("agent-annotate-canvas", None, [(10, 312, 42, 342), (62, 718, 492, 864), (70, 816, 178, 850), (186, 816, 218, 850), (1252, 624, 1372, 718)]),
    ("agent-selection", (349, 455, 1385, 870), [(1107, 770, 1335, 810), (516, 815, 692, 848)]),
    ("agent-history", (0, 100, 978, 640), [(60, 147, 496, 229), (145, 351, 203, 376), (99, 421, 505, 531)]),
    ("agent-recolour", None, [(165, 419, 471, 483)]),
    ("agent-redraw-thread", None, [(862, 54, 1040, 92), (313, 104, 342, 133), (58, 140, 342, 200), (367, 682, 785, 781), (371, 776, 490, 810)]),
    ("logo-directions", None, []),
    ("logo-wordmarks", None, []),
    ("logo-simpler-cup", None, []),
    ("logo-colour-pairs", None, []),
    ("logo-cat-options", None, []),
    ("purrfect-cup-brand", (68, 246, 1419, 699), []),
    ("logo-pixels-to-shapes", None, []),
    ("mockup-poster-stages", None, []),
    ("mockup-shopfront", None, []),
    ("mockup-london-context", None, []),
    ("mockup-door-shadow", (500, 102, 1434, 870), [(1097, 592, 1416, 766)]),
    ("mockup-cup-warp", (500, 102, 1434, 876), [(1100, 590, 1416, 834)]),
    ("clipart-from-sketch", None, []),
    ("clipart-new-poses", None, []),
]


def font(size):
    for path in ("/System/Library/Fonts/Helvetica.ttc", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        if os.path.exists(path):
            return ImageFont.truetype(path, size, index=1 if path.endswith(".ttc") else 0)
    return ImageFont.load_default(size)


def figure(name, crop, boxes):
    shot = Image.open(os.path.join(SHOTS, name + ".png")).convert("RGBA")
    if shot.width == 1552:
        shot = shot.crop(WINDOW)
    page = Image.new("RGBA", shot.size, (232, 235, 240, 255))  # behind the rounded corners
    page.alpha_composite(shot)
    ox, oy = 0, 0
    if crop:
        page = page.crop(crop)
        ox, oy = crop[:2]
    w, h = page.size

    # Cropped figures are shown larger, so their markers are drawn smaller.
    radius = 17 if w > 1200 else 13
    marks = Image.new("RGBA", (w * SS, h * SS), (*MARK, 0))
    draw = ImageDraw.Draw(marks)
    line = 3 if w > 1200 else 2
    label = font(int(radius * 1.15) * SS)
    for x0, y0, x1, y1 in boxes:
        draw.rounded_rectangle(
            [(x0 - ox) * SS, (y0 - oy) * SS, (x1 - ox) * SS, (y1 - oy) * SS],
            radius=7 * SS, outline=(*MARK, 255), width=line * SS,
        )
    for n, (x0, y0, x1, y1) in enumerate(boxes, 1):
        # On the box's top-left corner, kept inside the picture. In the right
        # sidebar that would cover its headings, so there it sits beside the box.
        beside = w == WINDOW[2] - WINDOW[0] and x0 > 1090 and x1 < 1435
        cx = x0 - ox - radius * (1.4 if beside else 0.5)
        cy = (y0 + y1) / 2 - oy if beside else y0 - oy - radius * 0.5
        cx = min(max(cx, radius + 3), w - radius - 3) * SS
        cy = min(max(cy, radius + 3), h - radius - 3) * SS
        r = radius * SS
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(*MARK, 255), outline=(255, 255, 255, 255), width=2 * SS)
        draw.text((cx, cy), str(n), font=label, fill=(255, 255, 255, 255), anchor="mm")
    page.alpha_composite(marks.resize((w, h), Image.LANCZOS))

    out = os.path.join(IMAGES, name + ".webp")
    page.convert("RGB").save(out, quality=88, method=6)
    print(f"wrote {os.path.relpath(out, ROOT)} ({w} × {h}, {os.path.getsize(out) // 1024} KB)")


# Recordings to speed up: how much overall, stretches (from, to, speed) that
# are only a progress bar, and which second of the clip makes the best still.
SPEEDS = {
    "photo-fill": (2.6, [(0.5, 40, 18), (54.5, 110.5, 50)], 4.6),
    "photo-compose": (2.2, [], 7.6),
    "photo-original": (2.4, [], 11.6),
    "photo-before-after": (1, [], 1.4),
    # The second wait skips a close-up of nothing much, just after it finishes.
    "upscale-photo": (1.1, [(6.4, 285.1, 60), (285.1, 287.73, 400), (287.73, 294.2, 1.8)], 18.8),
    "gradient-mesh-edit": (1.6, [(12, 15.1, 4)], 7.2),
    "history-branch": (1.4, [], 6.4),
    "history-switch": (1, [], 2.2),
    "edit-in-vtracer": (2.4, [(2.6, 13.6, 16), (24.7, 30.1, 13)], 3.0),
    "lettering-set": (2.6, [(15.2, 17.8, 8)], 7.2),
    "lettering-convert": (1.3, [], 1.9),
    "lettering-round": (1.6, [], 6.6),
    "lettering-sharpen": (1.3, [], 4.0),
    "line-art-trace": (1.8, [], 5.0),
    "line-art-beak": (1.4, [], 5.2),
    "line-art-head": (1.1, [], 3.6),
    "pen-precise": (2, [], 5.4),
    "shapes-connect": (2.4, [], 8.4),
    "shapes-reroute": (2.6, [(8.0, 11.5, 6)], 8.6),
}

# Recordings of something small: the part of the window to keep, as ffmpeg's
# width:height:x:y in the recording's own pixels.
CROPS = {
    "photo-before-after": "900:740:410:106",
    "gradient-mesh-edit": "800:500:330:270",
    "history-branch": "2880:1500:0:0",
    "history-switch": "2880:1500:0:0",
    "lettering-set": "2240:1400:0:0",
    "lettering-convert": "2240:1400:0:0",
    "lettering-round": "1900:1188:100:420",
    "lettering-sharpen": "1280:800:850:500",
    "line-art-beak": "1800:1160:240:100",
    "line-art-head": "1800:1160:240:100",
    "pen-precise": "1280:800:564:520",
}

# Recordings cut into several clips: name, from, to. The seconds in SPEEDS
# count from the start of each part.
PARTS = {
    "background-fill": [("photo-fill", 0, 115)],
    "background-fill-crop": [("photo-compose", 0, 23.4), ("photo-original", 23.4, 54)],
    "background-fill-compare": [("photo-before-after", 4.75, 9.08)],
    "branched-history": [("history-branch", 16.5, 26.3), ("history-switch", 26.3, 30.3)],
    "vtracer-line-art": [("line-art-trace", 0, 15.8), ("line-art-beak", 17.3, 26.2),
                         ("line-art-head", 26.4, 32)],
    "glyph-editing": [("lettering-set", 0, 22), ("lettering-convert", 26, 33.8),
                      ("lettering-round", 37, 50.5), ("lettering-sharpen", 51, 60.5)],
    "ai-upscale": [("upscale-photo", 5, 306.4)],
    "shapes-and-connectors": [("shapes-connect", 0, 20.6), ("shapes-reroute", 20.6, 46.2)],
}


def retime(speed, waits):
    """The setpts expression that plays `waits` at their own speeds."""
    parts, at = [], 0
    for start, end, fast in waits:
        parts += [f"clip(T-{at},0,{start - at:.3f})/{speed}", f"clip(T-{start},0,{end - start:.3f})/{fast}"]
        at = end
    parts.append(f"max(T-{at},0)/{speed}")
    return f"setpts='({'+'.join(parts)})/TB'"


def clip(name, recording=None, start=None, end=None):
    src = os.path.join(RECORDINGS, (recording or name) + ".mov")
    part = ["-ss", str(start), "-to", str(end)] if recording else []
    out = os.path.join(CLIPS, name + ".mp4")
    poster = os.path.join(CLIPS, name + "-poster.jpg")
    filters = "fps=30,scale=1280:-2"  # recordings have a variable frame rate
    if name in CROPS:
        filters = f"crop={CROPS[name]},{filters}"
    still = ["-sseof", "-0.5"]
    if name in SPEEDS:
        speed, waits, second = SPEEDS[name]
        filters = f"{retime(speed, waits)},{filters}"
        still = ["-ss", str(second)]
    subprocess.run(["ffmpeg", "-v", "error", "-y", *part, "-i", src, "-an", "-vf", filters,
                    "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p",
                    "-movflags", "+faststart", out], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", *still, "-i", out, "-frames:v", "1", "-q:v", "3", poster], check=True)
    print(f"wrote {os.path.relpath(out, ROOT)} ({os.path.getsize(out) // 1024} KB)")


def example(name):
    out = os.path.join(IMAGES, name + ".webp")
    with tempfile.TemporaryDirectory() as tmp:
        fonts, svg, png = (os.path.join(tmp, f) for f in ("fonts", "out.svg", "out.png"))
        os.mkdir(fonts)
        for file in ("Arial.ttf", "Arial Bold.ttf", "Georgia.ttf"):
            shutil.copy(os.path.join(FONTS, file), fonts)
        subprocess.run([XSVG, "--font-directory", fonts, "-o", svg, os.path.join(EXAMPLES, name + ".xsvg")], check=True)
        subprocess.run(["resvg", "--skip-system-fonts", "--use-fonts-dir", fonts, "--zoom", "2", svg, png], check=True)
        Image.open(png).convert("RGB").save(out, quality=90, method=6)
    print(f"wrote {os.path.relpath(out, ROOT)} ({os.path.getsize(out) // 1024} KB)")


def sizes():
    public = os.path.join(ROOT, "public")
    found = {}
    for folder in ("kb/images", "kb/clips", "demos"):
        for file in sorted(os.listdir(os.path.join(public, folder))):
            path = os.path.join(public, folder, file)
            if file.endswith(".webp"):
                found[f"/{folder}/{file}"] = list(Image.open(path).size)
            elif file.endswith(".mp4"):
                out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                                      "stream=width,height", "-of", "csv=p=0", path],
                                     check=True, capture_output=True, text=True).stdout
                found[f"/{folder}/{file}"] = [int(v) for v in out.strip().strip(",").split(",")]
    lines = ",\n".join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in found.items())
    with open(os.path.join(ROOT, "src/kb/media.json"), "w") as fh:
        fh.write("{\n" + lines + "\n}\n")
    print(f"wrote src/kb/media.json ({len(found)} files)")


def main():
    wanted = tuple(sys.argv[1:]) or ("",)
    os.makedirs(IMAGES, exist_ok=True)
    os.makedirs(CLIPS, exist_ok=True)
    for name, crop, boxes in FIGURES:
        if name.startswith(wanted):
            figure(name, crop, boxes)
    # The recordings stay out of git, so they may not be here.
    for file in sorted(os.listdir(RECORDINGS)) if os.path.isdir(RECORDINGS) else []:
        name, ext = os.path.splitext(file)
        if ext == ".mov" and name.startswith(wanted):
            if name in PARTS:
                for part, start, end in PARTS[name]:
                    clip(part, name, start, end)
            else:
                clip(name)
    for file in sorted(os.listdir(EXAMPLES)):
        name, ext = os.path.splitext(file)
        if ext == ".xsvg" and name.startswith(wanted):
            example(name)
    sizes()


main()
