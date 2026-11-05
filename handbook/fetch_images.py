"""Download chosen Unsplash photos (free license), apply light film grain, write credits.json."""
import io
import json
import pathlib
import urllib.request

from PIL import Image, ImageEnhance

PICKS = {
    "cover":   ("8S_qGinpQ5g", "1643717581504-b25b83d88d75", "Deniz Demir", "Pink umbrella, Tokyo rain"),
    "part1":   ("KplWwaaha5o", "1678737169917-4e19ce734b6d", "Willian Justen de Vasconcellos", "Neon signs over a market street"),
    "part2":   ("0fPVvrfLX_U", "1787304477625-d7ca3e4bc64a", "Sarmat Batagov", "Stairs through torii gates"),
    "part3":   ("9C5-hxfw6R8", "1567637825410-e1e2f8582f7f", "Vance A.", "A cassette in blue light"),
    "part4":   ("NVX55qVyEkE", "1608060146923-7b8ab13e22bb", "Kris Sevinc", "Warm doorway of a small restaurant"),
    "part5":   ("qwEUsg7UbI", "1522850403397-b0c8f2f75451", "Liam Burnett-Blue", "Metro door window"),
    "part6":   ("jIJH54v6Me4", "1643717583347-32f317e3647e", "Deniz Demir", "Tokyo at night from above"),
    "part7":   ("rjFSuf6fEc8", "1572299448190-d7a84f6e6bc9", "Jason Leung", "Posters and a late bar"),
    "warm":    ("g3P-JjkQKxw", "1643717582997-45650849f0c2", "Deniz Demir", "Lantern alley"),
    "glossary": ("ztsbjou4vus", "1569823035625-1af6550f37d4", "Brittany Bendabout", "Crates of vinyl records"),
}

def grain(im: Image.Image, amount: int = 14) -> Image.Image:
    im = ImageEnhance.Color(im).enhance(0.92)
    noise = Image.effect_noise(im.size, amount).convert("L")
    noise_rgb = Image.merge("RGB", (noise, noise, noise))
    return Image.blend(im, Image.composite(noise_rgb, im, Image.new("L", im.size, 40)), 0.25)

def main() -> None:
    here = pathlib.Path(__file__).resolve().parent
    out = here / "img"
    out.mkdir(exist_ok=True)
    credits = {}
    for key, (pid, ph, author, desc) in PICKS.items():
        url = f"https://images.unsplash.com/photo-{ph}?w=1400&q=82&fm=jpg"
        data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
        im = grain(Image.open(io.BytesIO(data)).convert("RGB"))
        im.save(out / f"{key}.jpg", quality=84)
        credits[key] = {"author": author, "desc": desc, "url": f"https://unsplash.com/photos/{pid}"}
        print(key, im.size)
    (here / "credits.json").write_text(json.dumps(credits, indent=1, ensure_ascii=False), encoding="utf-8")

if __name__ == "__main__":
    main()
