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
