import { useCallback, useMemo, useRef, useState } from 'react';
import { NavLink, Navigate, useParams } from 'react-router';
import TitleDetailsModal from '../../components/TitleDetailsModal.jsx';
import { IconeCheck, IconeCoracao, IconeLupa, IconeMarcador } from '../../components/bomboniere/Icones.jsx';
import Pipoca from '../../components/bomboniere/Pipoca.jsx';
import { useMarcarTitulo } from '../../lib/useMarcarTitulo.js';
import { DashboardContext } from './DashboardContext.js';
import MeuGosto from './MeuGosto.jsx';
import MinhaLista from './MinhaLista.jsx';
import ParaVoce from './ParaVoce.jsx';
import Pesquisar from './Pesquisar.jsx';

const ABAS = [
  { id: 'para-voce', icone: <Pipoca tamanho={20} />, nome: 'Para você', Componente: ParaVoce },
  { id: 'pesquisar', icone: <IconeLupa />, nome: 'Pesquisar', Componente: Pesquisar },
  { id: 'quero-ver', icone: <IconeMarcador />, nome: 'Quero ver', Componente: () => <MinhaLista status="quero_ver" /> },
  { id: 'ja-vi', icone: <IconeCheck />, nome: 'Já vi', Componente: () => <MinhaLista status="ja_vi" /> },
  { id: 'meu-gosto', icone: <IconeCoracao />, nome: 'Meu gosto', Componente: MeuGosto },
];

export default function Dashboard() {
  const { aba = 'para-voce' } = useParams();
  const [detalhe, setDetalhe] = useState(null);
  const ouvintes = useRef(new Set());

  // Quando um título muda de status (em qualquer lugar), todas as abas abertas ficam sabendo
  const avisar = useCallback((titulo, status, extra) => {
    ouvintes.current.forEach((fn) => fn(titulo, status, extra));
  }, []);
  const marcar = useMarcarTitulo(avisar);

  const contexto = useMemo(
    () => ({
      abrirDetalhes: setDetalhe,
      marcar,
      ouvirMudancas: (fn) => {
        ouvintes.current.add(fn);
        return () => ouvintes.current.delete(fn);
      },
    }),
    [marcar]
  );

  const atual = ABAS.find((a) => a.id === aba);
  if (!atual) return <Navigate to="/cinematch/app/para-voce" replace />;
  const { Componente } = atual;

  return (
    <DashboardContext.Provider value={contexto}>
      <div className="md:grid md:grid-cols-[210px_1fr] md:gap-8 lg:gap-10">
        {/* Menu: coluna lateral no computador, faixa rolável presa no topo no celular */}
        <nav
          aria-label="Seções"
          className="sem-scrollbar sticky top-0 z-20 -mx-4 mb-6 flex gap-2 overflow-x-auto border-b-[3px] border-cine-text bg-cine-bg/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 md:top-6 md:mx-0 md:mb-0 md:flex-col md:self-start md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none"
        >
          {ABAS.map((a) => (
            <NavLink
              key={a.id}
              to={`/cinematch/app/${a.id}`}
              className={({ isActive }) =>
                `flex h-11 shrink-0 items-center gap-2 rounded-full border-2 border-cine-text px-4 text-sm font-bold transition ${
                  isActive ? 'bg-cine-text text-bm-manteiga' : 'bg-cine-surface text-cine-text hover:bg-cine-surface-2'
                }`
              }
            >
              <span aria-hidden="true" className="grid place-items-center">
                {a.icone}
              </span>
              {a.nome}
            </NavLink>
          ))}
        </nav>

        <div className="min-w-0">
          <Componente key={aba} />
        </div>
      </div>

      {detalhe && <TitleDetailsModal resumo={detalhe} onFechar={() => setDetalhe(null)} onMarcar={marcar} />}
    </DashboardContext.Provider>
  );
}
