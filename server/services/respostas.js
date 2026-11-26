// Efeito das respostas das "Perguntas rápidas" sobre o histórico (usado pelo perfil e pela base de séries).
// As respostas com nota já valem sozinhas (a nota vence o histórico em toda a pontuação). Aqui ficam as que
// NÃO têm nota: "Ainda vou ver" e "Outro motivo" sobre uma série largada no começo. Elas fazem a série deixar de
// contar contra (peso 0), porque largar não foi por não gostar.

export const PREFIXO_MOTIVO = 'pergunta:';
export const MOTIVOS_NEUTROS = new Set(['pergunta:parou:vou_continuar', 'pergunta:parou:outro_motivo']);

const chave = (tipo, id) => `${tipo}:${id}`;

export function aplicarRespostasAoHistorico(historico = [], titulos = []) {
  const neutras = new Set(titulos.filter((t) => MOTIVOS_NEUTROS.has(t.motivo) && !t.nota).map((t) => chave(t.tipo, t.tmdb_id)));
  if (!neutras.size) return historico;
  return historico.map((h) => (neutras.has(chave(h.tipo, h.tmdb_id)) && (h.peso || 0) < 0 ? { ...h, peso: 0 } : h));
}
