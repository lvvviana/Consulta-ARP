import type { ReactNode } from 'react'
import type { Curso } from '../data/modelo'
import { CURSO_UIUX_PIXEL } from './uiux-pixel-art'
import { VISUAIS as VISUAIS_UIUX } from './uiux-pixel-art/visuais'

/** Catálogo da biblioteca. Para plantar um curso novo: criar a pasta e registrar aqui. */
export const CURSOS: Curso[] = [CURSO_UIUX_PIXEL]

export const VISUAIS: Record<string, Record<string, () => ReactNode>> = {
  'uiux-pixel-art': VISUAIS_UIUX,
}

export const cursoPorSlug = (slug: string) => CURSOS.find((c) => c.slug === slug)
