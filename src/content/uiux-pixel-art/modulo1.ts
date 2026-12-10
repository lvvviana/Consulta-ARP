import type { Modulo } from '../../data/modelo'

/** Módulo 1 — Treinar o olhar: percepção visual aplicada a interfaces. */
export const MODULO_1: Modulo = {
  id: 'm1',
  numero: 1,
  titulo: 'Treinar o olhar',
  descricao: 'Hierarquia, Gestalt, contraste, alinhamento e espaço.',
  disponivel: true,
  projeto: 'Crítica escrita de uma tela de inventário.',
  licoes: [
    // ───────────────────────── 1.1
    {
      id: '1.1',
      titulo: 'O que o olho lê primeiro',
      minutos: 8,
      bloom: 'entender',
      tipo: 'leitura-ativa',
      objetivo: 'Explicar como tamanho, contraste, posição e espaço criam hierarquia, e testar uma tela com o "olho apertado".',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Você quer que a pessoa aperte "Jogar". Qual menu resolve isso melhor?',
          opcoes: [{ visual: 'menu-a', texto: 'Menu A' }, { visual: 'menu-b', texto: 'Menu B' }],
          correta: 1,
          explicacao:
            'No B, "Jogar" é maior, tem a única cor quente da tela e vem primeiro. O olho não lê na ordem em que as coisas foram escritas, e sim na ordem do peso visual.',
        },
        {
          tipo: 'conceito',
          titulo: 'Hierarquia visual',
          texto: [
            'Toda tela é uma fila de atenção. **Hierarquia visual** é decidir quem fica na frente dessa fila.',
            'Os quatro controles de peso mais usados: **tamanho**, **contraste** (claro contra escuro, cor saturada contra neutra), **posição** (em idiomas lidos da esquerda para a direita, o topo e a esquerda vêm antes) e **espaço vazio em volta**.',
            'Se tudo grita, nada é ouvido. Dar destaque a uma coisa é, sobretudo, *tirar* destaque do resto.',
          ],
          visual: 'loja-hierarquia',
          legenda: 'Três níveis claros: nome (1º), preço (2º), descrição (3º).',
        },
        {
          tipo: 'conceito',
          titulo: 'O teste do olho apertado',
          texto: [
            'Aperte os olhos ou desfoque a tela. Os detalhes somem e sobram manchas. **A mancha mais forte é o que a pessoa vê primeiro.**',
            'É um teste de 3 segundos que designers usam o tempo todo. Experimente no botão abaixo.',
          ],
          visual: 'menu-borrado',
        },
        {
          tipo: 'exemplo',
          titulo: 'Como um designer resgata um botão perdido',
          etapas: [
            { texto: 'Identifique a ação principal da tela. Aqui é "Jogar". Só pode haver uma.', visual: 'menu-a' },
            { texto: 'Dê à ação principal o maior tamanho e a única cor de destaque.' },
            { texto: 'Rebaixe o resto: "Opções" e "Sair" viram texto simples, sem caixa.' },
            { texto: 'Desfoque e confira: a mancha mais forte agora é "Jogar".', visual: 'menu-b' },
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'Qual destas opções NÃO aumenta o peso visual de um elemento?',
          opcoes: [
            { texto: 'Aumentar o tamanho', porque: 'Tamanho é o controle de peso mais forte.' },
            { texto: 'Aumentar o contraste com o fundo', porque: 'Contraste atrai o olho imediatamente.' },
            { texto: 'Deixar mais espaço vazio em volta', porque: 'Isolamento destaca: o elemento "respira" e se separa do resto.' },
            { texto: 'Colocar mais texto dentro dele', porque: 'Mais texto aumenta o esforço de leitura, não o destaque. Costuma até diluir a mensagem.' },
          ],
          corretas: [3],
          explicacao: 'Tamanho, contraste, posição e espaço controlam o peso. Quantidade de texto não.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Você desfocou a tela de uma loja, e a mancha mais forte é a descrição do item, não o preço. O que isso indica?',
          opcoes: [
            { texto: 'A hierarquia está invertida: um elemento de 3º nível pesa mais que um de 2º.' },
            { texto: 'Nada: desfocar não tem relação com o que a pessoa vê.' },
            { texto: 'Que a fonte deveria ser serifada.' },
          ],
          corretas: [0],
          explicacao: 'O desfoque simula a primeira olhada. Se a ordem das manchas não bate com a ordem de importância, a hierarquia precisa ser refeita.',
        },
      ],
      cartoes: [
        { id: '1.1-a', frente: 'Quais são os 4 controles principais de peso visual?', verso: 'Tamanho, contraste, posição e espaço vazio em volta.' },
        { id: '1.1-b', frente: 'O que o teste do "olho apertado" revela?', verso: 'Desfocando, sobram só manchas. A mais forte é o que a pessoa percebe primeiro.' },
        { id: '1.1-c', frente: 'Por que "se tudo grita, nada é ouvido"?', verso: 'Destaque é relativo: dar ênfase a um item exige reduzir a ênfase dos outros.' },
      ],
    },

    // ───────────────────────── 1.2
    {
      id: '1.2',
      titulo: 'Proximidade e semelhança',
      minutos: 10,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Usar proximidade e semelhança (Gestalt) para agrupar informações sem precisar de caixas e linhas.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Sem pensar muito: quantos grupos você vê aqui?',
          visual: 'pontos-proximidade',
          opcoes: [{ texto: '12 pontos soltos' }, { texto: '3 grupos' }, { texto: '4 colunas' }],
          correta: 1,
          explicacao: 'Os pontos são idênticos. Só o espaço entre eles mudou, e mesmo assim você viu 3 grupos. Isso é a lei da proximidade.',
        },
        {
          tipo: 'conceito',
          titulo: 'Gestalt: o cérebro agrupa antes de ler',
          texto: [
            'Os psicólogos da Gestalt (Wertheimer, Koffka e Köhler, nos anos 1920) mostraram que percebemos **conjuntos** antes de perceber as partes.',
            '**Proximidade**: o que está perto parece relacionado. **Semelhança**: o que tem a mesma cor, forma ou tamanho parece da mesma família.',
            'Em interface, isso quer dizer que **espaço é informação**. A distância entre dois elementos já diz se eles pertencem um ao outro.',
          ],
          visual: 'pontos-semelhanca',
          legenda: 'Mesmo espaçamento, mas a cor cria duas famílias.',
        },
        {
          tipo: 'exemplo',
          titulo: 'Consertando um formulário',
          etapas: [
            { texto: 'O rótulo "Nome" está a meio caminho entre dois campos. A qual deles ele pertence?', visual: 'form-longe' },
            { texto: 'Regra: o rótulo fica mais perto do seu campo do que de qualquer outro elemento.' },
            { texto: 'Resultado: cada par rótulo + campo vira um grupo óbvio, sem caixas nem linhas.', visual: 'form-perto' },
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'Qual formulário é mais claro?',
          opcoes: [{ visual: 'form-longe', texto: 'A' }, { visual: 'form-perto', texto: 'B' }],
          corretas: [1],
          explicacao: 'No B, a distância entre rótulo e campo é menor que a distância entre um par e o próximo. A proximidade faz o agrupamento sozinha.',
        },
        {
          tipo: 'escolha',
          pergunta: 'No HUD, vida, mana e vigor são verdes e as moedas são amarelas. Que princípio faz você ler os três verdes como "meus atributos"?',
          visual: 'hud-semelhanca',
          opcoes: [{ texto: 'Proximidade' }, { texto: 'Semelhança' }, { texto: 'Fechamento' }, { texto: 'Simetria' }],
          corretas: [1],
          explicacao: 'A cor igual cria uma família visual, mesmo com os itens em linhas diferentes. É semelhança.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Qual é a regra prática de espaçamento entre grupos?',
          opcoes: [
            { texto: 'Espaço dentro do grupo menor que o espaço entre grupos.' },
            { texto: 'Espaço igual em tudo, para ficar organizado.' },
            { texto: 'Espaço dentro do grupo maior que o espaço entre grupos.' },
          ],
          corretas: [0],
          explicacao: 'Com espaçamento uniforme, tudo vira um grupo só. Os grupos aparecem quando o espaço interno é menor que o externo.',
        },
      ],
      cartoes: [
        { id: '1.2-a', frente: 'Lei da proximidade (Gestalt)', verso: 'Elementos próximos são percebidos como relacionados.' },
        { id: '1.2-b', frente: 'Lei da semelhança (Gestalt)', verso: 'Elementos com mesma cor, forma ou tamanho são percebidos como da mesma família.' },
        { id: '1.2-c', frente: 'Regra de espaçamento para criar grupos', verso: 'Espaço dentro do grupo < espaço entre grupos.' },
      ],
    },

    // ───────────────────────── 1.3
    {
      id: '1.3',
      titulo: 'Contraste, repetição e alinhamento',
      minutos: 10,
      bloom: 'aplicar',
      tipo: 'pratica',
      objetivo: 'Aplicar os quatro princípios de Robin Williams e verificar se um texto é legível segundo a WCAG.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Mesmo conteúdo, mesmas cores. Qual cartão parece mais bem resolvido?',
          opcoes: [{ visual: 'card-desalinhado', texto: 'A' }, { visual: 'card-alinhado', texto: 'B' }],
          correta: 1,
          explicacao: 'No B, tudo se apoia na mesma linha invisível à esquerda. Alinhamento cria ordem sem acrescentar nada.',
        },
        {
          tipo: 'conceito',
          titulo: 'Os quatro princípios',
          texto: [
            'Robin Williams, em *The Non-Designer\'s Design Book*, resume o básico em quatro princípios:',
            '**Contraste**: se dois elementos não são iguais, faça-os *muito* diferentes. Diferença tímida parece erro.',
            '**Repetição**: repita cores, fontes e formas para criar unidade. O botão principal é sempre igual.',
            '**Alinhamento**: nada vai para a tela ao acaso. Cada elemento se alinha a algum outro.',
            '**Proximidade**: você já viu na lição anterior.',
          ],
        },
        {
          tipo: 'conceito',
          titulo: 'Contraste também é legibilidade',
          texto: [
            'A **WCAG 2.2** (a norma de acessibilidade do W3C) pede contraste de pelo menos **4,5:1** entre texto normal e fundo, e de **3:1** para texto grande e ícones.',
            'Texto cinza-claro sobre bege fica bonito no editor e ilegível no sol, no celular velho ou para quem enxerga pouco.',
          ],
          visual: 'contraste-texto',
          legenda: 'À esquerda ≈ 2,1:1 (reprova). À direita ≈ 13:1 (passa).',
        },
        {
          tipo: 'exemplo',
          titulo: 'Arrumando um cartão de missão',
          etapas: [
            { texto: 'Escolha um eixo: a borda esquerda do conteúdo.', visual: 'card-desalinhado' },
            { texto: 'Alinhe título, texto e botão a esse eixo. Centralize só textos curtos e isolados.' },
            { texto: 'Aumente o contraste do título (tamanho e peso) para que ele se diferencie de verdade do texto.' },
            { texto: 'Repita o estilo do botão em todos os cartões de missão.', visual: 'card-alinhado' },
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'Título em 16 px, texto em 15 px, mesma fonte e mesmo peso. Qual é o problema?',
          opcoes: [
            { texto: 'Contraste tímido: parece descuido, não hierarquia.' },
            { texto: 'Nenhum: é uma diferença sutil e elegante.' },
            { texto: 'A fonte é pequena demais.' },
          ],
          corretas: [0],
          explicacao: 'Se é para ser diferente, tem que ser claramente diferente: tamanho bem maior, peso mais forte ou outra família.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Um texto de ajuda (tamanho normal) tem contraste de 2,8:1 com o fundo. Pela WCAG nível AA, ele…',
          opcoes: [{ texto: 'passa, pois está acima de 2:1.' }, { texto: 'reprova: texto normal precisa de 4,5:1.' }, { texto: 'passa se estiver em negrito.' }],
          corretas: [1],
          explicacao: '4,5:1 para texto normal e 3:1 para texto grande (cerca de 24 px, ou 18,5 px em negrito). 2,8:1 reprova nos dois casos.',
        },
      ],
      cartoes: [
        { id: '1.3-a', frente: 'Os quatro princípios de Robin Williams', verso: 'Contraste, Repetição, Alinhamento e Proximidade.' },
        { id: '1.3-b', frente: 'Contraste mínimo da WCAG AA para texto normal e para texto grande ou ícones', verso: '4,5:1 para texto normal; 3:1 para texto grande e ícones.' },
        { id: '1.3-c', frente: 'O que é um "contraste tímido"?', verso: 'Uma diferença pequena demais entre dois elementos. Parece erro, não intenção.' },
      ],
    },

    // ───────────────────────── 1.4
    {
      id: '1.4',
      titulo: 'Espaço que respira',
      minutos: 10,
      bloom: 'analisar',
      tipo: 'pratica',
      objetivo: 'Analisar uma tela pelos seus grupos e propor espaçamentos com base numa escala fixa.',
      passos: [
        {
          tipo: 'palpite',
          pergunta: 'Qual inventário você escaneia mais rápido?',
          opcoes: [{ visual: 'inventario-apertado', texto: 'A' }, { visual: 'inventario-respira', texto: 'B' }],
          correta: 1,
          explicacao: 'Os itens são os mesmos. No B, o espaço separa a grade, o detalhe do item e as ações, e você entende a tela antes de ler qualquer palavra.',
        },
        {
          tipo: 'conceito',
          titulo: 'Espaço vazio não é desperdício',
          texto: [
            'O espaço em branco (ou negativo) separa grupos, cria ritmo e dá destaque. É a ferramenta de agrupamento mais barata que existe.',
            'Use uma **escala de espaçamento** fixa, como 4, 8, 12, 16, 24, 32, 48. Ela força decisões consistentes. É a mesma lógica da grade de 8 pontos do Material Design.',
            'Conselho de *Refactoring UI*: **comece com espaço demais e vá tirando**. Começar apertado e ir abrindo quase nunca chega lá.',
          ],
        },
        {
          tipo: 'exemplo',
          titulo: 'Analisando o inventário',
          etapas: [
            { texto: 'Liste os grupos da tela: cabeçalho, grade de itens, detalhe do item, ações.', visual: 'inventario-apertado' },
            { texto: 'Dentro da grade os itens são parentes: use 8 px. Entre os grupos, 24 px.' },
            { texto: 'Sem nenhuma linha divisória, os grupos aparecem. O espaço fez o trabalho.', visual: 'inventario-respira' },
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'No inventário apertado, qual problema o espaço resolve primeiro?',
          opcoes: [{ texto: 'Não dá para saber onde termina a grade e começa o detalhe do item.' }, { texto: 'As cores estão erradas.' }, { texto: 'Há itens demais.' }],
          corretas: [0],
          explicacao: 'O primeiro problema é estrutural: sem separação, a pessoa não sabe o que pertence a quê.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Marque TODOS os valores que pertencem a uma escala de base 4.',
          opcoes: [{ texto: '8' }, { texto: '12' }, { texto: '18' }, { texto: '30' }, { texto: '48' }],
          corretas: [0, 1, 4],
          explicacao: '8, 12 e 48 são múltiplos de 4. 18 e 30 são valores "no olho", que acabam gerando pequenas inconsistências por toda a interface.',
        },
      ],
      cartoes: [
        { id: '1.4-a', frente: 'Para que serve o espaço em branco numa interface?', verso: 'Separar grupos, criar ritmo e dar destaque. É agrupamento sem linhas nem caixas.' },
        { id: '1.4-b', frente: 'Por que usar uma escala de espaçamento fixa?', verso: 'Força decisões consistentes (ex.: 4, 8, 12, 16, 24, 32, 48) e evita valores "no olho".' },
        { id: '1.4-c', frente: 'Ao espaçar: começar apertado ou folgado?', verso: 'Folgado, e ir tirando (Refactoring UI).' },
      ],
    },

    // ───────────────────────── 1.5
    {
      id: '1.5',
      titulo: 'Desafio: crítica de uma tela',
      minutos: 15,
      bloom: 'avaliar',
      tipo: 'desafio',
      objetivo: 'Avaliar uma interface real com tudo o que viu no módulo e escrever uma crítica acionável.',
      passos: [
        {
          tipo: 'conceito',
          titulo: 'Como funciona uma crítica de ateliê',
          texto: [
            'Nas escolas de design, a **crítica** (a "crit") é o centro do aprendizado: alguém mostra o trabalho, os outros descrevem, analisam e propõem.',
            'Uma boa crítica **descreve antes de julgar** e sempre liga o problema a uma consequência para quem usa.',
            'Formato: **observo** X → **isso causa** Y → **eu tentaria** Z.',
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'Marque TODOS os problemas reais desta tela.',
          visual: 'inventario-critica',
          opcoes: [
            { texto: 'O texto da descrição tem pouco contraste.' },
            { texto: '"Equipar" e "Destruir" são idênticos e estão colados: alto risco de um clique desastroso.' },
            { texto: 'Os elementos não compartilham um alinhamento.' },
            { texto: 'A tela usa pixel art.', porque: 'Estilo não é problema de usabilidade.' },
            { texto: 'Não há indicação de qual item está selecionado.' },
          ],
          corretas: [0, 1, 2, 4],
          explicacao:
            'Dois deles você vai reencontrar no módulo 5 como heurísticas de Nielsen: "prevenção de erros" (Destruir precisa ser diferente, afastado e confirmado) e "visibilidade do estado do sistema" (qual item está selecionado?).',
        },
        {
          tipo: 'reflexao',
          pergunta: 'Escreva sua crítica desta tela: pelo menos 3 pontos no formato observo → causa → tentaria.',
          apoio: 'Ex.: Observo que "Destruir" tem o mesmo estilo de "Equipar". Isso causa cliques destrutivos por engano. Eu tentaria afastá-lo, deixá-lo em vermelho-baga e pedir confirmação.',
        },
        {
          tipo: 'checklist',
          enunciado: 'Antes de concluir, revise sua crítica:',
          itens: [
            'Descrevi o que vejo antes de julgar.',
            'Cada problema tem uma consequência para quem usa.',
            'Cada problema tem uma proposta concreta.',
            'Coloquei o problema mais grave primeiro.',
          ],
        },
      ],
      cartoes: [
        { id: '1.5-a', frente: 'Formato de uma crítica acionável', verso: 'Observo X → isso causa Y → eu tentaria Z.' },
        { id: '1.5-b', frente: 'Por que "Destruir" ao lado de "Equipar", com o mesmo estilo, é grave?', verso: 'Fere a prevenção de erros: uma ação destrutiva deve ser visualmente diferente, afastada e confirmada.' },
      ],
    },
  ],
}
