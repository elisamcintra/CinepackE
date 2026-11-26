import { useState } from 'react';

// Visual de cada mundo: "cinema" (painel antigo, escuro) e "bomboniere" (redesign, claro)
const VARIANTES = {
  cinema: {
    campo: 'campo',
    botao: 'rounded-lg text-cine-muted hover:bg-cine-surface-2 hover:text-cine-text',
  },
  bomboniere: {
    campo: 'bm-campo',
    botao: 'rounded-lg font-bold text-bm-caramelo hover:bg-bm-palha hover:text-bm-chocolate',
  },
};

// Campo de senha com botão "Mostrar" (ajuda muito a digitar no celular).
// Recebe as mesmas props de um <input>; o rótulo fica com quem usa (via htmlFor + id).
export default function CampoSenha({ className = '', variante = 'cinema', ...props }) {
  const [visivel, setVisivel] = useState(false);
  const v = VARIANTES[variante] || VARIANTES.cinema;
  return (
    <div className="relative">
      <input {...props} type={visivel ? 'text' : 'password'} className={`${v.campo} pr-24 ${className}`} />
      <button
        type="button"
        onClick={() => setVisivel((x) => !x)}
        aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
        className={`absolute inset-y-1.5 right-1.5 px-3 text-sm transition ${v.botao}`}
      >
        {visivel ? 'Ocultar' : 'Mostrar'}
      </button>
    </div>
  );
}
