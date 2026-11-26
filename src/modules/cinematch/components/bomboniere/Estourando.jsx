import Pipoca from './Pipoca.jsx';

// Espera com nome, no lugar do spinner: o milho estourando.
export default function Estourando({ texto = 'Estourando a pipoca…' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 text-bm-chocolate">
      <div className="flex gap-2" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <Pipoca
            key={i}
            tamanho={30}
            style={{ animation: `bm-estourar .9s ${i * 0.18}s cubic-bezier(.3,1.6,.5,1) infinite alternate` }}
          />
        ))}
      </div>
      <p className="font-bold">{texto}</p>
    </div>
  );
}
