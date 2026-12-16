"""Reaplica a trava de fidelidade com caixas medidas, sempre a partir do BRUTO baixado da tentativa atual.

Uso: python3 refazer_trava.py <colecao> "<job> <args do post_job...>" ["<job> ..."]
Ex.: python3 refazer_trava.py sony-retro "P03-F2-branca --suave --box 452 705 822 1383"
Usa o bruto mais recente de _tentativas/ (o PNG sem _lock/_qa/_limpa no nome).
"""
import glob, json, os, re, shlex, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
col = sys.argv[1]; f = glob.glob(f'{ROOT}/magnific/{col}/*/jobs.json')[0]; pk = f.split('/')[-2]
jobs = {j['id']: j for j in json.load(open(f))['jobs']}
for spec in sys.argv[2:]:
    a = shlex.split(spec); jid = a[0]; j = jobs[jid]
    tdir = os.path.join(os.path.dirname(j['saida']), '_tentativas')
    brutos = [p for p in glob.glob(f'{tdir}/{jid}_t*.png') if re.search(r'_t\d+\.png$', p)]
    raw = max(brutos, key=lambda p: int(re.search(r'_t(\d+)\.png$', p).group(1)))
    r = subprocess.run(['python3', 'post_job.py', col, pk, jid, '--arquivo', raw, '--status', 'aguardando_aprovacao'] + a[1:],
                       cwd=HERE, capture_output=True, text=True)
    out = (r.stdout + r.stderr).strip().splitlines(); print(jid, os.path.basename(raw), '|', out[-1][:90] if out else '')
