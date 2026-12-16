#!/usr/bin/env python3
"""
Casa os PNG recém-baixados do Magnific com os jobs, por ORDEM de download.

Tentei primeiro casar por conteúdo, usando a pose que o Magnific põe no nome do
arquivo. Não serve: a mesma pose existe em branca e em preta, então todo par sai
ambíguo. E resolver a ambiguidade por horário seria reintroduzir justamente a
fragilidade que eu queria evitar.

O caminho certo é mais simples. Quem baixa navega para um ID de criação
conhecido antes de cada clique, então a ordem dos downloads é informação que o
operador JÁ TEM — não precisa ser adivinhada. Este script só a recebe.

A conferência contra o nome continua, mas como AVISO: se a pose do arquivo não
bater com a do job, ele diz, e aí vale olhar antes de processar.

  casar_downloads.py <colecao> <Pxx> <job1> <job2> ... [--minutos N]
"""
import json, os, re, sys, glob, time, unicodedata


def chave(txt):
    t = unicodedata.normalize('NFD', txt.lower())
    t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]', '', t)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    minutos = 240
    if '--minutos' in sys.argv:
        minutos = int(sys.argv[sys.argv.index('--minutos') + 1])
    if len(args) < 3:
        print(__doc__.strip().splitlines()[-1], file=sys.stderr)
        sys.exit(1)

    col, pk, ids = args[0], args[1], args[2:]
    raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    jobs = {j['id']: j for j in json.load(open(os.path.join(raiz, 'magnific', col, pk, 'jobs.json')))['jobs']}

    limite = time.time() - minutos * 60
    baixados = sorted((f for f in glob.glob(os.path.expanduser('~/Downloads/magnific_*.png'))
                       if os.path.getmtime(f) > limite), key=os.path.getmtime)

    if len(baixados) != len(ids):
        print(f'!  {len(ids)} job(s) informado(s) mas {len(baixados)} arquivo(s) na janela de '
              f'{minutos} min. Ajuste --minutos ou a lista.', file=sys.stderr)

    for jid, f in zip(ids, baixados):
        job = jobs.get(jid)
        if not job:
            print(f'#  {jid} não existe em {col}/{pk}', file=sys.stderr)
            continue
        m = re.search(r'POSE:\s*([^.]+)', job.get('prompt', ''))
        aviso = ''
        if m:
            esperado = chave(m.group(1))[:16]
            achado = re.sub(r'\d{4,}png$', '', chave(os.path.basename(f)))
            if esperado and esperado not in achado:
                aviso = '   # ATENÇÃO: a pose do arquivo não bate com a do job — confira antes'
        print(f'python3 docs/shop-confeccao/scripts/post_job.py {col} {pk} {jid} --arquivo "{f}"{aviso}')


if __name__ == '__main__':
    main()
