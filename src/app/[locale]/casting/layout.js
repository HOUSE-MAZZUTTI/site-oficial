import { pageMetadata } from '@/lib/seo/metadata';
import { CASTING_MODELS } from '@/data/casting';

// Enquanto houver perfil em rascunho na base, a seção fica fora do Google.
const hasDrafts = CASTING_MODELS.some((m) => m.rascunho);

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const meta = pageMetadata({
    path: '/casting',
    locale,
    title: 'Casting House Mazzutti — Woman, Boy, Babies e Influencers',
    description:
      'Casting por job da House Mazzutti em São Paulo: perfis selecionados para campanhas, editoriais e conteúdo de marca.',
  });
  return hasDrafts ? { ...meta, robots: { index: false, follow: false } } : meta;
}

export default function CastingLayout({ children }) {
  return children;
}
