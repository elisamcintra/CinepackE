import { useState } from 'react';
import { duracaoTexto } from '../lib/format.js';
import { NotInterestedDialog, RateDialog } from './ActionDialogs.jsx';
import BaldeMatch, { palavraMatch } from './bomboniere/BaldeMatch.jsx';
import { IconeCheck, IconeFilme, IconeMarcador, IconeProibido } from './bomboniere/Icones.jsx';
import { BotaoNetflix, NetflixBadge } from './NetflixBadge.jsx';
import Poster from './Poster.jsx';
import Ratings from './Ratings.jsx';
import ReviewsSummary from './ReviewsSummary.jsx';
import TrailerModal from './TrailerModal.jsx';

// Card completo de um filme/série no catálogo.
//   onMarcar(titulo, { status, nota, motivo })  -> Já vi / Quero ver / Não me interessa
//   onDetalhes(titulo)                           -> abre a página de detalhes
export default function MovieCard({ titulo: t, onMarcar, onDetalhes }) {
  const [dialogo, setDialogo] = useState(null); // 'nota' | 'nao' | null
  const [trailer, setTrailer] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const naLista = t.status_usuario === 'quero_ver';

  const marcar = async (payload) => {
    setDialogo(null);
    setOcupado(true);
    await onMarcar(t, payload);
    setOcupado(false);
  };

  const meta = [
    t.ano,
    t.tipo === 'tv' ? 'Série' : 'Filme',
    t.tipo === 'tv' ? (t.temporadas ? `${t.temporadas} temporada${t.temporadas > 1 ? 's' : ''}` : null) : duracaoTexto(t.duracao),
  ].filter(Boolean);

  return (
    <article className={`cartao group flex flex-col overflow-hidden transition sm:flex-row ${ocupado ? 'opacity-60' : ''}`}>
      {/* Pôster */}
      <button
        onClick={() => onDetalhes?.(t)}
        className="relative shrink-0 overflow-hidden border-b-[3px] border-cine-text bg-cine-surface-2 sm:flex sm:w-44 sm:border-b-0 sm:border-r-[3px] md:w-52"
        aria-label={`Ver detalhes de ${t.titulo}`}
      >
        {/* No computador o pôster ocupa a altura toda do card (sem sobras de papel em cima e embaixo) */}
        <Poster
          path={t.poster_path}
          titulo={t.titulo}
          className="transition duration-300 group-hover:scale-[1.03] max-sm:aspect-[16/10] max-sm:object-[center_20%] sm:aspect-auto sm:h-full sm:min-h-72 sm:w-full"
        />
      </button>

      {/* Conteúdo */}
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:p-5">
        <header>
          <div className="flex items-start justify-between gap-3">
            <button onClick={() => onDetalhes?.(t)} className="min-w-0 text-left">
              <h3 className="font-display text-xl leading-tight decoration-2 underline-offset-4 hover:underline sm:text-2xl">{t.titulo}</h3>
            </button>
            <Compatibilidade valor={t.compatibilidade} />
          </div>
          {t.titulo_original && t.titulo_original !== t.titulo && <p className="text-sm italic text-cine-muted">{t.titulo_original}</p>}
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm font-semibold text-cine-muted">
            {meta.join(' · ')}
            {t.classificacao && (
              <span className="rounded border-2 border-cine-text px-1.5 text-xs font-extrabold text-cine-text">{t.classificacao}</span>
            )}
          </p>
          {!!t.generos?.length && (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {t.generos.slice(0, 4).map((g) => (
                <li key={g.id} className="rounded-full bg-cine-surface-2 px-2.5 py-0.5 text-xs font-semibold text-cine-muted">
                  {g.nome}
                </li>
              ))}
            </ul>
          )}
        </header>

        {t.motivo && (
          <div className="rounded-xl bg-cine-surface-2 px-3.5 py-3">
            <p className="flex items-center gap-2 font-display text-sm text-cine-accent">
              Por que pra você
              {t.motivo_por === 'ia' && (
                <span title="Explicação gerada por IA" className="rounded-md bg-cine-text px-1.5 py-0.5 font-sans text-xs font-extrabold tracking-wider text-bm-manteiga">
                  IA
                </span>
              )}
            </p>
            <p className="mt-1 text-sm font-medium text-cine-text">{t.motivo}</p>
            <TemasEmComum temas={t.temas_em_comum} />
          </div>
        )}

        {t.sinopse && (
          <div>
            <p className="line-clamp-4 text-sm leading-relaxed text-cine-text/85">{t.sinopse}</p>
            {t.sinopse_original && <p className="mt-1 text-xs text-cine-muted">(sinopse original, em inglês)</p>}
          </div>
        )}

        <Ratings titulo={t} compacto />

        <ReviewsSummary tipo={t.tipo} id={t.tmdb_id} />

        <div className="flex flex-wrap items-center gap-2">
          <NetflixBadge netflix={t.netflix} />
        </div>
        <div className="flex flex-wrap gap-2">
          <BotaoNetflix titulo={t.titulo} />
          {t.trailer_key && (
            <button className="btn-secundario min-h-10 py-1.5 text-sm" onClick={() => setTrailer(true)}>
              <IconeFilme tamanho={16} /> Trailer
            </button>
          )}
        </div>

        {/* Ações */}
        <div className="mt-auto grid grid-cols-3 gap-2 border-t-2 border-cine-border pt-3">
          <button className="btn-fantasma flex-col gap-1 rounded-xl sm:flex-row" disabled={ocupado} onClick={() => setDialogo('nota')}>
            <IconeCheck /> <span>Já vi</span>
          </button>
          <button
            className={`btn-fantasma flex-col gap-1 rounded-xl sm:flex-row ${naLista ? 'bg-cine-text text-bm-manteiga hover:bg-cine-text hover:text-bm-manteiga' : ''}`}
            disabled={ocupado}
            aria-pressed={naLista}
            onClick={() => marcar({ status: naLista ? null : 'quero_ver' })}
          >
            <IconeMarcador /> <span>{naLista ? 'Na lista' : 'Quero ver'}</span>
          </button>
          <button className="btn-fantasma flex-col gap-1 rounded-xl sm:flex-row" disabled={ocupado} onClick={() => setDialogo('nao')}>
            <IconeProibido /> <span className="text-center leading-tight">Não me interessa</span>
          </button>
        </div>
      </div>

      {dialogo === 'nota' && (
        <RateDialog titulo={t} onFechar={() => setDialogo(null)} onConfirmar={(nota) => marcar({ status: 'ja_vi', nota })} />
      )}
      {dialogo === 'nao' && (
        <NotInterestedDialog titulo={t} onFechar={() => setDialogo(null)} onConfirmar={(motivo) => marcar({ status: 'nao_interessa', motivo })} />
      )}
      {trailer && <TrailerModal videoKey={t.trailer_key} titulo={t.titulo} onFechar={() => setTrailer(false)} />}
    </article>
  );
}

// Selo de compatibilidade: um balde de pipoca que enche até o match, com o número e a palavra.
// É a assinatura do mundo Bomboniere nas telas de uso.
export function Compatibilidade({ valor, grande = false }) {
  if (valor == null) return null;
  return (
    <div className="flex shrink-0 flex-col items-center" title={`${valor}% compatível com o seu perfil de gosto`}>
      <BaldeMatch valor={valor} decorativo className={grande ? 'w-14' : 'w-11'} />
      <span className={`mt-0.5 font-display leading-none ${grande ? 'text-xl' : 'text-base'}`}>{valor}%</span>
      <span className="mt-0.5 text-xs font-bold text-cine-muted">{palavraMatch(valor)}</span>
    </div>
  );
}

// Detalhes que o título tem em comum com os favoritos da pessoa
export function TemasEmComum({ temas }) {
  if (!temas?.length) return null;
  return (
    <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-cine-muted">
      Em comum com seus favoritos:
      {temas.slice(0, 3).map((t) => (
        <span key={t} className="rounded-full border-2 border-cine-accent/40 bg-cine-surface px-2 py-0.5 font-bold text-cine-accent-strong">
          {t}
        </span>
      ))}
    </p>
  );
}

// Esqueleto exibido enquanto o catálogo carrega
export function MovieCardSkeleton() {
  return (
    <div className="cartao flex flex-col overflow-hidden sm:flex-row" aria-hidden>
      <div className="skeleton aspect-[16/10] rounded-none sm:aspect-[2/3] sm:w-44 md:w-48" />
      <div className="flex-1 space-y-3 p-4">
        <div className="skeleton h-5 w-2/3" />
        <div className="skeleton h-3 w-1/3" />
        <div className="skeleton h-14 w-full" />
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-5/6" />
        <div className="skeleton h-9 w-1/2" />
      </div>
    </div>
  );
}

export function MovieGrid({ itens, carregando, onMarcar, onDetalhes, quantidadeSkeleton = 6 }) {
  return (
    // Uma coluna: ao lado do menu lateral, dois cards por linha ficariam estreitos demais para ler
    <div className="grid gap-5">
      {carregando
        ? Array.from({ length: quantidadeSkeleton }, (_, i) => <MovieCardSkeleton key={i} />)
        : itens.map((t) => <MovieCard key={`${t.tipo}:${t.tmdb_id}`} titulo={t} onMarcar={onMarcar} onDetalhes={onDetalhes} />)}
    </div>
  );
}
