import { Pixel } from './Pixel'

/**
 * BENTO — o caracol-bibliotecário do Musgo.
 * Carrega o próprio caderno de campo no casco. O musgo do casco cresce
 * com a sequência de estudo (nível 0–3) e murcha se você some.
 */
export type Humor = 'neutro' | 'feliz' | 'sonolento' | 'festa'

const MUSGO: Record<number, string[]> = {
  0: ['......................', '......................', '......................'],
  1: ['......................', '......................', '...m.g.mg.............'],
  2: ['......................', '....g..l..............', '..mgmlgmgmg...........'],
  3: ['.....r....r...........', '..l.gml.lgl...........', '.gmgmlgmgmlg..........'],
}

// corpo base (22 colunas). 'E' = olho (troca conforme humor)
const CORPO = [
  '................E...E.',
  '................k...k.',
  '..kkkkkkkkk.....k...k.',
  '.kSSsssssssk....kkkkk.',
  'kSsskkkkssssk..kbbbbbk',
  'ksskSSSSkssssk.kbbbbbk',
  'ksskSkkSSksssk.kbbQbbk',
  'ksskSSkkSksssk.kbbbbk.',
  'kssskSSSSksssk.kbbbbk.',
  '.ksssskkkksssk.kbbbbk.',
  '..ksssssssssk.kbbbbbk.',
  '.kkkkkkkkkkkkkbbbbbbk.',
  'kbbbbbbbbbbbbbbbbbbBk.',
  '.kkkkkkkkkkkkkkkkkkk..',
]

const OLHOS: Record<Humor, { E: string; Q: string }> = {
  neutro: { E: 'k', Q: 'b' },
  feliz: { E: 'k', Q: 'p' },
  sonolento: { E: 'B', Q: 'b' },
  festa: { E: 'o', Q: 'p' },
}

export function Bento({
  humor = 'neutro',
  musgo = 1,
  tamanho = 5,
  balao,
}: {
  humor?: Humor
  musgo?: 0 | 1 | 2 | 3
  tamanho?: number
  balao?: string
}) {
  const o = OLHOS[humor]
  const corpo = CORPO.map((l) => l.replace(/E/g, o.E === 'B' ? '.' : o.E).replace(/Q/g, o.Q))
  if (humor === 'sonolento') {
    // olhos fechados: tracinho na altura dos olhos
    corpo[0] = '......................'
    corpo[1] = '...............kk..kk.'
  }
  const mapa = [...MUSGO[musgo], ...corpo]
  return (
    <div className={`bento bento--${humor}`}>
      {balao && (
        <p className="bento__balao" role="status">
          {balao}
        </p>
      )}
      <div className="bento__sprite">
        <Pixel mapa={mapa} tamanho={tamanho} titulo={`Bento, o caracol (${humor})`} />
        {humor === 'sonolento' && <span className="bento__zz">z z</span>}
      </div>
    </div>
  )
}
