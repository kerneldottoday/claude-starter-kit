"""Build the Handbook for New Claude Users (Mac + Windows) from guide.html.

Usage:
  python fetch_images.py                       # once: downloads the photos into img/
  python build.py                              # public edition  -> ../guide/
  python build.py --edition my-friend.json --out some/folder   # a personal edition

An edition file (see editions/) sets the hello line, the dedication, the contact page
and a list of [find, replace] pairs applied to guide.html. That is how you make a copy
of the book written for one person: their name, their city, their hobbies.

The look (Startite: starry night, pink accent, crystal) lives in style.css, cover.html, crystal.svg and fonts/.
The night, the stars and the footer are painted here on every page, margins included.
"""
import argparse
import html
import json
import pathlib
import re
import sys
from typing import NamedTuple

import pymupdf
from playwright.sync_api import sync_playwright
from pypdf import PdfWriter

HERE = pathlib.Path(__file__).resolve().parent
KIT_URL = "github.com/kerneldottoday/claude-starter-kit"
EDITIONS = {"mac": "Mac", "win": "Windows"}
REQUIRED_KEYS = ("name", "hello", "dedication", "contact", "replace")

# The Startite night (same tokens as style.css). Chromium cannot paint the page margins, so the night,
# its stars and the footer are drawn on every page with pymupdf, behind and around what the browser laid out.
Rgb = tuple[float, float, float]
NIGHT_HEX = "#0a0f19"
ACCENT_HEX = "#ff3d7f"
MUTED_OPACITY = 0.64                 # secondary text: white at 64 % on the night, never less
MARGIN_X = 0.62 * 72                 # the @page side margin of style.css, in points
FOOTER_BASELINE = 0.47 * 72          # from the bottom edge of the page
STAR_COUNT = 64
STAR_RADIUS = (0.22, 0.8)
STAR_OPACITY = (0.22, 0.8)
STAR_DIM_BEHIND_TEXT = 0.5           # stars under the text block stay faint: reading comes first
BRAND = "Startite"
BRAND_FONT = ("geist-bold", "Geist-Bold.ttf", 8.5)
NUMBER_FONT = ("geist-mono", "GeistMono-Regular.ttf", 8)
FOOTER_GEM_HEIGHT = 11.5
FACET = re.compile(r'<polygon points="([^"]+)" fill="(#[0-9a-fA-F]{6})"')
VIEWBOX = re.compile(r'viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"')


class Star(NamedTuple):
    x: float
    y: float
    radius: float
    opacity: float


def load_edition(path: pathlib.Path) -> dict:
    try:
        edition = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        sys.exit(f"Cannot read edition file {path}: {exc}")
    missing = [k for k in REQUIRED_KEYS if k not in edition]
    if missing:
        sys.exit(f"Edition file {path} is missing: {', '.join(missing)}")
    return edition


def credits_html() -> str:
    data = json.loads((HERE / "credits.json").read_text(encoding="utf-8"))
    rows = "".join(
        f"<tr><td>{html.escape(v['desc'])}</td><td>{html.escape(v['author'])}</td>"
        f"<td class='small'>{html.escape(v['url'].replace('https://', ''))}</td></tr>"
        for v in data.values()
    )
    return f"<table>{rows}</table>"


def crystal_svg() -> str:
    """The Startite crystal, drawn once in crystal.svg and placed wherever a page says {{CRYSTAL}}."""
    return (HERE / "crystal.svg").read_text(encoding="utf-8").strip()


def personalise(template: str, replacements: list) -> str:
    for old, new in replacements:
        if template.count(old) != 1:
            sys.exit(f"Edition text not found exactly once in the book: {old[:70]!r}")
        template = template.replace(old, new)
    return template


def fill(template: str, os_key: str, edition: dict) -> str:
    values = {
        "{{OS}}": os_key,
        "{{FLAVOUR}}": "personal" if edition["name"] else "public",
        "{{HELLO}}": edition["hello"],
        "{{EDITION}}": EDITIONS[os_key],
        "{{DEDICATION}}": edition["dedication"],
        "{{CONTACT}}": edition["contact"],
        "{{KIT_URL}}": KIT_URL,
        "{{CREDITS}}": credits_html(),
        "{{CRYSTAL}}": crystal_svg(),
    }
    for key, val in values.items():
        template = template.replace(key, val)
    return template


def rgb(hex_colour: str) -> Rgb:
    value = hex_colour.lstrip("#")
    return (int(value[0:2], 16) / 255, int(value[2:4], 16) / 255, int(value[4:6], 16) / 255)


def on_night(opacity: float) -> Rgb:
    """White at this opacity over the night, as one solid colour (no transparency left in the PDF)."""
    return tuple(c + (1 - c) * opacity for c in rgb(NIGHT_HEX))


def scatter(seed: int, width: float, height: float) -> list[Star]:
    """The same stars on every build: a small seeded generator, like the site's Stars.tsx."""
    state = seed
    stars = []
    for _ in range(STAR_COUNT):
        draws = []
        for _ in range(4):
            state = (state * 1664525 + 1013904223) % 4294967296
            draws.append(state / 4294967296)
        stars.append(Star(draws[0] * width, draws[1] * height,
                          STAR_RADIUS[0] + draws[2] * (STAR_RADIUS[1] - STAR_RADIUS[0]),
                          STAR_OPACITY[0] + draws[3] * (STAR_OPACITY[1] - STAR_OPACITY[0])))
    return stars


def draw_night(pg: pymupdf.Page, seed: int, text_block: pymupdf.Rect | None) -> None:
    """Night and stars over the whole page, margins included, behind what the browser drew."""
    shape = pg.new_shape()
    shape.draw_rect(pg.rect)
    shape.finish(color=None, fill=rgb(NIGHT_HEX))
    for star in scatter(seed, pg.rect.width, pg.rect.height):
        behind_text = text_block is not None and text_block.contains(pymupdf.Point(star.x, star.y))
        shape.draw_circle((star.x, star.y), star.radius)
        shape.finish(color=None, fill=on_night(star.opacity * (STAR_DIM_BEHIND_TEXT if behind_text else 1)))
    shape.commit(overlay=False)


def draw_gem(pg: pymupdf.Page, left: float, bottom: float, height: float) -> float:
    """The crystal's facets, read from crystal.svg. Returns its width."""
    svg = crystal_svg()
    box = VIEWBOX.search(svg)
    if box is None:
        sys.exit("crystal.svg has no viewBox")
    min_x, min_y, box_w, box_h = (float(v) for v in box.groups())
    scale = height / box_h
    shape = pg.new_shape()
    for points, colour in FACET.findall(svg):
        corners = [tuple(float(v) for v in pair.split(",")) for pair in points.split()]
        shape.draw_polyline([(left + (x - min_x) * scale, bottom - height + (y - min_y) * scale) for x, y in corners])
        shape.finish(color=None, fill=rgb(colour), closePath=True)
    shape.commit()
    return box_w * scale


def draw_footer(pg: pymupdf.Page, number: int) -> None:
    """Bottom margin: the crystal and the brand on the left, the page number on the right."""
    baseline = pg.rect.height - FOOTER_BASELINE
    gem_width = draw_gem(pg, MARGIN_X, baseline + 2.6, FOOTER_GEM_HEIGHT)
    name, file, size = BRAND_FONT
    pg.insert_text((MARGIN_X + gem_width + 4.5, baseline), BRAND, fontname=name, fontfile=str(HERE / "fonts" / file),
                   fontsize=size, color=rgb(ACCENT_HEX))
    name, file, size = NUMBER_FONT
    label = str(number)
    width = pymupdf.Font(fontfile=str(HERE / "fonts" / file)).text_length(label, fontsize=size)
    pg.insert_text((pg.rect.width - MARGIN_X - width, baseline), label, fontname=name,
                   fontfile=str(HERE / "fonts" / file), fontsize=size, color=on_night(MUTED_OPACITY))


def paint_night(pdf_path: pathlib.Path, with_footer: bool) -> None:
    """Fill every page (margins included) with the starry night; inside pages also get their footer."""
    doc = pymupdf.open(pdf_path)
    for index, pg in enumerate(doc):
        text_block = pymupdf.Rect(MARGIN_X, MARGIN_X, pg.rect.width - MARGIN_X, pg.rect.height - MARGIN_X)
        draw_night(pg, seed=7 + 41 * index + (0 if with_footer else 1000), text_block=text_block if with_footer else None)
        if with_footer:
            draw_footer(pg, index + 1)
    tmp = pdf_path.with_suffix(".painted.pdf")
    doc.save(tmp, garbage=3, deflate=True)
    doc.close()
    tmp.replace(pdf_path)


def render(page, html_path: pathlib.Path, pdf_path: pathlib.Path) -> None:
    page.goto(html_path.as_uri(), wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    page.pdf(path=str(pdf_path), width="7in", height="9in", print_background=True, prefer_css_page_size=True)


def build_one(page, os_key: str, edition: dict, out: pathlib.Path) -> None:
    tmp = HERE / "_build"
    tmp.mkdir(exist_ok=True)
    body_html = HERE / f"_body_{os_key}.html"
    cover_html = HERE / f"_cover_{os_key}.html"
    guide = personalise((HERE / "guide.html").read_text(encoding="utf-8"), edition["replace"])
    body_html.write_text(fill(guide, os_key, edition), encoding="utf-8")
    cover_html.write_text(fill((HERE / "cover.html").read_text(encoding="utf-8"), os_key, edition), encoding="utf-8")
    try:
        render(page, cover_html, tmp / "cover.pdf")
        render(page, body_html, tmp / "body.pdf")
    finally:
        body_html.unlink()
        cover_html.unlink()
    paint_night(tmp / "cover.pdf", with_footer=False)
    paint_night(tmp / "body.pdf", with_footer=True)
    writer = PdfWriter()
    for part in ("cover.pdf", "body.pdf"):
        writer.append(str(tmp / part))
    writer.add_metadata({"/Title": f"Handbook for New Claude Users ({EDITIONS[os_key]})", "/Author": "Kernel"})
    out.parent.mkdir(parents=True, exist_ok=True)
    with out.open("wb") as fh:
        writer.write(fh)
    print("ok", out.name, len(writer.pages), "pages")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--edition", type=pathlib.Path, default=HERE / "editions" / "public.json")
    parser.add_argument("--out", type=pathlib.Path, default=HERE.parent / "guide")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    edition = load_edition(args.edition)
    if not (HERE / "img" / "cover.jpg").exists():
        sys.exit("Photos missing: run `python fetch_images.py` first.")
    absent = [f for f in (BRAND_FONT[1], NUMBER_FONT[1], "Geist-Regular.ttf") if not (HERE / "fonts" / f).exists()]
    if absent or not (HERE / "crystal.svg").exists():
        sys.exit(f"Design files missing in {HERE}: fonts/{', fonts/'.join(absent) or '(ok)'} or crystal.svg.")
    suffix = f"-{edition['name']}" if edition["name"] else ""
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        for os_key, label in EDITIONS.items():
            build_one(page, os_key, edition, args.out / f"Handbook-Claude-Code-{label}{suffix}.pdf")
        browser.close()


if __name__ == "__main__":
    main()
