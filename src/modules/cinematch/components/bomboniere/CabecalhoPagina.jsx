// Quadro de cardápio no topo de cada página do painel: título em letreiro, uma linha de apoio
// e as ações da página à direita (embaixo, no celular).
export default function CabecalhoPagina({ titulo, children, acoes }) {
  return (
    <header className="rounded-2xl bg-cine-text px-5 py-5 text-bm-balde sm:px-7 sm:py-6 lg:flex lg:items-end lg:justify-between lg:gap-8 lg:px-8 lg:py-7">
      <div className="min-w-0">
        <h1 className="text-balance font-display text-[2rem] leading-[1.05] sm:text-4xl lg:text-5xl">{titulo}</h1>
        {children && <div className="mt-2 text-bm-creme">{children}</div>}
      </div>
      {acoes && <div className="mt-4 flex flex-wrap gap-2 lg:mt-0 lg:shrink-0">{acoes}</div>}
    </header>
  );
}
