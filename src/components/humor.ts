import type { Humor } from './Bento'
import { diaLocal, diasSemEstudar, sequencia, type EstadoProgresso } from '../data/progresso'

/** Como o Bento está hoje, a partir do progresso real. */
export function humorDoBento(e: EstadoProgresso): { humor: Humor; musgo: 0 | 1 | 2 | 3 } {
  const seq = sequencia(e)
  const musgo = seq >= 7 ? 3 : seq >= 3 ? 2 : seq >= 1 ? 1 : 0
  const sem = diasSemEstudar(e)
  if (e.dias[diaLocal()]) return { humor: 'feliz', musgo }
  if (sem !== undefined && sem >= 2) return { humor: 'sonolento', musgo }
  return { humor: 'neutro', musgo }
}
