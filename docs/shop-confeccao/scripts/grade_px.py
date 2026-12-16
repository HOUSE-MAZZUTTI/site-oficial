"""Grade de coordenadas (px do PNG cru) sobre várias imagens lado a lado — para medir --box / --partes / --apagar.

Uso: python3 grade_px.py saida.jpg x0 y0 x1 y1 img1.png [img2.png ...]
Cada linha vermelha forte = 100 px (rotulada), fraca = 50 px. Os rótulos já são a coordenada do cru:
leia o valor direto na grade, não precisa converter escala.
"""
import sys
from PIL import Image, ImageDraw

out = sys.argv[1]; x0, y0, x1, y1 = map(int, sys.argv[2:6]); fs = sys.argv[6:]
tiles = []
for f in fs:
    c = Image.open(f).convert('RGB').crop((x0, y0, x1, y1)); d = ImageDraw.Draw(c)
    for x in range((x0 // 50 + 1) * 50, x1, 50):
        d.line([(x - x0, 0), (x - x0, y1 - y0)], fill=(255, 0, 0) if x % 100 == 0 else (255, 180, 180), width=2 if x % 100 == 0 else 1)
        if x % 100 == 0: d.text((x - x0 + 3, 3), str(x), fill=(255, 0, 0))
    for y in range((y0 // 50 + 1) * 50, y1, 50):
        d.line([(0, y - y0), (x1 - x0, y - y0)], fill=(0, 90, 255) if y % 100 == 0 else (170, 200, 255), width=2 if y % 100 == 0 else 1)
        if y % 100 == 0: d.text((3, y - y0 + 3), str(y), fill=(0, 0, 255))
    d.text((6, y1 - y0 - 16), f.split('/')[-1][:44], fill=(0, 160, 0))
    tiles.append(c)
sc = min(1.0, 1900 / (len(tiles) * (x1 - x0)))
W = int((x1 - x0) * sc); H = int((y1 - y0) * sc)
s = Image.new('RGB', (W * len(tiles) + 8 * len(tiles), H), 'white')
for i, t in enumerate(tiles): s.paste(t.resize((W, H)), (i * (W + 8), 0))
s.save(out, quality=88); print(out, 'escala', round(sc, 3), '| deslocamento por quadro', W + 8)
