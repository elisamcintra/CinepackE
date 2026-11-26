import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { useAuth } from '../../../../shared/auth/AuthProvider.jsx';
import AttributionFooter from '../AttributionFooter.jsx';
import ChuvaDePipoca from './ChuvaDePipoca.jsx';
import Estourando from './Estourando.jsx';

const LINKS = [
  { to: '/cinematch/app/para-voce', texto: 'Recomendações' },
  { to: '/cinematch/inicio', texto: 'Novo perfil' },
];

// Layout das telas de entrada no mundo Bomboniere (Login, Escolha, Nova senha):
// toldo listrado no topo, marca pendurada como placa, chão manteiga, pipocas caindo atrás
// do conteúdo e o rodapé de atribuição numa faixa chocolate.
export default function LayoutBomboniere() {
  const { user, sair } = useAuth() || {};

  // O resto do app ainda é escuro: enquanto estas telas estão abertas, a página toda fica clara
  // (barra de rolagem, campos nativos) e a barra do navegador do celular fica cereja.
  useEffect(() => {
    const raiz = document.documentElement;
    const esquemaAntes = raiz.style.colorScheme;
    const rolagemAntes = raiz.style.scrollbarColor;
    const meta = document.querySelector('meta[name="theme-color"]');
    const corAntes = meta?.getAttribute('content');
    raiz.style.colorScheme = 'light';
    raiz.style.scrollbarColor = '#2b1b17 #ffd23f'; // barra chocolate sobre trilho manteiga
    meta?.setAttribute('content', '#d7263d');
    return () => {
      raiz.style.colorScheme = esquemaAntes;
      raiz.style.scrollbarColor = rolagemAntes;
      if (meta && corAntes) meta.setAttribute('content', corAntes);
    };
  }, []);

  return (
    <div className="bm relative flex min-h-dvh flex-col overflow-x-clip">
      <ChuvaDePipoca />

      <header className="relative z-20">
        {/* Toldo listrado da bomboniere */}
        <div
          aria-hidden="true"
          className="h-10 border-b-[5px] border-bm-chocolate sm:h-11"
          style={{
            background: 'repeating-linear-gradient(90deg, var(--color-bm-cereja) 0 32px, var(--color-bm-balde) 32px 64px)',
          }}
        />
        <div className="mx-auto flex max-w-[1280px] items-start gap-3 px-4 sm:px-6 lg:px-12">
          <Link
            to="/cinematch"
            className="-mt-[5px] rounded-b-xl bg-bm-chocolate px-4 py-2.5 font-letreiro text-xl text-bm-manteiga sm:px-5 sm:text-2xl"
          >
            CineMatch
          </Link>
          {user && (
            <>
              <nav aria-label="Principal" className="ml-auto mt-3 hidden gap-2 sm:flex">
                {LINKS.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    className={({ isActive }) =>
                      `inline-flex h-11 items-center rounded-full border-2 border-bm-chocolate px-4 text-sm font-bold transition ${
                        isActive ? 'bg-bm-chocolate text-bm-manteiga' : 'bg-bm-balde hover:bg-bm-palha'
                      }`
                    }
                  >
                    {l.texto}
                  </NavLink>
                ))}
              </nav>
              <MenuConta user={user} sair={sair} />
            </>
          )}
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-[1280px] flex-1 px-4 pb-16 pt-6 sm:px-6 lg:px-12 lg:pt-8">
        <Suspense
          fallback={
            <div className="grid min-h-[50vh] place-items-center">
              <Estourando />
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <div className="relative z-10">
        <AttributionFooter variante="bomboniere" />
      </div>
    </div>
  );
}

function MenuConta({ user, sair }) {
  const [aberto, setAberto] = useState(false);
  const caixa = useRef(null);
  const nome = user.user_metadata?.full_name || user.user_metadata?.name || user.email;
  const inicial = (nome || '?').trim()[0]?.toUpperCase();

  useEffect(() => {
    const fora = (e) => !caixa.current?.contains(e.target) && setAberto(false);
    const esc = (e) => e.key === 'Escape' && setAberto(false);
    document.addEventListener('mousedown', fora);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', fora);
      document.removeEventListener('keydown', esc);
    };
  }, []);

  return (
    <div ref={caixa} className="relative ml-auto mt-3 sm:ml-0">
      <button
        onClick={() => setAberto((a) => !a)}
        aria-expanded={aberto}
        aria-label="Menu da conta"
        className="grid h-11 w-11 place-items-center rounded-full border-2 border-bm-chocolate bg-bm-balde font-letreiro text-lg transition hover:bg-bm-palha"
      >
        {inicial}
      </button>
      {aberto && (
        <div className="bm-papel absolute right-0 z-30 mt-2 w-64 overflow-hidden shadow-[0_18px_36px_-16px_rgba(43,27,23,.6)]">
          <p className="truncate border-b-2 border-bm-palha px-4 py-3 text-sm text-bm-caramelo">{user.email}</p>
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setAberto(false)}
              className="block px-4 py-3 font-bold hover:bg-bm-palha sm:hidden"
            >
              {l.texto}
            </Link>
          ))}
          <button onClick={sair} className="block w-full px-4 py-3 text-left font-bold text-bm-vinho hover:bg-bm-rosa-claro">
            Sair
          </button>
        </div>
      )}
    </div>
  );
}
