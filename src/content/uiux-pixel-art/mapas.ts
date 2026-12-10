/** Mapas de pixel art usados nas lições e nos exercícios do curso. '.' = vazio. */

const vazio = (l: number, a: number) => Array.from({ length: a }, () => '.'.repeat(l))

const coracao = [
  '........',
  '.kk..kk.',
  'krrkkrrk',
  'krrrrrrk',
  '.krrrrk.',
  '..krrk..',
  '...kk...',
]

const linha21 = [
  '..........kk',
  '........kk..',
  '......kk....',
  '....kk......',
  '..kk........',
  'kk..........',
]
const linha21Inicio = ['..........kk', '............', '............', '............', '............', 'kk..........']

const linhaIrregular = [
  '..........kk',
  '.......kkk..',
  '......k.....',
  '...kkk......',
  '..k.........',
  'kk..........',
]

const diagonalDobrada = ['k.....', 'kk....', '.kk...', '..kk..', '...kk.', '....kk']
const diagonal = ['k.....', '.k....', '..k...', '...k..', '....k.', '.....k']

const degraus = [
  '...k........kk...........kkk',
  '..k.......kk..........kkk...',
  '.k......kk.........kkk......',
  'k.....kk........kkk.........',
]

const curva = [
  'kkkk......',
  '....kk....',
  '......k...',
  '.......k..',
  '........k.',
  '........k.',
  '.........k',
  '.........k',
  '.........k',
  '.........k',
]
const curvaAA = [
  'kkkkh.....',
  '....kkh...',
  '......k...',
  '.......kh.',
  '........k.',
  '........kh',
  '.........k',
  '.........k',
  '.........k',
  '.........k',
]
const curvaQuebrada = [
  'kkkk......',
  '....k.....',
  '.....kkk..',
  '........k.',
  '........k.',
  '........k.',
  '.........k',
  '.........k',
  '.........k',
  '.........k',
]

const espada = [
  '...k...',
  '..kwk..',
  '..kwk..',
  '..kwk..',
  '..khk..',
  '..khk..',
  '..khk..',
  'kkkkkkk',
  'koooook',
  'kkkkkkk',
  '..kSk..',
  '..kSk..',
  '..kok..',
  '..kkk..',
]
const espadaRuim = [
  '..kkk..',
  '.kwwwk.',
  '.kwhwk.',
  '.kwhwk.',
  '.kwhwk.',
  '.kwhwk.',
  '.kwhwk.',
  '.koook.',
  '.koook.',
  '.kSSSk.',
  '.kSSSk.',
  '.kSSSk.',
  '.kSSSk.',
  '..kkk..',
]

const pocao = [
  '...kkkkk...',
  '...kSSSk...',
  '....kkk....',
  '....kck....',
  '...kkckk...',
  '..kccccck..',
  '.kwcccccck.',
  '.kwrrrrrrk.',
  '.krrrrrrrk.',
  '.krrrrrrRk.',
  '..kRrrrRk..',
  '...kkkkk...',
]

/** Silhueta: tudo que não é vazio vira tinta. */
export const silhueta = (m: string[]) => m.map((l) => l.replace(/[^.]/g, 'k'))
const soContorno = (m: string[]) => m.map((l) => l.replace(/[^.k]/g, '.'))
const corBase = (m: string[]) => m.map((l) => l.replace(/R/g, 'r').replace(/w/g, 'c'))

const folha = [
  '......kkk',
  '....kkllk',
  '...klllgk',
  '..kllglgk',
  '.klgllgk.',
  '.kglggk..',
  'kgkkkk...',
  'kk.......',
  'k........',
]

const painelBase = ['.kkkkkkkkkk.', ...Array.from({ length: 10 }, () => 'k..........k'), '.kkkkkkkkkk.']

export const MAPAS = {
  painelBase,
  vazio,
  coracao,
  linha21,
  linha21Inicio,
  linhaIrregular,
  diagonalDobrada,
  diagonal,
  degraus,
  curva,
  curvaAA,
  curvaQuebrada,
  espada,
  espadaRuim,
  pocao,
  pocao1: silhueta(pocao),
  pocao2: soContorno(pocao),
  pocao3: corBase(pocao),
  folha,
}
