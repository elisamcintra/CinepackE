import { useMemo } from 'react';
import { FormaPipoca } from './Pipoca.jsx';

// O match dito em palavras, além do número (nunca só pela cor ou pela altura do balde)
export function palavraMatch(valor) {
  if (valor >= 90) return 'combina muito';
  if (valor >= 75) return 'combina';
  if (valor >= 60) return 'pode ser';
  return 'arriscado';
}

// Geometria do balde (viewBox 220 x 260): borda em y=96, centro em x=110
const BORDA_Y = 96;
const CENTRO_X = 110;
const RAIO_X = 98; // meia largura do monte de pipoca
const ALTURA_CHEIO = 80; // altura do monte quando o match é 100%

// Listras que afinam junto com o balde (7 faixas, de cima para baixo)
const LISTRAS = Array.from({ length: 7 }, (_, i) => {
  const topo = [14 + i * 27.4, 14 + (i + 1) * 27.4];
  const base = [42 + i * 19.4, 42 + (i + 1) * 19.4];
  return { pontos: `${topo[0]},104 ${topo[1]},104 ${base[1]},254 ${base[0]},254`, cor: i % 2 ? 'var(--color-bm-balde)' : 'var(--color-bm-cereja)' };
});

// Posições das pipocas do monte, de baixo para cima, até a altura do match
function montarMonte(valor) {
  const altura = (ALTURA_CHEIO * Math.min(Math.max(valor, 0), 100)) / 100;
  const pipocas = [];
  let semente = 7;
  const acaso = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);
  for (let d = 4, linha = 0; d <= altura; d += 13, linha++) {
    const meia = RAIO_X * Math.sqrt(Math.max(0, 1 - (d / ALTURA_CHEIO) ** 2)) - 10;
    const desloc = linha % 2 ? 9 : 0;
    for (let x = CENTRO_X - meia + desloc; x <= CENTRO_X + meia; x += 18) {
      pipocas.push({ x: x + (acaso() - 0.5) * 4, y: BORDA_Y - d, rotacao: Math.round(acaso() * 360), escala: 0.62 + acaso() * 0.12 });
    }
  }
  return pipocas;
}

// Balde de pipoca que enche até o % de match. A parte que falta até 100% aparece
// como um monte-fantasma tracejado: o vazio também é desenhado.
export default function BaldeMatch({ valor, decorativo = false, className = '' }) {
  const monte = useMemo(() => montarMonte(valor), [valor]);
  const rotulo = `${valor}% de match: ${palavraMatch(valor)}`;

  return (
    <svg
      viewBox="0 0 220 260"
      className={className}
      role={decorativo ? undefined : 'img'}
      aria-label={decorativo ? undefined : rotulo}
      aria-hidden={decorativo || undefined}
    >
      {/* Monte-fantasma: o tamanho do balde cheio (100%) */}
      {valor < 100 && (
        <path
          d={`M ${CENTRO_X - RAIO_X - 2} ${BORDA_Y} A ${RAIO_X + 2} ${ALTURA_CHEIO} 0 0 1 ${CENTRO_X + RAIO_X + 2} ${BORDA_Y}`}
          fill="none"
          stroke="var(--color-bm-chocolate)"
          strokeWidth="3"
          strokeDasharray="7 7"
          strokeLinecap="round"
          opacity="0.45"
        />
      )}

      {/* Monte de pipoca até o match (enche ao aparecer) */}
      <g style={{ transformOrigin: `${CENTRO_X}px ${BORDA_Y}px`, transformBox: 'view-box', animation: 'bm-encher .9s cubic-bezier(.2,.8,.2,1) both' }}>
        {monte.map((p, i) => (
          <FormaPipoca key={i} x={p.x} y={p.y} escala={p.escala} rotacao={p.rotacao} contorno={2.4} />
        ))}
      </g>

      {/* Corpo listrado */}
      <polygon points="14,104 206,104 180,254 42,254" fill="var(--color-bm-balde)" />
      {LISTRAS.map((l, i) => (
        <polygon key={i} points={l.pontos} fill={l.cor} />
      ))}
      <polygon points="14,104 206,104 180,254 42,254" fill="none" stroke="var(--color-bm-chocolate)" strokeWidth="4" strokeLinejoin="round" />

      {/* Borda do balde */}
      <rect x="6" y="92" width="208" height="16" rx="7" fill="var(--color-bm-balde)" stroke="var(--color-bm-chocolate)" strokeWidth="4" />
    </svg>
  );
}
