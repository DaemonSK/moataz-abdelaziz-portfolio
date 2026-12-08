import os
import shutil
import pymupdf
from PIL import Image, ImageDraw, ImageFont

PDF_PATH = r"d:\Antigravity projects\hager uncle project\Portfolio Moataz V1.pdf"
OUT_MEDIA = r"d:\Antigravity projects\hager uncle project\portfolio-site\public\media"
SCRATCH = r"d:\Antigravity projects\hager uncle project\portfolio-site\scratch_inspect"

# Exact mapping of (page_1based, img_index_on_page) -> relative path under public/media/
# Verified against PDF layout rects inspected earlier.
ASSET_MAP = {
    # 02 — Director of Photography: Boy and Girl (12 frames)
    # Page 1: top-middle wide room (i04), top-right green dress (i00), bottom-left hallway (i03),
    # bottom-mid red/black couple (i02), bottom-right green sofa wide (i05), top-left man tie (i01? let's verify via contact sheet)
    (1, 0): "dp/boy-and-girl-03.webp",
    (1, 1): "dp/boy-and-girl-04.webp",
    (1, 2): "dp/boy-and-girl-05.webp",
    (1, 3): "dp/boy-and-girl-01.webp",
    (1, 4): "dp/boy-and-girl-02.webp",
    (1, 5): "dp/boy-and-girl-06.webp",
    # Page 19
    (19, 0): "dp/boy-and-girl-09.webp",
    (19, 1): "dp/boy-and-girl-08.webp",
    (19, 2): "dp/boy-and-girl-07.webp",
    # Page 20
    (20, 0): "dp/boy-and-girl-12.webp",
    (20, 1): "dp/boy-and-girl-10.webp",
    (20, 2): "dp/boy-and-girl-11.webp",

    # 02 — Director of Photography: Different Proportions (2016)
    (32, 0): "dp/different-proportions.webp",

    # 03 — Camera Operator: The Adventurous Five (2020)
    (24, 0): "camera/adventurous-five.webp",

    # 03 — Verified Credit Proofs & Posters
    (13, 0): "credits/derwila-credit.webp",
    (13, 1): "posters/derwila-poster.webp",
    (15, 0): "posters/sea-of-diamonds-poster.webp",
    (17, 0): "credits/secret-file-credit.webp",
    (17, 1): "posters/secret-file-poster.webp",
    (22, 0): "posters/gamgoum-poster.webp",
    (22, 1): "credits/gamgoum-credit.webp",
    (26, 0): "posters/welad-tesaa-poster.webp",
    (26, 1): "credits/welad-tesaa-credit.webp",
    (28, 0): "posters/shash-x-kotn-poster.webp",
    (28, 1): "credits/shash-x-kotn-credit.webp",
    (30, 0): "credits/case-g-credit.webp",
    (30, 1): "posters/case-g-poster.webp",
    (34, 0): "posters/younis-weld-fada-poster.webp",
    (34, 1): "credits/younis-focus-credit.webp",
    (34, 2): "credits/younis-camera-credit.webp",
    (36, 0): "posters/youmiat-poster.webp",
    (36, 1): "credits/youmiat-credit.webp",
    (38, 0): "posters/entering-forbidden-poster.webp",
    (38, 1): "credits/entering-forbidden-credit.webp",
    (40, 0): "credits/spectrum-colors-credit.webp",
    (40, 1): "posters/spectrum-colors-poster.webp",
    (42, 0): "posters/upper-egyptian-poster.webp",
    (42, 1): "credits/upper-egyptian-credit.webp",
    (44, 0): "posters/disengagement-poster.webp",
    (44, 1): "credits/disengagement-credit.webp",
    (46, 0): "credits/qalb-el-asad-credit.webp",
    (46, 1): "posters/qalb-el-asad-poster.webp",
    (48, 0): "posters/sister-therese-poster.webp",
    (48, 1): "credits/sister-therese-credit.webp",
}


def main():
    if os.path.exists(OUT_MEDIA):
        shutil.rmtree(OUT_MEDIA)
    os.makedirs(OUT_MEDIA, exist_ok=True)
    os.makedirs(SCRATCH, exist_ok=True)

    doc = pymupdf.open(PDF_PATH)
    saved = []

    for (pno, idx), rel_path in ASSET_MAP.items():
        page = doc[pno - 1]
        imgs = page.get_images(full=True)
        xref = imgs[idx][0]
        base = doc.extract_image(xref)
        img_bytes = base["image"]

        dest = os.path.join(OUT_MEDIA, rel_path)
        os.makedirs(os.path.dirname(dest), exist_ok=True)

        from io import BytesIO
        with Image.open(BytesIO(img_bytes)) as im:
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGB")
            im.save(dest, format="WEBP", quality=88, method=6)
            saved.append((rel_path, im.size[0], im.size[1], os.path.getsize(dest)))

    print(f"Extracted and optimized {len(saved)} assets:")
    for rel, w, h, sz in sorted(saved):
        print(f"  {rel:40s} {w:4d}x{h:<4d} {sz/1024:6.1f} KB")

    # Build a visual contact sheet of DP frames + key credits for verification
    dp_files = sorted([r for r in saved if r[0].startswith("dp/") or r[0].startswith("camera/")])
    cols = 3
    cell_w, cell_h = 360, 220
    rows = (len(dp_files) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * cell_w, rows * cell_h), (12, 12, 16))
    draw = ImageDraw.Draw(sheet)
    for i, (rel, w, h, _) in enumerate(dp_files):
        r, c = divmod(i, cols)
        x0, y0 = c * cell_w, r * cell_h
        with Image.open(os.path.join(OUT_MEDIA, rel)) as im:
            im.thumbnail((cell_w - 16, cell_h - 36))
            sheet.paste(im, (x0 + 8, y0 + 8))
        draw.text((x0 + 10, y0 + cell_h - 24), f"{rel} ({w}x{h})", fill=(230, 225, 215))

    sheet_path = os.path.join(SCRATCH, "dp_contact_sheet.jpg")
    sheet.save(sheet_path, quality=85)
    print(f"Saved contact sheet: {sheet_path}")

    # Build credit contact sheet
    cr_files = sorted([r for r in saved if r[0].startswith("credits/")])
    rows_c = (len(cr_files) + cols - 1) // cols
    sheet_c = Image.new("RGB", (cols * cell_w, rows_c * cell_h), (12, 12, 16))
    draw_c = ImageDraw.Draw(sheet_c)
    for i, (rel, w, h, _) in enumerate(cr_files):
        r, c = divmod(i, cols)
        x0, y0 = c * cell_w, r * cell_h
        with Image.open(os.path.join(OUT_MEDIA, rel)) as im:
            im.thumbnail((cell_w - 16, cell_h - 36))
            sheet_c.paste(im, (x0 + 8, y0 + 8))
        draw_c.text((x0 + 10, y0 + cell_h - 24), f"{rel} ({w}x{h})", fill=(230, 225, 215))

    sheet_c_path = os.path.join(SCRATCH, "credits_contact_sheet.jpg")
    sheet_c.save(sheet_c_path, quality=85)
    print(f"Saved credits contact sheet: {sheet_c_path}")


if __name__ == "__main__":
    main()
