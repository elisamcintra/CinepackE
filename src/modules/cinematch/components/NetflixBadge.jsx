import { dataCurta, linkNetflix } from '../lib/format.js';
import { IconeCheck, IconePlay } from './bomboniere/Icones.jsx';

// Selo "Na Netflix Brasil · verificado em DD/MM" + botão "Abrir na Netflix"
export function NetflixBadge({ netflix }) {
  if (!netflix?.disponivel) return null;
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-bm-menta-claro px-2.5 py-1 text-xs font-bold text-cine-ok"
      title="Disponibilidade verificada via JustWatch (dados do TMDB)"
    >
      <IconeCheck tamanho={14} /> Na Netflix Brasil · verificado em {dataCurta(netflix.verificado_em)}
    </span>
  );
}

// O único vermelho Netflix do app: leva o título para a Netflix (branco sobre #e50914 = 4,8:1)
export function BotaoNetflix({ titulo, className = '' }) {
  return (
    <a
      href={linkNetflix(titulo)}
      target="_blank"
      rel="noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border-2 border-cine-text bg-[#e50914] px-4 py-1.5 text-sm font-bold text-white transition hover:bg-[#c40812] ${className}`}
    >
      <IconePlay tamanho={14} /> Abrir na Netflix
    </a>
  );
}
