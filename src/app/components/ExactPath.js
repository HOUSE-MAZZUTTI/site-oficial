'use client';
import { usePathname } from '@/i18n/navigation';

// Renderiza os filhos só na própria rota. Um layout também envolve as subpáginas:
// sem isto, o FAQ e o Service da unidade se repetiam em todas elas.
export default function ExactPath({ path, children }) {
  const clean = (p) => p.replace(/\/+$/, '') || '/';
  return clean(usePathname()) === clean(path) ? children : null;
}
