"""Build the Handbook for New Claude Users (Mac, Windows and Linux) from guide.html.

Usage:
  python fetch_images.py                       # once: downloads the photos into img/
  python build.py                              # public edition  -> ../guide/
  python build.py --edition my-friend.json --out some/folder   # a personal edition

An edition file (see editions/) sets the hello line, the dedication, the contact page
and a list of [find, replace] pairs applied to guide.html. That is how you make a copy
of the book written for one person: their name, their city, their hobbies.
"""
import argparse
import html
import json
import pathlib
import sys

import pymupdf
from playwright.sync_api import sync_playwright
from pypdf import PdfWriter

HERE = pathlib.Path(__file__).resolve().parent
KIT_URL = "github.com/kerneldottoday/claude-starter-kit"
EDITIONS = {"mac": "Mac", "win": "Windows", "linux": "Linux"}
REQUIRED_KEYS = ("name", "hello", "dedication", "contact", "replace")
PAPER_RGB = (0xF5 / 255, 0xEF / 255, 0xE2 / 255)

HEADER = ('<div style="width:100%;font-family:Georgia,serif;font-size:7px;letter-spacing:2px;color:#9a8672;'
          'text-transform:uppercase;text-align:center;padding-top:0.32in">Handbook for New Claude Users</div>')
FOOTER = ('<div style="width:100%;font-family:Georgia,serif;font-size:8px;color:#7a6656;text-align:center;'
          'padding-bottom:0.3in">– <span class="pageNumber"></span> –</div>')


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
    }
    for key, val in values.items():
        template = template.replace(key, val)
    return template


def paint_paper(pdf_path: pathlib.Path) -> None:
    """Fill the whole page (margins included) with the paper colour, behind the content."""
    doc = pymupdf.open(pdf_path)
    for pg in doc:
        pg.draw_rect(pg.rect, color=None, fill=PAPER_RGB, overlay=False)
    tmp = pdf_path.with_suffix(".painted.pdf")
    doc.save(tmp)
    doc.close()
    tmp.replace(pdf_path)


def render(page, html_path: pathlib.Path, pdf_path: pathlib.Path, with_chrome: bool) -> None:
    page.goto(html_path.as_uri(), wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    opts = {"path": str(pdf_path), "width": "7in", "height": "9in", "print_background": True,
            "prefer_css_page_size": True}
    if with_chrome:
        opts.update(display_header_footer=True, header_template=HEADER, footer_template=FOOTER)
    page.pdf(**opts)


def build_one(page, os_key: str, edition: dict, out: pathlib.Path) -> None:
    tmp = HERE / "_build"
    tmp.mkdir(exist_ok=True)
    body_html = HERE / f"_body_{os_key}.html"
    cover_html = HERE / f"_cover_{os_key}.html"
    guide = personalise((HERE / "guide.html").read_text(encoding="utf-8"), edition["replace"])
    body_html.write_text(fill(guide, os_key, edition), encoding="utf-8")
    cover_html.write_text(fill((HERE / "cover.html").read_text(encoding="utf-8"), os_key, edition), encoding="utf-8")
    try:
        render(page, cover_html, tmp / "cover.pdf", with_chrome=False)
        render(page, body_html, tmp / "body.pdf", with_chrome=True)
    finally:
        body_html.unlink()
        cover_html.unlink()
    paint_paper(tmp / "body.pdf")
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
    suffix = f"-{edition['name']}" if edition["name"] else ""
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        for os_key, label in EDITIONS.items():
            build_one(page, os_key, edition, args.out / f"Handbook-Claude-Code-{label}{suffix}.pdf")
        browser.close()


if __name__ == "__main__":
    main()
