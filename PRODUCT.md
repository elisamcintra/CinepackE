# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Amigos e família da dona do projeto, cada um com a própria conta (login pelo Supabase, com Google opcional). São assinantes da Netflix Brasil que querem saber o que assistir hoje sem rolar o catálogo. Chegam com o histórico exportado da Netflix (CSV), com um quiz de 10 perguntas ou com os dois.

O CineMatch é o primeiro módulo de um hub pessoal (`src/modules/`); outros módulos podem entrar depois e compartilham layout, login e componentes de `src/shared/`.

## Product Purpose

Recomendar filmes e séries que estão disponíveis na Netflix Brasil naquele momento, a partir do gosto real de cada pessoa. Sucesso é a pessoa reagir bem ao que foi sugerido: a taxa de aprovação (Quero ver / Já vi com 4–5★ contra Não me interessa / 1–2★) e as métricas offline (HitRate@10, NDCG@10, AUC) são as medidas que o projeto usa.

## Positioning

Precisão medida. As recomendações vêm de um sistema híbrido (assinatura de gosto por conteúdo do TMDB, filtragem colaborativa minerada do MovieLens 32M, componente de séries com TMDB + Trakt, nota bayesiana, variedade MMR e curadoria opcional por IA), e cada mudança no algoritmo só entra se passar num protocolo de avaliação fixado antes da implementação (`docs/avaliacao/PROTOCOLO.md`). Melhorias que não cumprem os critérios são revertidas e relatadas.

A base disso é a confiança: nada aparece sem ser verificado na Netflix BR, a IA nunca inventa título (tudo é conferido no TMDB por nome e ano) e cada recomendação tem rastreamento da nota.

## Operating Context

- Fluxo principal: entrar → escolher como montar o perfil (histórico, quiz ou os dois) → revisar o histórico importado (homônimos ficam pendentes até a pessoa decidir) → painel.
- Abas do painel: Para você, Pesquisar, Quero ver, Já vi, Meu gosto.
- Filtros de momento: duração (até 1h30, até 2h, maratona) e humor (leve, intenso, para pensar, para rir, para chorar).
- Reações em cada card: Já vi (com estrelas), Quero ver, Não me interessa (com motivo). Perguntas rápidas por toques refinam o perfil.
- Busca em texto livre ("comédia leve para ver com minha mãe") vira filtros.
- Página de diagnóstico em `/cinematch/configuracao` mostra quais chaves estão configuradas.

## Capabilities and Constraints

- Só títulos disponíveis na Netflix Brasil (provedores TMDB 8 e 1796), verificados um a um, com validade de 24h. Os dados vêm do JustWatch via TMDB e podem atrasar um ou dois dias.
- Leitura do histórico sem adivinhação: só liga um título quando o nome é idêntico; homônimos vão para revisão; o que fica pendente não entra no perfil.
- A IA (Gemini, Groq como reserva) roda só no servidor, responde em JSON validado e é opcional: sem ela, tudo funciona por regras e frases-modelo.
- Cada recomendação pode mostrar o "Rastreamento da nota" (quanto cada componente somou e de onde veio o sinal).
- As 20 finais têm pelo menos 30% de filmes e 30% de séries quando há dos dois (menos no humor "maratona").
- Idioma: só português do Brasil, sem planos de outro idioma.
- Stack existente: React 19 + React Router + Vite + Tailwind 4 no front; Node/Express no `server/`; Supabase para login e banco.
- Rodapé obrigatório em todas as páginas: atribuição ao TMDB e JustWatch, aviso de não endosso do TMDB e a frase do Trakt "CineMatch uses Trakt but is not endorsed or certified by Trakt".
- Em aberto: se e onde o app será publicado online.

## Brand Commitments

- Nome: CineMatch.
- Textos explicam o porquê de cada sugestão em linguagem simples ("Parecido com Dark, que você amou").

## Evidence on Hand

- Relatório de mineração do MovieLens 32M: `docs/mineracao/relatorio.md` e experimentos em `docs/mineracao/experimentos.md`.
- Protocolo e resultados de avaliação: `docs/avaliacao/PROTOCOLO.md` e `docs/avaliacao/RESULTADOS.md` (ex.: NDCG@10 offline 0,2964 → 0,3721; HitRate@10 75,1% → 80,3%). Os resultados com dados reais da usuária registram limites honestos (positivos quase todos séries).
- Não existem depoimentos, números de usuários ou imprensa. Não inventar.

## Product Principles

1. Toda melhoria precisa de prova: nenhuma mudança na recomendação é considerada pronta sem passar nos critérios de aceite.
2. Nada na tela é inventado: só aparece o que foi verificado na Netflix BR e no TMDB.
3. Cada sugestão se explica: a pessoa pode ver o motivo e o rastreamento da nota.
4. Cada reação da pessoa melhora o perfil, e reagir custa poucos toques.
5. Funciona sem IA: a IA melhora a curadoria e os textos, mas nunca é requisito.

## Accessibility & Inclusion

WCAG 2.1 AA.
