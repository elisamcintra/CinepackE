import { EmptyState, ErrorState } from '../../../../shared/ui/States.jsx';
import Estourando from '../../components/bomboniere/Estourando.jsx';
import { IconeLupa } from '../../components/bomboniere/Icones.jsx';
import { MovieGrid } from '../../components/MovieCard.jsx';
import { useDashboard } from './DashboardContext.js';

// Lista de resultados de pesquisa (usada na aba Pesquisar e no painel de filtros do "Para você")
export default function SearchResults({ estado, onTentar }) {
  const { marcar, abrirDetalhes } = useDashboard();

  if (estado.erro) return <ErrorState mensagem={estado.erro} onTentar={onTentar} />;
  if (estado.carregando) {
    return (
      <>
        <div className="mb-4">
          <Estourando texto="Buscando e conferindo cada título na Netflix Brasil…" />
        </div>
        <MovieGrid carregando quantidadeSkeleton={4} />
      </>
    );
  }
  if (!estado.dados) return null;

  const { itens, interpretacao, aviso } = estado.dados;
  return (
    <div className="space-y-4">
      {interpretacao?.explicacao && (
        <p className="flex flex-wrap items-center gap-2 rounded-xl bg-cine-surface-2 px-4 py-3 text-sm font-semibold">
          {interpretacao.por === 'ia' && (
            <span title="Interpretado por IA" className="rounded-md bg-cine-text px-1.5 py-0.5 text-xs font-extrabold tracking-wider text-bm-manteiga">
              IA
            </span>
          )}
          {interpretacao.explicacao}
        </p>
      )}
      {!itens.length ? (
        <EmptyState icone={<IconeLupa tamanho={32} />} titulo="Nenhum resultado com esses filtros">
          {aviso || 'Tente afrouxar a duração, o ano ou a nota mínima.'}
        </EmptyState>
      ) : (
        <>
          <p className="text-sm font-semibold text-cine-muted">
            {itens.length} título{itens.length > 1 ? 's' : ''} verificado{itens.length > 1 ? 's' : ''} na Netflix Brasil
            {aviso ? ` · ${aviso}` : ''}
          </p>
          <MovieGrid itens={itens} onMarcar={marcar} onDetalhes={abrirDetalhes} />
        </>
      )}
    </div>
  );
}

// Atualiza a lista de resultados quando um título é marcado
export function aplicarMudanca(itens, titulo, status) {
  const mesmo = (t) => t.tipo === titulo.tipo && t.tmdb_id === titulo.tmdb_id;
  if (status === 'ja_vi' || status === 'nao_interessa') return itens.filter((t) => !mesmo(t));
  return itens.map((t) => (mesmo(t) ? { ...t, status_usuario: status } : t));
}
