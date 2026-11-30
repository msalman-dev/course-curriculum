"""Before/after sheets for the screens changed by the owner-review fixes (29 Nov 2026).

"Before" = the screenshots of the previous review packs (kept in before-after/old-shots/);
"after" = the same screenshots in the rebuilt packs (review-packs/A1-C02-<L>-delta/01-A1-C02-<L>/screens/ (the delta packs)).
Run: python3 -I 00-project/imports/2026-11-29-owner-review-c02-refactor-and-batch-b-v11/make_before_after.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OLD = HERE / 'before-after/old-shots'
SHEETS = {
    'L08-S05': ['S05.png'], 'L08-S12': ['S12.png'], 'L08-S14': ['S14-before.png', 'S14-answered.png'],
    'L09-S27': ['S27-before.png', 'S27-answered.png'], 'L09-S31': ['S31-before.png', 'S31-answered.png'],
    'L04-S04': ['S04-maya-to-alex.png', 'S04-leo-to-alex.png'],
    # The About badge (shared renderer label, الحديث عن) on the other perspective screens.
    'L08-S08': ['S08-maya-to-alex.png', 'S08-alex-to-maya-mia.png'], 'L08-S19': ['S19-maya-to-alex.png', 'S19-alex-to-maya-mia.png'],
    'L09-S19': ['S19-leo-to-alex.png', 'S19-alex-to-leo-mia.png', 'S19-maya-to-alex.png'],
}
try:
    FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
except OSError:
    FONT = ImageFont.load_default()


def column(paths, title):
    ims = [Image.open(p).convert('RGB') for p in paths]
    w = max(i.width for i in ims)
    h = 40 + sum(i.height for i in ims) + 10 * (len(ims) - 1)
    col = Image.new('RGB', (w, h), 'white')
    ImageDraw.Draw(col).text((8, 8), title, fill='black', font=FONT)
    y = 40
    for i in ims:
        col.paste(i, (0, y))
        y += i.height + 10
    return col


for key, names in SHEETS.items():
    L, S = key.split('-')
    new_dir = ROOT / f'review-packs/A1-C02-{L}-delta/01-A1-C02-{L}/screens'
    before = column([OLD / f'{L}-{n}' for n in names], f'{key} before')
    after = column([new_dir / n for n in names], f'{key} after')
    sheet = Image.new('RGB', (before.width + after.width + 30, max(before.height, after.height)), (220, 220, 220))
    sheet.paste(before, (0, 0))
    sheet.paste(after, (before.width + 30, 0))
    out = HERE / f'before-after/A1-C02-{L}/{S}-before-after.png'
    out.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out)
    print(out.relative_to(ROOT))
