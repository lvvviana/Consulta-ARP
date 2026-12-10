import type { Curso, Modulo } from '../../data/modelo'
import { FIGMA_M1 } from './modulo1'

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

export const CURSO_FIGMA: Curso = {
  slug: 'figma',
  numero: 2,
  titulo: 'UI/UX Design no Figma',
  subtitulo: 'Da pesquisa ao protótipo testado, com o Figma como bancada.',
  cor: '#7a4a2a',
  nivel: 'iniciante → intermediário',
  projetoFinal:
    'Um aplicativo mobile completo como estudo de caso: pesquisa com pessoas, fluxos, wireframes, design system com variáveis, protótipo navegável testado com 5 pessoas e apresentação no portfólio.',
  metodologia: [
    {
      nome: 'Ferramenta a serviço do processo',
      porque:
        'O certificado de UX do Google e o CS147 de Stanford ensinam o processo (empatizar → definir → idear → prototipar → testar) com a ferramenta como meio. Aqui o Figma entra primeiro porque é a bancada, mas cada módulo de ferramenta já aponta para o problema de UX que ele resolve.',
    },
    {
      nome: 'Faça no Figma de verdade',
      porque:
        'Simuladores dentro do app (como o de auto layout) dão feedback imediato e preparam o músculo. Mas cada lição termina com uma tarefa curta no Figma real, conferida por checklist. É a transferência que importa (aprendizagem situada).',
    },
    {
      nome: 'Tarefas inteiras (4C/ID)',
      porque: 'Cada módulo fecha com um desafio que é um pedaço do estudo de caso final. Ao terminar o curso, você não tem exercícios soltos: tem um projeto.',
    },
    {
      nome: 'Palpite antes da lição',
      porque: 'Responder antes de aprender, mesmo errando, prepara a atenção (efeito do pré-teste, Richland et al., 2009).',
    },
    {
      nome: 'Recuperação ativa + repetição espaçada',
      porque: 'Atalhos, regras de auto layout e heurísticas viram cartões agendados pelo FSRS, misturados com os dos outros cursos (prática intercalada).',
    },
    {
      nome: 'Crítica e teste com pessoas',
      porque: 'Design de interface só se avalia com alguém usando. Os desafios terminam com rubrica e reflexão, e os módulos de UX exigem testar com gente de verdade (5 pessoas bastam para achar a maioria dos problemas, segundo a NN/g).',
    },
  ],
  modulos: [
    FIGMA_M1,
    planejado(2, 'Fundamentos visuais de UI', 'Hierarquia, tipografia, cor, espaçamento e grids aplicados a telas.', 'Redesenhar uma tela real com problemas de hierarquia.', [
      { titulo: 'Hierarquia: tamanho, peso e cor', bloom: 'entender' },
      { titulo: 'Tipografia de interface e escala', bloom: 'aplicar' },
      { titulo: 'Cor funcional e contraste (WCAG)', bloom: 'aplicar' },
      { titulo: 'Espaçamento em 8 pt e layout grids', bloom: 'aplicar' },
      { titulo: 'Proximidade, alinhamento e Gestalt', bloom: 'analisar' },
      { titulo: 'Desafio: redesenho de tela', bloom: 'criar' },
    ]),
    planejado(3, 'Componentes e variantes', 'Componentes, instâncias, propriedades, variantes e estados interativos.', 'Biblioteca de botões, campos e cartões com todos os estados.', [
      { titulo: 'Componente principal e instâncias', bloom: 'entender' },
      { titulo: 'Propriedades: texto, booleano, troca de instância', bloom: 'aplicar' },
      { titulo: 'Variantes e estados (padrão, hover, foco, desabilitado)', bloom: 'aplicar' },
      { titulo: 'Componentes aninhados sem dor de cabeça', bloom: 'analisar' },
      { titulo: 'Desafio: kit de formulário', bloom: 'criar' },
    ]),
    planejado(4, 'Variáveis e design system', 'Tokens de cor, número e texto; modos claro/escuro; estilos e bibliotecas.', 'Mini design system com tema claro e escuro.', [
      { titulo: 'Tokens: primitivos e semânticos', bloom: 'entender' },
      { titulo: 'Variáveis de cor e modos', bloom: 'aplicar' },
      { titulo: 'Variáveis de número: espaço e raio', bloom: 'aplicar' },
      { titulo: 'Publicar e consumir uma biblioteca', bloom: 'aplicar' },
      { titulo: 'Documentar componentes', bloom: 'avaliar' },
      { titulo: 'Desafio: tema escuro em 10 minutos', bloom: 'criar' },
    ]),
    planejado(5, 'UX: da pesquisa ao wireframe', 'Entrevistas, personas e jobs, fluxos, arquitetura da informação e wireframes.', 'Pesquisa + fluxo + wireframes do app do projeto final.', [
      { titulo: 'Entrevistar sem induzir', bloom: 'aplicar' },
      { titulo: 'Síntese: mapa de afinidade e jobs to be done', bloom: 'analisar' },
      { titulo: 'Jornada e fluxo de usuário (FigJam)', bloom: 'aplicar' },
      { titulo: 'Arquitetura da informação e navegação', bloom: 'analisar' },
      { titulo: 'Wireframes de baixa fidelidade', bloom: 'criar' },
    ]),
    planejado(6, 'Prototipagem e teste', 'Protótipo navegável, smart animate, componentes interativos e teste de usabilidade.', 'Protótipo testado com 5 pessoas e iterado.', [
      { titulo: 'Conexões, gatilhos e overlays', bloom: 'aplicar' },
      { titulo: 'Smart animate e componentes interativos', bloom: 'aplicar' },
      { titulo: 'As 10 heurísticas de Nielsen', bloom: 'analisar' },
      { titulo: 'Roteiro de teste de usabilidade', bloom: 'criar' },
      { titulo: 'Conduzir, observar, priorizar', bloom: 'avaliar' },
    ]),
    planejado(7, 'Entrega e portfólio', 'Dev Mode, handoff, acessibilidade na entrega e estudo de caso.', 'Estudo de caso publicado.', [
      { titulo: 'Dev Mode e especificações', bloom: 'aplicar' },
      { titulo: 'Checklist de acessibilidade antes de entregar', bloom: 'avaliar' },
      { titulo: 'Contar o processo: estrutura de estudo de caso', bloom: 'criar' },
      { titulo: 'Crit final', bloom: 'avaliar' },
    ]),
  ],
  fontes: [
    { tipo: 'documentação', titulo: 'Guide to auto layout', autor: 'Figma Help Center', url: 'https://help.figma.com/hc/en-us/articles/360040451373' },
    { tipo: 'documentação', titulo: 'Figma Learn: cursos e guias oficiais', autor: 'Figma Help Center', url: 'https://help.figma.com/hc/en-us' },
    { tipo: 'documentação', titulo: 'Guide to variables in Figma', autor: 'Figma Help Center', url: 'https://help.figma.com/hc/en-us/articles/15339657135383' },
    { tipo: 'universidade', titulo: 'Google UX Design Professional Certificate', autor: 'Google / Coursera', url: 'https://www.coursera.org/professional-certificates/google-ux-design' },
    { tipo: 'universidade', titulo: 'CS147 — Introduction to Human-Computer Interaction Design', autor: 'Stanford University', url: 'https://hci.stanford.edu/courses/cs147/2024/au' },
    { tipo: 'universidade', titulo: '6.831 — User Interface Design and Implementation', autor: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/6-831-user-interface-design-and-implementation-spring-2011/' },
    { tipo: 'documentação', titulo: '10 Usability Heuristics for User Interface Design', autor: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
    { tipo: 'documentação', titulo: 'Why You Only Need to Test with 5 Users', autor: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/' },
    { tipo: 'documentação', titulo: 'Web Content Accessibility Guidelines (WCAG) 2.2', autor: 'W3C', url: 'https://www.w3.org/TR/WCAG22/' },
    { tipo: 'documentação', titulo: 'Material Design 3', autor: 'Google', url: 'https://m3.material.io/' },
    { tipo: 'documentação', titulo: 'Human Interface Guidelines', autor: 'Apple', url: 'https://developer.apple.com/design/human-interface-guidelines/' },
    { tipo: 'comunidade', titulo: 'Best free Figma courses', autor: 'Untitled UI', url: 'https://www.untitledui.com/blog/best-free-figma-courses' },
    { tipo: 'comunidade', titulo: 'Laws of UX', autor: 'Jon Yablonski', url: 'https://lawsofux.com/' },
    { tipo: 'livro', titulo: 'Refactoring UI', autor: 'Adam Wathan & Steve Schoger', url: 'https://www.refactoringui.com/' },
    { tipo: 'livro', titulo: "Don't Make Me Think", autor: 'Steve Krug' },
    { tipo: 'livro', titulo: 'The Design of Everyday Things (ed. revista, 2013)', autor: 'Don Norman' },
    { tipo: 'livro', titulo: 'Atomic Design', autor: 'Brad Frost', url: 'https://atomicdesign.bradfrost.com/' },
    { tipo: 'livro', titulo: 'Just Enough Research', autor: 'Erika Hall' },
    { tipo: 'pesquisa', titulo: 'The Pretesting Effect', autor: 'Richland, Kornell & Kao (2009)' },
    { tipo: 'pesquisa', titulo: 'Ten Steps to Complex Learning', autor: 'van Merriënboer & Kirschner' },
    { tipo: 'pesquisa', titulo: 'Improving Students’ Learning With Effective Learning Techniques', autor: 'Dunlosky et al. (2013)' },
  ],
}
