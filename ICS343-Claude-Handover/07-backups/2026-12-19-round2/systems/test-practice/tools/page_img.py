"""Turn the book's exercise crops into one small embedded image for a problem set.

usage: python systems/test-practice/tools/page_img.py <booklet.js> <png> [<png> ...] [--width 680] [--quality 62] [--crop-top N]
  Stacks the crops top to bottom, converts to greyscale WebP (the page is black text), and writes it into booklet.js between
  the markers  /*page-image*/'...'/*end*/  (put  src:/*page-image*/''/*end*/  in the image view first).
  Prints the size; keep it under about 80 KB (the build warns above that). Needs Pillow.
"""
import sys, re, io, base64, argparse
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('booklet'); ap.add_argument('pngs', nargs='+')
ap.add_argument('--width', type=int, default=680); ap.add_argument('--quality', type=int, default=62)
ap.add_argument('--crop-top', type=int, default=0, help='pixels to cut from the top of the first crop (e.g. the yellow question bar)')
a = ap.parse_args()
ims = [Image.open(p).convert('L') for p in a.pngs]
if a.crop_top: ims[0] = ims[0].crop((0, a.crop_top, ims[0].width, ims[0].height))
w = max(i.width for i in ims)
out = Image.new('L', (w, sum(i.height for i in ims)), 255)
y = 0
for i in ims: out.paste(i, (0, y)); y += i.height
if out.width > a.width: out = out.resize((a.width, round(out.height * a.width / out.width)), Image.LANCZOS)
buf = io.BytesIO(); out.save(buf, 'WEBP', quality=a.quality, method=6)
uri = 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode('ascii')
src = open(a.booklet, encoding='utf-8').read()
new, n = re.subn(r"/\*page-image\*/'[^']*'/\*end\*/", "/*page-image*/'" + uri + "'/*end*/", src)
if not n: sys.exit("no  /*page-image*/''/*end*/  marker in " + a.booklet)
src = re.sub(r"(/\*page-image\*/'[^']*'/\*end\*/)(,\s*w:\d+,\s*h:\d+)?", lambda m: m.group(1) + f',w:{out.width},h:{out.height}', new)
open(a.booklet, 'w', encoding='utf-8', newline='\n').write(src)
print(f'{out.width}x{out.height}, {len(buf.getvalue()) // 1024} KB WebP, {len(uri) // 1024} KB as base64 -> {a.booklet}')
