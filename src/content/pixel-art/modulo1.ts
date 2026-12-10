import type { Modulo } from '../../data/modelo'
import { MAPAS_PA as M } from './mapas'

/** Curso 003 · Módulo 1: primeiros pixels. Ferramenta, valor, clusters e formas pequenas. */
export const PA_M1: Modulo = {
  id: 'm1',
  numero: 1,
  titulo: 'Primeiros pixels',
  descricao: 'Bancada, valor antes da cor, clusters limpos e formas pequenas sem serrilhado.',
  disponivel: true,
  projeto: 'Uma fruta 12×12 com no máximo 5 cores, lida de longe.',
  licoes: [
    // ───────────────────────── 1.1
    {
      id: '1.1',
      titulo: 'Sua bancada',
      minutos: 8,
      bloom: 'lembrar',
      tipo: 'pratica',
      objetivo: 'Escolher e configurar um editor de pixel art e copiar um sprite 8×8 com precisão.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Qual ferramenta NÃO serve bem para pixel art?',
          opcoes: [{ texto: 'Aseprite' }, { texto: 'Um pincel com suavização (anti-alias) ligado' }, { texto: 'Pixelorama' }],
          correta: 1,
          explicacao: 'Pixel art pede controle de cada pixel. Pincéis suavizados criam tons intermediários que você não escolheu.',
        },
        {
          tipo: 'conceito',
          titulo: 'Quatro editores, uma regra',
          texto: [
            'Qualquer um destes serve. O Aseprite é o padrão dos estúdios indie (é pago, mas o código é aberto). Os outros são grátis.',
            'Configure três coisas logo de início: **lápis de 1 px**, **modo pixel-perfect** (evita cantos dobrados quando você desenha à mão livre) e **grade visível**. Trabalhe ampliado, mas mantenha uma **prévia em 1×** aberta: é o tamanho em que o sprite será visto.',
          ],
          visual: 'ferramentas',
        },
        {
          tipo: 'pixel',
          enunciado: 'Aquecimento: copie o cogumelo, pixel por pixel.',
          dica: 'Contorno primeiro, depois o chapéu, os pontos de brilho e o pé.',
          paleta: ['k', 'r', 'w', 'c'],
          inicial: M.vazio(8, 8),
          referencia: M.cogumelo,
          verificacao: { modo: 'exato', alvo: M.cogumelo, explicacao: 'Copiar com precisão treina o olho para a grade. Mestres do ofício recomendam copiar sprites que você admira (para estudo, não para publicar).' },
        },
        {
          tipo: 'escolha',
          pergunta: 'Para que serve o modo "pixel-perfect" do lápis?',
          opcoes: [
            { texto: 'Remove automaticamente os pixels em "L" que surgem ao desenhar à mão livre.' },
            { texto: 'Aumenta a resolução do desenho.' },
            { texto: 'Trava as cores na paleta.' },
          ],
          corretas: [0],
          explicacao: 'Ao arrastar o lápis em curva, o editor tende a deixar cotovelos de 2 pixels. O modo pixel-perfect apaga esses cotovelos enquanto você desenha.',
        },
        {
          tipo: 'checklist',
          enunciado: 'Na sua bancada (fora daqui):',
          itens: ['Instalei ou abri um editor.', 'Liguei a grade e o modo pixel-perfect.', 'Deixei uma prévia em 1× visível.', 'Copiei o cogumelo lá também.'],
        },
      ],
      cartoes: [
        { id: 'pa1.1-a', frente: 'Três ajustes iniciais de um editor de pixel art', verso: 'Lápis de 1 px, modo pixel-perfect e grade visível. Mais uma prévia em 1×.' },
        { id: 'pa1.1-b', frente: 'O que o modo pixel-perfect evita?', verso: 'Cotovelos em "L" (pixels dobrados) ao desenhar à mão livre.' },
      ],
    },
    // ───────────────────────── 1.2
    {
      id: '1.2',
      titulo: 'Valor antes da cor',
      minutos: 10,
      bloom: 'entender',
      tipo: 'leitura-ativa',
      objetivo: 'Explicar por que o valor (claro/escuro) dá volume e ordenar cores pelo valor.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Qual das duas parece uma esfera?',
          opcoes: [{ visual: 'esfera-chapada', texto: 'A' }, { visual: 'esfera-boa', texto: 'B' }],
          correta: 1,
          explicacao: 'B tem uma luz (canto de cima à esquerda) e uma sombra (embaixo à direita). Volume é variação de valor.',
        },
        {
          tipo: 'conceito',
          titulo: 'Valor é quem desenha a forma',
          texto: [
            '**Valor** é o quanto uma cor é clara ou escura. **Matiz** é o "nome" da cor (verde, vermelho). A forma é desenhada pelo valor: tire a cor de um sprite bom e ele continua legível.',
            'Por isso os artistas testam em **escala de cinza**. Se o sprite vira uma mancha cinza, o problema não se resolve trocando o matiz.',
          ],
          visual: 'esferas-cinza',
          legenda: 'As mesmas esferas sem cor: só a da esquerda ainda tem volume.',
        },
        {
          tipo: 'rampa',
          enunciado: 'Ordene as cores do mais escuro ao mais claro.',
          dica: 'Aperte os olhos e imagine uma foto em preto e branco.',
          candidatas: ['#d9a441', '#2b3618', '#a8324a', '#f2ead3', '#6e8436'],
          tamanho: 5,
          explicacao: 'O vermelho-baga parece "forte", mas é escuro. O ocre, apesar de saturado, é claro. Saturação engana; valor não.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Ao pintar a luz da esfera, de onde ela vem?',
          visual: 'esfera-boa',
          opcoes: [{ texto: 'De cima, à esquerda.' }, { texto: 'De baixo, à direita.' }, { texto: 'De todos os lados.' }],
          corretas: [0],
          explicacao: 'O brilho (pixels mais claros) fica em cima à esquerda, e a sombra mais escura no lado oposto. Escolha uma fonte de luz e seja fiel a ela.',
        },
      ],
      cartoes: [
        { id: 'pa1.2-a', frente: 'Valor × matiz', verso: 'Valor: claro/escuro. Matiz: o nome da cor. A forma é desenhada pelo valor.' },
        { id: 'pa1.2-b', frente: 'Teste rápido de legibilidade de um sprite', verso: 'Ver em escala de cinza: se virar mancha, os valores estão próximos demais.' },
      ],
    },
    // ───────────────────────── 1.3
    {
      id: '1.3',
      titulo: 'Clusters e ruído',
      minutos: 10,
      bloom: 'analisar',
      tipo: 'pratica',
      objetivo: 'Identificar pixels soltos e "banding" e limpar um sprite em clusters coerentes.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Qual pedra parece mais "limpa" à distância?',
          opcoes: [{ visual: 'pedra-ruidosa', texto: 'A' }, { visual: 'pedra-limpa', texto: 'B' }],
          correta: 1,
          explicacao: 'Em B, cada tom forma uma área contínua (um cluster). Em A, os pixels se alternam e viram chiado.',
        },
        {
          tipo: 'conceito',
          titulo: 'Pense em manchas, não em pixels',
          texto: [
            'Um **cluster** é um grupo de pixels vizinhos da mesma cor. Sprites legíveis são feitos de clusters com forma intencional.',
            'Pixels **soltos** (um pixel isolado de uma cor diferente de todos os vizinhos) viram ruído. Às vezes um pixel solto é um brilho de propósito, mas a regra é: se não tem função, sai.',
          ],
        },
        {
          tipo: 'pixel',
          enunciado: 'Limpe a folha: repinte os 3 pixels soltos de dentro e apague o que caiu fora da forma.',
          dica: 'Procure cores que não têm vizinho igual. Dentro da folha, o tom certo é o verde médio.',
          paleta: ['k', 'g', 'l', 'm'],
          inicial: M.folhaRuidosa,
          verificacao: { modo: 'exato', alvo: M.folha, explicacao: 'Sem os pixels soltos, a folha volta a ter dois clusters claros: corpo e nervura.' },
        },
        {
          tipo: 'escolha',
          pergunta: 'Esta esfera tem um problema clássico. Qual?',
          visual: 'esfera-faixas',
          opcoes: [
            { texto: 'Banding: os tons seguem o contorno em anéis, e a forma fica achatada.' },
            { texto: 'Pouco contraste entre os tons.' },
            { texto: 'Contorno grosso demais.' },
          ],
          corretas: [0],
          explicacao: 'Banding é empilhar faixas paralelas ao contorno. A luz real não segue o contorno: ela vem de uma direção. Compare com a esfera da lição anterior.',
        },
      ],
      cartoes: [
        { id: 'pa1.3-a', frente: 'O que é um cluster?', verso: 'Um grupo de pixels vizinhos da mesma cor. Sprites legíveis são feitos de clusters intencionais.' },
        { id: 'pa1.3-b', frente: 'O que é banding?', verso: 'Faixas de tom paralelas ao contorno, em anéis. Achata a forma. A luz deve vir de uma direção.' },
      ],
    },
    // ───────────────────────── 1.4
    {
      id: '1.4',
      titulo: 'Formas pequenas pixel-perfect',
      minutos: 9,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Desenhar um círculo pequeno sem cantos dobrados, usando simetria.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Num círculo de 8×8, os cantos devem ter…',
          opcoes: [{ texto: '2 pixels de espessura, para ficar firme.' }, { texto: '1 pixel, encostando só pela diagonal.' }],
          correta: 1,
          explicacao: 'Pixels que se tocam só pela quina formam uma linha fina e lisa. Dobrar o canto engrossa e serrilha.',
        },
        {
          tipo: 'conceito',
          titulo: 'Linha de um pixel',
          texto: [
            'Uma linha "pixel-perfect" tem exatamente 1 pixel de espessura: cada pixel encosta no próximo pelo lado **ou** pela quina, nunca pelos dois.',
            'Em formas pequenas, desenhe **metade e espelhe**: a simetria esconde pequenas imperfeições e economiza tempo. Todo editor tem espelhamento (no Aseprite: Editar → Espelhar, ou o modo de simetria).',
          ],
          visual: 'circulo-dobrado',
        },
        {
          tipo: 'pixel',
          enunciado: 'Complete a metade de baixo do círculo, espelhando a de cima.',
          dica: 'Contando de cima a partir de 0: a linha 4 repete a 3, a 5 repete a 2, a 6 repete a 1 e a 7 repete a 0.',
          paleta: ['k'],
          inicial: M.circuloMetade,
          verificacao: { modo: 'exato', alvo: M.circulo, explicacao: 'Simétrico e com cantos de 1 pixel: o círculo mais limpo possível em 8×8.' },
        },
        {
          tipo: 'escolha',
          pergunta: 'Você precisa de um olho minúsculo num personagem de 16 px. Qual a melhor escolha?',
          opcoes: [
            { texto: 'Um círculo 3×3 com contorno.' },
            { texto: 'Um ou dois pixels escuros: em tamanhos pequenos, sugira em vez de descrever.' },
            { texto: 'Um gradiente de 4 tons.' },
          ],
          corretas: [1],
          explicacao: 'Em sprites pequenos cada pixel é uma decisão. O olho do jogador completa a forma.',
        },
      ],
      cartoes: [
        { id: 'pa1.4-a', frente: 'Regra da linha pixel-perfect', verso: 'Cada pixel encosta no próximo pelo lado OU pela quina, nunca pelos dois (sem cotovelos).' },
        { id: 'pa1.4-b', frente: 'Truque para formas pequenas', verso: 'Desenhe metade e espelhe.' },
      ],
    },
    // ───────────────────────── 1.5
    {
      id: '1.5',
      titulo: 'Desafio: fruta 12×12',
      minutos: 15,
      bloom: 'criar',
      tipo: 'desafio',
      objetivo: 'Criar uma fruta 12×12 legível, com luz definida, clusters limpos e no máximo 5 cores.',
      passos: [
        {
          tipo: 'exemplo',
          titulo: 'Uma maçã, do zero',
          etapas: [
            { texto: '1. Silhueta: o formato inteiro numa cor. Já parece maçã? Só então siga.', visual: 'maca-1' },
            { texto: '2. Contorno pixel-perfect, com o cabo e a folha.', visual: 'maca-2' },
            { texto: '3. Uma cor base por material: casca, cabo, folha.', visual: 'maca-3' },
            { texto: '4. Luz de cima à esquerda: um brilho pequeno e a sombra em cluster no lado oposto.', visual: 'maca-4' },
          ],
        },
        {
          tipo: 'pixel',
          enunciado: 'Desenhe sua fruta. Qualquer uma.',
          dica: 'Siga as 4 etapas do exemplo. Olhe a prévia em 1× ao terminar cada etapa.',
          paleta: ['k', 'r', 'R', 'o', 'S', 's', 'g', 'm', 'l', 'w', 'd', 'p'],
          inicial: M.vazio(12, 12),
          verificacao: { modo: 'livre', maxCores: 5, minPreenchido: 40 },
        },
        {
          tipo: 'checklist',
          enunciado: 'Autocrítica: só marque o que for verdade.',
          itens: [
            'A silhueta sozinha já diz que fruta é.',
            'A luz vem de uma só direção.',
            'Não há pixels soltos sem função.',
            'O contorno não tem cotovelos.',
            'Na prévia em 1×, dá para reconhecer.',
          ],
        },
        {
          tipo: 'reflexao',
          pergunta: 'Qual etapa foi mais difícil, e o que você faria diferente na próxima fruta?',
          apoio: 'Volte a esta resposta quando começar o módulo 2.',
        },
      ],
      cartoes: [{ id: 'pa1.5-a', frente: 'As 4 etapas de um sprite', verso: 'Silhueta → contorno → cores base → luz e sombra.' }],
    },
  ],
}
