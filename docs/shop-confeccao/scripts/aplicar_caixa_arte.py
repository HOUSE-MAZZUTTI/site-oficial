"""Aplica a trava em lote usando a caixa achada pela forma da arte (caixa_por_arte) + modo suave.
Uso: python3 aplicar_caixa_arte.py <colecao> [job ...]   (sem jobs: todos os pendentes/aguardando, menos F1)
Escreve no fim a lista dos que ficaram com confiança baixa (< 0.55) — esses vão para medição manual."""
import glob, json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE); import fidelity_lock as FL
col = sys.argv[1]; f = glob.glob(f'{ROOT}/magnific/{col}/*/jobs.json')[0]; pk = f.split('/')[-2]
jobs = json.load(open(f))['jobs']; ids = sys.argv[2:]
baixa = []
for j in jobs:
    if ids and j['id'] not in ids: continue
    if not ids and (j['id'].endswith('F1-branca') or j['status'] == 'aprovado'): continue
    tdir = os.path.join(os.path.dirname(j['saida']), '_tentativas')
    brutos = [p for p in glob.glob(f"{tdir}/{j['id']}_t*.png") if re.search(r'_t\d+\.png$', p)]
    if not brutos: continue
    raw = max(brutos, key=lambda p: int(re.search(r'_t(\d+)\.png$', p).group(1)))
    # largura mínima vem do tamanho da ficha ("about N cm wide"): ~16–20 px do bruto por cm nas fotos com modelo
    # (medido em 05/10). Sem ela, a arte de listras/bloco casa uma cópia minúscula de si mesma com nota alta.
    cm = re.search(r'Placement \((?:FRONT|BACK)[^)]*\):[^.]*?about (\d+) cm wide', j['prompt'])
    wmin = max(0.04, 0.0058 * int(cm.group(1))) if cm else 0.06
    if j['lado_estampa'] == 'front_detail': wmin *= 1.5
    box, sc = FL.caixa_refinada(raw, j["referencias"][0], j["variante"], wmin=wmin)
    if col.startswith("versao-brasileira") or sc < 0.55: baixa.append((j['id'], round(sc, 2))); continue
    r = subprocess.run(['python3', 'post_job.py', col, pk, j['id'], '--arquivo', raw, '--status', 'aguardando_aprovacao', '--suave', '--box'] + [str(v) for v in box], cwd=HERE, capture_output=True, text=True)
    out = (r.stdout + r.stderr).strip().splitlines(); print(j['id'], round(sc, 2), box, '|', (out[-1][:40] if out else ''), flush=True)
print('BAIXA', json.dumps(baixa))
