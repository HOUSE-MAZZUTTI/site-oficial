#!/usr/bin/env python3
"""Casa os PNG baixados do Magnific com os jobs pelo HORÁRIO DO CLIQUE.

O navegador abre /app/creation/<id> de um job conhecido, clica no botão PNG e devolve
Date.now() do clique. O arquivo cai em ~/Downloads ~0,2–0,5 s depois. Com um clique a cada
~7 s, a janela [clique − 0,3 s, clique + 3,5 s] tem exatamente um arquivo — sem depender da
ordem de chegada nem do nome (a mesma pose existe em branca e preta).

Uso:
  python3 casar_por_horario.py log.json destino/
     log.json = [["P02-F2-branca@art-director", 1791198504150], ...]
Move cada arquivo para destino/<job>@<colecao>.png e lista o que não casou.
"""
import glob, json, os, shutil, sys

log = json.load(open(sys.argv[1])); dest = sys.argv[2]; os.makedirs(dest, exist_ok=True)
files = sorted((os.stat(f).st_birthtime * 1000, f) for f in glob.glob(os.path.expanduser('~/Downloads/magnific__*')))
usados, falta = set(), []
for chave, t in log:
    cand = [(bt, f) for bt, f in files if f not in usados and t - 300 <= bt <= t + 3500]
    if len(cand) != 1:
        falta.append(f'{chave} ({len(cand)} candidatos)'); continue
    usados.add(cand[0][1]); shutil.move(cand[0][1], os.path.join(dest, chave + '.png'))
print('casados', len(log) - len(falta), '| faltam', len(falta))
for f in falta: print('  ', f)
