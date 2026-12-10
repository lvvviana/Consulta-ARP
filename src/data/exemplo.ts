import type { Curso, EstadoAluno, Licao } from './modelo'

/**
 * DADOS DE EXEMPLO para o protótipo da Etapa 1.
 * A trilha abaixo é PROVISÓRIA: a estrutura definitiva do curso
 * sai da pesquisa da Etapa 2.
 */

const l = (id: string, titulo: string, minutos: number, bloom: Licao['bloom'], tipo: Licao['tipo'] = 'pratica'): Licao => ({
  id,
  titulo,
  minutos,
  bloom,
  tipo,
})

const aDefinir = (mod: number, n: number): Licao[] =>
  Array.from({ length: n }, (_, i) => l(`${mod}.${i + 1}`, `Lição ${mod}.${i + 1}`, 10, 'aplicar'))

export const CURSO_UIUX_PIXEL: Curso = {
  slug: 'uiux-pixel-art',
  titulo: 'UI/UX Design & Pixel Art',
  subtitulo: 'Do olhar treinado à interface de jogo, um pixel por vez.',
  cor: '#4a5d23',
  nivel: 'iniciante → avançado',
  modulos: [
    {
      id: 'm1',
      numero: 1,
      titulo: 'Treinar o olhar',
      descricao: 'Percepção, Gestalt e hierarquia visual.',
      licoes: [
        l('1.1', 'O que o olho lê primeiro', 8, 'entender', 'leitura-ativa'),
        l('1.2', 'Proximidade e agrupamento', 10, 'aplicar'),
        l('1.3', 'Contraste conta uma história', 10, 'analisar'),
        l('1.4', 'Hierarquia em 3 níveis', 12, 'aplicar'),
        l('1.5', 'Crítica guiada: telas reais', 15, 'avaliar', 'desafio'),
      ],
    },
    {
      id: 'm2',
      numero: 2,
      titulo: 'Grade, pixel e forma',
      descricao: 'Linhas limpas, curvas e silhuetas legíveis.',
      licoes: [
        l('2.1', 'A grade é a sua régua', 8, 'entender', 'leitura-ativa'),
        l('2.2', 'Linhas sem "jaggies"', 10, 'aplicar'),
        l('2.3', 'Anti-aliasing à mão', 12, 'aplicar'),
        l('2.4', 'Silhueta primeiro', 12, 'analisar'),
        l('2.5', 'Desafio: um ícone 16×16', 20, 'criar', 'desafio'),
      ],
    },
    { id: 'm3', numero: 3, titulo: 'Cor e paleta limitada', descricao: 'Rampas de cor, contraste e acessibilidade.', licoes: aDefinir(3, 6) },
    { id: 'm4', numero: 4, titulo: 'Tipografia e layout', descricao: 'Fontes bitmap, grids e ritmo.', licoes: aDefinir(4, 5) },
    { id: 'm5', numero: 5, titulo: 'UX: pessoas e fluxos', descricao: 'Pesquisa, fluxos e testes de usabilidade.', licoes: aDefinir(5, 6) },
    { id: 'm6', numero: 6, titulo: 'Projeto: HUD de um jogo', descricao: 'Do rascunho ao protótipo navegável.', licoes: aDefinir(6, 5) },
  ],
}

export const CURSOS: Curso[] = [CURSO_UIUX_PIXEL]

/** Gera um histórico de estudo determinístico das últimas 16 semanas. */
function historico(): Record<string, number> {
  const dias: Record<string, number> = {}
  const hoje = new Date()
  for (let i = 0; i < 16 * 7; i++) {
    const d = new Date(hoje)
    d.setDate(hoje.getDate() - i)
    const chave = d.toISOString().slice(0, 10)
    const ruido = (Math.sin(i * 12.9898) * 43758.5453) % 1
    const r = Math.abs(ruido)
    if (i < 12) dias[chave] = 10 + Math.round(r * 30) // sequência atual: 12 dias
    else if (i === 12) continue // o dia em que a sequência quebrou
    else if (r > 0.38) dias[chave] = Math.round(r * 45)
  }
  return dias
}

export const ALUNO: EstadoAluno = {
  esporos: 1240,
  orvalho: { atual: 12, recorde: 19 },
  diasEstudados: historico(),
  revisoesPendentes: 8,
  cursos: [{ slug: 'uiux-pixel-art', licoesFeitas: ['1.1', '1.2', '1.3', '1.4', '1.5', '2.1', '2.2'], ultimaLicao: '2.2' }],
  conquistas: [
    { id: 'semente', nome: 'Semente', descricao: 'Concluiu a primeira lição.', icone: 'broto', data: '12 nov' },
    { id: 'olho', nome: 'Olho treinado', descricao: 'Fechou o módulo 1 sem pular revisão.', icone: 'estrela', data: '28 nov' },
    { id: 'orvalho7', nome: 'Sete manhãs', descricao: '7 dias seguidos de estudo.', icone: 'gota', data: '05 dez' },
    { id: 'memoria', nome: 'Memória de elefante', descricao: '50 cartões revisados no prazo.', icone: 'cartas' },
    { id: 'sprite', nome: 'Primeiro sprite', descricao: 'Entregou o desafio 16×16.', icone: 'folha' },
    { id: 'esporo', nome: 'Esporulação', descricao: 'Juntou 2.500 esporos.', icone: 'esporo' },
  ],
  marcos: [
    { titulo: 'Plantou o curso', quando: '12 nov', detalhe: 'UI/UX Design & Pixel Art' },
    { titulo: 'Módulo 1 concluído', quando: '28 nov', detalhe: 'Treinar o olhar · 5/5 lições' },
    { titulo: 'Primeiro desafio criativo', detalhe: 'Ícone 16×16 — módulo 2' },
    { titulo: 'Paleta própria', detalhe: 'Módulo 3 · projeto curto' },
    { titulo: 'Projeto final', detalhe: 'HUD de um jogo, navegável' },
  ],
}
