// Ícones do mundo Bomboniere: traço arredondado de 2,5px na cor do texto (currentColor),
// para combinar com os contornos chocolate dos papéis e do balde.
function Icone({ tamanho = 18, className = '', children }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function IconeCadeado(props) {
  return (
    <Icone {...props}>
      <rect x="5" y="11" width="14" height="10" rx="2.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </Icone>
  );
}

export function IconeCheck(props) {
  return (
    <Icone {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Icone>
  );
}

export function IconeLupa(props) {
  return (
    <Icone {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L20 20" />
    </Icone>
  );
}

export function IconeMarcador(props) {
  return (
    <Icone {...props}>
      <path d="M7 3.5h10a1 1 0 0 1 1 1V20l-6-4-6 4V4.5a1 1 0 0 1 1-1z" />
    </Icone>
  );
}

export function IconeProibido(props) {
  return (
    <Icone {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6 6l12 12" />
    </Icone>
  );
}

export function IconeCoracao(props) {
  return (
    <Icone {...props}>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </Icone>
  );
}

export function IconePlay(props) {
  return (
    <Icone {...props}>
      <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
    </Icone>
  );
}

// Película de filme (trailer)
export function IconeFilme(props) {
  return (
    <Icone {...props}>
      <rect x="3.5" y="5" width="17" height="14" rx="2" />
      <path d="M7.5 5v14M16.5 5v14M3.5 9.5h4M3.5 14.5h4M16.5 9.5h4M16.5 14.5h4" />
    </Icone>
  );
}

export function IconeRecarregar(props) {
  return (
    <Icone {...props}>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" />
      <path d="M19.5 4.5v4h-4" />
    </Icone>
  );
}

export function IconeLixeira(props) {
  return (
    <Icone {...props}>
      <path d="M4.5 7h15M10 7V4.5h4V7M6.5 7l1 12.5h9l1-12.5" />
    </Icone>
  );
}

export function IconeAjustes(props) {
  return (
    <Icone {...props}>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </Icone>
  );
}

export function IconeInfo(props) {
  return (
    <Icone {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 7.8v.2" />
    </Icone>
  );
}

export function IconeFechar(props) {
  return (
    <Icone {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Icone>
  );
}

export function IconeSetaBaixo(props) {
  return (
    <Icone {...props}>
      <path d="M6 9.5l6 6 6-6" />
    </Icone>
  );
}

export function IconeAviso(props) {
  return (
    <Icone {...props}>
      <path d="M12 4l9 16H3z" />
      <path d="M12 10v4.5M12 17.3v.2" />
    </Icone>
  );
}

export function IconeLinkExterno(props) {
  return (
    <Icone {...props}>
      <path d="M14 4.5h5.5V10M19.5 4.5L11 13" />
      <path d="M17 14v4.5a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1H10" />
    </Icone>
  );
}

export function IconeSeta({ voltar = false, ...props }) {
  return (
    <Icone {...props}>
      <g transform={voltar ? 'rotate(180 12 12)' : undefined}>
        <path d="M5 12h14" />
        <path d="M13 6l6 6-6 6" />
      </g>
    </Icone>
  );
}
