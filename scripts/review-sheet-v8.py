"""Compose existing QA captures, never site assets or generated event imagery."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps
evidence=Path('docs/evidence-v8')
for device,size in [('mobile',(216,400)),('desktop',(384,240))]:
 for lang in ['ru','en']:
  captures=sorted(evidence.glob(f'{device}-case-{lang}-*.png'))
  columns=4;rows=(len(captures)+columns-1)//columns
  sheet=Image.new('RGB',(columns*size[0],rows*(size[1]+24)),'#181916');draw=ImageDraw.Draw(sheet)
  for index,file in enumerate(captures):
   capture=ImageOps.contain(Image.open(file).convert('RGB'),size)
   x=(index%columns)*size[0];y=(index//columns)*(size[1]+24)
   draw.text((x+5,y+4),file.stem.split(f'-{lang}-')[-1],fill='#f0ede4')
   sheet.paste(capture,(x,y+24))
  sheet.save(evidence/f'review-{device}-{lang}.png')
