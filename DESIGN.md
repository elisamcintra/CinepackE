---
name: CineMatch
description: O balcão da bomboniere do cinema, onde cada recomendação é um pedido no ponto do seu gosto.
colors:
  bm-manteiga: "#ffd23f"
  bm-cereja: "#d7263d"
  bm-cereja-escuro: "#b01e33"
  bm-balde: "#fff8ec"
  bm-palha: "#f1e3c4"
  bm-chocolate: "#2b1b17"
  bm-caramelo: "#6b4a2b"
  bm-creme: "#f3e6c8"
  bm-menta: "#1a6b5f"
  bm-menta-claro: "#d8f0ea"
  bm-rosa-claro: "#fde2e4"
  bm-vinho: "#8c1424"
  campo-branco: "#ffffff"
typography:
  letreiro:
    fontFamily: "Bowlby One, Arial Black, sans-serif"
    fontSize: "4.25rem"
    fontWeight: 400
    lineHeight: 0.98
  letreiro-medio:
    fontFamily: "Bowlby One, Arial Black, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 1
  letreiro-celular:
    fontFamily: "Bowlby One, Arial Black, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.02
  titulo-pagina-celular:
    fontFamily: "Bowlby One, Arial Black, sans-serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1.05
  titulo:
    fontFamily: "Bowlby One, Arial Black, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.25
  titulo-card:
    fontFamily: "Bowlby One, Arial Black, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.2
  marca:
    fontFamily: "Bowlby One, Arial Black, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
  botao:
    fontFamily: "Bowlby One, Arial Black, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1
  corpo:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  corpo-grande:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  rotulo:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.43
  dica:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  etiqueta:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.05em"
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "44px"
  3xl: "56px"
components:
  botao-principal:
    backgroundColor: "{colors.bm-cereja}"
    textColor: "{colors.bm-balde}"
    typography: "{typography.botao}"
    rounded: "{rounded.full}"
    height: "56px"
    padding: "0 28px"
  botao-principal-hover:
    backgroundColor: "{colors.bm-cereja-escuro}"
  botao-secundario:
    backgroundColor: "{colors.bm-balde}"
    textColor: "{colors.bm-chocolate}"
    rounded: "{rounded.full}"
    height: "48px"
    padding: "0 20px"
  botao-secundario-hover:
    backgroundColor: "{colors.bm-palha}"
  campo:
    backgroundColor: "{colors.campo-branco}"
    textColor: "{colors.bm-chocolate}"
    typography: "{typography.corpo}"
    rounded: "{rounded.xl}"
    height: "48px"
    padding: "0 16px"
  papel:
    backgroundColor: "{colors.bm-balde}"
    textColor: "{colors.bm-chocolate}"
    rounded: "{rounded.2xl}"
    padding: "28px"
  quadro:
    backgroundColor: "{colors.bm-chocolate}"
    textColor: "{colors.bm-balde}"
    rounded: "{rounded.2xl}"
    padding: "40px 44px"
  abas-trilho:
    backgroundColor: "{colors.bm-palha}"
    rounded: "{rounded.full}"
    padding: "4px"
  aba-ativa:
    backgroundColor: "{colors.bm-cereja}"
    textColor: "{colors.bm-balde}"
    rounded: "{rounded.full}"
    height: "44px"
  pilula-navegacao:
    backgroundColor: "{colors.bm-balde}"
    textColor: "{colors.bm-chocolate}"
    rounded: "{rounded.full}"
    height: "44px"
    padding: "0 16px"
  pilula-navegacao-ativa:
    backgroundColor: "{colors.bm-chocolate}"
    textColor: "{colors.bm-manteiga}"
  aba-painel:
    backgroundColor: "{colors.bm-balde}"
    textColor: "{colors.bm-chocolate}"
    typography: "{typography.rotulo}"
    rounded: "{rounded.full}"
    height: "44px"
    padding: "0 16px"
  aba-painel-ativa:
    backgroundColor: "{colors.bm-chocolate}"
    textColor: "{colors.bm-manteiga}"
  chip:
    backgroundColor: "{colors.bm-balde}"
    textColor: "{colors.bm-chocolate}"
    typography: "{typography.rotulo}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "6px 14px"
  chip-ativo:
    backgroundColor: "{colors.bm-chocolate}"
    textColor: "{colors.bm-manteiga}"
  chip-negativo:
    backgroundColor: "{colors.bm-rosa-claro}"
    textColor: "{colors.bm-vinho}"
  cabecalho-pagina:
    backgroundColor: "{colors.bm-chocolate}"
    textColor: "{colors.bm-balde}"
    rounded: "{rounded.2xl}"
    padding: "28px 32px"
  caixa-motivo:
    backgroundColor: "{colors.bm-palha}"
    textColor: "{colors.bm-chocolate}"
    rounded: "{rounded.xl}"
    padding: "12px 14px"
  etiqueta:
    backgroundColor: "{colors.bm-chocolate}"
    textColor: "{colors.bm-manteiga}"
    typography: "{typography.etiqueta}"
    rounded: "{rounded.md}"
    padding: "4px 10px"
  etiqueta-destaque:
    backgroundColor: "{colors.bm-cereja}"
    textColor: "{colors.bm-balde}"
    typography: "{typography.etiqueta}"
    rounded: "{rounded.md}"
    padding: "4px 12px"
  selo-match:
    backgroundColor: "{colors.bm-manteiga}"
    textColor: "{colors.bm-chocolate}"
    typography: "{typography.botao}"
    rounded: "{rounded.full}"
    padding: "2px 12px"
  mensagem-erro:
    backgroundColor: "{colors.bm-rosa-claro}"
    textColor: "{colors.bm-vinho}"
    rounded: "{rounded.xl}"
    padding: "12px 16px"
  mensagem-ok:
    backgroundColor: "{colors.bm-menta-claro}"
    textColor: "{colors.bm-menta}"
    rounded: "{rounded.xl}"
    padding: "12px 16px"
  mensagem-info:
    backgroundColor: "{colors.bm-palha}"
    textColor: "{colors.bm-chocolate}"
    rounded: "{rounded.xl}"
    padding: "12px 16px"
  rodape:
    backgroundColor: "{colors.bm-chocolate}"
    textColor: "{colors.bm-creme}"
    typography: "{typography.dica}"
    padding: "28px 16px"
---

# Design System: CineMatch

## Overview

**Creative North Star: "A Bomboniere"**

O CineMatch é o balcão de pipoca e doces do cinema. O chão da página é amarelo manteiga, um toldo listrado cereja e branco abre toda tela, e a marca fica pendurada embaixo dele como uma placa chocolate. As promessas aparecem num quadro de cardápio chocolate em letras grossas. Formulários, recomendações e combos são papéis branco-balde com contorno chocolate, como senhas e saquinhos do balcão. Cada recomendação é um pedido: chega numa senha numerada, com o match dito em número e em palavras, e um balde que enche até o ponto do seu gosto.

O clima é claro, quente e brincalhão sem ficar infantil. A brincadeira mora em poucos objetos (o toldo, o balde, a senha, as pipocas caindo), e todo o resto é leitura limpa em Figtree sobre papel. A página é pensada primeiro para o celular, porque o CineMatch vai virar app: no celular tudo vem numa coluna, com o pedido ao alcance do polegar; no computador, o quadro ocupa a largura toda e o balcão divide pedido e vitrine.

O movimento é um momento só, com autoria: nas telas de entrada, pipocas caem atrás do conteúdo, em três camadas de profundidade, e caem mais quando a pessoa rola; o balde enche quando aparece; a espera mostra a pipoca estourando no lugar de um spinner. O texto da frente nunca se mexe enquanto é lido, e tudo para quando o sistema pede menos movimento.

O painel (Para você, Pesquisar, Quero ver, Já vi, Meu gosto) é uma tela de uso: a organização é a de um app comum (menu de abas, lista, detalhes em janela), e o mundo entra só pela letra, pelas cores, pela densidade e por um movimento de assinatura, o balde de match em cada recomendação. Lá não chove pipoca.

**Key Characteristics:**
- Chão manteiga em página inteira; nada de fundo branco ou creme.
- Listras cereja e balde só no toldo e no balde.
- Quadro de cardápio chocolate para as promessas; papéis balde com contorno chocolate de 3px para todo o resto.
- Bowlby One para letreiros, títulos, preços e o botão principal; Figtree para ler.
- Profundidade por contorno, não por sombra.
- Ícones em SVG de traço arredondado, nunca emoji.
- Movimento ambiente num relógio só, atrás do conteúdo, desligável.

## Colors

Um amarelo manteiga que domina a página, uma cereja para agir e um chocolate no lugar do preto.

### Primary
- **Manteiga** (`bm-manteiga`): o chão de toda página e o fundo do selo de match. Chocolate sobre manteiga dá 11,4:1.
- **Cereja** (`bm-cereja`): a cor da ação. Botão principal, aba ativa, etiqueta "O MAIS PEDIDO", listras do toldo e do balde, seleção de texto. Texto balde sobre cereja dá 4,7:1.
- **Cereja-escuro** (`bm-cereja-escuro`): a cereja em texto pequeno e o hover do botão principal. Títulos dos papéis ("Faça seu pedido"), links, "incluso", número da senha, borda do campo em foco. Sobre balde dá 6,5:1; sobre manteiga, 4,7:1.

### Neutral
- **Chocolate** (`bm-chocolate`): texto principal, contornos de 3px, quadro de cardápio, placa da marca, rodapé, anel de foco.
- **Balde** (`bm-balde`): papéis (formulário, senha, combos, cardápio) e as listras claras.
- **Branco de campo** (`campo-branco`): só o interior dos campos de texto, para destacar onde se digita.
- **Palha** (`bm-palha`): trilho das abas, hover dos botões secundários, divisórias suaves.
- **Caramelo** (`bm-caramelo`): texto secundário, dicas, divisor "ou com email". 7,5:1 sobre balde e 5,5:1 sobre manteiga; o texto secundário nunca é cinza.
- **Creme** (`bm-creme`): texto de apoio sobre chocolate (quadro e rodapé).

### Estados
- **Menta** (`bm-menta`, fundo `bm-menta-claro`): "Na Netflix Brasil" e mensagens de sucesso. 6,0:1 sobre balde.
- **Vinho** (`bm-vinho`, fundo `bm-rosa-claro`): erros e "Sair".

### Named Rules
**A Regra do Chão Manteiga.** Toda tela nasce sobre manteiga. Papéis balde e o quadro chocolate pousam sobre ela; nenhuma tela troca o chão por branco, creme ou escuro.

**A Regra das Listras no Lugar.** Listras cereja e balde existem em dois objetos: o toldo e o balde. Botões, cards e fundos nunca são listrados.

**A Regra da Cereja Pequena.** Abaixo de 24px a cereja vira cereja-escuro. A cereja comum fica para preenchimentos com texto balde e para letreiros grandes (3,4:1 sobre manteiga só serve para texto grande).

## Typography

**Display Font:** Bowlby One (com Arial Black, sans-serif)
**Body Font:** Figtree (com system-ui, sans-serif), pesos 400, 600, 700 e 800

**Character:** Bowlby One é a letra de cartaz pintada de bomboniere: grossa, larga, confiante. Figtree é o papel da senha: arredondada, amigável e muito legível em tamanho pequeno.

### Hierarchy
- **Letreiro** (Bowlby 400; 2.25rem no celular, 3rem a partir de 640px, 3.25rem a partir de 1024px, 4.25rem a partir de 1280px; entrelinha ~1): a promessa de cada tela, dentro do quadro chocolate ("O que assistir hoje, de verdade.", "Como você quer começar?"). Sempre com `text-wrap: balance`.
- **Título** (Bowlby 400, 1.5–1.75rem): título de papel ("Faça seu pedido", "No cardápio") e de combo (até 3.25rem no combo recomendado). Em cereja-escuro quando é chamada; em chocolate quando é nome de coisa.
- **Marca** (Bowlby 400, 1.25–1.5rem): "CineMatch" na placa pendurada.
- **Botão** (Bowlby 400, 1.25rem): só o botão principal e o selo de match ("92%").
- **Corpo** (Figtree 400, 1rem, 1.5): texto corrido e campos (16px evita zoom no iPhone). **Corpo grande** (1.125rem) no texto de apoio do quadro a partir de 640px.
- **Rótulo** (Figtree 700, 0.875rem): rótulos de campo e botões secundários (1rem).
- **Dica** (Figtree 400, 0.875rem, caramelo): ajudas abaixo de campos e o "Precisa:" dos combos.
- **Etiqueta** (Figtree 800, 0.75rem, espaçamento 0.05em, MAIÚSCULAS): "EXEMPLO" e "O MAIS PEDIDO".

### Named Rules
**A Regra do Letreiro.** Bowlby One é para letreiros, títulos, preços, números de pedido e o botão principal. Parágrafos, rótulos de campo, abas e botões secundários são sempre Figtree.

**A Regra do Rótulo Ausente.** Nenhum rótulo pequeno fica acima de um título para anunciá-lo. Números de pedido vão no canhoto da senha, no pé.

## Layout

- **Celular primeiro.** Abaixo de 1024px, o conteúdo vive numa coluna de até 36rem (576px) centralizada, como uma tela de app, com 16px de margem (24px a partir de 640px).
- **Ordem no celular:** toldo → placa da marca → quadro com a promessa → vitrine (balde e senha lado a lado) → papel do pedido → cardápio → rodapé. O formulário fica na metade de baixo, ao alcance do polegar.
- **Computador (1024px+):** contêiner de até 1280px com 48px de margem. O quadro ocupa a largura toda, com o letreiro à esquerda e o texto de apoio à direita, alinhados pela base. Embaixo, o balcão em duas colunas: o pedido à esquerda (520px a partir de 1280px; meia largura entre 1024 e 1279px) e a vitrine à direita, com a senha no alto e o balde embaixo, sem se cobrirem.
- **Combos:** no celular, um embaixo do outro, com o recomendado primeiro; no computador, o recomendado ocupa a coluna maior (1.3fr) nas duas linhas e os outros dois empilham ao lado.
- **Painel:** a partir de 768px, coluna lateral de 210px com as abas e conteúdo ao lado (32–40px de espaço). No celular, as abas viram uma faixa rolável presa no topo, com fundo manteiga e borda chocolate de 3px embaixo. Cada página abre com o cabeçalho de página (quadro chocolate compacto) e as recomendações vêm em uma coluna, porque ao lado do menu dois cards por linha ficariam estreitos demais.
- **Ritmo:** 24px entre blocos no celular e 36px no computador; 16px entre campos; 20–28px de respiro dentro dos papéis (40–44px no quadro e no combo recomendado em telas grandes).
- **Pontos de quebra:** 640, 1024 e 1280px.

## Elevation & Depth

Profundidade vem do contorno, não da sombra. Todo papel tem borda chocolate de 3px e senta direto no chão manteiga; o quadro é um bloco chocolate sólido. A única inclinação é a da senha de exemplo (3°), que parece colada no balcão. Sombra aparece só no que flutua ou responde: o menu da conta aberto e o combo no hover, que sobe 4px.

### Shadow Vocabulary
- **Flutuante** (`box-shadow: 0 18px 36px -16px rgba(43,27,23,.6)`): menu da conta.
- **Levantar** (`box-shadow: 0 16px 30px -16px rgba(43,27,23,.6)` com `translateY(-4px)`): combo no hover.

### Named Rules
**A Regra do Contorno Chocolate.** Separação é borda de 3px chocolate. Um papel nunca combina borda fina com sombra larga em repouso.

## Shapes

Papéis e quadro têm cantos de 16px. Campos e mensagens, 12px. Botões, abas, navegação e o selo de match são pílulas completas. Etiquetas ("EXEMPLO", "O MAIS PEDIDO") são retângulos de 6px pendurados na borda superior do papel. A placa da marca tem só os cantos de baixo arredondados, porque pende do toldo. A senha tem um canhoto separado por linha tracejada de 3px. O balde é um trapézio com borda de copo e listras que afinam junto com ele.

## Components

### Buttons
Generosos e com cara de pedido.
- **Shape:** pílula completa.
- **Principal:** fundo cereja, letra Bowlby balde de 1.25rem, 56px de altura, 28px de margem lateral. Um por tela. No hover vira cereja-escuro; ao apertar desce 1px; desabilitado fica com 60% de opacidade.
- **Secundário:** fundo balde, borda chocolate de 2px, Figtree 700, 48px de altura. Hover em palha. Usado em "Criar conta com Google", "Pedir este combo" (nos combos não recomendados) e "Ir para minhas recomendações".
- **Link:** Figtree 700 em cereja-escuro, sublinhado de 2px afastado 4px; hover em chocolate. Usado em "Esqueci minha senha" e "Voltar para entrar", sempre com área de toque estendida.
- **Foco:** contorno chocolate de 3px afastado 3px em tudo que é interativo.

### Chips de filtro
Pílulas balde com borda chocolate de 2px e 40px de altura. Selecionado: chocolate com letra manteiga e `aria-pressed`. Negativo (tema bloqueado, gênero evitado): rosa-claro com texto e borda vinho, com o ícone de proibido. Seletores de opção única (Tipo, Tamanho da série) usam um trilho palha com a opção ativa em pílula chocolate.

### Interruptor
Trilho de 56×32px com borda chocolate de 2px: palha quando desligado, cereja quando ligado. A bolinha é balde com borda chocolate. Usa `role="switch"`.

### Abas (Criar conta | Entrar)
Trilho palha em pílula com 4px de folga; a aba ativa vira pílula cereja com texto balde, a inativa fica em chocolate. 44px de altura. São botões com `aria-pressed`.

### Inputs / Fields
- **Style:** interior branco, borda chocolate de 2px, cantos de 12px, 48px de altura, texto de 16px, cursor cereja-escuro. Rótulo em Figtree 700 acima.
- **Focus:** a borda vira cereja-escuro e ganha um anel cereja a 25% de 4px.
- **Senha:** botão "Mostrar/Ocultar" dentro do campo, à direita, em caramelo, com fundo palha no hover.
- **Mensagens:** blocos de 12px de canto abaixo dos campos: erro em rosa-claro com texto vinho e borda vinho a 30% (`role="alert"`), sucesso em menta-claro com texto menta, aviso em palha.

### Cards / Containers
- **Papel:** fundo balde, borda chocolate de 3px, cantos de 16px, 20–28px de respiro.
- **Quadro:** bloco chocolate de cantos de 16px com letreiro balde e texto de apoio creme; o destaque dentro dele usa manteiga.
- **Combo:** papel clicável inteiro; o recomendado ganha a etiqueta cereja "O MAIS PEDIDO", título maior, botão principal e, no computador, um balde cheio.

### Cabeçalho de página (painel)
Quadro chocolate de cantos de 16px no topo de cada aba: título em Bowlby (2rem no celular, 3rem no computador), uma linha de apoio em creme e as ações da página como botões secundários balde à direita (embaixo, no celular).

### Card de recomendação
Papel com o pôster à esquerda ocupando a altura toda (no celular, em cima, cortado em 16:10), separado por uma borda chocolate de 3px. À direita: título em Bowlby, o selo de match (balde pequeno + número + palavra) no canto, metadados em caramelo, gêneros em pílulas palha, a caixa "Por que pra você" (fundo palha, rótulo em Bowlby cereja-escuro, etiqueta "IA" quando a explicação vem da IA, temas em comum em pílulas de contorno cereja), sinopse, notas externas (TMDB, IMDb, RT, MC) em caixinhas com o número em Bowlby, "O que o público diz" recolhível, o selo "Na Netflix Brasil", o botão vermelho "Abrir na Netflix" e "Trailer". No pé, as três reações (Já vi, Quero ver, Não me interessa) com ícones; "Quero ver" marcado fica chocolate.

### Janela de detalhes e diálogos
Janela modal em papel balde com contorno chocolate de 3px sobre véu chocolate a 60%. No celular sobe de baixo, como painel. Botão de fechar redondo de 44px com borda chocolate. Títulos de seção em Bowlby ("Sinopse", "Notas", "Elenco"); fotos do elenco em círculos com borda chocolate (a inicial em Bowlby quando não há foto).

### Avisos (toast) e estados
Toast em papel com borda de 3px no pé da tela (vinho sobre rosa-claro quando é erro). Estado vazio: papel com borda tracejada chocolate, ícone (o balde vazio quando falta perfil), título em Bowlby e uma ação. Estado de erro: rosa-claro com borda vinho, ícone de aviso e "Tentar de novo".

### Navigation
- **Abas do painel:** pílulas balde de 44px com ícone SVG e nome; a ativa vira chocolate com letra manteiga. "Para você" usa a própria pipoca como ícone.
- **Toldo:** faixa de listras cereja/balde de 32px, 40–44px de altura, com borda chocolate de 5px embaixo.
- **Placa da marca:** "CineMatch" em Bowlby manteiga sobre chocolate, pendurada no toldo à esquerda.
- **Links (logado):** pílulas balde com borda chocolate de 2px, 44px de altura; a ativa vira chocolate com texto manteiga. Somem abaixo de 640px e vão para o menu da conta.
- **Menu da conta:** botão redondo de 44px com a inicial em Bowlby; abre um papel com o email, os links e "Sair" em vinho. Fecha com Esc ou clique fora.
- **Rodapé:** faixa chocolate com a atribuição TMDB, JustWatch e Trakt em creme, links sublinhados em negrito.

### Balde de Match (assinatura)
Balde listrado em SVG cujo monte de pipoca sobe até o % de match. A parte que falta até 100% aparece como um monte-fantasma tracejado: o vazio também é desenhado. O monte enche ao aparecer. Sempre acompanhado do número e da palavra (combina muito ≥ 90, combina ≥ 75, pode ser ≥ 60, arriscado abaixo).

### Senha de Pedido (assinatura)
Papel inclinado 3° com a etiqueta "EXEMPLO" quando é ilustrativa. Leva o título em Bowlby, o selo de match manteiga em pílula com a palavra ao lado, o motivo em caramelo ("Porque você amou …"), "Na Netflix Brasil" em menta com ícone de check e, no pé, o canhoto tracejado com "Senha Nº 07".

### Chuva de Pipoca (assinatura das telas de entrada)
Até 16 pipocas (9 no celular) em três camadas de 16, 22 e 30px, caindo atrás do conteúdo num único `requestAnimationFrame`, cada camada com velocidade própria e um pouco mais rápida quando a página rola. Para quando a aba fica oculta e fica parada com "reduzir movimento". Só aparece no Login, na escolha de combo e na nova senha; nunca atrás de listas.

### Estourando (espera)
Três pipocas que estouram em sequência, com o texto do que está acontecendo ("Estourando a pipoca…", "Conferindo o link…"). Substitui o spinner.

### Cardápio
Papel com o título "No cardápio" e uma lista no formato de cardápio: item, linha pontilhada e "incluso" em Bowlby cereja-escuro. A linha pontilhada aparece a partir de 640px.

## Do's and Don'ts

### Do:
- **Do** abrir toda tela com o toldo, a placa da marca e a promessa no quadro chocolate.
- **Do** colocar o conteúdo em papéis balde com borda chocolate de 3px e cantos de 16px.
- **Do** usar a cereja para a única ação principal da tela e o cereja-escuro para texto pequeno.
- **Do** dizer o match em número e em palavras, com o balde mostrando o que falta.
- **Do** desenhar ícones em SVG de traço arredondado de 2,5px na cor do texto.
- **Do** montar a versão de celular como uma composição própria, com a ação principal na metade de baixo.
- **Do** manter o movimento ambiente atrás do conteúdo, num relógio só, e desligá-lo com `prefers-reduced-motion`.
- **Do** marcar toda recomendação ilustrativa com a etiqueta "EXEMPLO".
- **Do** abrir cada página do painel com o cabeçalho de página e mostrar o match de cada recomendação com o balde.

### Don't:
- **Don't** trocar o chão manteiga por branco, creme ou fundo escuro.
- **Don't** usar listras fora do toldo e do balde.
- **Don't** usar emoji ou símbolos de texto como ícone.
- **Don't** pôr um rótulo pequeno acima de um título para anunciá-lo.
- **Don't** usar Bowlby One em parágrafos, rótulos de campo ou botões secundários.
- **Don't** usar cereja comum em texto menor que 24px.
- **Don't** pôr sombra em papéis em repouso nem sombra dura deslocada.
- **Don't** pôr movimento ambiente (como a chuva de pipoca) atrás de listas e telas de uso.
- **Don't** usar texto menor que 12px.
- **Don't** remover a atribuição TMDB / JustWatch / Trakt do rodapé.
