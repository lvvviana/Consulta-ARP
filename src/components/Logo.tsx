import { Pixel } from './Pixel'

/** Marca: um tufo de musgo sobre uma pedra — o conhecimento que cresce em cima do que já existe. */
export const MARCA = [
  '...l....l....',
  '..lgl..lgl.l.',
  '...g.l..g.lgl',
  '.ggmgmggmgmg.',
  'gmmMmmmMmmmMg',
  'kkkkkkkkkkkkk',
  '.kSSSsSSSSsk.',
  '..kkkkkkkkk..',
]

export function Logo({ compacto = false }: { compacto?: boolean }) {
  return (
    <span className="logo">
      <Pixel mapa={MARCA} tamanho={compacto ? 3 : 4} />
      {!compacto && <span className="logo__palavra">musgo</span>}
    </span>
  )
}
