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
      previa9slice?: number // mostra o desenho esticado como painel 9-slice (tamanho do canto em px)
    }
  | {
      /** Escolher cor de texto e de fundo até atingir a razão de contraste pedida (WCAG). */
      tipo: 'contraste'
      enunciado: string
      cores: string[] // hex
      minimo: number
      amostra: string
      explicacao: string
    }
  | {
      /** Montar uma rampa de cor do escuro para o claro. */
      tipo: 'rampa'
      enunciado: string
      dica?: string
      candidatas: string[]
      tamanho: number
      matizMinimo?: number // deslocamento de matiz mínimo (graus) entre as pontas
      explicacao: string
    }
  | {
      /** Escolher uma paleta limitada, com fiscal automático e prévia aplicada. */
      tipo: 'paleta'
      enunciado: string
      candidatas: string[]
      quantidade: number
    }
  | {
      /** Simulador de auto layout do Figma: ajustar o painel até a moldura ficar igual ao alvo. */
      tipo: 'autolayout'
      enunciado: string
      dica?: string
      filhos: ('icone' | 'texto' | 'selo' | 'botao' | 'imagem' | 'titulo')[]
      inicial: ConfigAutoLayout
      alvo: ConfigAutoLayout
      campos: (keyof ConfigAutoLayout)[]
      explicacao: string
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

export type ConfigAutoLayout = {
  direcao: 'horizontal' | 'vertical'
  espaco: number // gap entre itens
  margem: number // padding
  alinhar: 'inicio' | 'centro' | 'fim' // eixo cruzado
  larguraPai: 'hug' | 'fixa'
  filhoFill: boolean // o item principal (texto) usa "fill container"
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
