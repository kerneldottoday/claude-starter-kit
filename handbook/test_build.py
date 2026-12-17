"""Checks that keep the handbook buildable and the public repo free of private details.

Run: python -m pytest handbook
"""
import html
import json
import pathlib
import re
import subprocess

import build
import pytest
from playwright.sync_api import Error as PlaywrightError

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent
GUIDE = (HERE / "guide.html").read_text(encoding="utf-8")
COVER = (HERE / "cover.html").read_text(encoding="utf-8")
TEXT_SUFFIXES = {".md", ".html", ".json", ".py"}


def publishable_files() -> list[pathlib.Path]:
    """Files git would publish (tracked, or new and not ignored): build output and node_modules stay out."""
    listed = subprocess.run(["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"],
                            cwd=ROOT, capture_output=True, text=True, encoding="utf-8", check=True).stdout
    paths = (ROOT / name for name in listed.split("\0") if name)
    return sorted(p for p in paths if p.suffix in TEXT_SUFFIXES and p.is_file())
EDITION_FILES = sorted((HERE / "editions").glob("*.json"))
PRIVATE_MARKERS = re.compile(r"abby|whatsapp|\+33|@gmail|recca", re.IGNORECASE)


def test_public_edition_is_generic() -> None:
    edition = build.load_edition(HERE / "editions" / "public.json")
    assert edition["name"] == ""
    assert edition["replace"] == []


@pytest.mark.parametrize("path", EDITION_FILES, ids=lambda p: p.name)
def test_every_edition_applies_cleanly(path: pathlib.Path) -> None:
    edition = build.load_edition(path)
    personal = build.personalise(GUIDE, edition["replace"])
    for template in (personal, COVER):
        assert "{{" not in build.fill(template, edition), "a placeholder was left unfilled"


def test_links_inside_the_book_lead_somewhere() -> None:
    targets = re.findall(r'href="#([^"]+)"', GUIDE)
    assert targets
    for target in targets:
        assert f'id="{target}"' in GUIDE, f"the contents page links to a missing part: {target}"


def test_personalise_refuses_text_that_is_missing() -> None:
    with pytest.raises(SystemExit):
        build.personalise(GUIDE, [["this sentence is not in the book", "x"]])


def test_personalise_refuses_ambiguous_text() -> None:
    with pytest.raises(SystemExit):
        build.personalise("<p>a</p><p>a</p>", [["<p>a</p>", "<p>b</p>"]])


def test_personalise_does_not_change_the_input() -> None:
    original = "<p>hello</p>"
    result = build.personalise(original, [["hello", "hi"]])
    assert original == "<p>hello</p>"
    assert result == "<p>hi</p>"


def test_load_edition_reports_missing_keys(tmp_path: pathlib.Path) -> None:
    bad = tmp_path / "bad.json"
    bad.write_text(json.dumps({"name": "x"}), encoding="utf-8")
    with pytest.raises(SystemExit, match="missing"):
        build.load_edition(bad)


def test_load_edition_reports_broken_json(tmp_path: pathlib.Path) -> None:
    bad = tmp_path / "bad.json"
    bad.write_text("{not json", encoding="utf-8")
    with pytest.raises(SystemExit, match="Cannot read"):
        build.load_edition(bad)


@pytest.mark.parametrize(
    "path",
    [p for p in publishable_files() if p.name != "test_build.py"],
    ids=lambda p: str(p.relative_to(ROOT)),
)
def test_no_private_details_in_the_repo(path: pathlib.Path) -> None:
    text = path.read_text(encoding="utf-8")
    assert not PRIVATE_MARKERS.search(text), f"private detail in {path.name}"


def test_files_linked_from_readme_exist() -> None:
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    for target in re.findall(r"\]\((?!https?://|mailto:|#)([^)#]+)", readme):
        assert (ROOT / target).exists(), f"README links to a missing file: {target}"


@pytest.mark.parametrize(
    "path",
    publishable_files(),
    ids=lambda p: str(p.relative_to(ROOT)),
)
def test_no_invisible_control_characters(path: pathlib.Path) -> None:
    text = path.read_text(encoding="utf-8")
    bad = [c for c in text if ord(c) < 32 and c not in "\n\r\t"]
    assert not bad, f"control character {bad[0]!r} in {path.name} (a broken backslash?)"


@pytest.mark.skipif(not (HERE / "img" / "cover.jpg").exists(), reason="photos not downloaded (python fetch_images.py)")
def test_full_build_produces_the_book(tmp_path: pathlib.Path, monkeypatch: pytest.MonkeyPatch) -> None:
    pymupdf = pytest.importorskip("pymupdf")
    monkeypatch.setattr("sys.argv", ["build.py", "--edition", str(HERE / "editions" / "example-sam.json"),
                                     "--out", str(tmp_path)])
    try:
        build.main()
    except PlaywrightError as exc:  # Chromium not installed on this machine
        pytest.skip(f"cannot render here: {exc}")
    text = " ".join(page.get_text() for page in pymupdf.open(tmp_path / "Startite-Handbook-Sam.pdf"))
    assert "For Sam" in text
    assert "Lisbon" in text


def test_guide_holds_one_book_and_it_is_the_current_one() -> None:
    pymupdf = pytest.importorskip("pymupdf")
    assert [p.name for p in (ROOT / "guide").iterdir()] == ["Startite-Handbook.pdf"]
    text = " ".join(" ".join(page.get_text() for page in pymupdf.open(ROOT / "guide" / "Startite-Handbook.pdf")).split())
    titles = re.findall(r"<h1[^>]*>([^<]+)</h1>", (HERE / "guide.html").read_text(encoding="utf-8"))
    missing = [t for t in titles if " ".join(html.unescape(t).split()) not in text]
    assert titles and not missing, f"rebuild the PDF (python build.py): {missing}"


def test_build_refuses_to_run_without_photos(tmp_path: pathlib.Path, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(build, "HERE", tmp_path)
    monkeypatch.setattr("sys.argv", ["build.py", "--edition", str(HERE / "editions" / "public.json")])
    with pytest.raises(SystemExit, match="Photos missing"):
        build.main()
