'use client';

import { useSearchParams } from 'next/navigation';
import { Link, useRouter, usePathname } from '@/i18n/navigation';
import { CASTING_CATEGORIES, CASTING_MODELS, categoryLabel } from '@/data/casting';
import CastingPhoto from './CastingPhoto';

const condensed = { fontFamily: "'RocGroteskCondensed', 'RocGrotesk', sans-serif", fontWeight: 700 };

export default function CastingGallery() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const param = searchParams.get('categoria');
  const active = CASTING_CATEGORIES.some((c) => c.key === param) ? param : 'todos';

  const filters = [
    { key: 'todos', label: 'Todos', count: CASTING_MODELS.length },
    ...CASTING_CATEGORIES.map((c) => ({
      ...c,
      count: CASTING_MODELS.filter((m) => m.categoria === c.key).length,
    })),
  ];

  const models = active === 'todos' ? CASTING_MODELS : CASTING_MODELS.filter((m) => m.categoria === active);

  const select = (key) => {
    const query = key === 'todos' ? {} : { categoria: key };
    router.replace({ pathname, query }, { scroll: false });
  };

  return (
    <>
      {/* ABERTURA */}
      <section className="bg-black text-white px-6 md:px-12 pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-7xl mx-auto">
          <span className="font-label uppercase tracking-[0.3em] text-[11px] text-neutral-400 block">
            Produtora · Casting por job
          </span>
          <h1 className="uppercase leading-[0.85] mt-6 text-[22vw] md:text-[180px]" style={condensed}>
            Casting.
          </h1>
          <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <p className="font-body text-base md:text-lg text-neutral-300 max-w-xl leading-relaxed">
              Rostos escolhidos para a imagem da sua marca. A House seleciona o elenco de cada job, dirige o set e entrega a campanha pronta.
            </p>
            <span className="font-label uppercase tracking-[0.25em] text-[11px] text-neutral-500">
              {CASTING_MODELS.length} perfis · São Paulo
            </span>
          </div>
        </div>
      </section>

      {/* FILTROS */}
      <nav
        aria-label="Categorias do casting"
        className="sticky top-[72px] z-20 bg-[#fafafa]/95 backdrop-blur border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex gap-8 md:gap-12 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {filters.map((f) => {
            const isActive = active === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => select(f.key)}
                aria-pressed={isActive}
                className={`py-5 font-label uppercase tracking-[0.2em] text-xs whitespace-nowrap border-b-2 transition-colors ${
                  isActive ? 'text-black border-black' : 'text-neutral-400 border-transparent hover:text-black'
                }`}
              >
                {f.label}
                <span className="ml-2 text-[10px] text-neutral-400">{String(f.count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* GALERIA */}
      <main className="bg-[#fafafa] px-6 md:px-12 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          {models.length === 0 ? (
            <p className="font-body text-neutral-500 text-center py-32">Nenhum perfil nesta categoria por enquanto.</p>
          ) : (
            <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12 md:gap-x-6">
              {models.map((m, i) => (
                <li key={m.slug}>
                  <Link href={`/casting/${m.slug}`} className="group block">
                    <CastingPhoto
                      src={m.capa ?? m.fotos[0]}
                      alt={`${m.nome} · casting House Mazzutti`}
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      priority={i < 4}
                    />
                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <span className="uppercase text-xl md:text-2xl leading-none" style={condensed}>
                        {m.nome}
                      </span>
                      <span className="font-label uppercase tracking-[0.2em] text-[10px] text-neutral-500 whitespace-nowrap">
                        {categoryLabel(m.categoria)}
                      </span>
                    </div>
                    <span className="font-body text-sm text-neutral-600 mt-1 block">
                      {[m.ficha.altura ?? m.ficha.idade ?? m.ficha.nicho, m.cidade].filter(Boolean).join(' · ')}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>

      {/* CHAMADA */}
      <section className="bg-black text-white px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-end">
          <div>
            <span className="font-label uppercase tracking-[0.3em] text-[11px] text-neutral-400 block">Para marcas e agências</span>
            <h2 className="uppercase leading-[0.9] mt-5 text-5xl md:text-7xl" style={condensed}>
              Monte o elenco do seu job.
            </h2>
          </div>
          <div className="md:text-right">
            <p className="font-body text-neutral-300 leading-relaxed md:ml-auto max-w-md">
              Conte a campanha, a data e o perfil que você procura. A House devolve uma seleção pensada para a sua marca.
            </p>
            <Link
              href="/contato"
              className="inline-block mt-8 border border-white px-10 py-4 font-label uppercase tracking-[0.25em] text-[11px] hover:bg-white hover:text-black transition-colors"
            >
              Pedir uma seleção
            </Link>
            <p className="font-label uppercase tracking-[0.2em] text-[10px] text-neutral-500 mt-8">
              A House faz casting por job e não agencia talentos.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
