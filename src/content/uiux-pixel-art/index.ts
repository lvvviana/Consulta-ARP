import type { Curso, Modulo } from '../../data/modelo'
import { MODULO_1 } from './modulo1'
import { MODULO_2 } from './modulo2'

const planejado = (numero: number, titulo: string, descricao: string, projeto: string, plano: Modulo['plano']): Modulo => ({
  id: `m${numero}`,
  numero,
  titulo,
  descricao,
  disponivel: false,
  licoes: [],
  plano,
  projeto,
})

export const CURSO_UIUX_PIXEL: Curso = {
  slug: 'uiux-pixel-art',
  numero: 1,
  titulo: 'UI/UX Design & Pixel Art',
  subtitulo: 'Do olhar treinado à interface de jogo, um pixel por vez.',
  cor: '#4a5d23',
  nivel: 'iniciante → intermediário',
  projetoFinal:
    'Projetar, desenhar em pixel art e testar com pessoas a interface (HUD, menu e inventário) de um pequeno jogo, do rascunho ao protótipo navegável.',
  metodologia: [
    {
      nome: 'Tarefas inteiras (4C/ID)',
      porque:
        'Design é uma habilidade complexa: as partes só fazem sentido no todo. Cada módulo termina num desafio que é uma versão menor do projeto final. Os exercícios de pixel são a prática das partes que precisam ficar automáticas.',
    },
    {
      nome: 'Palpite antes da lição (pré-teste)',
      porque: 'Tentar responder antes de aprender, mesmo errando, deixa a atenção pronta para o que importa. Errar o palpite não custa esporos.',
    },
    {
      nome: 'Exemplos resolvidos → prática',
      porque: 'Para quem está começando, ver o raciocínio de um especialista passo a passo ensina mais que tentar sozinho. Depois o apoio vai saindo, até o desafio livre.',
    },
    {
      nome: 'Recuperação ativa + repetição espaçada',
      porque:
        'Testar a memória e espaçar o estudo são as duas técnicas com maior utilidade na revisão de Dunlosky et al. (2013). Cada lição gera cartões que o algoritmo FSRS agenda para o momento em que você estaria quase esquecendo. As revisões misturam lições diferentes (prática intercalada).',
    },
    {
      nome: 'Feedback imediato e explicado',
      porque: 'Cada resposta mostra o porquê, inclusive das opções erradas. Feedback que só diz "certo" ou "errado" ensina pouco.',
    },
    {
      nome: 'Crítica de ateliê',
      porque: 'A tradição das escolas de design é aprender criticando e sendo criticado. Os desafios terminam com autocrítica guiada por rubrica e uma reflexão escrita.',
    },
    {
      nome: 'Taxonomia de Bloom',
      porque: 'Cada lição tem um objetivo com verbo de Bloom. Dentro de cada módulo, a progressão vai de entender até avaliar ou criar.',
    },
    {
      nome: 'Gamificação com propósito',
      porque:
        'Esporos premiam acertos e revisões, não tempo de tela. Não há ranking. A sequência tem 1 dia de folga por semana. A ideia é apoiar competência e autonomia, sem pressão.',
    },
  ],
  modulos: [
    MODULO_1,
    MODULO_2,
    planejado(3, 'Cor e paleta limitada', 'Matiz, saturação e valor; rampas; contraste acessível.', 'Paleta de 8 cores para um jogo + HUD em 2 temas.', [
      { titulo: 'Valor manda mais que matiz', bloom: 'entender' },
      { titulo: 'Rampas de cor com deslocamento de matiz', bloom: 'aplicar' },
      { titulo: 'Paletas limitadas (Lospec) e por que limitar', bloom: 'analisar' },
      { titulo: 'Cor com significado: estados e feedback', bloom: 'aplicar' },
      { titulo: 'Contraste acessível e daltonismo', bloom: 'avaliar' },
      { titulo: 'Desafio: sua paleta de 8 cores', bloom: 'criar' },
    ]),
    planejado(4, 'Tipografia e layout de interface', 'Fontes bitmap, escala tipográfica, grid e componentes.', 'Tela de menu completa com componentes reutilizáveis.', [
      { titulo: 'Fontes bitmap e legibilidade em tamanhos pequenos', bloom: 'entender' },
      { titulo: 'Escala tipográfica e ritmo vertical', bloom: 'aplicar' },
      { titulo: 'Grids e a grade de 8 pontos', bloom: 'aplicar' },
      { titulo: 'Componentes e estados (normal, foco, pressionado, desabilitado)', bloom: 'aplicar' },
      { titulo: 'Painéis 9-slice em pixel art', bloom: 'criar' },
    ]),
    planejado(5, 'UX: pessoas, fluxos e testes', 'Pesquisa, fluxos, heurísticas de Nielsen e teste de usabilidade.', 'Avaliação heurística de um jogo real + teste com 5 pessoas.', [
      { titulo: 'Quem joga? Entrevistas e "jobs to be done"', bloom: 'entender' },
      { titulo: 'Fluxos e arquitetura da informação', bloom: 'aplicar' },
      { titulo: 'As 10 heurísticas de Nielsen', bloom: 'analisar' },
      { titulo: 'Avaliação heurística na prática', bloom: 'avaliar' },
      { titulo: 'Teste de usabilidade com 5 pessoas', bloom: 'aplicar' },
      { titulo: 'Sintetizar achados e priorizar', bloom: 'avaliar' },
    ]),
    planejado(6, 'Interface de jogo: projeto final', 'Tipos de UI de jogo, feedback, animação e protótipo.', 'HUD + menu + inventário de um jogo, testado e iterado.', [
      { titulo: 'Diegética, não diegética, espacial e meta', bloom: 'entender' },
      { titulo: 'Feedback e "juice": a UI que responde', bloom: 'aplicar' },
      { titulo: 'Animação de UI em 2 a 4 quadros', bloom: 'criar' },
      { titulo: 'Do rascunho ao protótipo navegável', bloom: 'criar' },
      { titulo: 'Teste, iteração e apresentação (crit final)', bloom: 'avaliar' },
    ]),
  ],
  fontes: [
    { tipo: 'universidade', titulo: 'CS147 — Introduction to Human-Computer Interaction Design', autor: 'Stanford University', url: 'https://hci.stanford.edu/courses/cs147/2024/au' },
    { tipo: 'universidade', titulo: '6.831 — User Interface Design and Implementation', autor: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/6-831-user-interface-design-and-implementation-spring-2011/' },
    { tipo: 'universidade', titulo: 'Four-Component Instructional Design (4C/ID)', autor: 'MIT Open Learning', url: 'https://openlearning.mit.edu/mit-faculty/research-based-learning-findings/four-component-instructional-design-4cid' },
    { tipo: 'documentação', titulo: '10 Usability Heuristics for User Interface Design', autor: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
    { tipo: 'documentação', titulo: 'Web Content Accessibility Guidelines (WCAG) 2.2', autor: 'W3C', url: 'https://www.w3.org/TR/WCAG22/' },
    { tipo: 'documentação', titulo: 'Material Design 3', autor: 'Google', url: 'https://m3.material.io/' },
    { tipo: 'documentação', titulo: 'Human Interface Guidelines', autor: 'Apple', url: 'https://developer.apple.com/design/human-interface-guidelines/' },
    { tipo: 'comunidade', titulo: 'Laws of UX', autor: 'Jon Yablonski', url: 'https://lawsofux.com/' },
    { tipo: 'livro', titulo: 'The Design of Everyday Things (ed. revista, 2013)', autor: 'Don Norman' },
    { tipo: 'livro', titulo: "The Non-Designer's Design Book", autor: 'Robin Williams' },
    { tipo: 'livro', titulo: 'Refactoring UI', autor: 'Adam Wathan & Steve Schoger', url: 'https://www.refactoringui.com/' },
    { tipo: 'livro', titulo: "Don't Make Me Think", autor: 'Steve Krug' },
    { tipo: 'livro', titulo: 'Pixel Logic — A Guide to Pixel Art', autor: 'Michael Azzi', url: 'https://michafrar.gumroad.com/l/pixel-logic' },
    { tipo: 'livro', titulo: 'Pixel Art for Game Developers', autor: 'Daniel Silber (CRC Press)' },
    { tipo: 'livro', titulo: 'Make Your Own Pixel Art', autor: 'Jennifer Dawe & Matthew Humphries (No Starch, 2019)' },
    { tipo: 'comunidade', titulo: 'Pixel art tutorials', autor: 'Pedro Medeiros (saint11)', url: 'https://saint11.org/pixel_articles' },
    { tipo: 'comunidade', titulo: 'Pixelblog', autor: 'Raymond Schlitter (Slynyrd)', url: 'https://www.slynyrd.com/pixelblog-catalogue' },
    { tipo: 'comunidade', titulo: 'Palette List', autor: 'Lospec', url: 'https://lospec.com/palette-list' },
    { tipo: 'comunidade', titulo: 'Game UI Database', autor: 'Edd Coates', url: 'https://www.gameuidatabase.com/' },
    { tipo: 'pesquisa', titulo: 'Beyond the HUD: User Interfaces for Increased Player Immersion in FPS Games', autor: 'Fagerholt & Lorentzon (Chalmers, 2009)' },
    { tipo: 'pesquisa', titulo: 'Improving Students’ Learning With Effective Learning Techniques', autor: 'Dunlosky et al. (2013), Psychological Science in the Public Interest' },
    { tipo: 'pesquisa', titulo: 'Test-Enhanced Learning', autor: 'Roediger & Karpicke (2006), Psychological Science' },
    { tipo: 'pesquisa', titulo: 'The Pretesting Effect', autor: 'Richland, Kornell & Kao (2009), J. of Experimental Psychology: Applied' },
    { tipo: 'pesquisa', titulo: 'Ten Steps to Complex Learning', autor: 'van Merriënboer & Kirschner' },
    { tipo: 'pesquisa', titulo: 'Does Gamification Work? A Literature Review', autor: 'Hamari, Koivisto & Sarsa (2014), HICSS' },
    { tipo: 'pesquisa', titulo: 'A Taxonomy for Learning, Teaching, and Assessing (Bloom revisada)', autor: 'Anderson & Krathwohl (2001)' },
    { tipo: 'documentação', titulo: 'ts-fsrs — Free Spaced Repetition Scheduler', autor: 'Open Spaced Repetition', url: 'https://github.com/open-spaced-repetition/ts-fsrs' },
  ],
}
