# Musgo · Etapa 1: Fundação

> *Escola de coisas que crescem devagar.*

---

## 1. Nome e conceito

**Musgo.** O musgo é uma das primeiras plantas a colonizar a pedra nua e cresce poucos milímetros por mês. Ele não cresce aos saltos: cresce **todo dia, se houver umidade**. Isso combina com o que a ciência da aprendizagem diz sobre memória: prática distribuída vence maratona, e recuperar o que se aprendeu ("regar") vence reler.

A metáfora guia o produto inteiro, mas **nunca troca o nome das coisas importantes**. "Lição", "módulo" e "revisão" continuam se chamando assim. A metáfora aparece só nas camadas de recompensa:

| Conceito | No Musgo | Por quê |
|---|---|---|
| Sequência (streak) | **Orvalho** (dias seguidos) | o musgo precisa de umidade diária |
| XP | **Esporos** | o que o musgo espalha quando amadurece |
| Conquistas | **Herbário** (espécimes numerados) | coleção, não troféu |
| Página de progresso | **Caderno de campo** | registro de naturalista |
| Mapa de dias estudados | **Canteiro** (de terra a musgo) | você vê o terreno ficar verde |
| Novo curso | **Plantar um curso** | todo curso começa com pesquisa |

**Alternativas descartadas:** *Líquen* (bonito, mas difícil de pronunciar e lembrar), *Terrário* (sugere algo fechado e decorativo), *Brota* (próximo demais de nomes de startups).

---

## 2. Direção visual

### De onde veio a inspiração
- **Guias de campo e herbários antigos** (pranchas botânicas, etiquetas de espécime com número, fita adesiva, régua de escala): deram o sistema de rótulos ("Nº 001"), o herbário de conquistas e a régua sob os títulos.
- **Jogos indie aconchegantes em pixel art**, como *Stardew Valley*, *A Short Hike* e *Celeste*: pixel art usada com calor e personalidade, sem ironia retrô. Daí vêm o mascote, os ícones e a tipografia de interface.
- **Risografia e fanzines**: papel com grão, contorno de tinta, sombra "dura" deslocada (sem desfoque), cores chapadas em poucas tintas.
- **Design editorial** (revistas independentes e catálogos tipo *Whole Earth Catalog*): títulos grandes em serifa, hierarquia de revista em vez de hierarquia de dashboard.
- **Codédex**, que serve de referência de formato (trilhas, prática embutida, mascote, XP), mas não de estética. O Codédex é noturno, neon e arcade. O Musgo é diurno, de papel e terroso.

### O que deliberadamente evitamos (o que tem "cara de IA")
Gradientes roxo e azul, glassmorphism, cantos muito arredondados com sombra difusa, ícones de biblioteca genérica (Lucide/Heroicons), ilustrações 3D "fofinhas", cards brancos flutuando sobre cinza e anel de progresso circular.

### Paleta

| Token | Hex | Papel | Regra de uso |
|---|---|---|---|
| `musgo-700` | `#4A5D23` | **cor principal** | cartão de destaque, módulo concluído, texto de ênfase |
| `musgo-900` | `#2B3618` | navegação | lombada lateral, fundos escuros |
| `musgo-500` | `#6E8436` | progresso | tijolinhos preenchidos |
| `líquen` | `#A3B565` | brilho do musgo | destaques sobre o verde escuro, canteiro |
| `líquen-200` | `#D3DBA6` | marca-texto | sublinhado de títulos, texto secundário sobre musgo |
| `papel` | `#F2EAD3` | fundo base | nunca branco puro |
| `papel-2` | `#E8DDBF` | fundo recuado | trilhos vazios, estados bloqueados |
| `pergaminho` | `#DCCB9F` | cartões secundários | revisão, separadores |
| `terra` | `#8B5A3C` | apoio quente | casco do Bento, pedra do logo |
| `ferrugem` | `#D9622B` | **acento: ação** | só o botão principal da tela e o foco do teclado |
| `ocre` | `#D9A441` | recompensa | esporos, módulo em andamento, carimbos |
| `orvalho` | `#6F9C93` | sequência | gotas do streak (o único "azul" do sistema) |
| `baga` | `#A8324A` | erro | respostas erradas e datas carimbadas |
| `tinta` | `#1F1D17` | texto e contorno | todas as bordas têm 2px de tinta |

**Contraste (WCAG):** tinta sobre papel ≈ 15:1. Papel sobre musgo-700 ≈ 6:1 (AA). Tinta sobre ferrugem ≈ 4,8:1 (AA). **Nunca usar ferrugem como texto sobre papel** (≈ 3,6:1, só serve para texto grande ou grafismos).

**Regra de proporção:** ~70% papel, ~20% musgo, ~10% acentos. Na mesma tela, só um elemento em ferrugem.

### Tipografia
| Uso | Fonte | Por quê |
|---|---|---|
| Títulos | **Young Serif** | serifa pesada e um pouco torta, com voz editorial e calor de livro antigo |
| Interface, números, rótulos | **Pixelify Sans** | fonte pixel legível que conecta o texto à pixel art sem virar pastiche 8-bit |
| Texto corrido | **Atkinson Hyperlegible** | feita pelo Braille Institute para máxima legibilidade, com letras bem distintas (I/l/1, 0/O). Ideal para lições longas |

Todas são livres (OFL) e ficam hospedadas no próprio app (`@fontsource`), então funcionam offline.

### Forma e textura
- **Contorno de 2px de tinta** e **sombra dura de 4px** (sem desfoque). Ao clicar, o botão "afunda" e a sombra some.
- **Cantos de 3px**: carimbo, não bolha.
- **Grão de papel** (ruído SVG multiplicado sobre a página inteira).
- **Costura**: bordas tracejadas para espaços vazios e futuros ("plantar novo curso", lições bloqueadas).
- **Carimbos** inclinados para metadados (nível de Bloom, datas de conquista).
- **Movimento** em `steps()`: anima em quadros, como sprite, e não com easing suave. Tudo é desligado com `prefers-reduced-motion`.

### Iconografia
Ícones desenhados à mão em grade de 9×9 e renderizados como SVG nítido pelo mesmo componente que desenha o mascote (`src/components/Pixel.tsx`). Uma única "mão" desenha tudo, e por isso o conjunto tem unidade. Os ícones atuais são casa, trilha, cartas, caderno, gota, folha, estrela, broto, esporo e cadeado.

### Logo
Um **tufo de musgo sobre uma pedra** em pixel art, ao lado da palavra *musgo* em Young Serif minúscula. A ideia: o conhecimento cresce sobre o que já existe. Funciona sozinho como ícone do app.

### Tom de voz
Um **naturalista amigo**: curioso, caloroso, com humor seco e frases curtas. Explica o porquê ("lembrar agora é o que fixa") em vez de só mandar. Nunca usa culpa ("você perdeu sua sequência!"), nunca infantiliza e usa exclamação com moderação.

- ✅ "Tem 8 cartões esperando. Começa por eles?"
- ✅ "Um dia de folga por semana não quebra a sequência."
- ❌ "Uau!!! Você é incrível! 🔥🔥🔥"
- ❌ "Não desista agora! Sua sequência vai acabar!"

---

## 3. Mascote: Bento, o caracol

Um caracol-bibliotecário em pixel art (22×14 px) com **musgo crescendo no casco**. O caracol representa o progresso lento e constante, e ele carrega a "casa" (o que já aprendeu) consigo.

**Ele reage ao aluno:**
| Estado | Gatilho | Visual |
|---|---|---|
| `neutro` | padrão | olhos abertos |
| `feliz` | estudou hoje | bochecha rosada |
| `festa` | marco ou conquista | olhos dourados e pulinho |
| `sonolento` | 2 ou mais dias sem estudo | olhos fechados, "z z" |

**O musgo do casco (níveis 0 a 3) acompanha a sequência de orvalho**: some quando você para e floresce (pontinhos ferrugem) quando a sequência fica longa. É um termômetro afetivo que não depende de números.

Personalidade: paciente e um pouco pedante com fontes ("isso tem referência?"). Comemora sem exagero. Aparece em balões curtos, nunca bloqueia a tela.

---

## 4. Arquitetura e stack

| Camada | Escolha | Por quê |
|---|---|---|
| Base | **Vite + React 19 + TypeScript** | rápido, tipado, sem servidor obrigatório. App pessoal não precisa de SSR |
| Estilo | **CSS com tokens** (variáveis CSS) | a identidade tem texturas e detalhes que frameworks utilitários tendem a achatar |
| Rotas | hash router simples, depois **React Router** | funciona em hospedagem estática |
| Conteúdo dos cursos | **arquivos tipados no repositório** (`content/<curso>/`, TS/MDX) | versionado no git. Cada curso pesquisado vira um pacote de arquivos revisável |
| Progresso | **Zustand + persistência em `localStorage`** (IndexedDB se crescer) | funciona offline, sem conta |
| Revisão espaçada | **FSRS** (`ts-fsrs`) | algoritmo moderno, usado pelo Anki, mais preciso que o SM-2 |
| Exercícios | motor de componentes por tipo: múltipla escolha, ordenar, **editor de pixel**, crítica de tela (hotspot), comparar A/B, projeto com checklist | cada curso combina os tipos de que precisa |
| Sincronizar (opcional, futuro) | **Supabase** | se quiser usar em vários aparelhos |
| Entrega | **PWA** em hospedagem estática (Vercel, Netlify ou GitHub Pages) | instala no celular e funciona offline |

```
src/
  components/   Pixel (motor de pixel art), Bento, Logo, BarraTijolos …
  screens/      Inicio, Progresso  (Etapa 2: Curso/Trilha, Licao, Revisao)
  data/         modelo.ts (tipos), exemplo.ts (dados do protótipo)
  styles/       tokens.css, global.css, app.css
content/        (Etapa 2) um diretório por curso: trilha, lições, exercícios, fontes
```

**Modelo de dados** (`src/data/modelo.ts`): `Curso → Modulo → Licao`, e cada lição tem um **nível da Taxonomia de Bloom** e um tipo (leitura ativa, prática, desafio, projeto). O progresso fica separado do conteúdo, por isso atualizar um curso não apaga o que o aluno já fez.

---

## 5. Protótipo

- **Início**: saudação com o Bento, "continuar de onde parou" com as próximas lições e o nível de Bloom, sequência de orvalho da semana, revisão do dia (repetição espaçada) e biblioteca com espaço para plantar novos cursos.
- **Caderno de campo (progresso)**: resumo (%, lições, orvalho, esporos), mapa da trilha por módulo com tijolinhos de lição, canteiro das últimas 16 semanas, marcos e herbário de conquistas.
- **Responsivo**: no celular, a lombada lateral vira uma barra de abas no rodapé.

Os dados são de exemplo. **A trilha do curso exibida é provisória** e será substituída pela estrutura que sair da pesquisa da Etapa 2.

Para rodar: `npm install && npm run dev`. Para gerar um HTML único e compartilhável: `npm run build:single` (sai em `dist-single/index.html`).
