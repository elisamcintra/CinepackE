import { useState } from 'react';
import { posterUrl } from '../lib/format.js';
import Pipoca from './bomboniere/Pipoca.jsx';

// Pôster do TMDB com plano B quando não há imagem (ou ela falha ao carregar)
export default function Poster({ path, titulo, tamanho = 'w342', className = '' }) {
  const [erro, setErro] = useState(false);
  const url = posterUrl(path, tamanho);

  if (!url || erro) {
    return (
      <div className={`flex aspect-[2/3] flex-col items-center justify-center gap-2 bg-cine-surface-2 p-3 text-center ${className}`}>
        <Pipoca tamanho={36} />
        <span className="line-clamp-3 text-xs font-bold text-cine-muted">{titulo}</span>
      </div>
    );
  }
  return (
    <img
      src={url}
      alt={`Pôster de ${titulo}`}
      loading="lazy"
      onError={() => setErro(true)}
      className={`aspect-[2/3] w-full bg-cine-surface-2 object-cover ${className}`}
    />
  );
}
