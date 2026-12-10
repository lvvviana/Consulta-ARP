import { useRef, useState } from 'react'
import { PALETA, Pixel } from './Pixel'

/**
 * Editor de pixel art embutido nas lições.
 * Clique/arraste para pintar; botão direito ou borracha para apagar; Desfazer volta um traço.
 */
type Props = {
  valor: string[]
  onChange: (m: string[]) => void
  paleta: string[]
  destaques?: Set<string> // células "x,y" a destacar (diferenças)
  travado?: boolean
}

const NOMES: Record<string, string> = {
  k: 'tinta',
  h: 'tom médio',
  c: 'papel',
  w: 'brilho',
  m: 'musgo',
  g: 'musgo médio',
  l: 'líquen',
  s: 'terra',
  S: 'terra clara',
  o: 'ocre',
  r: 'ferrugem',
  R: 'baga',
  d: 'orvalho',
}

export function EditorPixel({ valor, onChange, paleta, destaques, travado }: Props) {
  const [cor, setCor] = useState(paleta[0])
  const [borracha, setBorracha] = useState(false)
  const [historico, setHistorico] = useState<string[][]>([])
  const pintando = useRef<null | string>(null)
  const grade = useRef<HTMLDivElement>(null)
  const largura = valor[0]?.length ?? 0
  const altura = valor.length

  function celula(e: React.PointerEvent) {
    const r = grade.current!.getBoundingClientRect()
    const x = Math.floor(((e.clientX - r.left) / r.width) * largura)
    const y = Math.floor(((e.clientY - r.top) / r.height) * altura)
    return x >= 0 && y >= 0 && x < largura && y < altura ? { x, y } : null
  }

  function pintar(e: React.PointerEvent, atual: string[]) {
    const c = celula(e)
    if (!c || pintando.current === null) return atual
    const linha = atual[c.y]
    if (linha[c.x] === pintando.current) return atual
    const nova = [...atual]
    nova[c.y] = linha.slice(0, c.x) + pintando.current + linha.slice(c.x + 1)
    onChange(nova)
    return nova
  }

  const ultimo = useRef(valor)
  ultimo.current = valor

  return (
    <div className={`editor ${travado ? 'editor--travado' : ''}`}>
      <div className="editor__ferramentas" role="toolbar" aria-label="Ferramentas de pixel">
        {paleta.map((k) => (
          <button
            key={k}
            type="button"
            className={`editor__cor ${!borracha && cor === k ? 'on' : ''}`}
            style={{ background: PALETA[k] }}
            aria-label={`Cor: ${NOMES[k] ?? k}`}
            aria-pressed={!borracha && cor === k}
            onClick={() => {
              setCor(k)
              setBorracha(false)
            }}
          />
        ))}
        <button type="button" className={`editor__btn ${borracha ? 'on' : ''}`} aria-pressed={borracha} onClick={() => setBorracha((b) => !b)}>
          borracha
        </button>
        <button
          type="button"
          className="editor__btn"
          disabled={!historico.length}
          onClick={() => {
            const ant = historico[historico.length - 1]
            setHistorico((h) => h.slice(0, -1))
            onChange(ant)
          }}
        >
          desfazer
        </button>
        <button
          type="button"
          className="editor__btn"
          onClick={() => {
            setHistorico((h) => [...h, valor])
            onChange(valor.map((l) => '.'.repeat(l.length)))
          }}
        >
          limpar
        </button>
      </div>

      <div className="editor__area">
        <div
          ref={grade}
          className="editor__grade"
          style={{ gridTemplateColumns: `repeat(${largura}, 1fr)`, aspectRatio: `${largura} / ${altura}`, maxWidth: largura * 30, ['--cols' as string]: largura, ['--rows' as string]: altura }}
          onContextMenu={(e) => e.preventDefault()}
          onPointerDown={(e) => {
            if (travado) return
            ;(e.target as HTMLElement).releasePointerCapture?.(e.pointerId)
            grade.current!.setPointerCapture(e.pointerId)
            setHistorico((h) => [...h.slice(-30), valor])
            pintando.current = e.button === 2 || borracha ? '.' : cor
            ultimo.current = pintar(e, valor)
          }}
          onPointerMove={(e) => {
            if (pintando.current !== null) ultimo.current = pintar(e, ultimo.current)
          }}
          onPointerUp={() => (pintando.current = null)}
          onPointerCancel={() => (pintando.current = null)}
          role="img"
          aria-label={`Tela de desenho ${largura} por ${altura}`}
        >
          {valor.flatMap((linha, y) =>
            [...linha].map((ch, x) => (
              <span
                key={`${x},${y}`}
                className={destaques?.has(`${x},${y}`) ? 'dif' : undefined}
                style={ch !== '.' ? { background: PALETA[ch] } : undefined}
              />
            )),
          )}
        </div>
        <div className="editor__previa" aria-label="Prévia em tamanho real">
          <span className="rotulo">1×</span>
          <Pixel mapa={valor} tamanho={1} />
          <span className="rotulo">3×</span>
          <Pixel mapa={valor} tamanho={3} />
        </div>
      </div>
    </div>
  )
}

// ── Verificações ──
export function diferencas(valor: string[], alvo: string[]) {
  const d = new Set<string>()
  alvo.forEach((linha, y) => {
    ;[...linha].forEach((ch, x) => {
      if (ch !== '?' && valor[y]?.[x] !== ch) d.add(`${x},${y}`)
    })
  })
  return d
}

export function fiscal(valor: string[]) {
  const cores = new Set(valor.join('').replace(/\./g, ''))
  let preenchidos = 0
  let orfaos = 0
  valor.forEach((linha, y) =>
    [...linha].forEach((ch, x) => {
      if (ch === '.') return
      preenchidos++
      let vizinhos = 0
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && valor[y + dy]?.[x + dx] && valor[y + dy][x + dx] !== '.') vizinhos++
      if (!vizinhos) orfaos++
    }),
  )
  return { cores: cores.size, preenchidos, orfaos }
}
