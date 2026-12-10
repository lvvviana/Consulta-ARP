/**
 * Modelo de dados do Musgo.
 * Conteúdo (cursos) é estático e versionado no repositório;
 * progresso é do aluno e fica no armazenamento local (depois, opcionalmente, na nuvem).
 */

// ── Conteúdo ──
export type NivelBloom = 'lembrar' | 'entender' | 'aplicar' | 'analisar' | 'avaliar' | 'criar'

export type Licao = {
  id: string
  titulo: string
  minutos: number
  bloom: NivelBloom
  tipo: 'leitura-ativa' | 'pratica' | 'desafio' | 'projeto'
}

export type Modulo = {
  id: string
  numero: number
  titulo: string
  descricao: string
  licoes: Licao[]
}

export type Curso = {
  slug: string
  titulo: string
  subtitulo: string
  cor: string // cor de capa (sempre da paleta)
  nivel: 'iniciante' | 'iniciante → avançado'
  modulos: Modulo[]
}

// ── Progresso ──
export type ProgressoCurso = {
  slug: string
  licoesFeitas: string[]
  ultimaLicao?: string
}

export type Conquista = {
  id: string
  nome: string
  descricao: string
  icone: 'estrela' | 'gota' | 'folha' | 'broto' | 'esporo' | 'cartas'
  data?: string // ausente = bloqueada
}

export type Marco = { titulo: string; quando?: string; detalhe: string }

export type EstadoAluno = {
  esporos: number // XP
  orvalho: { atual: number; recorde: number } // sequência (streak)
  diasEstudados: Record<string, number> // AAAA-MM-DD → minutos
  revisoesPendentes: number
  cursos: ProgressoCurso[]
  conquistas: Conquista[]
  marcos: Marco[]
}

// ── Utilitários ──
export const todasLicoes = (c: Curso) => c.modulos.flatMap((m) => m.licoes)

export function percentual(c: Curso, p?: ProgressoCurso) {
  const total = todasLicoes(c).length
  return total ? Math.round(((p?.licoesFeitas.length ?? 0) / total) * 100) : 0
}

export function modulosConcluidos(c: Curso, p?: ProgressoCurso) {
  const feitas = new Set(p?.licoesFeitas)
  return c.modulos.filter((m) => m.licoes.every((l) => feitas.has(l.id))).length
}

export function proximaLicao(c: Curso, p?: ProgressoCurso) {
  const feitas = new Set(p?.licoesFeitas)
  for (const m of c.modulos) for (const l of m.licoes) if (!feitas.has(l.id)) return { modulo: m, licao: l }
  return undefined
}
