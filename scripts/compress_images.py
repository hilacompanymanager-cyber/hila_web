from PIL import Image
from pathlib import Path

SRC_DIR = Path('assets/images/header')
OUT_DIR = SRC_DIR / 'optimized'
OUT_DIR.mkdir(parents=True, exist_ok=True)

MAX_WIDTH = 1600
JPEG_QUALITY = 75
WEBP_QUALITY = 75

for img_path in SRC_DIR.glob('*'):
    if img_path.is_dir():
        continue
    if img_path.suffix.lower() not in ['.jpg', '.jpeg', '.png']:
        continue
    print('Processing', img_path.name)
    img = Image.open(img_path)
    # convert to RGB if necessary
    if img.mode in ('RGBA', 'LA'):
        bg = Image.new('RGB', img.size, (255,255,255))
        bg.paste(img, mask=img.split()[-1])
        img = bg
    elif img.mode != 'RGB':
        img = img.convert('RGB')

    w, h = img.size
    if w > MAX_WIDTH:
        new_h = int((MAX_WIDTH / w) * h)
        img = img.resize((MAX_WIDTH, new_h), Image.LANCZOS)

    out_jpg = OUT_DIR / f"{img_path.stem}-opt.jpg"
    out_webp = OUT_DIR / f"{img_path.stem}.webp"

    img.save(out_jpg, 'JPEG', quality=JPEG_QUALITY, optimize=True, progressive=True)
    img.save(out_webp, 'WEBP', quality=WEBP_QUALITY, method=6)

    print('Saved:', out_jpg.name, out_webp.name)

print('Done.')