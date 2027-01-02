"""Look at a PDF's pages and cut out single figure panels.

pdf_tool.py pages paper.pdf out_folder
pdf_tool.py crop  paper.pdf PAGE LEFT TOP RIGHT BOTTOM out.jpg [WIDTH]

PAGE starts at 1. LEFT, TOP, RIGHT and BOTTOM are fractions of the page (0 to 1).
WIDTH is the output width in pixels (default 1600).
"""
import sys
from pathlib import Path

import pypdfium2 as pdfium


def pages(pdf, folder):
    out = Path(folder)
    out.mkdir(parents=True, exist_ok=True)
    for i in range(len(pdf)):
        pdf[i].render(scale=1.5).to_pil().save(out / f"page-{i + 1:02}.png")
    print(f"{len(pdf)} pages saved in {out}")


def crop(pdf, page, left, top, right, bottom, out, width=1600):
    page, width = int(page), int(width)
    left, top, right, bottom = map(float, (left, top, right, bottom))
    if not 1 <= page <= len(pdf):
        sys.exit(f"PAGE must be 1 to {len(pdf)}")
    if not (0 <= left < right <= 1 and 0 <= top < bottom <= 1):
        sys.exit("Need 0 <= LEFT < RIGHT <= 1 and 0 <= TOP < BOTTOM <= 1")
    sheet = pdf[page - 1]
    scale = width / (sheet.get_width() * (right - left))
    image = sheet.render(scale=scale).to_pil().convert("RGB")
    w, h = image.size
    image = image.crop((round(left * w), round(top * h), round(right * w), round(bottom * h)))
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    options = {} if str(out).lower().endswith(".png") else {"quality": 88}
    image.save(out, **options)
    print(f"{out}: {image.width} x {image.height}, {Path(out).stat().st_size // 1024} KB")


if __name__ == "__main__":
    commands = {"pages": (pages, 1, 1), "crop": (crop, 6, 7)}
    args = sys.argv[1:]
    if len(args) < 2 or args[0] not in commands:
        sys.exit(__doc__)
    run, least, most = commands[args[0]]
    if not least <= len(args) - 2 <= most:
        sys.exit(__doc__)
    run(pdfium.PdfDocument(args[1]), *args[2:])
