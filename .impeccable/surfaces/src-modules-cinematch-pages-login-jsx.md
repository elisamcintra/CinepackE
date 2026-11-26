---
version: 1
slug: "src-modules-cinematch-pages-login-jsx"
primary_target: "src/modules/cinematch/pages/Login.jsx"
related_targets: ["src/modules/cinematch/pages/Escolha.jsx","src/modules/cinematch/pages/NovaSenha.jsx"]
---

# Landing do CineMatch (Login, Escolha, Nova senha)

**Escopo e modo:** Persuade. Primeira superfície do redesign completo; o painel herda o mundo depois.
**Público e tarefa:** amigos e família convidados, quase sempre pela primeira vez, muitas vezes no celular. Precisam entender o que ganham e criar a conta; depois escolher como montar o perfil.
**Prova e conteúdo:** uma recomendação de exemplo (rotulada EXEMPLO) mostrando match e motivo; as três vantagens reais do produto; a frase "Nunca pedimos sua senha da Netflix".
**Restrições:** pt-BR; WCAG 2.1 AA; rodapé de atribuição TMDB/JustWatch/Trakt; o produto vai virar app de celular, então a versão de celular é uma composição própria, não uma redução da de desktop.
**Momento memorável:** o balde de pipoca que enche até o match, com pipocas caindo ao rolar.
**Decisões em aberto:** propagação do mundo para o painel (próxima rodada).

## Direction contract

THESIS: Cada recomendação é um pedido feito no balcão da bomboniere: a pipoca no ponto do seu gosto. Recusa o arranjo da categoria (fundo escuro, destaque com imagem e fileiras de pôsteres).

OWN-WORLD: Chão manteiga (#ffd23f) cobrindo a página; listras cereja e branco-balde só no toldo e no balde; quadro de cardápio chocolate (#2b1b17) com letras claras; papéis branco-balde com borda chocolate de 3px para formulários e senhas; Bowlby One para letreiros e Figtree para leitura; botões em pílula cereja.

STORY: O visitante entende em uma frase o que é (o que assistir hoje, só o que está na Netflix), vê uma senha de exemplo com 92% e o motivo, e cria a conta no balcão. Depois escolhe um combo para montar o perfil.

FIRST VIEWPORT: Desktop 1440: toldo listrado com a marca pendurada; quadro de cardápio em largura total com a promessa em Bowlby ~76px e a linha de apoio à direita; abaixo, o balcão: pedido (abas Criar conta | Entrar, campos, botão) à esquerda em 520px e a vitrine à direita com o balde grande, a pipoca-fantasma até 100% e a Senha Nº 07 inclinada. Celular 390: toldo, marca, quadro com a promessa, vitrine compacta (balde + senha), pedido logo abaixo ao alcance do polegar.

FORM: A Bomboniere, posição 6 da lista ordenada da primeira rodada; escolhida pela usuária na segunda rodada. seed:3a77ebc50a323b6d. Interação assinatura: balde de match (altura do monte = % de match, parte que falta em tracejado) e pipocas que caem em camadas de fundo num relógio só, com o texto da frente parado; desligadas com prefers-reduced-motion. Elevações recebidas: vazio desenhado (sete segmentos), relógio único em camadas (cracktro), pedido numerado com margem (ateliê), espera em etapas nomeadas milho/estourando/pronto (raku), match dito em palavras (seda).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
