import { palavraMatch } from './BaldeMatch.jsx';
import { IconeCheck } from './Icones.jsx';

// Senha de pedido de exemplo: mostra como uma recomendação chega (match + motivo).
// É ilustrativa e vem sempre marcada como EXEMPLO. O número do pedido fica no canhoto picotado, no pé.
export default function SenhaExemplo({ numero = 7, titulo = 'Dark', match = 92, motivo = 'Stranger Things', className = '' }) {
  return (
    <div className={`bm-papel relative rotate-[3deg] ${className}`}>
      <span className="absolute -top-3.5 right-4 rounded-md bg-bm-chocolate px-2.5 py-1 text-xs font-extrabold tracking-wider text-bm-manteiga">
        EXEMPLO
      </span>
      <div className="px-4 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-6">
        <p className="font-letreiro text-3xl leading-none sm:text-4xl lg:text-5xl">{titulo}</p>
        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="rounded-full border-2 border-bm-chocolate bg-bm-manteiga px-3 py-0.5 font-letreiro text-lg sm:text-xl">{match}%</span>
          <span className="font-extrabold sm:text-lg">{palavraMatch(match)}</span>
        </p>
        <p className="mt-3 text-sm text-bm-caramelo sm:text-base">
          Porque você amou <strong className="text-bm-chocolate">{motivo}</strong>.
        </p>
        <p className="mt-1 flex items-center gap-1 text-sm font-bold text-bm-menta">
          <IconeCheck tamanho={16} /> Na Netflix Brasil
        </p>
      </div>
      {/* Canhoto picotado com o número do pedido */}
      <p className="border-t-[3px] border-dashed border-bm-chocolate/40 px-4 py-2.5 font-letreiro text-sm text-bm-cereja-escuro sm:px-6">
        Senha Nº {String(numero).padStart(2, '0')}
      </p>
    </div>
  );
}
