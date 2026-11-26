import { useEffect, useState } from 'react';
import CabecalhoPagina from '../../components/bomboniere/CabecalhoPagina.jsx';
import Estourando from '../../components/bomboniere/Estourando.jsx';
import Pipoca from '../../components/bomboniere/Pipoca.jsx';
import FilterForm from '../../components/FilterForm.jsx';
import { cmApi } from '../../lib/api.js';
import { ultimoFiltro } from '../../lib/profile.js';
import { useDashboard } from './DashboardContext.js';
import SearchResults, { aplicarMudanca } from './SearchResults.jsx';

// Aba "Pesquisar": formulário completo de filtros + texto livre com IA
export default function Pesquisar() {
  const { ouvirMudancas } = useDashboard();
  const [inicial, setInicial] = useState(undefined); // undefined = carregando o último filtro
  const [estado, setEstado] = useState({});

  // Começa com os últimos filtros usados (salvos no perfil)
  useEffect(() => {
    ultimoFiltro()
      .then((u) => setInicial(u || null))
      .catch(() => setInicial(null));
  }, []);

  useEffect(
    () =>
      ouvirMudancas((titulo, status) =>
        setEstado((e) => (e.dados ? { ...e, dados: { ...e.dados, itens: aplicarMudanca(e.dados.itens, titulo, status) } } : e))
      ),
    [ouvirMudancas]
  );

  const pesquisar = (filtros, texto) => {
    setEstado({ carregando: true, filtros, texto });
    cmApi
      .pesquisar(filtros, texto)
      .then((dados) => setEstado({ dados, filtros, texto }))
      .catch((e) => setEstado({ erro: e.message, filtros, texto }));
  };

  return (
    <section className="space-y-6">
      <CabecalhoPagina titulo="Pesquisar">
        Combine filtros ou descreva com suas palavras. Tudo já verificado na Netflix Brasil.
      </CabecalhoPagina>

      <div className="cartao p-5 sm:p-6">
        {inicial === undefined ? (
          <div className="grid h-40 place-items-center">
            <Estourando texto="Lembrando seus últimos filtros…" />
          </div>
        ) : (
          <FilterForm valorInicial={inicial?.filtros} textoInicial={inicial?.texto || ''} onPesquisar={pesquisar} carregando={estado.carregando} />
        )}
      </div>

      <div aria-live="polite">
        {!estado.carregando && !estado.dados && !estado.erro ? (
          <p className="flex items-center justify-center gap-2 py-8 text-center font-semibold">
            <Pipoca tamanho={24} /> Escolha os filtros e clique em Pesquisar.
          </p>
        ) : (
          <SearchResults estado={estado} onTentar={() => pesquisar(estado.filtros, estado.texto)} />
        )}
      </div>
    </section>
  );
}
