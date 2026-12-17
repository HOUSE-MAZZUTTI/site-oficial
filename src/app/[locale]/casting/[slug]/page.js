import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import Header from '@/app/components/Header';
import SiteFooter from '@/app/components/SiteFooter';
import { pageMetadata } from '@/lib/seo/metadata';
import { CASTING_MODELS, FICHA_FIELDS, categoryLabel, getModel } from '@/data/casting';
import CastingPhoto from '../CastingPhoto';

const condensed = { fontFamily: "'RocGroteskCondensed', 'RocGrotesk', sans-serif", fontWeight: 700 };

export function generateStaticParams() {
  return CASTING_MODELS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }) {
  const { slug, locale } = await params;
  const m = getModel(slug);
  if (!m) return {};
  const meta = pageMetadata({
    path: `/casting/${slug}`,
    locale,
    title: `${m.nome} · ${categoryLabel(m.categoria)} · Casting House Mazzutti`,
    description: `${m.nome}, perfil ${categoryLabel(m.categoria)} do casting da House Mazzutti${m.cidade ? `, ${m.cidade}` : ''}.`,
    image: m.fotos[0] ? { src: m.fotos[0], width: 1200, height: 1800, alt: m.nome } : undefined,
  });
  return m.rascunho ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export default async function CastingModelPage({ params }) {
  const { slug } = await params;
  const m = getModel(slug);
  if (!m) notFound();

  const sameCategory = CASTING_MODELS.filter((x) => x.categoria === m.categoria);
  const idx = sameCategory.findIndex((x) => x.slug === m.slug);
  const prev = sameCategory[(idx - 1 + sameCategory.length) % sameCategory.length];
  const next = sameCategory[(idx + 1) % sameCategory.length];
  const more = sameCategory.filter((x) => x.slug !== m.slug).slice(0, 4);

  // Sem fotos ainda: 5 quadros de espera para mostrar o desenho da página.
  const fotos = m.fotos.length ? m.fotos : Array(5).fill(null);
  // Em rascunho, polaroids e ficha aparecem com quadros e traços de espera.
  const polaroids = m.polaroids.length ? m.polaroids : m.rascunho ? Array(3).fill(null) : [];
  const fields = (FICHA_FIELDS[m.categoria] ?? []).filter(([k]) => m.ficha[k] || m.rascunho);
  const label = categoryLabel(m.categoria);

  return (
    <div className="bg-[#fafafa] text-black min-h-screen">
      <Header variant="light" />

      <main className="max-w-[1500px] mx-auto px-6 md:px-12 pt-28 md:pt-32 pb-24">
        {/* Trilha */}
        <nav aria-label="Trilha" className="font-label uppercase tracking-[0.2em] text-[10px] text-neutral-500 flex gap-3 mb-10">
          <Link href="/casting" className="hover:text-black">Casting</Link>
          <span>/</span>
          <Link href={{ pathname: '/casting', query: { categoria: m.categoria } }} className="hover:text-black">{label}</Link>
          <span>/</span>
          <span className="text-black">{m.nome}</span>
        </nav>

        <div className="grid lg:grid-cols-[1fr_380px] gap-10 lg:gap-16">
          {/* Fotos em pares, 2:3 */}
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-4 md:gap-6 content-start">
            {fotos.map((src, i) => (
              <CastingPhoto
                key={i}
                src={src}
                alt={`${m.nome} · casting House Mazzutti · foto ${i + 1}`}
                sizes="(max-width: 1024px) 50vw, 35vw"
                priority={i < 2}
              />
            ))}
          </div>

          {/* Ficha fixa */}
          <aside className="order-1 lg:order-2">
            <div className="lg:sticky lg:top-28">
              <span className="font-label uppercase tracking-[0.3em] text-[11px] text-neutral-500">{label}</span>
              <h1 className="uppercase leading-[0.85] mt-4 text-6xl md:text-7xl" style={condensed}>
                {m.nome}
              </h1>
              {m.cidade && (
                <p className="font-label uppercase tracking-[0.2em] text-[11px] text-neutral-600 mt-5">{m.cidade}</p>
              )}

              {fields.length > 0 && (
                <dl className="mt-10 border-t border-neutral-300">
                  {fields.map(([k, nome]) => (
                    <div key={k} className="flex justify-between gap-6 py-3 border-b border-neutral-200">
                      <dt className="font-label uppercase tracking-[0.2em] text-[10px] text-neutral-500 pt-1">{nome}</dt>
                      <dd className="font-body font-medium text-sm text-right">{m.ficha[k] || '—'}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <Link
                href={{ pathname: '/contato', query: { casting: m.slug } }}
                className="block text-center mt-10 bg-black text-white px-8 py-4 font-label uppercase tracking-[0.25em] text-[11px] hover:bg-neutral-800 transition-colors"
              >
                Incluir na seleção do meu job
              </Link>
              <p className="font-body text-xs text-neutral-500 mt-4 leading-relaxed">
                Disponibilidade, cachê e uso de imagem são confirmados por job, depois do briefing.
              </p>

              {sameCategory.length > 1 && (
              <div className="flex justify-between mt-10 font-label uppercase tracking-[0.2em] text-[10px]">
                <Link href={`/casting/${prev.slug}`} className="text-neutral-500 hover:text-black">← Anterior</Link>
                <Link href={`/casting/${next.slug}`} className="text-neutral-500 hover:text-black">Próximo →</Link>
              </div>
              )}
            </div>
          </aside>
        </div>

        {/* Polaroids */}
        {polaroids.length > 0 && (
        <section className="mt-24 border-t border-neutral-300 pt-10">
          <span className="font-label uppercase tracking-[0.3em] text-[11px] text-neutral-500">01 — Fotos principais</span>
          <div className="grid grid-cols-3 gap-4 md:gap-6 mt-8 max-w-4xl">
            {polaroids.map((src, i) => (
              <CastingPhoto key={i} src={src} alt={`${m.nome} · ${['frente', 'perfil', 'corpo inteiro'][i] ?? 'foto principal'}`} sizes="33vw" label={['Frente', 'Perfil', 'Corpo inteiro'][i] ?? 'Polaroid'} />
            ))}
          </div>
        </section>
        )}

        {/* Mais na categoria */}
        {more.length > 0 && (
          <section className="mt-24 border-t border-neutral-300 pt-10">
            <div className="flex items-baseline justify-between">
              <span className="font-label uppercase tracking-[0.3em] text-[11px] text-neutral-500">02 — Mais em {label}</span>
              <Link href={{ pathname: '/casting', query: { categoria: m.categoria } }} className="font-label uppercase tracking-[0.2em] text-[10px] text-neutral-500 hover:text-black">
                Ver todos
              </Link>
            </div>
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-8">
              {more.map((x) => (
                <li key={x.slug}>
                  <Link href={`/casting/${x.slug}`} className="group block">
                    <CastingPhoto src={x.capa ?? x.fotos[0]} alt={x.nome} sizes="25vw" />
                    <span className="uppercase text-lg mt-3 block leading-none" style={condensed}>{x.nome}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
