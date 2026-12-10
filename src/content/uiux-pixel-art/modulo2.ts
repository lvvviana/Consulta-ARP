import type { Modulo } from '../../data/modelo'
import { MAPAS } from './mapas'

/** Módulo 2 — Grade, pixel e forma: os fundamentos técnicos da pixel art. */
export const MODULO_2: Modulo = {
  id: 'm2',
  numero: 2,
  titulo: 'Grade, pixel e forma',
  descricao: 'Escala, linhas limpas, curvas, anti-aliasing e silhueta.',
  disponivel: true,
  projeto: 'Ícone 16×16 de um item de jogo.',
  licoes: [
    // ───────────────────────── 2.1
    {
      id: '2.1',
      titulo: 'A grade é a sua régua',
      minutos: 8,
      bloom: 'entender',
      tipo: 'leitura-ativa',
      objetivo: 'Explicar o que define a pixel art, por que ampliamos só por números inteiros, e usar o editor.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Seu sprite tem 16×16 px. Qual ampliação mantém os pixels nítidos?',
          opcoes: [{ texto: '1,5×' }, { texto: '2,5×' }, { texto: '3×' }, { texto: 'Qualquer uma, o navegador resolve.' }],
          correta: 2,
          explicacao: 'Só escalas inteiras (2×, 3×, 4×…) transformam cada pixel num bloco do mesmo tamanho. Nas quebradas, o computador precisa inventar pixels.',
        },
        {
          tipo: 'conceito',
          titulo: 'O pixel como unidade visível',
          texto: [
            'Pixel art é desenhar com o **pixel como unidade visível**, em resolução baixa e com paleta limitada. Cada pixel é uma decisão.',
            'Trabalha-se pequeno (16×16, 32×32) e se **amplia por números inteiros**, com interpolação "vizinho mais próximo". Na escala 1,5×, alguns pixels viram 1 e outros viram 2, ou tudo vira borrão.',
          ],
          visual: 'escala',
          legenda: 'O mesmo ícone em 1×, 2× e 3×. Na última, o borrão de uma escala quebrada.',
        },
        {
          tipo: 'conceito',
          titulo: 'Ferramentas',
          texto: [
            'Fora daqui, os editores mais usados são o **Aseprite** (padrão da indústria, pago e de código aberto), o **Pixelorama** (gratuito) e o **Lospec Pixel Editor** (no navegador).',
            'No Musgo há um editor embutido: **clique ou arraste para pintar**, use a borracha (ou o botão direito) para apagar e "Desfazer" para voltar.',
          ],
        },
        {
          tipo: 'pixel',
          enunciado: 'Aquecimento: copie o coração do modelo, pixel por pixel.',
          dica: 'Comece pelo contorno escuro e depois preencha.',
          paleta: ['k', 'r'],
          inicial: MAPAS.vazio(8, 7),
          referencia: MAPAS.coracao,
          verificacao: { modo: 'exato', alvo: MAPAS.coracao, explicacao: 'Copiar com precisão treina a coordenação com a grade e o olhar para cada pixel.' },
        },
        {
          tipo: 'escolha',
          pergunta: 'No CSS, qual propriedade impede o navegador de borrar pixel art ampliada?',
          opcoes: [{ texto: 'image-rendering: pixelated' }, { texto: 'filter: sharpen' }, { texto: 'font-smooth: never' }],
          corretas: [0],
          explicacao: '`image-rendering: pixelated` usa o vizinho mais próximo ao ampliar. As outras duas opções não existem para isso.',
        },
      ],
      cartoes: [
        { id: '2.1-a', frente: 'Por que ampliar pixel art só por números inteiros?', verso: 'Para cada pixel virar um bloco igual. Escalas quebradas geram pixels de tamanhos diferentes ou borrão.' },
        { id: '2.1-b', frente: 'O que caracteriza a pixel art?', verso: 'O pixel como unidade visível, resolução baixa e paleta limitada: cada pixel é uma decisão.' },
        { id: '2.1-c', frente: 'Propriedade CSS para ampliar pixel art sem borrar', verso: 'image-rendering: pixelated' },
      ],
    },

    // ───────────────────────── 2.2
    {
      id: '2.2',
      titulo: 'Linhas sem serrilhado',
      minutos: 12,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Desenhar linhas com degraus regulares e sem pixels dobrados.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Qual linha parece mais lisa?',
          opcoes: [{ visual: 'linha-limpa', texto: 'A' }, { visual: 'linha-irregular', texto: 'B' }],
          correta: 0,
          explicacao: 'A linha A tem degraus todos do mesmo tamanho (2 pixels). Na B, eles variam (2, 3, 1, 3…), e o olho vê dentes.',
        },
        {
          tipo: 'conceito',
          titulo: 'Ângulos limpos',
          texto: [
            'Num grid, toda linha inclinada vira uma escada. Ela parece lisa quando os degraus seguem um **padrão regular**: 1:1 (diagonal), 2:1, 3:1…',
            'Degraus irregulares criam **"jaggies"**, dentes que o olho percebe como erro. Em sprites, prefira os ângulos limpos. Quando precisar de outro ângulo, alterne de forma regular (2, 3, 2, 3…).',
          ],
          visual: 'degraus',
          legenda: '1:1, 2:1 e 3:1: segmentos sempre do mesmo tamanho.',
        },
        {
          tipo: 'conceito',
          titulo: 'Pixels dobrados',
          texto: [
            'Outro erro comum são os **pixels dobrados** nas quinas dos degraus. Eles deixam a linha grossa e irregular.',
            'Uma linha de 1 pixel deve tocar o pixel seguinte **apenas pela quina**, nunca formando um "L".',
          ],
          visual: 'dobrados',
          legenda: 'Antes: cotovelos em L. Depois: só quinas.',
        },
        {
          tipo: 'pixel',
          enunciado: 'Complete a linha 2:1 entre as pontas que já estão desenhadas.',
          dica: 'Cada degrau tem 2 pixels na horizontal e sobe 1.',
          paleta: ['k'],
          inicial: MAPAS.linha21Inicio,
          verificacao: { modo: 'exato', alvo: MAPAS.linha21, explicacao: 'Seis degraus de 2 pixels: uma linha 2:1 perfeita.' },
        },
        {
          tipo: 'pixel',
          enunciado: 'Limpe a diagonal: apague os pixels dobrados.',
          dica: 'Use a borracha. Sobra um pixel por linha.',
          paleta: ['k'],
          inicial: MAPAS.diagonalDobrada,
          verificacao: { modo: 'exato', alvo: MAPAS.diagonal, explicacao: 'Sem os cotovelos, a diagonal fica fina e nítida.' },
        },
        {
          tipo: 'escolha',
          pergunta: 'Uma linha com degraus de 3, 3, 2, 3, 3 pixels é…',
          opcoes: [{ texto: 'lisa, pois é quase regular.' }, { texto: 'irregular: o 2 quebra o ritmo e vira um dente visível.' }, { texto: 'uma curva.' }],
          corretas: [1],
          explicacao: 'O olho é muito sensível a quebras de padrão. Um degrau diferente no meio de uma linha reta salta à vista.',
        },
      ],
      cartoes: [
        { id: '2.2-a', frente: 'O que faz uma linha de pixel parecer lisa?', verso: 'Degraus regulares: 1:1, 2:1, 3:1… sempre do mesmo tamanho.' },
        { id: '2.2-b', frente: 'O que são "jaggies"?', verso: 'Degraus irregulares numa linha, que o olho lê como dentes ou erro.' },
        { id: '2.2-c', frente: 'O que são pixels dobrados?', verso: 'Pixels extras nas quinas que formam "L" e engrossam a linha. Linhas finas tocam só pela quina.' },
      ],
    },

    // ───────────────────────── 2.3
    {
      id: '2.3',
      titulo: 'Curvas e anti-aliasing à mão',
      minutos: 12,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Construir curvas com segmentos graduais e suavizá-las com anti-aliasing manual no lugar certo.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Qual curva é mais suave?',
          opcoes: [{ visual: 'curva-suave', texto: 'A' }, { visual: 'curva-quebrada', texto: 'B' }],
          correta: 0,
          explicacao: 'Na A, os segmentos diminuem e depois crescem de forma gradual (4, 2, 1, 1, 2, 4). Na B, a sequência 4, 1, 3 vai e volta.',
        },
        {
          tipo: 'conceito',
          titulo: 'Curvas: segmentos em ordem',
          texto: [
            'Numa curva, os segmentos devem **crescer ou diminuir aos poucos**, sem ir e voltar. Uma sequência como 4-2-1-1-2-4 lê como arco. Já 4-1-3 lê como amassado.',
          ],
        },
        {
          tipo: 'conceito',
          titulo: 'Anti-aliasing manual',
          texto: [
            '**Anti-aliasing (AA) manual** é colocar pixels de tom intermediário nos degraus, para "enganar" o olho e suavizar a escada. Ao contrário do AA automático, quem decide onde é você.',
            'Regras práticas: (1) use AA nos **degraus maiores**, onde o dente aparece mais; (2) use poucos pixels; (3) evite AA no **contorno externo** de sprites que vão sobre fundos variados, porque o tom intermediário só combina com um fundo.',
          ],
          visual: 'aa-antes-depois',
          legenda: 'Sem AA e com AA: 4 pixels de tom médio nos degraus maiores.',
        },
        {
          tipo: 'pixel',
          enunciado: 'Suavize o arco: coloque exatamente 4 pixels de tom médio, um em cada degrau maior.',
          dica: 'Coloque o pixel logo depois do fim de cada segmento longo, na mesma linha (ou coluna) dele.',
          paleta: ['k', 'h'],
          inicial: MAPAS.curva,
          verificacao: { modo: 'exato', alvo: MAPAS.curvaAA, explicacao: 'Os pixels médios preenchem a quina dos degraus longos: a curva parece mais redonda sem engrossar.' },
        },
        {
          tipo: 'escolha',
          pergunta: 'Seu personagem aparece sobre céu claro e caverna escura. Vale fazer AA no contorno externo?',
          opcoes: [
            { texto: 'Sim, sempre.' },
            { texto: 'Não: o tom intermediário só funciona com um fundo. Prefira AA nas linhas internas.' },
            { texto: 'Sim, usando branco.' },
          ],
          corretas: [1],
          explicacao: 'O AA mistura a cor da linha com a do fundo. Se o fundo muda, o pixel médio vira uma "auréola" errada.',
        },
      ],
      cartoes: [
        { id: '2.3-a', frente: 'Regra das curvas em pixel art', verso: 'Os segmentos crescem ou diminuem gradualmente (ex.: 4-2-1-1-2-4), sem ir e voltar.' },
        { id: '2.3-b', frente: 'Onde aplicar anti-aliasing manual?', verso: 'Nos degraus maiores, com poucos pixels de tom intermediário.' },
        { id: '2.3-c', frente: 'Por que evitar AA no contorno externo?', verso: 'O tom intermediário depende do fundo. Sobre fundos variados, ele vira uma auréola errada.' },
      ],
    },

    // ───────────────────────── 2.4
    {
      id: '2.4',
      titulo: 'Silhueta primeiro',
      minutos: 10,
      bloom: 'analisar',
      tipo: 'pratica',
      objetivo: 'Analisar a legibilidade de um sprite pela silhueta e seguir a ordem de construção profissional.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Só pela sombra: qual destes é obviamente uma espada?',
          opcoes: [{ visual: 'silhueta-boa', texto: 'A' }, { visual: 'silhueta-ruim', texto: 'B' }],
          correta: 0,
          explicacao: 'A guarda larga e a lâmina fina formam uma cruz inconfundível. A B virou um retângulo: poderia ser qualquer coisa.',
        },
        {
          tipo: 'conceito',
          titulo: 'A silhueta carrega a identidade',
          texto: [
            'Em sprites pequenos, se o objeto pintado todo de preto não é reconhecível, **nenhuma cor vai salvá-lo**. Designers de personagens testam silhuetas antes de qualquer detalhe.',
            '**Exagere** as partes que identificam o objeto (a guarda da espada, o gargalo da poção) e simplifique o resto.',
            'Sempre confira em **1× (tamanho real)**. Detalhe que só existe com zoom é ruído.',
          ],
        },
        {
          tipo: 'exemplo',
          titulo: 'Uma poção, do zero',
          etapas: [
            { texto: '1. Silhueta: rolha, gargalo estreito, corpo redondo. Já se lê "poção".', visual: 'pocao-1' },
            { texto: '2. Contorno: linhas limpas, curvas graduais no corpo.', visual: 'pocao-2' },
            { texto: '3. Cor base: uma cor por material (rolha, vidro, líquido).', visual: 'pocao-3' },
            { texto: '4. Luz e sombra: um brilho no vidro e o líquido mais escuro embaixo.', visual: 'pocao-4' },
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'A silhueta do seu ícone de chave parece um retângulo. O que fazer primeiro?',
          opcoes: [{ texto: 'Adicionar brilho.' }, { texto: 'Exagerar os dentes e o anel para a forma ficar inconfundível.' }, { texto: 'Usar mais cores.' }],
          corretas: [1],
          explicacao: 'Problema de forma se resolve na forma. Cor e brilho vêm depois.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Qual é a ordem recomendada para construir um sprite?',
          opcoes: [
            { texto: 'Cor → sombra → silhueta' },
            { texto: 'Silhueta → contorno → cor base → luz e sombra' },
            { texto: 'Detalhes → contorno → cor' },
          ],
          corretas: [1],
          explicacao: 'Do geral para o particular. Cada etapa só vale a pena se a anterior está resolvida.',
        },
      ],
      cartoes: [
        { id: '2.4-a', frente: 'O que é o teste de silhueta?', verso: 'Pintar o sprite de uma cor só: se não for reconhecível, a forma precisa mudar antes de qualquer cor.' },
        { id: '2.4-b', frente: 'Ordem de construção de um sprite', verso: 'Silhueta → contorno → cor base → luz e sombra.' },
        { id: '2.4-c', frente: 'Por que conferir o sprite em 1×?', verso: 'É o tamanho real. Detalhes que só aparecem com zoom são ruído.' },
      ],
    },

    // ───────────────────────── 2.5
    {
      id: '2.5',
      titulo: 'Desafio: um ícone 16×16',
      minutos: 20,
      bloom: 'criar',
      tipo: 'desafio',
      objetivo: 'Criar um ícone de item de jogo legível em 16×16, aplicando silhueta, linhas, curvas e paleta curta.',
      passos: [
        {
          tipo: 'conceito',
          titulo: 'O briefing',
          texto: [
            'Crie um **ícone 16×16 de um item de jogo**: poção, chave, moeda, cogumelo, pergaminho… você escolhe.',
            'Restrições: **contorno escuro + até 4 cores**. Siga a ordem: silhueta → contorno → cor base → luz.',
            'O fiscal automático confere a quantidade de cores, os pixels órfãos e o preenchimento. O resto é com o seu olho, e com o checklist no fim.',
          ],
        },
        {
          tipo: 'pixel',
          enunciado: 'Desenhe seu ícone.',
          dica: 'Olhe a prévia em 1× de vez em quando. É lá que o ícone vai viver.',
          paleta: ['k', 'h', 'c', 'w', 'm', 'g', 'l', 's', 'S', 'o', 'r', 'R', 'd'],
          inicial: MAPAS.vazio(16, 16),
          verificacao: { modo: 'livre', maxCores: 5, minPreenchido: 30 },
        },
        {
          tipo: 'checklist',
          enunciado: 'Autocrítica: só marque o que for verdade.',
          itens: [
            'A silhueta é reconhecível pintada de uma cor só.',
            'Na prévia em 1×, dá para entender o que é.',
            'Não há pixels dobrados no contorno.',
            'As curvas seguem segmentos graduais.',
            'Usei no máximo 4 cores além do contorno.',
          ],
        },
        {
          tipo: 'reflexao',
          pergunta: 'O que você mudaria neste ícone se tivesse mais 10 minutos?',
          apoio: 'Essa resposta vira o ponto de partida da próxima versão. Iterar faz parte do processo.',
        },
      ],
      cartoes: [{ id: '2.5-a', frente: 'Critérios de um bom ícone pequeno', verso: 'Silhueta legível, leitura em 1×, linhas limpas, curvas graduais e paleta curta.' }],
    },
  ],
}
