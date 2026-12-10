import type { ReactNode } from 'react'
import type { Curso } from '../data/modelo'
import { proximaLicao, type EstadoProgresso } from '../data/progresso'
import { CURSO_UIUX_PIXEL } from './uiux-pixel-art'
import { VISUAIS as VISUAIS_UIUX } from './uiux-pixel-art/visuais'
import { CURSO_FIGMA } from './figma'
import { VISUAIS_FIGMA } from './figma/visuais'
import { CURSO_PIXEL_ART } from './pixel-art'
import { VISUAIS_PA } from './pixel-art/visuais'

/** Catálogo da biblioteca. Para plantar um curso novo: criar a pasta e registrar aqui. */
export const CURSOS: Curso[] = [CURSO_UIUX_PIXEL, CURSO_FIGMA, CURSO_PIXEL_ART]

export const VISUAIS: Record<string, Record<string, () => ReactNode>> = {
  'uiux-pixel-art': VISUAIS_UIUX,
  figma: VISUAIS_FIGMA,
  'pixel-art': VISUAIS_PA,
}

export const cursoPorSlug = (slug: string) => CURSOS.find((c) => c.slug === slug)

/** Curso em que a última lição foi concluída. Sem histórico: o primeiro curso da biblioteca. */
export function cursoAtivo(e: EstadoProgresso): Curso {
  let melhor: { c: Curso; data: string } | undefined
  for (const c of CURSOS)
    for (const l of Object.values(e.licoes[c.slug] ?? {})) if (!melhor || l.data > melhor.data) melhor = { c, data: l.data }
  return melhor?.c ?? CURSOS[0]
}

/** Para o "continuar": o curso ativo, se ainda tem lição liberada; senão, o próximo que tiver. */
export function cursoParaContinuar(e: EstadoProgresso): Curso {
  const ativo = cursoAtivo(e)
  if (proximaLicao(e, ativo)) return ativo
  return CURSOS.find((c) => proximaLicao(e, c)) ?? ativo
}
