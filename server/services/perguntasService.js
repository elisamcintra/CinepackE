// PERGUNTAS RÁPIDAS: o app pergunta à pessoa sobre os títulos que ela viu, só com toques (nada para digitar).
//
// Por quê: o sistema sabe O QUE a pessoa viu, mas quase nunca SE ela gostou ("vi 1 vez", "vi 40 episódios").
// Cada resposta troca um palpite por um fato, e a nota vale mais que o histórico em todas as partes da pontuação.
//
// Quais perguntas vêm primeiro: as dos títulos que MAIS influenciam as recomendações atuais (quanto cada título
// soma no MovieLens, para filmes, e no componente de séries, para séries), separados por tipo (as escalas são
// diferentes) e intercalados. Títulos que já têm nota nunca são perguntados de novo.
//
// Dois tipos de pergunta:
//   gostou: "Você gostou?"  Amei = 5★ · Gostei = 4★ · Mais ou menos = 3★ · Não gostei = 1★ · Não lembro (nada muda)
//   parou:  séries largadas no começo (1–2 episódios). "Por que você parou?"
//           Não gostei = 2★ (conta contra, agora com certeza) · Ainda vou ver / Outro motivo = neutra (deixa de contar contra)

import { semNome } from '../../src/modules/cinematch/lib/nomesHistorico.js';
import { HttpError } from '../lib/http.js';
import { cached, DIA } from './cache.js';
import { carregarBase } from './movielensBase.js';
import * as movielens from './movielensService.js';
import { carregarBaseSeries, prepararSeries, sinaisDeSeries } from './seriesService.js';
import { PREFIXO_MOTIVO } from './respostas.js';

export { aplicarRespostasAoHistorico, MOTIVOS_NEUTROS, PREFIXO_MOTIVO } from './respostas.js';

export const POR_RODADA = 10;
// Respostas aceitas (a rota recusa qualquer outra coisa: nada de texto livre)
export const OPCOES = {
  gostou: { amei: 5, gostei: 4, mais_ou_menos: 3, nao_gostei: 1, nao_lembro: null },
  parou: { nao_gostei: 2, vou_continuar: null, outro_motivo: null },
};

const chave = (tipo, id) => `${tipo}:${id}`;
const respondido = (t) => !!t?.nota || t?.status === 'nao_interessa' || String(t?.motivo || '').startsWith(PREFIXO_MOTIVO);

/** Linha de user_titles para uma resposta (valida a resposta: só as opções da lista). */
export function linhaDaResposta({ pergunta, resposta, tmdb_id, tipo }, existente = null, dadosHistorico = null) {
  const opcoes = OPCOES[pergunta];
  if (!opcoes || !(resposta in opcoes)) throw new HttpError(400, 'Resposta inválida.');
  if (!['movie', 'tv'].includes(tipo)) throw new HttpError(400, 'Tipo inválido.');
  if (pergunta === 'parou' && tipo !== 'tv') throw new HttpError(400, 'Essa pergunta é só para séries.');
  const id = Number(tmdb_id);
  if (!Number.isInteger(id) || id <= 0) throw new HttpError(400, 'ID inválido.');
  return {
    tmdb_id: id,
    tipo,
    status: 'ja_vi',
    nota: opcoes[resposta],
    motivo: `${PREFIXO_MOTIVO}${pergunta}:${resposta}`,
    origem: 'pergunta',
    dados: existente?.dados || dadosHistorico || {},
    atualizado_em: new Date().toISOString(),
  };
}

/**
 * Influência de cada título da pessoa nas recomendações atuais:
 *   filmes: soma de |contribuição| nos 200 filmes com maior sinal do MovieLens;
 *   séries: soma de |contribuição| (conteúdo + Trakt) nas 200 séries do catálogo com mais pontos.
 * Devolve Map("tipo:id" -> { influencia (0–1 dentro do tipo), recomendacoes }).
 */
export async function influenciaDosTitulos(db, { vistos }) {
  const soma = new Map();
  const somar = (tipo, c) => {
    const k = chave(tipo, c.tmdb_id);
    const x = soma.get(k) || { tipo, valor: 0, recomendacoes: 0 };
    x.valor += Math.abs(c.contribuicao);
    x.recomendacoes++;
    soma.set(k, x);
  };
  const calc = movielens.calcularBase(await carregarBase(db));
  if (calc) {
    const vistosFilmes = new Set([...vistos].filter((k) => k.startsWith('movie:')).map((k) => Number(k.slice(6))));
    for (const id of movielens.melhoresDaBase(calc, 200, vistosFilmes)) for (const c of movielens.sinalDoCandidato(calc, id).contribuintes || []) somar('movie', c);
  }
  const base = await carregarBaseSeries(db);
  if (base.total) {
    const prep = await prepararSeries(base).catch(() => null);
    if (prep) {
      const cand = prep.catalogo.series.filter((s) => !vistos.has(chave('tv', s.id))).map((s) => ({ tipo: 'tv', tmdb_id: s.id }));
      const { sinais } = await sinaisDeSeries(prep, cand);
      const top = [...sinais.values()].sort((a, b) => b.conteudo.pontos + b.trakt.pontos - (a.conteudo.pontos + a.trakt.pontos)).slice(0, 200);
      for (const s of top) for (const c of [...s.conteudo.contribuintes, ...s.trakt.contribuintes]) somar('tv', c);
    }
  }
  // Normaliza dentro de cada tipo (as escalas do MovieLens e das séries são diferentes)
  const total = { movie: 0, tv: 0 };
  for (const x of soma.values()) total[x.tipo] += x.valor;
  return new Map([...soma].map(([k, x]) => [k, { influencia: total[x.tipo] ? x.valor / total[x.tipo] : 0, recomendacoes: x.recomendacoes }]));
}

/**
 * Monta a fila de perguntas (pura: fácil de testar).
 * historico/titulos: dados da pessoa · influencia: Map de influenciaDosTitulos · quantidade: tamanho da rodada.
 * Em cada rodada: até 2 perguntas "parou" (séries largadas) e o resto "gostou", séries e filmes intercalados.
 */
export function montarPerguntas({ historico = [], titulos = [] }, influencia = new Map(), quantidade = POR_RODADA) {
  const porChave = new Map(titulos.map((t) => [chave(t.tipo, t.tmdb_id), t]));
  const vistos = new Map();
  for (const h of historico) {
    if (!h.tmdb_id || !h.tipo || semNome(h.titulo_original)) continue;
    const k = chave(h.tipo, h.tmdb_id);
    const atual = vistos.get(k);
    if (!atual || (h.peso || 0) > (atual.peso || 0)) vistos.set(k, h);
  }
  // Títulos marcados "Já vi" no app (fora do histórico) também podem ser perguntados
  for (const t of titulos) if (t.status === 'ja_vi' && !vistos.has(chave(t.tipo, t.tmdb_id))) vistos.set(chave(t.tipo, t.tmdb_id), { tmdb_id: t.tmdb_id, tipo: t.tipo, titulo_tmdb: t.dados?.titulo, poster_path: t.dados?.poster_path, peso: 0.4 });

  const candidatos = [...vistos.entries()]
    .filter(([k]) => !respondido(porChave.get(k)))
    .map(([k, h]) => {
      const inf = influencia.get(k) || { influencia: 0, recomendacoes: 0 };
      const parou = h.tipo === 'tv' && (h.peso || 0) < 0;
      return {
        id: k,
        pergunta: parou ? 'parou' : 'gostou',
        tipo: h.tipo,
        tmdb_id: h.tmdb_id,
        titulo: h.titulo_tmdb || h.titulo_original || porChave.get(k)?.dados?.titulo || '',
        poster_path: h.poster_path || porChave.get(k)?.dados?.poster_path || null,
        detalhe:
          h.tipo === 'tv'
            ? h.episodios_vistos ? `Você viu ${h.episodios_vistos} episódio${h.episodios_vistos > 1 ? 's' : ''}.` : 'Você marcou como "Já vi".'
            : h.vezes >= 2 ? `Você assistiu ${h.vezes} vezes.` : 'Você assistiu.',
        recomendacoes_influenciadas: inf.recomendacoes,
        influencia: inf.influencia,
        peso: h.peso || 0,
      };
    });
  // Ordem: influência (dentro do tipo); empate: o que a pessoa mais assistiu
  const ordem = (a, b) => b.influencia - a.influencia || Math.abs(b.peso) - Math.abs(a.peso);
  const parou = candidatos.filter((c) => c.pergunta === 'parou').sort(ordem);
  const series = candidatos.filter((c) => c.pergunta === 'gostou' && c.tipo === 'tv').sort(ordem);
  const filmes = candidatos.filter((c) => c.pergunta === 'gostou' && c.tipo === 'movie').sort(ordem);

  const gostou = [];
  while (series.length || filmes.length) {
    if (series.length) gostou.push(series.shift());
    if (filmes.length) gostou.push(filmes.shift());
  }
  const rodada = [];
  const vagasParou = Math.min(2, parou.length);
  while (rodada.length < quantidade && (gostou.length || parou.length)) {
    // "parou" entra nas posições 4 e 8 de cada rodada (ou quando acabam as outras)
    const posicao = rodada.length + 1;
    if (parou.length && ((posicao % 4 === 0 && rodada.filter((x) => x.pergunta === 'parou').length < vagasParou) || !gostou.length)) rodada.push(parou.shift());
    else if (gostou.length) rodada.push(gostou.shift());
    else break;
  }
  return { perguntas: rodada, pendentes: candidatos.length };
}

/**
 * Taxa de aprovação das recomendações, pelas reações feitas na aba "Para você" (origem 'para_voce'):
 *   aprovou = Quero ver, ou Já vi com 4–5★ · reprovou = Não me interessa, ou Já vi com 1–2★
 *   (Já vi sem nota ou 3★ não conta para nenhum lado)
 */
export function taxaDeAprovacao(titulos = []) {
  const reacoes = titulos.filter((t) => t.origem === 'para_voce');
  const aprovou = reacoes.filter((t) => t.status === 'quero_ver' || (t.status === 'ja_vi' && t.nota >= 4)).length;
  const reprovou = reacoes.filter((t) => t.status === 'nao_interessa' || (t.status === 'ja_vi' && t.nota && t.nota <= 2)).length;
  const contadas = aprovou + reprovou;
  return { reacoes: reacoes.length, aprovou, reprovou, taxa: contadas ? aprovou / contadas : null, minimo_para_taxa: 10 };
}

// ---------- Com o banco ----------

async function lerDados(db) {
  const [hist, titulos] = await Promise.all([
    db.from('watch_history_import').select('titulo_original, titulo_tmdb, tmdb_id, tipo, episodios_vistos, vezes, peso, poster_path, ano, generos, idioma_original').limit(5000),
    db.from('user_titles').select('tmdb_id, tipo, status, nota, motivo, origem, dados').limit(5000),
  ]);
  for (const r of [hist, titulos]) if (r.error) throw r.error;
  return { historico: (hist.data || []).filter((h) => !semNome(h.titulo_original)), titulos: titulos.data || [] };
}

export async function proximasPerguntas(db, userId, quantidade = POR_RODADA) {
  const dados = await lerDados(db);
  const vistos = new Set([...dados.historico.filter((h) => h.tmdb_id).map((h) => chave(h.tipo, h.tmdb_id)), ...dados.titulos.map((t) => chave(t.tipo, t.tmdb_id))]);
  // A influência é a parte demorada (avalia o catálogo): guardada por 1 dia; as respostas só tiram títulos da fila
  const lista = await cached(`perguntas:influencia:v1:${userId}`, DIA, async () => [...(await influenciaDosTitulos(db, { vistos }))]);
  const { perguntas, pendentes } = montarPerguntas(dados, new Map(lista), quantidade);
  return { perguntas, pendentes, respondidas: dados.titulos.filter((t) => String(t.motivo || '').startsWith(PREFIXO_MOTIVO)).length, aprovacao: taxaDeAprovacao(dados.titulos) };
}

export async function resumoPerguntas(db) {
  const dados = await lerDados(db);
  const { pendentes } = montarPerguntas(dados, new Map(), 0);
  return { pendentes, respondidas: dados.titulos.filter((t) => String(t.motivo || '').startsWith(PREFIXO_MOTIVO)).length, aprovacao: taxaDeAprovacao(dados.titulos) };
}

export async function responder(db, userId, corpo) {
  const tipo = corpo?.tipo;
  const id = Number(corpo?.tmdb_id);
  const [{ data: existente }, { data: hist }] = await Promise.all([
    db.from('user_titles').select('tmdb_id, tipo, status, nota, motivo, dados').eq('tipo', tipo).eq('tmdb_id', id).maybeSingle(),
    db.from('watch_history_import').select('titulo_tmdb, titulo_original, poster_path, ano, generos, idioma_original').eq('tipo', tipo).eq('tmdb_id', id).limit(1),
  ]);
  const h = hist?.[0];
  const dadosHistorico = h ? { titulo: h.titulo_tmdb || h.titulo_original, poster_path: h.poster_path || null, ano: h.ano || null, genre_ids: h.generos || [], idioma_original: h.idioma_original || null } : null;
  const linha = { ...linhaDaResposta({ pergunta: corpo?.pergunta, resposta: corpo?.resposta, tmdb_id: id, tipo }, existente, dadosHistorico), user_id: userId };
  const { error } = await db.from('user_titles').upsert(linha, { onConflict: 'user_id,tmdb_id,tipo' });
  if (error) throw error;
  // As bases (MovieLens e séries) são lidas na hora: as recomendações guardadas deixam de valer
  await db.from('recommendation_cache').delete().eq('user_id', userId);
  return { ok: true, nota: linha.nota, motivo: linha.motivo };
}
