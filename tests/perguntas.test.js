// Perguntas rápidas. Estes testes FALHAM se:
//   - alguma pergunta pedir texto (a tela só pode ter botões) ou a rota aceitar resposta livre;
//   - um título que já tem nota (ou já foi respondido) for perguntado de novo;
//   - uma resposta não mudar o peso do título nas recomendações;
//   - a ordem não seguir a influência (dentro de cada tipo, intercalando séries e filmes).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

process.env.TMDB_READ_TOKEN = 'teste';
process.env.AI_PROVIDER = 'none';
process.env.SUPABASE_URL = '';

const { montarPerguntas, linhaDaResposta, taxaDeAprovacao, OPCOES } = await import('../server/services/perguntasService.js');
const { montarBaseSeries } = await import('../server/services/seriesService.js');
const { aplicarRespostasAoHistorico } = await import('../server/services/respostas.js');

const historico = [
  { titulo_original: 'Série A', titulo_tmdb: 'Série A', tmdb_id: 1, tipo: 'tv', episodios_vistos: 40, peso: 1 },
  { titulo_original: 'Série B', titulo_tmdb: 'Série B', tmdb_id: 2, tipo: 'tv', episodios_vistos: 12, peso: 1 },
  { titulo_original: 'Série largada', titulo_tmdb: 'Série largada', tmdb_id: 3, tipo: 'tv', episodios_vistos: 1, peso: -0.3 },
  { titulo_original: 'Série largada 2', titulo_tmdb: 'Série largada 2', tmdb_id: 4, tipo: 'tv', episodios_vistos: 2, peso: -0.3 },
  { titulo_original: 'Filme X', titulo_tmdb: 'Filme X', tmdb_id: 10, tipo: 'movie', vezes: 1, peso: 0.5 },
  { titulo_original: 'Filme Y', titulo_tmdb: 'Filme Y', tmdb_id: 11, tipo: 'movie', vezes: 2, peso: 1 },
  { titulo_original: 'Filme com nota', titulo_tmdb: 'Filme com nota', tmdb_id: 12, tipo: 'movie', vezes: 1, peso: 0.5 },
  { titulo_original: ' : Episódio 3', titulo_tmdb: 'Sem nome', tmdb_id: 13, tipo: 'tv', episodios_vistos: 5, peso: 0.7 },
];
const titulos = [
  { tmdb_id: 12, tipo: 'movie', status: 'ja_vi', nota: 4, origem: 'app' },
  { tmdb_id: 2, tipo: 'tv', status: 'ja_vi', nota: null, motivo: 'pergunta:gostou:nao_lembro', origem: 'pergunta' },
];
// Influência inventada: a Série A pesa mais que a B; o Filme X mais que o Y
const influencia = new Map([
  ['tv:1', { influencia: 0.5, recomendacoes: 40 }],
  ['tv:2', { influencia: 0.9, recomendacoes: 60 }],
  ['tv:3', { influencia: 0.1, recomendacoes: 5 }],
  ['movie:10', { influencia: 0.6, recomendacoes: 30 }],
  ['movie:11', { influencia: 0.2, recomendacoes: 10 }],
]);

test('nunca pergunta de novo: título com nota, já respondido (até "Não lembro") ou linha sem nome ficam de fora', () => {
  const { perguntas, pendentes } = montarPerguntas({ historico, titulos }, influencia, 10);
  const ids = perguntas.map((p) => p.id);
  assert.ok(!ids.includes('movie:12'), 'tem nota');
  assert.ok(!ids.includes('tv:2'), 'já respondeu "Não lembro"');
  assert.ok(!ids.includes('tv:13'), 'linha sem nome');
  assert.equal(pendentes, 5);
  assert.deepEqual(new Set(ids), new Set(['tv:1', 'tv:3', 'tv:4', 'movie:10', 'movie:11']));
});

test('ordem: maior influência primeiro, séries e filmes intercalados; séries largadas recebem "Por que parou?"', () => {
  const { perguntas } = montarPerguntas({ historico, titulos }, influencia, 10);
  const gostou = perguntas.filter((p) => p.pergunta === 'gostou');
  assert.deepEqual(gostou.map((p) => p.id), ['tv:1', 'movie:10', 'movie:11']);
  const parou = perguntas.filter((p) => p.pergunta === 'parou');
  assert.deepEqual(parou.map((p) => p.id), ['tv:3', 'tv:4'], 'as duas séries largadas, a de maior influência primeiro');
  assert.ok(parou.every((p) => p.tipo === 'tv'));
  assert.equal(perguntas[0].detalhe, 'Você viu 40 episódios.');
  assert.equal(perguntas.find((p) => p.id === 'movie:11').detalhe, 'Você assistiu 2 vezes.');
});

test('rodada: no máximo 10 perguntas e no máximo 2 "parou"', () => {
  const muitos = Array.from({ length: 30 }, (_, i) => ({ titulo_original: `S${i}`, tmdb_id: 100 + i, tipo: 'tv', episodios_vistos: i % 3 ? 10 : 1, peso: i % 3 ? 1 : -0.3 }));
  const { perguntas, pendentes } = montarPerguntas({ historico: muitos, titulos: [] }, new Map(), 10);
  assert.equal(perguntas.length, 10);
  assert.equal(perguntas.filter((p) => p.pergunta === 'parou').length, 2);
  assert.equal(pendentes, 30);
});

test('só opções fixas: qualquer resposta livre (texto) é recusada', () => {
  assert.throws(() => linhaDaResposta({ pergunta: 'gostou', resposta: 'achei mais ou menos chato', tmdb_id: 1, tipo: 'tv' }), /Resposta inválida/);
  assert.throws(() => linhaDaResposta({ pergunta: 'texto_livre', resposta: 'amei', tmdb_id: 1, tipo: 'tv' }), /Resposta inválida/);
  assert.throws(() => linhaDaResposta({ pergunta: 'parou', resposta: 'nao_gostei', tmdb_id: 10, tipo: 'movie' }), /só para séries/);
  assert.deepEqual(Object.keys(OPCOES.gostou), ['amei', 'gostei', 'mais_ou_menos', 'nao_gostei', 'nao_lembro']);
  const l = linhaDaResposta({ pergunta: 'gostou', resposta: 'amei', tmdb_id: '1', tipo: 'tv' }, null, { titulo: 'Série A' });
  assert.deepEqual([l.status, l.nota, l.motivo, l.origem, l.dados.titulo], ['ja_vi', 5, 'pergunta:gostou:amei', 'pergunta', 'Série A']);
});

test('a resposta muda o peso: Amei = +1, Não gostei = −1, largada "Não gostei" = −0,5, "Ainda vou ver" = neutra, "Não lembro" = igual', () => {
  const resp = (pergunta, resposta, tmdb_id) => linhaDaResposta({ pergunta, resposta, tmdb_id, tipo: 'tv' });
  const respondidas = [resp('gostou', 'amei', 1), resp('gostou', 'nao_lembro', 2), resp('parou', 'nao_gostei', 3), resp('parou', 'vou_continuar', 4)];
  const antes = Object.fromEntries(montarBaseSeries({ historico, titulos: [] }).itens.map((x) => [x.tmdb_id, x.w]));
  const depois = Object.fromEntries(montarBaseSeries({ historico, titulos: respondidas }).itens.map((x) => [x.tmdb_id, x.w]));
  assert.deepEqual([antes[1], depois[1]], [1, 1], 'já era peso máximo: "Amei" confirma (vira nota 5)');
  assert.deepEqual([antes[2], depois[2]], [1, 1], '"Não lembro" não muda nada');
  assert.deepEqual([antes[3], depois[3]], [-0.3, -0.5], 'largou e confirmou que não gostou: conta mais contra');
  assert.deepEqual([antes[4], depois[4]], [-0.3, 0], '"Ainda vou ver": deixa de contar contra');
  const naoGostei = Object.fromEntries(montarBaseSeries({ historico, titulos: [resp('gostou', 'nao_gostei', 1)] }).itens.map((x) => [x.tmdb_id, x.w]));
  assert.equal(naoGostei[1], -1, 'viu 40 episódios, mas disse que não gostou: a resposta vence o histórico');
  // O perfil (assinatura, gêneros) também usa o histórico com as respostas neutras aplicadas
  const h = aplicarRespostasAoHistorico(historico, respondidas);
  assert.equal(h.find((x) => x.tmdb_id === 4).peso, 0);
  assert.equal(h.find((x) => x.tmdb_id === 3).peso, -0.3, 'a nota 2 de "Não gostei" age pela nota, o histórico fica como está');
});

test('taxa de aprovação: só reações em "Para você"; Já vi sem nota ou 3★ não conta', () => {
  const t = taxaDeAprovacao([
    { origem: 'para_voce', status: 'quero_ver' },
    { origem: 'para_voce', status: 'ja_vi', nota: 5 },
    { origem: 'para_voce', status: 'nao_interessa' },
    { origem: 'para_voce', status: 'ja_vi', nota: 3 },
    { origem: 'para_voce', status: 'ja_vi', nota: null },
    { origem: 'historico', status: 'ja_vi', nota: 1 },
  ]);
  assert.deepEqual([t.reacoes, t.aprovou, t.reprovou], [5, 2, 1]);
  assert.equal(t.taxa, 2 / 3);
});

test('a tela não tem nenhum campo para digitar (só botões)', () => {
  const tela = readFileSync(new URL('../src/modules/cinematch/components/PerguntasRapidas.jsx', import.meta.url), 'utf8');
  for (const proibido of ['<input', '<textarea', 'contentEditable', 'prompt(', '<select']) assert.ok(!tela.includes(proibido), `encontrei ${proibido}`);
  // Toda opção que a tela mostra existe na lista fixa do servidor
  for (const m of tela.matchAll(/resposta: '([a-z_]+)'/g)) assert.ok(Object.values(OPCOES).some((o) => m[1] in o), m[1]);
});
