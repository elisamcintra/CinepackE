// "Perguntas rápidas": o app pergunta sobre os títulos que você viu e que mais pesam nas suas recomendações.
// Só toques: nenhuma resposta precisa ser digitada. Rodadas de 10, dá para parar a qualquer momento.
import { useCallback, useEffect, useState } from 'react';
import Modal from '../../../shared/ui/Modal.jsx';
import { useToast } from '../../../shared/ui/Toast.jsx';
import { cmApi } from '../lib/api.js';
import BaldeMatch from './bomboniere/BaldeMatch.jsx';
import { IconeSeta } from './bomboniere/Icones.jsx';
import Poster from './Poster.jsx';

const PERGUNTAS = {
  gostou: {
    texto: 'Você gostou?',
    opcoes: [
      { resposta: 'amei', texto: 'Amei' },
      { resposta: 'gostei', texto: 'Gostei' },
      { resposta: 'mais_ou_menos', texto: 'Mais ou menos' },
      { resposta: 'nao_gostei', emoji: '👎', texto: 'Não gostei' },
      { resposta: 'nao_lembro', texto: 'Não lembro' },
    ],
  },
  parou: {
    texto: 'Você parou no começo. Por quê?',
    opcoes: [
      { resposta: 'nao_gostei', emoji: '👎', texto: 'Não gostei' },
      { resposta: 'vou_continuar', texto: 'Ainda vou ver' },
      { resposta: 'outro_motivo', texto: 'Outro motivo' },
    ],
  },
};

export function PerguntasRapidas({ aberto, onFechar, onConcluir }) {
  const toast = useToast();
  const [estado, setEstado] = useState({ carregando: true });
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState({});
  const [enviando, setEnviando] = useState(false);

  const carregar = useCallback(() => {
    setEstado({ carregando: true });
    setIndice(0);
    setRespostas({});
    cmApi
      .perguntas()
      .then((dados) => setEstado({ dados }))
      .catch((e) => setEstado({ erro: e.message }));
  }, []);
  useEffect(() => {
    if (aberto) carregar();
  }, [aberto, carregar]);

  const lista = estado.dados?.perguntas || [];
  const atual = lista[indice];
  const terminou = !!estado.dados && indice >= lista.length;
  const respondidas = Object.keys(respostas).length;

  const responder = async (resposta) => {
    if (!atual || enviando) return;
    setEnviando(true);
    try {
      const r = await cmApi.responderPergunta({ tipo: atual.tipo, tmdb_id: atual.tmdb_id, pergunta: atual.pergunta, resposta });
      setRespostas((x) => ({ ...x, [atual.id]: resposta }));
      setIndice((i) => i + 1);
      if (r.perfil_atualizando) toast('Suas respostas estão atualizando seu perfil de gosto.');
    } catch (e) {
      toast(e.message, 'erro');
    } finally {
      setEnviando(false);
    }
  };

  const concluir = () => {
    onFechar();
    if (respondidas) onConcluir?.();
  };

  return (
    <Modal aberto={aberto} onFechar={concluir} titulo="Perguntas rápidas" largura="max-w-md">
      {estado.carregando ? (
        <p className="animate-pulse py-10 text-center text-sm text-cine-muted">Escolhendo as perguntas que mais melhoram suas recomendações… (na primeira vez pode levar até meio minuto)</p>
      ) : estado.erro ? (
        <div className="space-y-3 py-6 text-center">
          <p className="text-sm text-cine-danger">{estado.erro}</p>
          <button className="btn-secundario" onClick={carregar}>Tentar de novo</button>
        </div>
      ) : terminou || !lista.length ? (
        <div className="space-y-4 py-4 text-center">
          <BaldeMatch valor={respondidas ? 100 : 0} decorativo className="mx-auto w-16" />
          <p className="font-semibold">{respondidas ? `Pronto! ${respondidas} ${respondidas === 1 ? 'resposta' : 'respostas'}.` : 'Nenhuma pergunta pendente agora.'}</p>
          {!!respondidas && (
            <p className="text-sm text-cine-muted">
              Esses títulos influenciavam {lista.filter((p) => respostas[p.id]).reduce((a, p) => a + (p.recomendacoes_influenciadas || 0), 0)} recomendações.
              Agora o sistema sabe a sua opinião sobre eles.
            </p>
          )}
          <div className="flex flex-col gap-2">
            {!!respondidas && <button className="btn-primario" onClick={concluir}>Ver minhas novas recomendações</button>}
            {estado.dados?.pendentes > respondidas && (
              <button className="btn-secundario" onClick={carregar}>Mais 10 perguntas</button>
            )}
            {!respondidas && <button className="btn-secundario" onClick={concluir}>Fechar</button>}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs text-cine-muted">
              <span>Pergunta {indice + 1} de {lista.length}</span>
              <span>{respondidas} respondidas</span>
            </div>
            <div className="mt-1 h-1.5 rounded bg-cine-border/60">
              <div className="h-1.5 rounded bg-cine-accent transition-all" style={{ width: `${(indice / lista.length) * 100}%` }} />
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-28 shrink-0 overflow-hidden rounded-lg">
              <Poster path={atual.poster_path} titulo={atual.titulo} tamanho="w185" />
            </div>
            <div className="min-w-0 space-y-1">
              <p className="text-lg font-semibold leading-tight">{atual.titulo}</p>
              <p className="text-xs text-cine-muted">{atual.tipo === 'tv' ? 'Série' : 'Filme'} · {atual.detalhe}</p>
              {atual.recomendacoes_influenciadas > 0 && (
                <p className="text-xs text-cine-muted">Pesa em {atual.recomendacoes_influenciadas} das suas recomendações.</p>
              )}
            </div>
          </div>

          <p className="text-center text-base font-semibold">{PERGUNTAS[atual.pergunta].texto}</p>
          <div className="grid grid-cols-2 gap-2">
            {PERGUNTAS[atual.pergunta].opcoes.map((o, i, todas) => (
              <button
                key={o.resposta}
                type="button"
                disabled={enviando}
                onClick={() => responder(o.resposta)}
                className={`btn-secundario flex items-center justify-center gap-2 py-3.5 text-base ${respostas[atual.id] === o.resposta ? 'ring-2 ring-cine-accent' : ''} ${i === todas.length - 1 && todas.length % 2 ? 'col-span-2' : ''}`}
              >
                {o.texto}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-sm">
            <button type="button" className="btn-fantasma" disabled={indice === 0 || enviando} onClick={() => setIndice((i) => Math.max(0, i - 1))}>
              <IconeSeta voltar tamanho={16} /> Voltar
            </button>
            <button type="button" className="btn-fantasma" disabled={enviando} onClick={() => setIndice((i) => i + 1)}>
              Pular
            </button>
            <button type="button" className="btn-fantasma" onClick={concluir}>
              Parar por hoje
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}

// Aviso discreto em "Para você" quando há perguntas pendentes (some se a pessoa escolher "Agora não")
const CHAVE_OCULTO = 'cinematch:perguntas-oculto';
export function ConvitePerguntas({ onConcluir }) {
  const [resumo, setResumo] = useState(null);
  const [aberto, setAberto] = useState(false);
  const [oculto, setOculto] = useState(() => {
    try {
      return sessionStorage.getItem(CHAVE_OCULTO) === '1';
    } catch {
      return false;
    }
  });
  const atualizar = useCallback(() => cmApi.resumoPerguntas().then(setResumo).catch(() => setResumo(null)), []);
  useEffect(() => {
    atualizar();
  }, [atualizar]);

  const esconder = () => {
    setOculto(true);
    try {
      sessionStorage.setItem(CHAVE_OCULTO, '1');
    } catch {
      /* ignora */
    }
  };
  if (!resumo?.pendentes || oculto) return null;
  return (
    <>
      <div className="cartao flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <p className="text-sm">
          <strong>Suas recomendações melhoram com a sua opinião.</strong>{' '}
          <span className="text-cine-muted">{resumo.pendentes} títulos que você viu ainda não têm nota. Responda com um toque, ~1 minuto.</span>
        </p>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          <button className="btn-primario text-base" onClick={() => setAberto(true)}>Responder 10 perguntas</button>
          <button className="btn-fantasma min-h-11 text-sm" onClick={esconder}>Agora não</button>
        </div>
      </div>
      <PerguntasRapidas
        aberto={aberto}
        onFechar={() => {
          setAberto(false);
          atualizar();
        }}
        onConcluir={onConcluir}
      />
    </>
  );
}

// Cartão em "Meu gosto": perguntas pendentes e a taxa de aprovação das recomendações
export function MelhorarRecomendacoes() {
  const [resumo, setResumo] = useState(null);
  const [aberto, setAberto] = useState(false);
  const atualizar = useCallback(() => cmApi.resumoPerguntas().then(setResumo).catch(() => setResumo(null)), []);
  useEffect(() => {
    atualizar();
  }, [atualizar]);
  if (!resumo) return null;
  const a = resumo.aprovacao || {};
  const contadas = (a.aprovou || 0) + (a.reprovou || 0);

  return (
    <section className="cartao space-y-4 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl">Melhorar minhas recomendações</h2>
          <p className="text-sm text-cine-muted">
            {resumo.pendentes
              ? `${resumo.pendentes} títulos que você viu ainda não têm a sua opinião. Os que mais pesam nas recomendações vêm primeiro.`
              : 'Você já deu a sua opinião sobre todos os títulos que viu.'}
            {resumo.respondidas ? ` Você já respondeu ${resumo.respondidas}.` : ''}
          </p>
        </div>
        {!!resumo.pendentes && <button className="btn-primario text-sm" onClick={() => setAberto(true)}>Responder 10 perguntas</button>}
      </div>

      <div className="rounded-xl bg-cine-surface-2/60 px-4 py-3 text-sm">
        <p className="font-semibold">Taxa de aprovação das recomendações</p>
        {contadas >= (a.minimo_para_taxa || 10) ? (
          <p className="mt-1">
            <span className="text-2xl font-semibold">{Math.round(a.taxa * 100)}%</span>{' '}
            <span className="text-cine-muted">({a.aprovou} aprovadas de {contadas} que você avaliou em "Para você")</span>
          </p>
        ) : (
          <p className="mt-1 text-cine-muted">
            Reaja a pelo menos {a.minimo_para_taxa || 10} recomendações em "Para você" (Quero ver, Não me interessa ou Já vi com estrelas) para ver a taxa.
            Até agora: {contadas}.
          </p>
        )}
      </div>

      <PerguntasRapidas
        aberto={aberto}
        onFechar={() => {
          setAberto(false);
          atualizar();
        }}
      />
    </section>
  );
}
