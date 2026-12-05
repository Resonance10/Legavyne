"""Curate clean editorial portraits and multi-angle macro slices from Input Files."""

from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
INPUT_DIR = ROOT / "Input Files"
OUT_DIR = ROOT / "public" / "images"


def save_webp(img: Image.Image, dest: Path, max_width: int | None = None, quality: int = 90) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if max_width and img.width > max_width:
        ratio = max_width / img.width
        img = img.resize((max_width, round(img.height * ratio)), Image.Resampling.LANCZOS)
    img.save(dest, format="WEBP", quality=quality, method=6)


def clean_model_looks() -> None:
    looks = [
        ("IMG_7543.JPEG", "lv-01-teal", (565, 20, 1168, 1100)),
        ("IMG_7545.JPEG", "lv-02-ivory", (575, 36, 1168, 1098)),
        ("IMG_7549.JPEG", "lv-03-rose", (570, 24, 1155, 1100)),
        ("IMG_7550.JPEG", "lv-04-plum", (565, 30, 1155, 1100)),
        ("IMG_7551.JPEG", "lv-05-sage", (1600, 65, 3360, 3260)),
        ("IMG_7553.JPEG", "lv-06-taupe", (1590, 90, 3320, 3308)),
    ]

    for fname, slug, box in looks:
        with Image.open(INPUT_DIR / fname) as im:
            rgb = im.convert("RGB")
            cropped = rgb.crop(box)
            if slug == "lv-02-ivory":
                arr = np.array(cropped)
                arr[0:24, 420:] = arr[26:50, 420:]
                cropped = Image.fromarray(arr)
            w, h = cropped.size
            hero_h = int(w * 1.28)
            hero_crop = cropped.crop((0, 0, w, min(h, hero_h)))
            save_webp(cropped, OUT_DIR / "looks" / f"{slug}-full.webp", max_width=920)
            save_webp(hero_crop, OUT_DIR / "looks" / f"{slug}-editorial.webp", max_width=920)


def heal_corner_with_clean_wall(arr: np.ndarray, y0: int, y1: int, x0: int, x1: int, wall_rgb: tuple[int, int, int]) -> None:
    """Fill corner sticker margin cleanly using sampled studio wall tone + soft horizontal feather."""
    h_box = y1 - y0
    w_box = x1 - x0
    fill = np.full((h_box, w_box, 3), wall_rgb, dtype=np.float32)
    # Add tiny natural grain matching studio photograph
    rng = np.random.default_rng(42)
    fill += rng.normal(0.0, 1.4, size=fill.shape)
    blend_w = min(18, w_box)
    alpha = np.ones((h_box, w_box, 1), dtype=np.float32)
    alpha[:, -blend_w:, 0] = np.linspace(1.0, 0.0, blend_w)
    orig = arr[y0:y1, x0:x1].astype(np.float32)
    arr[y0:y1, x0:x1] = np.clip(fill * alpha + orig * (1.0 - alpha), 0, 255).astype(np.uint8)


def heal_from_horizontal_clean_patch(
    arr: np.ndarray, y0: int, y1: int, x0: int, x1: int, src_x0: int
) -> None:
    w = x1 - x0
    src_patch = arr[y0:y1, src_x0 : src_x0 + w].copy()
    if src_patch.shape[1] < w:
        return
    blend_w = min(14, w)
    alpha = np.ones((y1 - y0, w, 1), dtype=np.float32)
    alpha[:, -blend_w:, 0] = np.linspace(1.0, 0.0, blend_w)
    orig = arr[y0:y1, x0:x1].astype(np.float32)
    blended = src_patch.astype(np.float32) * alpha + orig * (1.0 - alpha)
    arr[y0:y1, x0:x1] = np.clip(blended, 0, 255).astype(np.uint8)


def slice_atelier_collages() -> None:
    configs = [
        {
            "file": "IMG_8036.PNG",
            "slug": "lg-002-olive",
            "left_x0": 156,
            "vx": 727,
            "h_divs": [(572, 576), (929, 934)],
            "has_pant": False,
            "top_clean_w": 68,
            "top_clean_h": 328,
            "mid_clean": (620, 1140, 0, 42, 46),
            "bot_clean": (1170, 1300, 0, 56, 64),
        },
        {
            "file": "IMG_8049.PNG",
            "slug": "lg-006-rust",
            "left_x0": 156,
            "vx": 741,
            "h_divs": [(577, 582), (952, 956)],
            "has_pant": False,
            "top_clean_w": 66,
            "top_clean_h": 330,
            "mid_clean": (635, 1145, 0, 42, 48),
            "bot_clean": (1150, 1305, 0, 56, 58),
        },
        {
            "file": "IMG_8037.PNG",
            "slug": "lg-003-seafoam",
            "left_x0": 198,
            "vx": 754,
            "h_divs": [(483, 487), (827, 831)],
            "has_pant": True,
            "pant_box": (772, 1054, 1036, 1294),
            "weave_y1": 1038,
            "top_clean_w": 36,
            "top_clean_h": 310,
            "mid_clean": (580, 1120, 0, 26, 30),
            "bot_clean": (1170, 1300, 0, 32, 38),
        },
        {
            "file": "IMG_8039.PNG",
            "slug": "lg-004-butter",
            "left_x0": 192,
            "vx": 746,
            "h_divs": [(491, 494), (809, 813)],
            "has_pant": True,
            "pant_box": (770, 1054, 1036, 1294),
            "weave_y1": 1038,
            "top_clean_w": 42,
            "top_clean_h": 310,
            "mid_clean": (580, 1120, 0, 28, 32),
            "bot_clean": (1170, 1300, 0, 36, 42),
        },
    ]

    for cfg in configs:
        with Image.open(INPUT_DIR / cfg["file"]) as im:
            rgb = im.convert("RGB")
            w, h = rgb.size
            slug = cfg["slug"]
            vx = cfg["vx"]
            rx0 = vx + 14

            main_crop = rgb.crop((cfg["left_x0"], 0, vx, h - 2))
            arr = np.array(main_crop)
            # Sample pure wall tone from upper-right margin beside the hanger
            wall_sample = arr[15:45, -45:-15].mean(axis=(0, 1))
            wall_rgb = (int(wall_sample[0]), int(wall_sample[1]), int(wall_sample[2]))

            heal_corner_with_clean_wall(arr, 0, cfg["top_clean_h"], 0, cfg["top_clean_w"], wall_rgb)
            heal_from_horizontal_clean_patch(arr, *cfg["mid_clean"])
            heal_from_horizontal_clean_patch(arr, *cfg["bot_clean"])
            save_webp(Image.fromarray(arr), OUT_DIR / "atelier" / f"{slug}-main.webp")

            (d1_top, d1_bot), (d2_top, d2_bot) = cfg["h_divs"]
            save_webp(rgb.crop((rx0, 0, w, d1_top - 2)), OUT_DIR / "atelier" / f"{slug}-neck.webp")
            save_webp(
                rgb.crop((rx0, d1_bot + 3, w, d2_top - 2)),
                OUT_DIR / "atelier" / f"{slug}-sleeve.webp",
            )
            weave_bottom = cfg["weave_y1"] if cfg["has_pant"] else h
            save_webp(
                rgb.crop((rx0, d2_bot + 3, w, weave_bottom)),
                OUT_DIR / "atelier" / f"{slug}-weave.webp",
            )
            if cfg["has_pant"]:
                save_webp(rgb.crop(cfg["pant_box"]), OUT_DIR / "atelier" / f"{slug}-pant.webp")


if __name__ == "__main__":
    clean_model_looks()
    slice_atelier_collages()
    print("Asset curation complete ->", OUT_DIR)
