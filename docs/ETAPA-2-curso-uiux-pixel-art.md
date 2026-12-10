# Musgo · Etapa 2: Curso Nº 001, UI/UX Design & Pixel Art

## 1. Pesquisa: o que existe e o que se repete

### Fontes consultadas
**Universidades**
- Stanford **CS147**, Introduction to HCI Design ([site](https://hci.stanford.edu/courses/cs147/2024/au)): design centrado no usuário, needfinding, prototipagem, avaliação heurística, teste. Tudo em torno de um projeto em equipe que dura o trimestre inteiro.
- MIT **6.813/6.831**, User Interface Design & Implementation ([OCW](https://ocw.mit.edu/courses/6-831-user-interface-design-and-implementation-spring-2011/)): usabilidade, capacidades humanas, prototipagem, avaliação, tipografia. Projeto em marcos (GR1–GR6).
- MIT Open Learning, resumo do modelo **4C/ID** ([link](https://openlearning.mit.edu/mit-faculty/research-based-learning-findings/four-component-instructional-design-4cid)).

**Normas e documentação**: as [10 heurísticas de Nielsen](https://www.nngroup.com/articles/ten-usability-heuristics/) (NN/g), a [WCAG 2.2](https://www.w3.org/TR/WCAG22/), o [Material Design 3](https://m3.material.io/), as [Human Interface Guidelines da Apple](https://developer.apple.com/design/human-interface-guidelines/) e o [Laws of UX](https://lawsofux.com/).

**Livros de UI/UX**: *The Design of Everyday Things* (Norman), *The Non-Designer's Design Book* (Williams), *Refactoring UI* (Wathan & Schoger) e *Don't Make Me Think* (Krug).

**Pixel art**:
- Livros: [*Pixel Logic*](https://michafrar.gumroad.com/l/pixel-logic) (Azzi), *Pixel Art for Game Developers* (Silber) e *Make Your Own Pixel Art* (Dawe & Humphries).
- Tutoriais: os de [Pedro Medeiros / saint11](https://saint11.org/pixel_articles) e o [Pixelblog do Slynyrd](https://www.slynyrd.com/pixelblog-catalogue).
- Ferramentas de referência: as paletas do [Lospec](https://lospec.com/palette-list) e o [Game UI Database](https://www.gameuidatabase.com/) (mais de 55 mil telas de jogos).
- Pesquisa sobre UI de jogo: *Beyond the HUD* (Fagerholt & Lorentzon, Chalmers, 2009), que propõe a classificação diegética, não diegética, espacial e meta.

### Consensos
1. **UX se aprende em ciclo**: entender as pessoas → idear → prototipar → testar → iterar (Stanford e MIT). Ninguém ensina UX só com teoria. Todos os cursos fortes giram em torno de um projeto.
2. **A base visual é a mesma em todo lugar**: hierarquia, Gestalt (proximidade e semelhança), contraste, alinhamento, espaço e tipografia.
3. **Os fundamentos da pixel art seguem uma ordem estável** nas fontes: escala inteira e grade → linhas limpas (sem jaggies nem pixels dobrados) → curvas → anti-aliasing manual → silhueta e leitura → cor e paleta limitada → animação.
4. **Acessibilidade não é opcional**: contraste de 4,5:1 e 3:1 aparece desde o básico.

### Lacunas (e como o curso as cobre)
- Os cursos de UX ignoram pixel art, e os tutoriais de pixel art ignoram usabilidade. **O curso une os dois** com um projeto que exige ambos: a interface de um jogo em pixel art.
- Os tutoriais de pixel art são ótimos para ver, mas não têm prática verificada. **O Musgo tem um editor de pixel embutido**, com correção automática.
- Quase nenhum curso gratuito trabalha a memória de longo prazo. **Cada lição alimenta a revisão espaçada.**

## 2. Estrutura curricular

**Projeto final:** projetar, desenhar em pixel art e testar com pessoas a interface (HUD, menu e inventário) de um pequeno jogo.

| Módulo | Lições | Desafio do módulo | Status |
|---|---|---|---|
| 1. Treinar o olhar | 1.1 O que o olho lê primeiro · 1.2 Proximidade e semelhança · 1.3 Contraste, repetição e alinhamento · 1.4 Espaço que respira · 1.5 ★ Crítica de uma tela | Crítica escrita de um inventário | **pronto** |
| 2. Grade, pixel e forma | 2.1 A grade é a sua régua · 2.2 Linhas sem serrilhado · 2.3 Curvas e anti-aliasing · 2.4 Silhueta primeiro · 2.5 ★ Ícone 16×16 | Ícone de item de jogo | **pronto** |
| 3. Cor e paleta limitada | valor × matiz · rampas com deslocamento de matiz · paletas limitadas · cor com significado · contraste e daltonismo · ★ paleta de 8 cores | Paleta + HUD em 2 temas | planejado |
| 4. Tipografia e layout | fontes bitmap · escala tipográfica · grade de 8 pontos · componentes e estados · ★ painéis 9-slice | Tela de menu | planejado |
| 5. UX: pessoas, fluxos e testes | entrevistas/JTBD · fluxos e AI · heurísticas de Nielsen · avaliação heurística · teste com 5 pessoas · síntese | Avaliação de um jogo real | planejado |
| 6. Interface de jogo | diegética/não diegética · feedback e "juice" · animação de UI · protótipo · ★ teste e crit final | Projeto final | planejado |

Total: 6 módulos, 32 lições. Cada lição tem objetivo com verbo de Bloom, e dentro de cada módulo a progressão vai de *entender* até *avaliar* ou *criar*. Os dois "trilhos" (olhar de UI e técnica de pixel) se alternam e se encontram nos módulos 3, 4 e 6.

## 3. Metodologias e por que cada uma

| Método | Evidência | Onde aparece no app |
|---|---|---|
| **Tarefas inteiras (4C/ID)** | van Merriënboer & Kirschner, *Ten Steps to Complex Learning* | o desafio de cada módulo é uma miniatura do projeto final; os exercícios de pixel são a prática das partes |
| **Pré-teste (palpite)** | Richland, Kornell & Kao (2009) | toda lição abre com uma pergunta, e errar não custa esporos |
| **Exemplo resolvido → prática** | efeito do exemplo resolvido (Sweller; Renkl) | passo "exemplo resolvido", revelado etapa por etapa |
| **Recuperação ativa + espaçamento** | Dunlosky et al. (2013): as duas técnicas de "alta utilidade"; Roediger & Karpicke (2006) | cartões FSRS a partir do dia seguinte, intercalando lições na revisão |
| **Feedback elaborado** | feedback que explica supera o de certo/errado | cada opção tem seu "porquê" |
| **Crítica de ateliê** | tradição das escolas de design (RISD, Parsons) | desafios com autocrítica por rubrica e reflexão escrita |
| **Gamificação com propósito** | Hamari et al. (2014): o efeito depende do contexto; teoria da autodeterminação | esporos por acerto e revisão (não por tempo), sem ranking, sequência com folga semanal |

**Método avaliado e não adotado agora:** o feedback de pares. Ele faz parte do método de ateliê, mas o app é pessoal. Fica como ideia futura: pedir uma crítica a uma IA ou a um amigo por link.

## 4. O que está funcionando no app

- **Trilha visual** do curso: caminho sinuoso de lições, com desbloqueio sequencial, nós de desafio em losango e módulos futuros listados como "em cultivo". O curso tem ainda as abas **Como este curso ensina** e **Fontes**.
- **Player de lição** em modo foco, com 7 tipos de passo: palpite, conceito, exemplo resolvido, escolha (única ou múltipla), pixel (exato com diferenças destacadas ou livre com "fiscal" automático), checklist e reflexão.
- **Editor de pixel**: paleta, borracha (ou botão direito), desfazer, limpar, prévia em 1× e 3×, e suporte a toque.
- **Revisão espaçada** com FSRS (`ts-fsrs`): fila intercalada, quatro notas com o intervalo previsto, atalhos de teclado e modo "treino livre" que não mexe na agenda.
- **Progresso real** salvo no navegador: porcentagem, lições, módulos, sequência de orvalho (com 1 folga a cada 7 dias), recorde, canteiro de 16 semanas, marcos com datas, 8 conquistas e uma "prancheta" com seus desenhos e críticas.
- O **Bento** reage ao estado real: feliz se você estudou hoje, sonolento depois de 2 dias sem estudar, com o musgo do casco acompanhando a sequência.
