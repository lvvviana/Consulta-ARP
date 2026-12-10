import type { ReactElement } from 'react'

/**
 * Renderiza pixel art a partir de um mapa de caracteres.
 * Cada caractere vira um quadrado de 1×1 num SVG — nítido em qualquer escala.
 * Todos os ícones e o mascote do Musgo saem daqui: uma só "mão" desenhando tudo.
 */
export const PALETA: Record<string, string> = {
  k: '#1f1d17', // tinta (contorno)
  M: '#2b3618', // musgo escuro
  m: '#4a5d23', // musgo
  g: '#6e8436', // musgo médio
  l: '#a3b565', // líquen
  s: '#8b5a3c', // terra
  S: '#b97a52', // terra clara
  b: '#d8cf9c', // corpo do caracol
  B: '#b8ad74', // sombra do corpo
  c: '#f2ead3', // papel
  o: '#d9a441', // ocre
  r: '#d9622b', // ferrugem
  d: '#6f9c93', // orvalho
  w: '#fbf6e6', // brilho
  p: '#c97b84', // bochecha
  h: '#8a8270', // tom médio (anti-aliasing)
  R: '#a8324a', // baga (sombra vermelha)
}

type Props = {
  mapa: string[]
  tamanho?: number // px por pixel
  paleta?: Record<string, string>
  titulo?: string
  className?: string
}

export function Pixel({ mapa, tamanho = 3, paleta = PALETA, titulo, className }: Props) {
  const largura = Math.max(...mapa.map((l) => l.length))
  const altura = mapa.length
  const rects: ReactElement[] = []
  mapa.forEach((linha, y) => {
    // agrupa pixels iguais consecutivos na mesma linha (menos nós no DOM)
    let x = 0
    while (x < linha.length) {
      const ch = linha[x]
      let fim = x + 1
      while (fim < linha.length && linha[fim] === ch) fim++
      const cor = paleta[ch]
      if (cor) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={fim - x} height={1} fill={cor} />)
      x = fim
    }
  })
  return (
    <svg
      className={`pixel ${className ?? ''}`}
      width={largura * tamanho}
      height={altura * tamanho}
      viewBox={`0 0 ${largura} ${altura}`}
      role={titulo ? 'img' : undefined}
      aria-hidden={titulo ? undefined : true}
      aria-label={titulo}
    >
      {rects}
    </svg>
  )
}

/* ── Iconografia (9×9) ── */
export const ICONES = {
  gota: [
    '....k....',
    '...kdk...',
    '..kdddk..',
    '.kdwdddk.',
    '.kwddddk.',
    'kdwdddddk',
    'kddddddk.',
    '.kddddk..',
    '..kkkk...',
  ],
  folha: [
    '......kkk',
    '....kkllk',
    '...klllgk',
    '..kllglgk',
    '.klgllgk.',
    '.kglggk..',
    'kgkkkk...',
    'kk.......',
    'k........',
  ],
  casa: [
    '....k....',
    '...kSk...',
    '..kSSSk..',
    '.kSSSSSk.',
    'kkkkkkkkk',
    '.kcckcck.',
    '.kcckcck.',
    '.kcckkck.',
    '.kkkkkkk.',
  ],
  trilha: [
    'kkk......',
    'kok......',
    'kkk.k....',
    '.....k...',
    '......k..',
    '.....k...',
    '....k.kkk',
    '......kgk',
    '......kkk',
  ],
  caderno: [
    '.kkkkkkk.',
    'kkcccccck',
    '.kcmmmmck',
    'kkcccccck',
    '.kcmmmcck',
    'kkcccccck',
    '.kcmmccck',
    'kkcccccck',
    '.kkkkkkk.',
  ],
  cartas: [
    '..kkkkkk.',
    '..kcccck.',
    'kkkkkkck.',
    'kccccckk.',
    'kcmmmckk.',
    'kccccck..',
    'kcmmcck..',
    'kccccck..',
    'kkkkkkk..',
  ],
  estrela: [
    '....k....',
    '...kok...',
    'kkkkokkkk',
    'koooooook',
    '.koooook.',
    '..koook..',
    '.kookook.',
    'kok...kok',
    'kk.....kk',
  ],
  cadeado: [
    '..kkkkk..',
    '.kk...kk.',
    '.k.....k.',
    'kkkkkkkkk',
    'kBBBBBBBk',
    'kBBBkBBBk',
    'kBBBkBBBk',
    'kBBBBBBBk',
    'kkkkkkkkk',
  ],
  broto: [
    '.........',
    'kk....kk.',
    'kllk.kglk',
    '.kllkglk.',
    '..kkgkk..',
    '....k....',
    '..kkkkk..',
    '.kSSSSSk.',
    '..kkkkk..',
  ],
  esporo: [
    '.........',
    '...kkk...',
    '..kwook..',
    '.kwooook.',
    '.koooook.',
    '.koooook.',
    '..koook..',
    '...kkk...',
    '.........',
  ],
} satisfies Record<string, string[]>

export type NomeIcone = keyof typeof ICONES

export function Icone({ nome, tamanho = 3, titulo }: { nome: NomeIcone; tamanho?: number; titulo?: string }) {
  return <Pixel mapa={ICONES[nome]} tamanho={tamanho} titulo={titulo} />
}
