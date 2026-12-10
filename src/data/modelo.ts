/**
 * Modelo de dados do Musgo.
 * Conteúdo (cursos) é estático e versionado no repositório.
 * Progresso é do aluno e fica no armazenamento local (ver src/data/progresso.ts).
 */

// ── Conteúdo ──
export type NivelBloom = 'lembrar' | 'entender' | 'aplicar' | 'analisar' | 'avaliar' | 'criar'

/** Mapa de pixel art: uma string por linha; '.' = vazio; demais caracteres = chave da paleta. */
export type MapaPixel = string[]

export type Opcao = {
  texto?: string
  visual?: string // id de um componente em visuais.tsx
  porque?: string // explicação específica desta opção (feedback elaborado)
}

export type Passo =
  | {
      /** Pergunta-palpite antes do conteúdo (efeito do pré-teste). Errar aqui não custa nada. */
      tipo: 'palpite'
      pergunta: string
      visual?: string
      opcoes: Opcao[]
      correta: number
      explicacao: string
    }
  | {
      tipo: 'conceito'
      titulo: string
      texto: string[] // parágrafos; **negrito** permitido
      visual?: string
      legenda?: string
    }
  | {
      /** Exemplo resolvido: o raciocínio de um especialista, passo a passo. */
      tipo: 'exemplo'
      titulo: string
      etapas: { texto: string; visual?: string }[]
    }
  | {
      tipo: 'escolha'
      pergunta: string
      visual?: string
      opcoes: Opcao[]
      corretas: number[] // mais de uma = marcar todas
      explicacao: string
    }
  | {
      tipo: 'pixel'
      enunciado: string
      dica?: string
      paleta: string[] // chaves de PALETA disponíveis
      inicial: MapaPixel
      /** 'exato': compara com o alvo ('?' no alvo = qualquer coisa). 'livre': critérios automáticos. */
      verificacao: { modo: 'exato'; alvo: MapaPixel; explicacao: string } | { modo: 'livre'; maxCores: number; minPreenchido: number }
      referencia?: MapaPixel // modelo para copiar, exibido ao lado
    }
  | {
      /** Autocrítica guiada (tradição da crítica de ateliê). */
      tipo: 'checklist'
      enunciado: string
      itens: string[]
    }
  | {
      tipo: 'reflexao'
      pergunta: string
      apoio?: string
    }

export type Cartao = { id: string; frente: string; verso: string }

export type Licao = {
  id: string
  titulo: string
  minutos: number
  bloom: NivelBloom
  tipo: 'leitura-ativa' | 'pratica' | 'desafio' | 'projeto'
  objetivo: string // "Ao final, você consegue…"
  passos: Passo[]
  cartoes: Cartao[]
}

export type Modulo = {
  id: string
  numero: number
  titulo: string
  descricao: string
  disponivel: boolean
  licoes: Licao[]
  /** Para módulos ainda não escritos: o plano de lições. */
  plano?: { titulo: string; bloom: NivelBloom }[]
  projeto: string // desafio integrador do módulo
}

export type Fonte = { titulo: string; autor: string; url?: string; tipo: 'universidade' | 'livro' | 'documentação' | 'artigo' | 'comunidade' | 'pesquisa' }

export type Curso = {
  slug: string
  numero: number
  titulo: string
  subtitulo: string
  cor: string
  nivel: string
  projetoFinal: string
  metodologia: { nome: string; porque: string }[]
  modulos: Modulo[]
  fontes: Fonte[]
}

// ── Utilitários de conteúdo ──
export const licoesDisponiveis = (c: Curso) => c.modulos.filter((m) => m.disponivel).flatMap((m) => m.licoes)
export const totalLicoesPlanejadas = (c: Curso) =>
  c.modulos.reduce((n, m) => n + (m.disponivel ? m.licoes.length : (m.plano?.length ?? 0)), 0)
