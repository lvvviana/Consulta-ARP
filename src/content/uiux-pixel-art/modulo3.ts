import type { Modulo } from '../../data/modelo'

/** Módulo 3 — Cor e paleta limitada. */
export const MODULO_3: Modulo = {
  id: 'm3',
  numero: 3,
  titulo: 'Cor e paleta limitada',
  descricao: 'Valor, rampas com deslocamento de matiz, paletas limitadas e contraste acessível.',
  disponivel: true,
  projeto: 'Paleta de 8 cores para um jogo, testada num HUD.',
  licoes: [
    // ───────────────────────── 3.1
    {
      id: '3.1',
      titulo: 'Valor manda mais que matiz',
      minutos: 10,
      bloom: 'entender',
      tipo: 'leitura-ativa',
      objetivo: 'Separar matiz, saturação e valor, e ordenar cores pelo valor mesmo quando o matiz engana.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'O vermelho-baga e o verde-líquen: qual é mais claro?',
          visual: 'baga-liquen',
          opcoes: [{ texto: 'O vermelho, que parece mais forte' }, { texto: 'O verde' }, { texto: 'São iguais' }],
          correta: 1,
          explicacao: 'O vermelho chama mais atenção pela saturação, mas é bem mais escuro. Em cinza, a diferença salta. O olho confunde "intenso" com "claro".',
        },
        {
          tipo: 'conceito',
          titulo: 'As três dimensões da cor',
          texto: [
            '**Matiz** é o "nome" da cor (vermelho, verde…). **Saturação** é a intensidade. **Valor** (ou luminosidade) é o quanto ela é clara ou escura.',
            'Para ler formas, profundidade e hierarquia, o que o olho usa primeiro é o **valor**. Uma imagem com bons valores funciona em preto e branco. Com valores ruins, nenhuma combinação de matizes a salva.',
            'Teste rápido: veja seu trabalho **em escala de cinza**. Se tudo vira a mesma mancha média, o problema é de valor.',
          ],
          visual: 'cinza-teste',
          legenda: 'O mesmo sprite em cor e em cinza: a leitura vem dos valores.',
        },
        {
          tipo: 'rampa',
          enunciado: 'Ordene as 6 cores do mais escuro ao mais claro.',
          dica: 'Ignore o matiz. Imagine cada cor numa foto em preto e branco.',
          candidatas: ['#d9622b', '#a3b565', '#2b3618', '#f2ead3', '#6f9c93', '#a8324a'],
          tamanho: 6,
          explicacao: 'O vermelho-baga, tão vivo, fica logo depois do verde mais escuro. Saturação engana; valor não.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Seu sprite "some" no cenário, embora as cores sejam bem diferentes. Qual é o suspeito número 1?',
          opcoes: [{ texto: 'Os valores do sprite e do fundo são parecidos.' }, { texto: 'Falta saturação no sprite.' }, { texto: 'O matiz do fundo é complementar.' }],
          corretas: [0],
          explicacao: 'Matizes diferentes com o mesmo valor se misturam à distância e em telas ruins. Separe primeiro os valores.',
        },
      ],
      cartoes: [
        { id: '3.1-a', frente: 'Matiz, saturação e valor: o que é cada um?', verso: 'Matiz é o "nome" da cor, saturação é a intensidade e valor é o quanto ela é clara ou escura.' },
        { id: '3.1-b', frente: 'Qual dimensão da cor o olho usa primeiro para ler forma e hierarquia?', verso: 'O valor (claro/escuro).' },
        { id: '3.1-c', frente: 'Teste rápido para problemas de valor', verso: 'Ver o trabalho em escala de cinza: se vira uma mancha média, falta contraste de valor.' },
      ],
    },

    // ───────────────────────── 3.2
    {
      id: '3.2',
      titulo: 'Rampas com deslocamento de matiz',
      minutos: 12,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Construir rampas de cor que variam valor e matiz juntos, evitando sombras "sujas".',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Qual rampa de verde parece mais viva?',
          opcoes: [{ visual: 'rampa-reta', texto: 'A' }, { visual: 'rampa-deslocada', texto: 'B' }],
          correta: 1,
          explicacao: 'Na A, a cor só escurece. Na B, a sombra puxa para o azul e a luz para o amarelo, como acontece com luz de verdade.',
        },
        {
          tipo: 'conceito',
          titulo: 'Rampa: uma cor em vários valores',
          texto: [
            'Uma **rampa** é a sequência de tons de um material, da sombra à luz. Em pixel art, costuma ter de 3 a 6 cores.',
            'Rampas "retas" só mudam o valor (às vezes misturando preto ou branco) e ficam opacas. O **deslocamento de matiz** gira o matiz junto: **sombras mais frias** (para o azul ou roxo) e **luzes mais quentes** (para o amarelo).',
            'É uma regra prática, não uma lei da física. Bons artistas a usam com moderação, mais em superfícies duras que em pele, e alguns preferem pensar em espaços de cor perceptuais. Mas é o melhor ponto de partida.',
          ],
        },
        {
          tipo: 'exemplo',
          titulo: 'Montando a rampa da folha',
          etapas: [
            { texto: 'Escolha a cor do meio, a cor "real" do material: um verde médio.' },
            { texto: 'Para a sombra, escureça **e** gire o matiz para o azul.' },
            { texto: 'Para a luz, clareie **e** gire para o amarelo, com um pouco menos de saturação no extremo.' },
            { texto: 'Confira em cinza: os valores precisam subir sem degraus repetidos.', visual: 'rampa-deslocada' },
          ],
        },
        {
          tipo: 'rampa',
          enunciado: 'Monte uma rampa de 4 cores, do escuro ao claro, com deslocamento de matiz.',
          dica: 'Há verdes "retos" entre as candidatas. Evite que as duas pontas tenham o mesmo matiz.',
          candidatas: ['#4f8f4f', '#d4d86a', '#1f2a3d', '#8fcf8f', '#2f5a3a', '#1d3a1d', '#6e9a3a', '#2f5e2f'],
          tamanho: 4,
          matizMinimo: 30,
          explicacao: 'Valores subindo e matiz girando: a sombra é fria e a luz é quente.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Para escurecer uma cor na sombra, o que tende a ficar "sujo"?',
          opcoes: [{ texto: 'Misturar preto puro.' }, { texto: 'Girar o matiz para o azul e baixar o valor.' }, { texto: 'Usar a cor de um objeto vizinho na sombra.' }],
          corretas: [0],
          explicacao: 'Preto puro tira a saturação e deixa a sombra cinzenta. Girar o matiz mantém a cor viva.',
        },
      ],
      cartoes: [
        { id: '3.2-a', frente: 'O que é uma rampa de cor?', verso: 'A sequência de tons de um material, da sombra à luz (em geral, de 3 a 6 cores).' },
        { id: '3.2-b', frente: 'Deslocamento de matiz em rampas: para onde vão a sombra e a luz?', verso: 'Sombra mais fria (azul/roxo); luz mais quente (amarelo).' },
        { id: '3.2-c', frente: 'Por que evitar escurecer com preto puro?', verso: 'Dessatura e deixa a sombra cinzenta, "suja".' },
      ],
    },

    // ───────────────────────── 3.3
    {
      id: '3.3',
      titulo: 'Paletas limitadas',
      minutos: 8,
      bloom: 'analisar',
      tipo: 'leitura-ativa',
      objetivo: 'Analisar por que limitar a paleta melhora a coerência e como escolher uma.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Quantos tons tinha a tela do Game Boy original?',
          visual: 'gameboy',
          opcoes: [{ texto: '4' }, { texto: '16' }, { texto: '256' }],
          correta: 0,
          explicacao: 'Quatro tons de verde. E jogos inteiros eram perfeitamente legíveis, porque tudo era resolvido com valor.',
        },
        {
          tipo: 'conceito',
          titulo: 'Por que limitar',
          texto: [
            'Os primeiros consoles **impunham** limites de cor. Hoje eles são **escolhidos**: uma paleta curta cria unidade (todos os sprites "conversam"), acelera decisões e obriga a resolver forma com valor.',
            'O **Lospec** reúne milhares de paletas: de hardware antigo (NES, Game Boy, PICO-8) e criadas por artistas. Começar por uma paleta pronta é ótimo para estudar.',
            'Boas paletas têm **valores bem distribuídos** (do quase preto ao quase branco), **rampas** que se cruzam (um tom serve a dois materiais) e pelo menos um **acento** saturado.',
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'Marque TODAS as características de uma boa paleta limitada.',
          opcoes: [
            { texto: 'Valores do quase preto ao quase branco.' },
            { texto: 'Todas as cores com a mesma saturação, bem alta.' },
            { texto: 'Rampas que compartilham tons entre materiais.' },
            { texto: 'Pelo menos um acento que se destaca.' },
            { texto: 'Pelo menos 64 cores, para não faltar.' },
          ],
          corretas: [0, 2, 3],
          explicacao: 'Saturação alta em tudo cansa e tira o destaque do acento. E paleta "limitada" com 64 cores não é limitada.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Você vai começar um jogo novo. Qual é o melhor primeiro passo para a cor?',
          opcoes: [{ texto: 'Desenhar tudo livre e unificar depois.' }, { texto: 'Definir (ou adotar) uma paleta curta antes dos sprites.' }, { texto: 'Usar as cores padrão do editor.' }],
          corretas: [1],
          explicacao: 'Unificar depois custa caro. A paleta definida antes é a "régua" que mantém todos os sprites coerentes.',
        },
      ],
      cartoes: [
        { id: '3.3-a', frente: 'Três vantagens de uma paleta limitada', verso: 'Unidade entre sprites, decisões mais rápidas e forma resolvida com valor.' },
        { id: '3.3-b', frente: 'O que caracteriza uma boa paleta limitada?', verso: 'Valores bem distribuídos, rampas que se cruzam e pelo menos um acento.' },
      ],
    },

    // ───────────────────────── 3.4
    {
      id: '3.4',
      titulo: 'Cor com significado',
      minutos: 10,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Usar cor para comunicar estados sem depender só dela.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Qual barra de status funciona para mais gente?',
          opcoes: [{ visual: 'status-so-cor', texto: 'A' }, { visual: 'status-cor-icone', texto: 'B' }],
          correta: 1,
          explicacao: 'Na A, só a cor diferencia "envenenado" de "normal". Quem não distingue vermelho e verde perde a informação. Na B, ícone e texto também contam a história.',
        },
        {
          tipo: 'conceito',
          titulo: 'Cor carrega significado, mas nunca sozinha',
          texto: [
            'Em interfaces, as cores ganham papéis: **perigo**, **sucesso**, **atenção**, **selecionado**. Mantenha os papéis **consistentes**. Se vermelho é dano, não use vermelho para "comprar".',
            'A WCAG (critério 1.4.1, "Uso de cor") pede que a cor **não seja o único meio** de transmitir informação. Acrescente forma, ícone, texto ou padrão.',
            'Cerca de 8% dos homens e 0,5% das mulheres têm algum tipo de daltonismo, e o mais comum confunde vermelho e verde.',
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'O item raro do inventário é indicado só por uma borda dourada. Como reforçar sem mudar a cor?',
          opcoes: [{ texto: 'Aumentar a saturação do dourado.' }, { texto: 'Acrescentar um ícone de estrela ou um rótulo "raro".' }, { texto: 'Trocar o dourado por roxo.' }],
          corretas: [1],
          explicacao: 'Um segundo canal (forma ou texto) garante a leitura para todos. Trocar de cor só troca o problema.',
        },
        {
          tipo: 'escolha',
          pergunta: 'No seu jogo, vermelho já significa "dano". Onde NÃO usar vermelho?',
          opcoes: [{ texto: 'Barra de vida baixa.' }, { texto: 'Botão "Comprar" da loja.' }, { texto: 'Número de dano sobre o inimigo.' }],
          corretas: [1],
          explicacao: 'Uma ação positiva com a cor do perigo cria hesitação. Consistência de significado é parte da usabilidade.',
        },
      ],
      cartoes: [
        { id: '3.4-a', frente: 'WCAG 1.4.1 "Uso de cor" exige o quê?', verso: 'Que a cor não seja o único meio de transmitir informação.' },
        { id: '3.4-b', frente: 'Como reforçar um estado indicado por cor?', verso: 'Com um segundo canal: ícone, forma, texto ou padrão.' },
      ],
    },

    // ───────────────────────── 3.5
    {
      id: '3.5',
      titulo: 'Contraste acessível',
      minutos: 10,
      bloom: 'avaliar',
      tipo: 'pratica',
      objetivo: 'Avaliar combinações de texto e fundo pela razão de contraste e corrigir as que reprovam.',
      passos: [
        {
          tipo: 'conceito',
          titulo: 'Razão de contraste',
          texto: [
            'A razão de contraste compara a luminância de duas cores e vai de **1:1** (iguais) a **21:1** (preto no branco).',
            'Metas da WCAG: **4,5:1** para texto normal (nível AA), **3:1** para texto grande e elementos gráficos, **7:1** para o nível AAA.',
            'Ela depende quase só do **valor**. Duas cores de matizes opostos podem ter contraste péssimo.',
          ],
        },
        {
          tipo: 'contraste',
          enunciado: 'Escolha texto e fundo para o HUD que passem no nível AA (4,5:1).',
          cores: ['#6f9c93', '#a3b565', '#d9622b', '#f2ead3', '#4a5d23', '#1f1d17', '#b9ae8f'],
          minimo: 4.5,
          amostra: 'Vida 82/100',
          explicacao: 'Repare que os pares que passam juntam um tom bem escuro e um bem claro, qualquer que seja o matiz.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Laranja-ferrugem (#D9622B) sobre papel (#F2EAD3) dá cerca de 3,6:1. Para que esse par serve?',
          opcoes: [{ texto: 'Para qualquer texto.' }, { texto: 'Só para texto grande, ícones e grafismos.' }, { texto: 'Para nada, reprova em tudo.' }],
          corretas: [1],
          explicacao: 'Acima de 3:1 e abaixo de 4,5:1: serve para texto grande e elementos gráficos. É por isso que o Musgo usa ferrugem como fundo de botão, com texto escuro por cima.',
        },
      ],
      cartoes: [
        { id: '3.5-a', frente: 'Metas de contraste da WCAG (AA e AAA)', verso: 'AA: 4,5:1 para texto normal e 3:1 para texto grande e gráficos. AAA: 7:1.' },
        { id: '3.5-b', frente: 'Do que a razão de contraste depende principalmente?', verso: 'Da diferença de luminância (valor), e não do matiz.' },
      ],
    },

    // ───────────────────────── 3.6
    {
      id: '3.6',
      titulo: 'Desafio: sua paleta de 8 cores',
      minutos: 15,
      bloom: 'criar',
      tipo: 'desafio',
      objetivo: 'Criar uma paleta de 8 cores com valores distribuídos, contraste suficiente e temperatura variada.',
      passos: [
        {
          tipo: 'conceito',
          titulo: 'O briefing',
          texto: [
            'Monte a paleta de um jogo pequeno com **8 cores**. O fiscal confere a quantidade, o contraste máximo (pelo menos 7:1, para textos), pelo menos 4 faixas de valor e se há cores quentes e frias.',
            'A prévia aplica sua paleta num HUD: a mais escura vira fundo, a mais clara vira texto, e uma quente vira o acento.',
          ],
        },
        {
          tipo: 'paleta',
          enunciado: 'Escolha 8 cores.',
          quantidade: 8,
          candidatas: [
            '#1a1c2c', '#2b3618', '#1f2a3d', '#3b2a4a', '#5d275d', '#4a5d23', '#2f5a3a', '#8b5a3c',
            '#a8324a', '#b13e53', '#d9622b', '#ef7d57', '#d9a441', '#ffcd75', '#6e9a3a', '#a7f070',
            '#38b764', '#257179', '#3b5dc9', '#41a6f6', '#6f9c93', '#73eff7', '#94b0c2', '#f2ead3',
          ],
        },
        {
          tipo: 'checklist',
          enunciado: 'Autocrítica da paleta:',
          itens: [
            'Em cinza, consigo distinguir pelo menos 4 valores.',
            'Tenho rampas: tons que funcionam como sombra e luz uns dos outros.',
            'Meu acento aparece pouco na paleta, e por isso destaca.',
            'Texto claro sobre o fundo escuro passa de 7:1.',
          ],
        },
        {
          tipo: 'reflexao',
          pergunta: 'Que clima (lugar, hora, emoção) sua paleta evoca, e qual cor é a responsável?',
        },
      ],
      cartoes: [{ id: '3.6-a', frente: 'Quatro critérios rápidos para uma paleta de jogo', verso: 'Valores distribuídos, um par com 7:1 ou mais para texto, quentes e frias, e um acento raro.' }],
    },
  ],
}
