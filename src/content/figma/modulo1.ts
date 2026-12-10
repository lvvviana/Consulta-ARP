import type { Modulo } from '../../data/modelo'

/** Curso 002 · Módulo 1 — Figma do zero: a mesa de trabalho e o auto layout. */
export const FIGMA_M1: Modulo = {
  id: 'm1',
  numero: 1,
  titulo: 'Figma do zero',
  descricao: 'Arquivos, frames, camadas e auto layout: a base de tudo no Figma.',
  disponivel: true,
  projeto: 'Cartão de produto responsivo, montado só com auto layout.',
  licoes: [
    // ───────────────────────── 1.1
    {
      id: '1.1',
      titulo: 'A mesa do Figma',
      minutos: 10,
      bloom: 'entender',
      tipo: 'leitura-ativa',
      objetivo: 'Reconhecer as áreas da interface do Figma e explicar a diferença entre arquivo, página, frame, grupo e camada.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'No Figma, uma tela de aplicativo costuma ser…',
          opcoes: [{ texto: 'um grupo' }, { texto: 'um frame' }, { texto: 'uma página' }],
          correta: 1,
          explicacao: 'Telas são frames: eles têm tamanho próprio (de iPhone, Android, desktop…), cortam o que passa da borda e viram pontos de navegação no protótipo.',
        },
        {
          tipo: 'conceito',
          titulo: 'Arquivo → página → frame → camada',
          texto: [
            'Um **arquivo** é o projeto. Dentro dele, **páginas** separam assuntos (ex.: "Rascunhos", "Telas", "Componentes"). Em cada página há um **canvas** infinito com **frames** (telas, cartões, botões…), e dentro deles, **camadas** (formas, textos, imagens, outros frames).',
            'A interface tem quatro zonas: a **barra de ferramentas** (embaixo, nas versões recentes), o **painel de camadas** à esquerda, o **canvas** no meio e o **painel de propriedades** à direita, com as abas Design e Protótipo (e Dev Mode para quem desenvolve).',
          ],
          visual: 'figma-mesa',
          legenda: 'As quatro zonas da mesa de trabalho.',
        },
        {
          tipo: 'conceito',
          titulo: 'Frame × grupo',
          texto: [
            'Um **grupo** só junta camadas e se ajusta ao tamanho delas. Não tem preenchimento, borda nem layout próprio.',
            'Um **frame** é um container de verdade: tem tamanho próprio, preenchimento, cantos, borda e sombra, pode **cortar o conteúdo** (clip), recebe **auto layout** e **restrições** (constraints) e pode ser uma tela de protótipo.',
            'Atalhos: **F** cria frame; **Ctrl/Cmd+G** agrupa; **Ctrl/Cmd+Alt/Option+G** envolve a seleção num frame. Na dúvida, use frame.',
          ],
          visual: 'frame-grupo',
        },
        {
          tipo: 'escolha',
          pergunta: 'Marque TUDO que um frame faz e um grupo NÃO faz.',
          opcoes: [{ texto: 'Ter preenchimento e cantos arredondados' }, { texto: 'Cortar o conteúdo que passa da borda' }, { texto: 'Receber auto layout' }, { texto: 'Juntar várias camadas' }],
          corretas: [0, 1, 2],
          explicacao: 'Juntar camadas os dois fazem. O resto é exclusivo do frame, e por isso frames são a base de qualquer layout sério.',
        },
        {
          tipo: 'checklist',
          enunciado: 'Pratique no Figma (é gratuito e roda no navegador):',
          itens: [
            'Criei um arquivo de design novo.',
            'Apertei F e escolhi um tamanho de celular no painel direito.',
            'Desenhei um retângulo (R) e um texto (T) dentro do frame.',
            'Agrupei os dois (Ctrl/Cmd+G) e desagrupei (Ctrl/Cmd+Shift+G).',
            'Renomeei o frame para "Tela / Início" (duplo clique no nome da camada).',
          ],
        },
      ],
      cartoes: [
        { id: '1.1-a', frente: 'Hierarquia de um projeto no Figma', verso: 'Arquivo → páginas → frames (no canvas) → camadas.' },
        { id: '1.1-b', frente: 'Frame × grupo: diferença essencial', verso: 'O grupo só junta camadas. O frame é container: tamanho próprio, preenchimento, clip, auto layout e constraints.' },
        { id: '1.1-c', frente: 'Atalhos: criar frame, agrupar, envolver em frame', verso: 'F; Ctrl/Cmd+G; Ctrl/Cmd+Alt/Option+G.' },
      ],
    },

    // ───────────────────────── 1.2
    {
      id: '1.2',
      titulo: 'Camadas que se explicam',
      minutos: 8,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Organizar e nomear camadas para que qualquer pessoa (inclusive você no futuro) encontre tudo.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Em qual arquivo você encontra o botão de compra mais rápido?',
          opcoes: [{ visual: 'camadas-ruins', texto: 'A' }, { visual: 'camadas-boas', texto: 'B' }],
          correta: 1,
          explicacao: '"Frame 427" e "Rectangle 12" não dizem nada. Nomes que descrevem a função transformam o painel num índice.',
        },
        {
          tipo: 'conceito',
          titulo: 'Regras de organização',
          texto: [
            '**Nomeie pela função**, não pela forma: "Botão / Comprar", não "Rectangle 12". A barra "/" cria hierarquia (muito útil em componentes).',
            '**Ordem do painel = ordem na tela**: a camada mais acima no painel fica na frente das outras.',
            '**Navegue sem mouse**: Enter entra nos filhos, Shift+Enter volta ao pai, Tab passa para a camada irmã. Ctrl/Cmd+clique seleciona direto uma camada funda. **Ctrl/Cmd+R** renomeia.',
          ],
        },
        {
          tipo: 'exemplo',
          titulo: 'Arrumando uma tela herdada',
          etapas: [
            { texto: 'Recolha tudo (Alt/Option+L) para ver só o primeiro nível.', visual: 'camadas-ruins' },
            { texto: 'Renomeie de fora para dentro: primeiro as seções (Cabeçalho, Lista, Rodapé), depois os itens.' },
            { texto: 'Troque grupos soltos por frames, quando precisarem de fundo ou layout.' },
            { texto: 'Apague camadas ocultas que ninguém usa. Arquivo limpo é arquivo confiável.', visual: 'camadas-boas' },
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'No painel de camadas, a camada mais acima aparece…',
          opcoes: [{ texto: 'na frente das outras' }, { texto: 'atrás das outras' }, { texto: 'depende do tipo' }],
          corretas: [0],
          explicacao: 'O painel é a pilha visual: de cima para baixo no painel corresponde de frente para trás no canvas.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Qual nome é melhor para a camada de um ícone de carrinho dentro de um botão?',
          opcoes: [{ texto: 'Vector 3' }, { texto: 'ícone / carrinho' }, { texto: 'verde-pequeno' }],
          corretas: [1],
          explicacao: 'Função antes de aparência: a cor pode mudar amanhã, a função não.',
        },
      ],
      cartoes: [
        { id: '1.2-a', frente: 'Regra de ouro para nomear camadas', verso: 'Pela função ("Botão / Comprar"), não pela forma ou cor.' },
        { id: '1.2-b', frente: 'Navegação entre camadas pelo teclado no Figma', verso: 'Enter: filhos; Shift+Enter: pai; Tab: irmã; Ctrl/Cmd+R: renomear.' },
      ],
    },

    // ───────────────────────── 1.3
    {
      id: '1.3',
      titulo: 'Auto layout I: o fluxo',
      minutos: 12,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Usar direção, espaçamento, padding e alinhamento do auto layout para montar botões e cartões que se ajustam ao conteúdo.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Um botão foi desenhado como retângulo + texto soltos. Você troca "Comprar" por "Adicionar ao carrinho". O que acontece?',
          visual: 'botao-vazado',
          opcoes: [{ texto: 'O texto vaza para fora do retângulo.' }, { texto: 'O retângulo cresce junto.' }, { texto: 'O Figma reduz a fonte.' }],
          correta: 0,
          explicacao: 'Camadas soltas não sabem umas das outras. Com auto layout, o frame do botão cresce com o texto.',
        },
        {
          tipo: 'conceito',
          titulo: 'Auto layout = frame que organiza',
          texto: [
            'Com **auto layout** (Shift+A), um frame passa a dispor seus filhos em **fluxo**, como uma fila: na **horizontal** ou na **vertical**, com **espaço entre itens**, **padding** (margem interna) e **alinhamento**.',
            'É o mesmo modelo do flexbox no CSS, por isso o auto layout também aproxima o design do código.',
            'O ganho: mudou o conteúdo, o layout se reorganiza sozinho. Botões, listas, cartões e telas inteiras são feitos assim.',
          ],
          visual: 'botao-al',
        },
        {
          tipo: 'autolayout',
          enunciado: 'Monte o botão: ícone + texto na horizontal, espaço 8, padding 12, centralizados.',
          filhos: ['icone', 'texto'],
          inicial: { direcao: 'vertical', espaco: 0, margem: 0, alinhar: 'inicio', larguraPai: 'hug', filhoFill: false },
          alvo: { direcao: 'horizontal', espaco: 8, margem: 12, alinhar: 'centro', larguraPai: 'hug', filhoFill: false },
          campos: ['direcao', 'espaco', 'margem', 'alinhar'],
          explicacao: 'Esse é o botão-padrão do Figma. Troque o texto e o botão acompanha.',
        },
        {
          tipo: 'autolayout',
          enunciado: 'Agora um cartão: imagem, título, texto e botão empilhados, espaço 12, padding 16, alinhados ao início.',
          filhos: ['imagem', 'titulo', 'texto', 'botao'],
          inicial: { direcao: 'horizontal', espaco: 8, margem: 8, alinhar: 'centro', larguraPai: 'hug', filhoFill: false },
          alvo: { direcao: 'vertical', espaco: 12, margem: 16, alinhar: 'inicio', larguraPai: 'hug', filhoFill: false },
          campos: ['direcao', 'espaco', 'margem', 'alinhar'],
          explicacao: 'Cartão vertical com ritmo de 12/16. Repare que o padding é maior que o espaço entre os itens: agrupamento por proximidade.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Qual atalho adiciona auto layout à seleção?',
          opcoes: [{ texto: 'Shift+A' }, { texto: 'Ctrl/Cmd+L' }, { texto: 'A' }],
          corretas: [0],
          explicacao: 'Shift+A envolve a seleção num frame com auto layout (ou adiciona a um frame selecionado). A tecla A sozinha cria um frame comum.',
        },
      ],
      cartoes: [
        { id: '1.3-a', frente: 'O que o auto layout faz?', verso: 'Faz um frame dispor seus filhos em fluxo (horizontal ou vertical) com espaço, padding e alinhamento. O layout se ajusta quando o conteúdo muda.' },
        { id: '1.3-b', frente: 'Atalho do auto layout', verso: 'Shift+A' },
        { id: '1.3-c', frente: 'Auto layout é análogo a quê no CSS?', verso: 'Flexbox.' },
      ],
    },

    // ───────────────────────── 1.4
    {
      id: '1.4',
      titulo: 'Auto layout II: hug, fill e fixed',
      minutos: 12,
      bloom: 'analisar',
      tipo: 'pratica',
      objetivo: 'Analisar e escolher o redimensionamento certo (hug, fill, fixed) de frames e filhos.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'O botão deve ocupar toda a largura do cartão, qualquer que seja o tamanho do cartão. Qual opção vai no botão?',
          opcoes: [{ texto: 'Hug contents' }, { texto: 'Fixed width' }, { texto: 'Fill container' }],
          correta: 2,
          explicacao: '"Fill container" faz o filho ocupar o espaço disponível no pai. Se o cartão muda de largura, o botão acompanha.',
        },
        {
          tipo: 'conceito',
          titulo: 'As três regras de tamanho',
          texto: [
            '**Hug contents** (abraçar): o frame fica do menor tamanho que cabe nos filhos, respeitando espaço e padding. Só existe em frames com auto layout.',
            '**Fill container** (preencher): o filho se estica para ocupar o espaço livre do pai. Só existe em filhos de frames com auto layout.',
            '**Fixed** (fixo): tamanho numérico, que você digita.',
            'Pegadinha documentada pelo Figma: se um filho usa **Fill** num eixo, o pai **não pode mais abraçar** esse eixo e vira **Fixed**. Atalhos: duplo clique na borda da seleção = Hug; com Alt/Option = Fill.',
          ],
          visual: 'hug-fill-fixed',
        },
        {
          tipo: 'autolayout',
          enunciado: 'Item de lista: o texto deve empurrar o selo para a direita, numa linha de largura fixa.',
          dica: 'Mexa só em "largura do frame" e em "texto". O resto já está certo.',
          filhos: ['icone', 'texto', 'selo'],
          inicial: { direcao: 'horizontal', espaco: 8, margem: 12, alinhar: 'centro', larguraPai: 'hug', filhoFill: false },
          alvo: { direcao: 'horizontal', espaco: 8, margem: 12, alinhar: 'centro', larguraPai: 'fixa', filhoFill: true },
          campos: ['larguraPai', 'filhoFill'],
          explicacao: 'Linha fixa + texto em Fill: o texto ocupa o meio e o selo fica colado à direita, em qualquer largura. É o padrão de listas, menus e tabelas.',
        },
        {
          tipo: 'escolha',
          pergunta: 'O frame pai está em Hug na largura, e você muda um filho para Fill na largura. O que o Figma faz?',
          opcoes: [{ texto: 'O pai passa para Fixed na largura.' }, { texto: 'O filho volta para Hug.' }, { texto: 'Nada muda.' }],
          corretas: [0],
          explicacao: 'Hug e Fill no mesmo eixo seriam circulares (o pai depende do filho, que depende do pai). O Figma resolve fixando o pai.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Um título longo precisa quebrar linha dentro de um cartão de largura fixa. Como configurar o texto?',
          opcoes: [{ texto: 'Largura Fill, altura Hug' }, { texto: 'Largura Hug, altura Hug' }, { texto: 'Largura Fixed 1000' }],
          corretas: [0],
          explicacao: 'Fill na largura limita o texto à largura do cartão, e Hug na altura deixa as linhas crescerem para baixo.',
        },
      ],
      cartoes: [
        { id: '1.4-a', frente: 'Hug, Fill e Fixed: o que cada um faz?', verso: 'Hug: menor tamanho que cabe nos filhos. Fill: o filho ocupa o espaço livre do pai. Fixed: tamanho numérico.' },
        { id: '1.4-b', frente: 'O que acontece se um filho usa Fill e o pai está em Hug no mesmo eixo?', verso: 'O pai vira Fixed naquele eixo.' },
        { id: '1.4-c', frente: 'Configuração de um texto que quebra linha dentro do cartão', verso: 'Largura Fill, altura Hug.' },
      ],
    },

    // ───────────────────────── 1.5
    {
      id: '1.5',
      titulo: 'Desafio: cartão de produto responsivo',
      minutos: 25,
      bloom: 'criar',
      tipo: 'desafio',
      objetivo: 'Criar no Figma um cartão que sobrevive a conteúdo maior e a larguras diferentes, usando só auto layout.',
      passos: [
        {
          tipo: 'conceito',
          titulo: 'O briefing',
          texto: [
            'Monte no Figma um **cartão de produto**: imagem, título, uma linha com preço e selo ("-20%") e um botão "Comprar".',
            'Ele precisa passar no **teste de estresse**: título com 3 linhas, preço com 6 dígitos e cartão estreitado para 200 px. Nada pode vazar nem sobrepor.',
            'Antes de ir ao Figma, aqueça no simulador: a linha de preço é um auto layout **aninhado** dentro do cartão.',
          ],
        },
        {
          tipo: 'autolayout',
          enunciado: 'Linha de preço: preço à esquerda, selo colado à direita, sem padding próprio.',
          filhos: ['texto', 'selo'],
          inicial: { direcao: 'vertical', espaco: 0, margem: 12, alinhar: 'inicio', larguraPai: 'hug', filhoFill: false },
          alvo: { direcao: 'horizontal', espaco: 8, margem: 0, alinhar: 'centro', larguraPai: 'fixa', filhoFill: true },
          campos: ['direcao', 'espaco', 'margem', 'alinhar', 'larguraPai', 'filhoFill'],
          explicacao: 'Linha horizontal, preço em Fill: o selo fica sempre na ponta. No cartão real, essa linha também usa Fill para acompanhar a largura do cartão.',
        },
        {
          tipo: 'checklist',
          enunciado: 'No Figma, confira cada item:',
          itens: [
            'O cartão é um frame com auto layout vertical (espaço 12, padding 16).',
            'A imagem usa largura Fill.',
            'O título usa largura Fill e altura Hug (quebra linha).',
            'A linha de preço é um auto layout horizontal aninhado, com o preço em Fill.',
            'O botão usa largura Fill.',
            'Teste de estresse: título com 3 linhas e cartão de 200 px de largura, e nada vazou.',
          ],
        },
        {
          tipo: 'reflexao',
          pergunta: 'O que quebrou no primeiro teste de estresse, e como você resolveu?',
          apoio: 'Anote a causa (qual camada, qual regra de tamanho). Esse tipo de diagnóstico é o que separa quem "usa" auto layout de quem domina.',
        },
      ],
      cartoes: [
        { id: '1.5-a', frente: 'O que é um "teste de estresse" de layout?', verso: 'Forçar o conteúdo e o tamanho ao limite (textos longos, larguras estreitas) para ver se algo vaza ou se sobrepõe.' },
        { id: '1.5-b', frente: 'Como deixar o selo sempre colado à direita numa linha?', verso: 'Linha em auto layout horizontal, com o elemento da esquerda em Fill.' },
      ],
    },
  ],
}
