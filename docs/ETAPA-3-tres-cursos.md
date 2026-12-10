# Etapa 3: três cursos

Esta etapa teve dois objetivos. Primeiro, continuar o curso Nº 001 com os módulos 3 e 4. Segundo, separar os temas como foi pedido desde o início: **UI/UX no Figma** (Nº 002) e **Pixel Art** (Nº 003) passam a ser cursos independentes.

## 1. O que mudou na biblioteca

| Nº | Curso | Slug | Cor da lombada | Disponível agora |
|---|---|---|---|---|
| 001 | Interface de Jogos em Pixel Art *(antes "UI/UX Design & Pixel Art")* | `uiux-pixel-art` | `#4a5d23` musgo | módulos 1–4 (21 lições) |
| 002 | UI/UX Design no Figma | `figma` | `#7a4a2a` terra queimada | módulo 1 (5 lições) |
| 003 | Pixel Art | `pixel-art` | `#2f5e57` orvalho profundo | módulo 1 (5 lições) |

**Por que renomear o 001:** com dois cursos dedicados ao lado, o 001 vira o curso que *junta* as duas coisas: interface de jogo desenhada em pixel art. O slug não mudou, então o progresso salvo continua valendo.

As cores das lombadas seguem a regra da Etapa 1: todas vêm da família terrosa da identidade. Nada de azul ou roxo saturado.

## 2. Curso 001: módulos 3 e 4

**Módulo 3: Cor para telas e sprites** (6 lições). Valor antes de matiz, rampas com deslocamento de matiz, paletas limitadas (Game Boy, Lospec), cor com significado (sem depender só da cor, WCAG 1.4.1), contraste acessível (WCAG 1.4.3) e o desafio da paleta própria de 8 cores.

**Módulo 4: Tipografia e grade** (5 lições). Fontes bitmap, escala tipográfica (razão 1,25), grade de 8 pontos com auto layout, componentes e estados (normal, sobre, foco, pressionado, desabilitado) e o desafio do painel 9-slice.

Fontes principais: WCAG 2.2 (1.4.1, 1.4.3, 1.4.11), Material 3 (escala de tipo e estados), artigo de hue shifting no GameDev.net, Slynyrd (rampas), Lospec Palette List e Refactoring UI (sistemas de espaço).

## 3. Curso 002: UI/UX Design no Figma

**Pesquisa e cruzamento de fontes.**
- **Ensino do processo:** o Google UX Design Certificate (Coursera), o CS147 de Stanford e o 6.831 do MIT ensinam o processo (empatizar → definir → idear → prototipar → testar) e tratam a ferramenta como meio.
- **Ensino do Figma:** os cursos oficiais (Figma Learn) e a curadoria da Untitled UI ensinam a ferramenta na ordem frames → auto layout → componentes → variáveis → protótipo.
- **Fusão:** o curso começa pela ferramenta, porque ela é a bancada. Depois cada módulo de ferramenta já se conecta a um problema de UX. A sequência converge num estudo de caso.

**Currículo (7 módulos, 36 lições planejadas)**
1. **Figma do zero** *(disponível)*: a mesa de trabalho; camadas que se explicam; auto layout I (fluxo, espaço, padding); auto layout II (hug, fill, fixed); desafio do cartão de produto responsivo.
2. Fundamentos visuais de UI: hierarquia, tipografia, cor funcional, grade de 8 pt, Gestalt.
3. Componentes e variantes: propriedades, estados, aninhamento.
4. Variáveis e design system: tokens primitivos e semânticos, modos claro e escuro, bibliotecas.
5. UX, da pesquisa ao wireframe: entrevistas, síntese, fluxos, arquitetura da informação.
6. Prototipagem e teste: smart animate, heurísticas de Nielsen, teste com 5 pessoas.
7. Entrega e portfólio: Dev Mode, acessibilidade, estudo de caso.

**Projeto final:** um app mobile completo, documentado como estudo de caso.

**Método específico:**
- **Simulador + Figma real.** O simulador de auto layout dá feedback imediato dentro do app. Cada lição termina com uma tarefa no Figma de verdade, conferida por checklist, porque a transferência para a ferramenta real é o que importa.
- **Regras do Figma reproduzidas fielmente.** Um filho em *Fill* transforma o pai em *Fixed* naquele eixo (Figma Help Center, "Guide to auto layout").

## 4. Curso 003: Pixel Art

**Pesquisa e cruzamento de fontes.** Usei a Lospec Pixel School, os tutoriais de Pedro Medeiros (saint11), o Pixelblog de Slynyrd, o livro *Pixel Logic* (Azzi), *Pixel Art for Game Developers* (Silber), *Make Your Own Pixel Art* (Dawe & Humphries) e o curso Pixel Art Fundamentals da GameDev.tv. Todas as fontes concordam na ordem: ferramenta e grade → valor → clusters e limpeza → linhas e curvas → luz e cor → textura e tiles → personagens → animação.

**Currículo (6 módulos, 32 lições planejadas)**
1. **Primeiros pixels** *(disponível)*: sua bancada (Aseprite, LibreSprite, Pixelorama, editor Lospec; modo pixel-perfect); valor antes da cor; clusters e ruído (pixels soltos, banding); formas pequenas pixel-perfect (simetria); desafio da fruta 12×12.
2. Linha, curva e silhueta.
3. Luz, volume e cor.
4. Textura e cenários (tiles, autotile).
5. Personagens.
6. Animação.

**Projeto final:** um kit de jogo animado.

**Método específico:**
- **Prática deliberada** (Ericsson et al., 1993): ciclos curtos com correção automática.
- **Copiar para estudar, depois criar.** O apoio vai sendo retirado (fading) até o desafio livre.

### Sobreposição entre os cursos 001 e 003

O módulo 2 do 001 (pixel art para interface) cobre parte do que os módulos 1 e 2 do 003 cobrem. Por enquanto os cursos são independentes: as lições do 003 têm exercícios e cartões próprios (com IDs prefixados `pa`). Isso fica como decisão a aprovar: veja o fim deste documento.

## 5. Novos tipos de exercício

| Tipo | O que treina | Correção |
|---|---|---|
| `contraste` | escolher texto e fundo até passar no WCAG | cálculo real de luminância relativa |
| `rampa` | ordenar cores por valor, com deslocamento de matiz opcional | luminância estritamente crescente; distância de matiz entre as pontas |
| `paleta` | montar uma paleta de N cores | contraste máximo ≥ 7:1, ≥ 4 faixas de valor, quente e fria; prévia aplicada a um HUD; fica salva na Prancheta |
| `autolayout` | reproduzir um frame-alvo no painel | compara direção, espaço, padding, alinhamento e hug/fill/fixed |
| `pixel` + `previa9slice` | desenhar um painel 9-slice | prévia esticada com `border-image`, a mesma técnica dos motores de jogo |

## 6. Telas para vários cursos

- **Início:** o "continuar" abre o curso em que você estudou por último. Se esse curso não tiver lição liberada, abre o próximo que tiver.
- **Navegação:** "Trilha" leva ao curso ativo.
- **Caderno:** ganhou um seletor de curso (as abas usam a cor da lombada). A Prancheta agora mostra também as paletas salvas, e cada item diz de que curso e lição veio.
- **Herbário:** 4 conquistas novas: Mão no layout, Fruto maduro, Paleta própria e Três trilhas. Agora são 12.

## 7. Verificação

- `tsc -b` e `build:single` passaram.
- Um teste ponta a ponta (Playwright) percorreu **todas as 31 lições disponíveis nos três cursos**. As respostas foram calculadas a partir do próprio conteúdo: rampas e paletas por busca, pixels exatos célula a célula, auto layout configurado no painel. Cada lição chegou à tela de conclusão, sem erro de console.
- Fiz capturas em desktop (1440) e mobile (390) e as revisei. Na revisão, corrigi a ilustração do Figma, que estourava a largura no celular, e o cartão de paleta da Prancheta. Algumas capturas estão em `docs/prototipo/etapa3/`.
