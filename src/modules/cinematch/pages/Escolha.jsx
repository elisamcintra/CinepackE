import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import BaldeMatch from '../components/bomboniere/BaldeMatch.jsx';
import { IconeSeta } from '../components/bomboniere/Icones.jsx';
import { temPerfil } from '../lib/profile.js';

// Os 3 caminhos para descobrir o gosto, como combos do cardápio.
// O recomendado vem primeiro (no celular é o primeiro que aparece; no computador ocupa a coluna maior).
const COMBOS = [
  {
    to: '/cinematch/combinado',
    numero: 1,
    titulo: 'Histórico + quiz',
    resumo: 'A recomendação mais precisa.',
    itens: ['Tudo o que você já assistiu na Netflix', '10 perguntas sobre o seu gosto'],
    precisa: 'o arquivo de histórico da Netflix (a gente mostra como baixar).',
    recomendado: true,
  },
  {
    to: '/cinematch/historico',
    numero: 2,
    titulo: 'Histórico da Netflix',
    resumo: 'Use o que você já assistiu. Leva 1 minuto.',
    itens: ['Tudo o que você já assistiu na Netflix'],
    precisa: 'o arquivo de histórico da Netflix (a gente mostra como baixar).',
  },
  {
    to: '/cinematch/quiz',
    numero: 3,
    titulo: 'Quiz de 10 perguntas',
    resumo: 'Conte do que você gosta, sem arquivo nenhum.',
    itens: ['10 perguntas sobre o seu gosto'],
    precisa: 'nada, é só responder.',
  },
];

export default function Escolha() {
  const [jaTemPerfil, setJaTemPerfil] = useState(false);
  useEffect(() => {
    temPerfil().then(setJaTemPerfil).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-xl space-y-6 lg:max-w-none lg:space-y-9">
      <section className="bm-quadro px-5 py-6 sm:px-8 sm:py-7 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:px-11 lg:py-10">
        <div>
          <h1 className="text-balance font-letreiro text-[2.25rem] leading-[1.02] sm:text-5xl lg:text-[4.25rem] lg:leading-[0.98]">
            Como você quer começar?
          </h1>
          <p className="mt-3 max-w-[42ch] text-bm-creme sm:text-lg">
            Escolha um combo. Tudo vira o mesmo perfil de gosto, e depois dá para pedir os outros pelo painel.
          </p>
        </div>
        {jaTemPerfil && (
          <Link to="/cinematch/app/para-voce" className="bm-botao-secundario mt-5 shrink-0 lg:mt-0">
            Ir para minhas recomendações
          </Link>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:grid-rows-2 lg:gap-7">
        {COMBOS.map((c, i) => (
          <Link
            key={c.to}
            to={c.to}
            style={{ animationDelay: `${i * 80}ms` }}
            className={`bm-papel group relative flex animate-[subir_.4s_ease-out_both] flex-col p-6 transition hover:-translate-y-1 hover:shadow-[0_16px_30px_-16px_rgba(43,27,23,.6)] sm:p-7 ${
              c.recomendado ? 'lg:row-span-2 lg:p-10' : ''
            }`}
          >
            {c.recomendado && (
              <span className="absolute -top-3.5 left-6 rounded-md bg-bm-cereja px-3 py-1 text-xs font-extrabold tracking-wider text-bm-balde sm:left-7 lg:left-10">
                O MAIS PEDIDO
              </span>
            )}
            <h2 className={`font-letreiro leading-tight ${c.recomendado ? 'text-3xl sm:text-4xl lg:text-[3.25rem]' : 'text-2xl sm:text-3xl'}`}>
              {c.titulo}
            </h2>
            <p className={`mt-2 font-semibold ${c.recomendado ? 'sm:text-lg' : ''}`}>{c.resumo}</p>

            <ul className="mt-4 space-y-1.5">
              {c.itens.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="font-letreiro text-bm-cereja-escuro">
                    +
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="bm-dica mt-4">
              <strong className="text-bm-chocolate">Precisa:</strong> {c.precisa}
            </p>

            {c.recomendado && <BaldeMatch valor={100} decorativo className="mx-auto mt-6 hidden w-44 lg:block" />}

            <span className="mt-auto pt-6">
              <span className={c.recomendado ? 'bm-botao w-full sm:w-auto' : 'bm-botao-secundario w-full sm:w-auto'}>
                Pedir este combo
                <IconeSeta tamanho={20} className="transition group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
