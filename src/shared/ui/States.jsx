// Estados genéricos de tela: vazio e erro (com "Tentar de novo").
// `icone` é um elemento (ex.: um ícone SVG do módulo), nunca um emoji.

export function EmptyState({ icone = null, titulo, children, acao }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border-[3px] border-dashed border-cine-text/45 bg-cine-surface px-6 py-10 text-center">
      {icone && <div className="mb-3 flex justify-center text-cine-accent">{icone}</div>}
      <h3 className="font-display text-2xl leading-tight text-balance">{titulo}</h3>
      {children && <p className="mt-2 text-cine-muted">{children}</p>}
      {acao && <div className="mt-6">{acao}</div>}
    </div>
  );
}

export function ErrorState({ mensagem, onTentar }) {
  return (
    <div role="alert" className="mx-auto max-w-md rounded-2xl border-[3px] border-cine-danger/40 bg-bm-rosa-claro px-6 py-8 text-center">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto text-cine-danger" aria-hidden="true">
        <path d="M12 4l9 16H3z" />
        <path d="M12 10v4.5M12 17.3v.2" />
      </svg>
      <p className="mt-3 font-semibold text-cine-danger">{mensagem || 'Algo deu errado.'}</p>
      {onTentar && (
        <button onClick={onTentar} className="btn-secundario mt-5">
          Tentar de novo
        </button>
      )}
    </div>
  );
}
