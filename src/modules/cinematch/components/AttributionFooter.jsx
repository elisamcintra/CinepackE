// Rodapé obrigatório (aparece em todas as páginas, fazendo as vezes da página "Sobre"):
// o TMDB exige atribuição a ele e ao JustWatch (disponibilidade em streaming),
// e a política do Trakt exige a frase "CineMatch uses Trakt but is not endorsed or certified by Trakt".
const ESTILOS = {
  // Visual antigo (painel), até o redesign chegar lá
  cinema: {
    rodape: 'border-t border-cine-border/60 px-4 py-6 text-center text-xs text-cine-muted',
    link: 'underline hover:text-cine-text',
    secundario: 'mt-1 opacity-70',
  },
  // Mundo Bomboniere: faixa chocolate com texto creme (contraste acima de 4,5:1 em todas as linhas)
  bomboniere: {
    rodape: 'bg-bm-chocolate px-4 py-7 text-center text-sm text-bm-creme',
    link: 'font-bold underline decoration-2 underline-offset-2 hover:text-bm-manteiga',
    secundario: 'mt-1.5',
  },
};

export default function AttributionFooter({ variante = 'cinema' }) {
  const e = ESTILOS[variante] || ESTILOS.cinema;
  return (
    <footer className={e.rodape}>
      Dados de filmes:{' '}
      <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer" className={e.link}>
        TMDB
      </a>
      . Disponibilidade em streaming:{' '}
      <a href="https://www.justwatch.com/br" target="_blank" rel="noreferrer" className={e.link}>
        JustWatch
      </a>
      .
      <p className={e.secundario}>Este produto usa a API do TMDB, mas não é endossado nem certificado pelo TMDB.</p>
      <p className={e.secundario}>
        Séries relacionadas:{' '}
        <a href="https://trakt.tv" target="_blank" rel="noreferrer" className={e.link}>
          Trakt
        </a>
        . CineMatch uses Trakt but is not endorsed or certified by Trakt.
      </p>
    </footer>
  );
}
