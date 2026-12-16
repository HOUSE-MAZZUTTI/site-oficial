"""Folha de conferência de uma coleção: miniatura inteira + recorte da área da estampa, com rótulo do job.

Uso: python3 folha_qa.py <colecao> saida.jpg [job_id ...]
Sem job_id, inclui todos os jobs que já têm master. Jobs fora de 'aprovado' saem com borda vermelha.
"""
import glob, json, os, sys
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
col, out, ids = sys.argv[1], sys.argv[2], sys.argv[3:]
jobs = json.load(open(glob.glob(f'{ROOT}/magnific/{col}/*/jobs.json')[0]))['jobs']
sel = [j for j in jobs if os.path.exists(j['saida']) and (not ids or j['id'] in ids)]
W, H, CW = 260, 390, 390
sheet = Image.new('RGB', (4 * (W + CW + 20), max(1, (len(sel) + 3) // 4) * (H + 30)), 'white'); d = ImageDraw.Draw(sheet)
for n, j in enumerate(sel):
    im = Image.open(j['saida']).convert('RGB'); x = (n % 4) * (W + CW + 20); y = (n // 4) * (H + 30)
    sheet.paste(im.resize((W, H)), (x, y))
    lado = j['lado_estampa']
    box = (250, 500, 1350, 1600) if lado == 'back' else (330, 600, 1330, 1600)
    c = im.crop(box); c.thumbnail((CW, H)); sheet.paste(c, (x + W + 5, y))
    if j['status'] != 'aprovado': d.rectangle([x, y, x + W - 1, y + H - 1], outline=(220, 0, 0), width=3)
    d.text((x + 3, y + H + 5), j['id'] + ' ' + lado, fill='black')
sheet.save(out, quality=85); print(out, len(sel))
