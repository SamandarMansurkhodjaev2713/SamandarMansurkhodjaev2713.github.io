"""Assemble existing browser evidence; does not alter site imagery or captures."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

evidence = Path('docs/evidence-v7')
groups = [
    ('review-desktop-a', ['desktop', 'desktop-event', 'desktop-approach-place', 'desktop-chapter'], (576, 360), 2),
    ('review-desktop-b', ['desktop-selected-hover', 'desktop-material', 'desktop-services', 'desktop-contact'], (576, 360), 2),
    ('review-mobile', ['mobile', 'mobile-event', 'mobile-approach-place', 'mobile-approach-programme', 'mobile-menu', 'mobile-montage-0.76'], (288, 624), 3),
]
for name, files, size, columns in groups:
    rows = (len(files) + columns - 1) // columns
    sheet = Image.new('RGB', (columns * size[0], rows * (size[1] + 24)), '#181916')
    draw = ImageDraw.Draw(sheet)
    for index, filename in enumerate(files):
        capture = Image.open(evidence / (filename + '.png')).convert('RGB')
        capture = ImageOps.contain(capture, size)
        x = (index % columns) * size[0]
        y = (index // columns) * (size[1] + 24)
        draw.text((x + 8, y + 5), filename, fill='#f0ede4')
        sheet.paste(capture, (x, y + 24))
    sheet.save(evidence / (name + '.png'))
