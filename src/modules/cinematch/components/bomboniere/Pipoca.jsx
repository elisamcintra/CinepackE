// Uma pipoca desenhada com geometria simples: bolinhas brancas com contorno chocolate.
// O contorno vem de desenhar as mesmas bolinhas um pouco maiores em chocolate por baixo,
// assim só a borda de fora aparece (sem linhas cruzando o miolo).
const BOLHAS = [
  [12, 15, 7],
  [20, 10, 7.5],
  [28, 15, 6.5],
  [18, 21, 8],
  [9, 23, 5.5],
  [28, 24, 5.5],
];

// Desenha dentro de um <svg> existente. Caixa de 36x32, centro aproximado em (18, 17).
export function FormaPipoca({ x = 0, y = 0, escala = 1, rotacao = 0, contorno = 2 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotacao}) scale(${escala}) translate(-18 -17)`}>
      {BOLHAS.map(([cx, cy, r], i) => (
        <circle key={`c${i}`} cx={cx} cy={cy} r={r + contorno} fill="var(--color-bm-chocolate)" />
      ))}
      {BOLHAS.map(([cx, cy, r], i) => (
        <circle key={`b${i}`} cx={cx} cy={cy} r={r} fill="var(--color-bm-balde)" />
      ))}
      {/* Um pingo de manteiga */}
      <circle cx={21} cy={17} r={2.6} fill="var(--color-bm-manteiga)" />
    </g>
  );
}

// Pipoca avulsa como <svg> próprio (para a chuva e o indicador de espera)
export default function Pipoca({ tamanho = 24, className = '', style }) {
  return (
    <svg width={tamanho} height={tamanho * (32 / 36)} viewBox="-3 -3 42 38" className={className} style={style} aria-hidden="true">
      <FormaPipoca x={18} y={17} />
    </svg>
  );
}
