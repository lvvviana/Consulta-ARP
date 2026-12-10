/** Mapas do curso 003 · Pixel Art. '.' = vazio; demais caracteres = chave da PALETA. */

const vazio = (l: number, a: number) => Array.from({ length: a }, () => '.'.repeat(l))
const silhueta = (m: string[]) => m.map((l) => l.replace(/[^.]/g, 'k'))
const soContorno = (m: string[]) => m.map((l) => l.replace(/[^.k]/g, '.'))

const cogumelo = ['..kkkk..', '.krrwrk.', 'krwrrrrk', 'krrrrwrk', 'kkkkkkkk', '..kcck..', '..kcck..', '..kkkk..']

const esferaBoa = [
  '...kkkk...',
  '.kklwlgkk.',
  '.klwllggk.',
  'kllllgggmk',
  'klllgggmmk',
  'klggggmmMk',
  'kgggmmmMMk',
  '.kgmmmMMk.',
  '.kkmMMMkk.',
  '...kkkk...',
]
const esferaChapada = esferaBoa.map((l) => l.replace(/[wl]/g, 'g').replace(/M/g, 'm'))
const esferaFaixas = [
  '...kkkk...',
  '.kkMMMMkk.',
  '.kMmmmmMk.',
  'kMmggggmMk',
  'kMmgllgmMk',
  'kMmgllgmMk',
  'kMmggggmMk',
  '.kMmmmmMk.',
  '.kkMMMMkk.',
  '...kkkk...',
]

const pedraLimpa = ['..kkkk..', '.kccbbk.', 'kccbbBBk', 'kcbbbBBk', 'kbbbBBhk', 'kbbBBhhk', '.kBhhhk.', '..kkkk..']
const pedraRuidosa = ['..kkkk..', '.kcbcbk.', 'kbcBbhBk', 'kcbhbBck', 'kbcbBhbk', 'khbBcBhk', '.kBcbhk.', '..kkkk..']

const folha = [
  '.....kkk..',
  '...kkgggk.',
  '..kgglggk.',
  '.kgglgggk.',
  '.kglgggk..',
  'kglggmk...',
  'kgggmk....',
  'kmmk......',
  'k.........',
  '..........',
]
// três pixels soltos dentro (cores que não conversam com os vizinhos) e um fora da forma
const folhaRuidosa = [
  '.....kkk..',
  '...kkgmgk.',
  '..kgglggk.',
  '.kgglgrgk.',
  '.kglgggk..',
  'kgwggmk...',
  'kgggmk....',
  'kmmk......',
  'k......m..',
  '..........',
]

const circulo = ['..kkkk..', '.k....k.', 'k......k', 'k......k', 'k......k', 'k......k', '.k....k.', '..kkkk..']
const circuloMetade = ['..kkkk..', '.k....k.', 'k......k', 'k......k', '........', '........', '........', '........']
const circuloDobrado = ['..kkkk..', '.kk..kk.', 'kk....kk', 'k......k', 'k......k', 'kk....kk', '.kk..kk.', '..kkkk..']

const maca = [
  '.....k.kkk..',
  '.....kkgglk.',
  '...kkskkkk..',
  '.kkrrsrrrkk.',
  'krrwrrrrrrRk',
  'krwrrrrrrRRk',
  'krrrrrrrrRRk',
  'krrrrrrrRRRk',
  '.krrrrrRRRk.',
  '.kRrrrRRRRk.',
  '..kkRRRRkk..',
  '....kkkk....',
]
const macaBase = maca.map((l) => l.replace(/[wR]/g, 'r'))

export const MAPAS_PA = {
  vazio,
  cogumelo,
  esferaBoa,
  esferaChapada,
  esferaFaixas,
  pedraLimpa,
  pedraRuidosa,
  folha,
  folhaRuidosa,
  circulo,
  circuloMetade,
  circuloDobrado,
  maca,
  maca1: silhueta(maca),
  maca2: soContorno(maca),
  maca3: macaBase,
}
