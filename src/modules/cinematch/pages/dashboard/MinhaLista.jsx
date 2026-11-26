import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { EmptyState, ErrorState } from '../../../../shared/ui/States.jsx';
import { RateDialog } from '../../components/ActionDialogs.jsx';
import CabecalhoPagina from '../../components/bomboniere/CabecalhoPagina.jsx';
import { IconeCheck, IconeLixeira, IconeMarcador } from '../../components/bomboniere/Icones.jsx';
import Poster from '../../components/Poster.jsx';
import RatingStars from '../../components/RatingStars.jsx';
import { cmApi } from '../../lib/api.js';
import { useDashboard } from './DashboardContext.js';

// Abas "Quero ver" e "Já vi" (com notas editáveis)
export default function MinhaLista({ status }) {
  const { marcar, abrirDetalhes, ouvirMudancas } = useDashboard();
  const [estado, setEstado] = useState({ carregando: true });
  const [filtro, setFiltro] = useState('');
  const [somenteAvaliados, setSomenteAvaliados] = useState(false);
  const [limite, setLimite] = useState(60);
  const [avaliando, setAvaliando] = useState(null);
  const jaVi = status === 'ja_vi';

  const carregar = () => {
    setEstado({ carregando: true });
    cmApi
      .listar(status)
      .then(({ itens }) => setEstado({ itens: itens.map((i) => ({ ...i.dados, tmdb_id: i.tmdb_id, tipo: i.tipo, nota: i.nota, origem: i.origem })) }))
      .catch((e) => setEstado({ erro: e.message }));
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(carregar, [status]);

  // Mantém a lista em dia quando algo é marcado no modal de detalhes
  useEffect(
    () =>
      ouvirMudancas((titulo, novoStatus, extra) =>
        setEstado((e) => {
          if (!e.itens) return e;
          const mesmo = (t) => t.tipo === titulo.tipo && t.tmdb_id === titulo.tmdb_id;
          if (novoStatus !== status) return { ...e, itens: e.itens.filter((t) => !mesmo(t)) };
          if (e.itens.some(mesmo)) return { ...e, itens: e.itens.map((t) => (mesmo(t) ? { ...t, nota: extra?.nota ?? t.nota } : t)) };
          return { ...e, itens: [{ ...titulo, nota: extra?.nota ?? null }, ...e.itens] };
        })
      ),
    [ouvirMudancas, status]
  );

  const visiveis = useMemo(() => {
    const termo = filtro.trim().toLowerCase();
    return (estado.itens || []).filter((t) => (!termo || (t.titulo || '').toLowerCase().includes(termo)) && (!somenteAvaliados || t.nota));
  }, [estado.itens, filtro, somenteAvaliados]);

  if (estado.erro) return <ErrorState mensagem={estado.erro} onTentar={carregar} />;

  return (
    <section className="space-y-6">
      <CabecalhoPagina titulo={jaVi ? 'Já vi' : 'Quero ver'}>
        {estado.itens ? `${estado.itens.length} título${estado.itens.length === 1 ? '' : 's'}` : 'Carregando…'}
        {jaVi && ' · suas notas ajudam a ajustar o seu perfil'}
      </CabecalhoPagina>

      {!!estado.itens?.length && (
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="filtro-lista" className="sr-only">
            Filtrar por nome
          </label>
          <input
            id="filtro-lista"
            className="campo w-full py-2 sm:w-64"
            placeholder="Filtrar por nome…"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          />
          {jaVi && (
            <button
              className={`chip ${somenteAvaliados ? 'chip-ativo' : ''}`}
              aria-pressed={somenteAvaliados}
              onClick={() => setSomenteAvaliados((s) => !s)}
            >
              Só avaliados
            </button>
          )}
        </div>
      )}

      {estado.carregando ? (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {Array.from({ length: 10 }, (_, i) => (
            <li key={i} className="skeleton aspect-[2/3]" />
          ))}
        </ul>
      ) : !estado.itens.length ? (
        <EmptyState
          icone={jaVi ? <IconeCheck tamanho={32} /> : <IconeMarcador tamanho={32} />}
          titulo={jaVi ? 'Nada por aqui ainda' : 'Sua lista está vazia'}
          acao={
            <Link to="/cinematch/app/para-voce" className="btn-primario">
              Ver recomendações
            </Link>
          }
        >
          {jaVi ? 'Marque "Já vi" nos cards ou importe seu histórico da Netflix.' : 'Toque em "Quero ver" nos cards para guardar títulos aqui.'}
        </EmptyState>
      ) : (
        <>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {visiveis.slice(0, limite).map((t) => (
              <li key={`${t.tipo}:${t.tmdb_id}`} className="cartao flex flex-col overflow-hidden">
                <button onClick={() => abrirDetalhes(t)} className="block border-b-[3px] border-cine-text" aria-label={`Ver detalhes de ${t.titulo}`}>
                  <Poster path={t.poster_path} titulo={t.titulo} />
                </button>
                <div className="flex flex-1 flex-col gap-2 p-3">
                  <p className="line-clamp-2 font-display text-sm leading-snug">{t.titulo}</p>
                  <p className="text-xs font-semibold text-cine-muted">
                    {t.tipo === 'tv' ? 'Série' : 'Filme'}
                    {t.ano ? ` · ${t.ano}` : ''}
                  </p>
                  {jaVi ? (
                    <RatingStars valor={t.nota || 0} tamanho="text-xl" onChange={(nota) => marcar(t, { status: 'ja_vi', nota })} />
                  ) : (
                    <div className="mt-auto flex gap-1">
                      <button className="btn-fantasma min-h-11 flex-1 px-2" onClick={() => setAvaliando(t)}>
                        <IconeCheck tamanho={16} /> Já vi
                      </button>
                      <button
                        className="btn-fantasma min-h-11 min-w-11 px-2"
                        aria-label={`Remover ${t.titulo} da lista`}
                        title="Remover da lista"
                        onClick={() => marcar(t, { status: null })}
                      >
                        <IconeLixeira tamanho={18} />
                      </button>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {visiveis.length > limite && (
            <div className="text-center">
              <button className="btn-secundario" onClick={() => setLimite(limite + 60)}>
                Mostrar mais ({visiveis.length - limite})
              </button>
            </div>
          )}
        </>
      )}

      {avaliando && (
        <RateDialog
          titulo={avaliando}
          onFechar={() => setAvaliando(null)}
          onConfirmar={(nota) => {
            marcar(avaliando, { status: 'ja_vi', nota });
            setAvaliando(null);
          }}
        />
      )}
    </section>
  );
}
