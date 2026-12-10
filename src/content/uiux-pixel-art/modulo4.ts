import type { Modulo } from '../../data/modelo'
import { MAPAS } from './mapas'

/** Módulo 4 — Tipografia e layout de interface. */
export const MODULO_4: Modulo = {
  id: 'm4',
  numero: 4,
  titulo: 'Tipografia e layout de interface',
  descricao: 'Fontes bitmap, escala tipográfica, grade de 8 pontos, estados e painéis 9-slice.',
  disponivel: true,
  projeto: 'Painel 9-slice em pixel art para um menu.',
  licoes: [
    // ───────────────────────── 4.1
    {
      id: '4.1',
      titulo: 'Fontes bitmap e legibilidade',
      minutos: 8,
      bloom: 'entender',
      tipo: 'leitura-ativa',
      objetivo: 'Explicar como fontes bitmap funcionam e o que torna um texto pequeno legível.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Uma fonte bitmap desenhada em 8 px de altura fica nítida em qual tamanho?',
          opcoes: [{ texto: '12 px' }, { texto: '16 px' }, { texto: '20 px' }],
          correta: 1,
          explicacao: 'Fontes bitmap seguem a mesma regra dos sprites: só múltiplos inteiros (8, 16, 24…) mantêm cada pixel inteiro.',
        },
        {
          tipo: 'conceito',
          titulo: 'Letras feitas de pixels',
          texto: [
            'Uma **fonte bitmap** tem cada letra desenhada numa grade fixa, em vez de curvas vetoriais. É a escolha natural para jogos em pixel art: combina com os sprites e fica nítida em escala inteira.',
            'O que mais pesa na legibilidade em tamanhos pequenos: **altura-x** generosa (minúsculas altas), letras que não se confundem (**I, l, 1** e **0, O**), **espaçamento** entre letras suficiente e linhas não muito longas (de 45 a 75 caracteres no texto corrido).',
            'Aqui no Musgo, a Pixelify Sans faz esse papel nos rótulos, e a Atkinson Hyperlegible (feita para baixa visão) cuida dos textos longos.',
          ],
          visual: 'fonte-bitmap',
          legenda: 'A mesma frase em escala inteira (nítida) e quebrada (borrada).',
        },
        {
          tipo: 'escolha',
          pergunta: 'Marque TODOS os fatores que ajudam a legibilidade de um texto pequeno.',
          opcoes: [{ texto: 'Altura-x generosa' }, { texto: 'Letras I, l e 1 diferentes entre si' }, { texto: 'Linhas com 120 caracteres' }, { texto: 'Espaçamento entre letras suficiente' }, { texto: 'Tudo em maiúsculas' }],
          corretas: [0, 1, 3],
          explicacao: 'Linhas longas cansam o olho na volta para a linha seguinte. E texto todo em maiúsculas perde o contorno das palavras, que ajuda a ler.',
        },
      ],
      cartoes: [
        { id: '4.1-a', frente: 'Em que tamanhos uma fonte bitmap fica nítida?', verso: 'Em múltiplos inteiros do tamanho em que foi desenhada.' },
        { id: '4.1-b', frente: 'Quatro fatores de legibilidade em texto pequeno', verso: 'Altura-x generosa, letras inconfundíveis (I/l/1, 0/O), espaçamento suficiente e linhas de 45 a 75 caracteres.' },
      ],
    },

    // ───────────────────────── 4.2
    {
      id: '4.2',
      titulo: 'Escala tipográfica e ritmo',
      minutos: 10,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Aplicar uma escala tipográfica com proporção fixa e altura de linha consistente.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Qual conjunto de tamanhos parece mais "planejado"?',
          opcoes: [{ texto: '13, 15, 17, 22, 26 px' }, { texto: '16, 20, 25, 31, 39 px' }],
          correta: 1,
          explicacao: 'O segundo multiplica sempre por 1,25. Cada degrau é perceptível e proporcional ao anterior. O primeiro tem passos aleatórios, alguns pequenos demais para notar.',
        },
        {
          tipo: 'conceito',
          titulo: 'Escala modular',
          texto: [
            'Uma **escala tipográfica** parte de um tamanho base (16 px é comum) e multiplica por uma **proporção** fixa: 1,2 (terça menor), 1,25 (terça maior) ou 1,333 (quarta justa).',
            'Poucos tamanhos (4 a 6) bastam para uma interface inteira. Menos tamanhos, mais consistência.',
            '**Altura de linha** (line-height): por volta de 1,4 a 1,6 para textos corridos e de 1,1 a 1,2 para títulos grandes. Em interfaces, arredonde para a sua grade (múltiplos de 4 ou 8).',
          ],
          visual: 'escala-tipo',
          legenda: 'Base 16, proporção 1,25.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Base 16 px, proporção 1,25. Qual é o tamanho dois degraus acima da base?',
          opcoes: [{ texto: '20 px' }, { texto: '25 px' }, { texto: '24 px' }, { texto: '32 px' }],
          corretas: [1],
          explicacao: '16 × 1,25 = 20; 20 × 1,25 = 25.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Texto corrido de 16 px numa grade de 8. Qual altura de linha faz mais sentido?',
          opcoes: [{ texto: '16 px' }, { texto: '24 px' }, { texto: '40 px' }],
          corretas: [1],
          explicacao: '24 px é 1,5× o tamanho (confortável para ler) e múltiplo de 8 (alinha com o resto do layout).',
        },
      ],
      cartoes: [
        { id: '4.2-a', frente: 'O que é uma escala tipográfica modular?', verso: 'Tamanhos gerados a partir de uma base multiplicada por uma proporção fixa (ex.: 16 × 1,25).' },
        { id: '4.2-b', frente: 'Altura de linha para texto corrido e para títulos', verso: 'De 1,4 a 1,6 para texto corrido; de 1,1 a 1,2 para títulos grandes.' },
      ],
    },

    // ───────────────────────── 4.3
    {
      id: '4.3',
      titulo: 'Grids e a grade de 8 pontos',
      minutos: 12,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Organizar espaçamentos e tamanhos em múltiplos de 8 e montar um item de lista com eles.',
      passos: [
        {
          tipo: 'conceito',
          titulo: 'Por que 8?',
          texto: [
            'Na **grade de 8 pontos**, todos os espaçamentos e tamanhos são múltiplos de 8 (com 4 para ajustes finos). O Material Design popularizou essa prática.',
            '8 se divide bem (por 2 e por 4) e funciona em todas as densidades de tela. E, para pixel art, combina com sprites de 8, 16 e 32 px.',
            'O ganho real é **decidir menos**: entre 13 e 15 px você hesita; entre 8, 16 e 24 a escolha é óbvia.',
          ],
          visual: 'grade-8',
        },
        {
          tipo: 'autolayout',
          enunciado: 'Monte o item de inventário: horizontal, espaço 8, padding 16, centralizado.',
          dica: 'Use os botões + e − : eles andam pela escala 0, 4, 8, 12, 16, 24, 32.',
          filhos: ['icone', 'texto', 'selo'],
          inicial: { direcao: 'vertical', espaco: 0, margem: 4, alinhar: 'inicio', larguraPai: 'hug', filhoFill: false },
          alvo: { direcao: 'horizontal', espaco: 8, margem: 16, alinhar: 'centro', larguraPai: 'hug', filhoFill: false },
          campos: ['direcao', 'espaco', 'margem', 'alinhar'],
          explicacao: 'Todos os valores na grade de 8: o item vai se alinhar sozinho com qualquer outro componente que siga a mesma régua.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Um colega colocou padding de 13 px num botão "porque ficou bonito". O que você sugere?',
          opcoes: [{ texto: 'Manter: o olho dele é que manda.' }, { texto: 'Usar 12 ou 16, o valor da escala mais próximo, e comparar.' }, { texto: 'Usar 13 em todos os botões, para ficar consistente.' }],
          corretas: [1],
          explicacao: 'Diferenças de 1 a 3 px quase nunca são percebidas, mas valores fora da escala se espalham e geram desalinhamentos.',
        },
      ],
      cartoes: [
        { id: '4.3-a', frente: 'O que é a grade de 8 pontos?', verso: 'Espaçamentos e tamanhos sempre em múltiplos de 8 (com 4 para ajustes finos).' },
        { id: '4.3-b', frente: 'Maior ganho de usar uma grade de espaçamento', verso: 'Menos decisões e alinhamento consistente entre componentes.' },
      ],
    },

    // ───────────────────────── 4.4
    {
      id: '4.4',
      titulo: 'Componentes e estados',
      minutos: 10,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Projetar os estados de um botão e saber por que o foco visível é obrigatório.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Quantos estados um botão de jogo precisa, no mínimo?',
          visual: 'botao-estados',
          opcoes: [{ texto: '1: o botão' }, { texto: '2: normal e pressionado' }, { texto: '5: normal, foco, sobre, pressionado e desabilitado' }],
          correta: 2,
          explicacao: 'Cada estado responde a uma pergunta de quem joga: dá para clicar? Onde estou (no controle)? Meu clique foi registrado?',
        },
        {
          tipo: 'conceito',
          titulo: 'Estados respondem perguntas',
          texto: [
            '**Normal**: "isso é clicável". **Sobre (hover)**: "você está apontando para mim". **Foco**: "o teclado ou o controle está aqui". **Pressionado**: "recebi seu clique". **Desabilitado**: "agora não dá, e o motivo deveria estar claro".',
            'Em jogos com controle ou teclado, o **foco visível** é a única forma de saber onde se está. A WCAG 2.2 exige foco visível (2.4.7) e que ele não fique escondido (2.4.11).',
            'Um **componente** reúne esses estados num lugar só. Você o desenha uma vez e reutiliza, e a consistência vem de graça.',
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'Seu menu é navegado com o direcional do controle, e o único sinal de seleção é uma mudança de cor muito sutil. Qual heurística de Nielsen está sendo ferida?',
          opcoes: [{ texto: 'Visibilidade do estado do sistema' }, { texto: 'Flexibilidade e eficiência de uso' }, { texto: 'Ajuda e documentação' }],
          corretas: [0],
          explicacao: 'A pessoa não sabe onde o foco está. Seleção precisa de sinal forte: moldura, seta, movimento ou contraste de valor.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Qual é a melhor forma de mostrar o estado "pressionado" em pixel art?',
          opcoes: [{ texto: 'Deslocar o botão 1 a 2 px para baixo e reduzir a sombra.' }, { texto: 'Trocar o texto por "OK".' }, { texto: 'Não mostrar nada: o som já basta.' }],
          corretas: [0],
          explicacao: 'O deslocamento imita um botão físico afundando. É o que os botões do próprio Musgo fazem.',
        },
      ],
      cartoes: [
        { id: '4.4-a', frente: 'Os 5 estados básicos de um botão', verso: 'Normal, sobre (hover), foco, pressionado e desabilitado.' },
        { id: '4.4-b', frente: 'Por que o foco visível é obrigatório em menus de jogo?', verso: 'É a única forma de saber onde se está com controle ou teclado (WCAG 2.4.7).' },
      ],
    },

    // ───────────────────────── 4.5
    {
      id: '4.5',
      titulo: 'Desafio: painel 9-slice',
      minutos: 18,
      bloom: 'criar',
      tipo: 'desafio',
      objetivo: 'Criar um painel em pixel art que estica para qualquer tamanho sem deformar os cantos.',
      passos: [
        {
          tipo: 'conceito',
          titulo: 'Como o 9-slice funciona',
          texto: [
            'Um painel de UI precisa servir a caixas de vários tamanhos. O **9-slice** corta a imagem em 9 partes: os **4 cantos** ficam intactos, as **4 bordas** esticam (ou repetem) num só sentido e o **miolo** preenche o resto.',
            'Unity, Godot e o CSS (`border-image`) fazem isso. Para o seu desenho funcionar, os cantos precisam caber no tamanho do corte, e as bordas precisam ser uniformes ao longo do comprimento.',
          ],
          visual: 'nove-diagrama',
        },
        {
          tipo: 'pixel',
          enunciado: 'Desenhe um painel 12×12. O corte é de 4 px: cada canto ocupa um quadrado de 4×4.',
          dica: 'Mantenha as linhas 4 a 7 (e as colunas 4 a 7) iguais ao longo da borda: é a parte que estica. Veja a prévia embaixo.',
          paleta: ['k', 's', 'S', 'o', 'c', 'w', 'm', 'g', 'l', 'h'],
          inicial: MAPAS.painelBase,
          previa9slice: 4,
          verificacao: { modo: 'livre', maxCores: 5, minPreenchido: 100 },
        },
        {
          tipo: 'checklist',
          enunciado: 'Confira na prévia:',
          itens: ['Os cantos aparecem inteiros, sem esticar.', 'As bordas não mostram "costuras" nem pixels deformados.', 'O miolo deixa o texto legível (contraste).', 'O painel combina com a paleta do módulo 3.'],
        },
      ],
      cartoes: [
        { id: '4.5-a', frente: 'O que é 9-slice?', verso: 'Cortar um painel em 9 partes: cantos fixos, bordas que esticam num sentido e miolo que preenche.' },
        { id: '4.5-b', frente: 'Requisito para uma borda funcionar no 9-slice', verso: 'Ser uniforme ao longo do comprimento (é a parte que estica ou repete).' },
      ],
    },
  ],
}
