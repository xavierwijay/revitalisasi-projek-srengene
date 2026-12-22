"""Prepare one external original at a time. Never overwrite existing files."""
import argparse
import io
import re
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageCms, ImageOps


def prepare(source, name, quality, edge, staging):
    path = source
    if source.suffix.lower() in (".heic", ".heif"):
        path = staging / "decoded.png"
        subprocess.run(["heif-convert", "--png-compression-level", "0",
                        str(source.resolve()), str(path)], check=True, stdout=subprocess.DEVNULL)
    with Image.open(path) as original:
        exif = original.getexif().get_ifd(34665)
        print(source.name, "DateTimeOriginal:", exif.get(36867), exif.get(36881, ""))
        # libheif applies HEIF container transforms. JPEG uses EXIF orientation.
        photo = ImageOps.exif_transpose(original) if path == source else original
        if profile := photo.info.get("icc_profile"):
            photo = ImageCms.profileToProfile(photo, io.BytesIO(profile),
                                              ImageCms.createProfile("sRGB"), outputMode="RGB")
        else:
            photo = photo.convert("RGB")
        photo.info.clear()
        full = photo.copy()
        full.thumbnail((edge, edge), Image.Resampling.LANCZOS)
        full.save(staging / f"{name}-full.webp", quality=quality)
        for width in (368, 768):
            if photo.width < width:
                raise ValueError("Choose a source at least 768 pixels wide")
            height = round(photo.height * width / photo.width)
            thumb = photo.resize((width, height), Image.Resampling.LANCZOS)
            thumb.save(staging / f"{name}-{width}.webp", quality=quality - 4)
        print(f'id: "{name}", width: {full.width}, height: {full.height}')


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("id")
    parser.add_argument("--quality", type=int, default=82, choices=range(79, 86))
    parser.add_argument("--edge", type=int, default=1920, choices=[1600, 1920])
    args = parser.parse_args()
    if not re.fullmatch("[a-z0-9-]+", args.id):
        parser.error("Use lowercase letters, digits and hyphens for the photo ID")
    dest = Path(__file__).resolve().parents[1] / "public/img/gallery"
    dest.mkdir(exist_ok=True, parents=True)
    if any(dest.glob(f"{args.id}-*.webp")):
        parser.error("ID already in use. Choose a new ID or explicitly retire the old variants.")
    with tempfile.TemporaryDirectory() as tmp:
        prepare(args.source, args.id, args.quality, args.edge, Path(tmp))
        for file in Path(tmp).glob("*.webp"):
            with (dest / file.name).open("xb") as output:
                output.write(file.read_bytes())
