import { useEffect, useMemo, useRef } from 'react';
import Pipoca from './Pipoca.jsx';

// Três camadas de profundidade: as de trás são menores, caem devagar e andam pouco com a rolagem.
const CAMADAS = [
  { tamanho: 16, queda: 9, rolagem: 0.12 },
  { tamanho: 22, queda: 16, rolagem: 0.28 },
  { tamanho: 30, queda: 26, rolagem: 0.45 },
];

function gerarPipocas(quantidade) {
  let semente = 42;
  const acaso = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: quantidade }, (_, i) => {
    const camada = CAMADAS[i % CAMADAS.length];
    return {
      ...camada,
      x0: acaso(),
      y0: acaso(),
      giro: (acaso() - 0.5) * 40, // graus por segundo
      rotacao: acaso() * 360,
      balanco: 0.4 + acaso() * 0.6,
      fase: acaso() * Math.PI * 2,
    };
  });
}

// Pipocas caindo atrás do conteúdo enquanto a pessoa rola a página.
// Um relógio só (um requestAnimationFrame) move todas; o texto da frente nunca se mexe.
// Com "reduzir movimento" ligado no sistema, elas ficam paradas onde estão.
export default function ChuvaDePipoca() {
  const quantidade = typeof window !== 'undefined' && window.innerWidth < 640 ? 9 : 16;
  const pipocas = useMemo(() => gerarPipocas(quantidade), [quantidade]);
  const refs = useRef([]);

  useEffect(() => {
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)');
    const inicio = performance.now();
    let quadro = 0;

    const desenhar = (agora) => {
      const t = reduzir.matches ? 0 : (agora - inicio) / 1000;
      const altura = window.innerHeight + 80;
      const largura = window.innerWidth;
      const rolagem = reduzir.matches ? 0 : window.scrollY;
      pipocas.forEach((p, i) => {
        const el = refs.current[i];
        if (!el) return;
        const y = ((((p.y0 * altura + t * p.queda + rolagem * p.rolagem) % altura) + altura) % altura) - 40;
        const x = p.x0 * (largura - p.tamanho) + Math.sin(t * p.balanco + p.fase) * 10;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${p.rotacao + t * p.giro}deg)`;
      });
    };

    const laco = (agora) => {
      desenhar(agora);
      quadro = requestAnimationFrame(laco);
    };
    const iniciar = () => {
      cancelAnimationFrame(quadro);
      desenhar(performance.now());
      if (!reduzir.matches && !document.hidden) quadro = requestAnimationFrame(laco);
    };

    iniciar();
    reduzir.addEventListener('change', iniciar);
    document.addEventListener('visibilitychange', iniciar);
    return () => {
      cancelAnimationFrame(quadro);
      reduzir.removeEventListener('change', iniciar);
      document.removeEventListener('visibilitychange', iniciar);
    };
  }, [pipocas]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {pipocas.map((p, i) => (
        <div key={i} ref={(el) => (refs.current[i] = el)} className="absolute left-0 top-0 will-change-transform">
          <Pipoca tamanho={p.tamanho} />
        </div>
      ))}
    </div>
  );
}
