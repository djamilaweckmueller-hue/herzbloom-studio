import sys, glob, os
from PIL import Image, ImageDraw
files = sys.argv[2:]; out = sys.argv[1]
tw, th = 270, 480
cols = min(4, len(files)); rows = (len(files)+cols-1)//cols
sheet = Image.new('RGB', (cols*tw, rows*(th+24)), (20,20,20))
d = ImageDraw.Draw(sheet)
for k, f in enumerate(files):
    im = Image.open(f).convert('RGB').resize((tw, th), Image.LANCZOS)
    x, y = (k%cols)*tw, (k//cols)*(th+24)
    sheet.paste(im, (x, y+24)); d.text((x+6, y+5), os.path.basename(f), fill=(255,255,255))
sheet.save(out, quality=90)
