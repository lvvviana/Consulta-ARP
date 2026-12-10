import { useEffect, useMemo, useRef, useState } from 'react'
import { configIgual, Moldura, NOMES_CAMPOS } from '../components/AutoLayout'
import { PALETA } from '../components/Pixel'
import { Texto } from '../components/Texto'
import type { ConfigAutoLayout, Passo } from '../data/modelo'
import { salvarPaleta } from '../data/progresso'
import { contraste, distanciaMatiz, fmtRazao, fria, luminancia, matiz, quente } from '../lib/cor'

type Base = {
  chave: string
  onResultado: (acertou: boolean) => void
  avancar: React.ReactNode // botão de continuar, já pronto
}

const Amostra = ({ cor, on, onClick, rotulo }: { cor: string; on?: boolean; onClick?: () => void; rotulo?: string }) => (
  <button type="button" className={`amostra ${on ? 'on' : ''}`} style={{ background: cor }} onClick={onClick} aria-pressed={on} aria-label={rotulo ?? cor} title={cor} />
)

// ───────────────────────── Contraste
export function ContrastePasso({ passo, onResultado, avancar }: Base & { passo: Extract<Passo, { tipo: 'contraste' }> }) {
  const [texto, setTexto] = useState(passo.cores[0])
  const [fundo, setFundo] = useState(passo.cores[1])
  const [tentou, setTentou] = useState(false)
  const [ok, setOk] = useState(false)
  const r = contraste(texto, fundo)
  return (
    <section className="cartao passo">
      <p className="rotulo">contraste ao vivo</p>
      <h2>{passo.enunciado}</h2>
      <div className="contraste">
        <div className="contraste__amostra" style={{ color: texto, background: fundo }}>
          <span className="contraste__grande">{passo.amostra}</span>
          <span>{passo.amostra} em tamanho normal, como um texto de ajuda.</span>
        </div>
        <div className="contraste__controles">
          <p className="rotulo">texto</p>
          <div className="amostras">
            {passo.cores.map((c) => (
              <Amostra key={c} cor={c} on={texto === c} onClick={() => !ok && setTexto(c)} rotulo={`texto ${c}`} />
            ))}
          </div>
          <p className="rotulo">fundo</p>
          <div className="amostras">
            {passo.cores.map((c) => (
              <Amostra key={c} cor={c} on={fundo === c} onClick={() => !ok && setFundo(c)} rotulo={`fundo ${c}`} />
            ))}
          </div>
          <p className={`contraste__razao ${r >= passo.minimo ? 'ok' : ''}`}>
            {fmtRazao(r)} <span>{r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'só texto grande' : 'reprova'}</span>
          </p>
        </div>
      </div>
      {tentou && (
        <div className={`feedback ${ok ? 'feedback--certo' : 'feedback--errado'}`} role="status">
          {ok ? (
            <>
              <strong>Passou.</strong> <Texto>{passo.explicacao}</Texto>
            </>
          ) : (
            <>
              <strong>Ainda não.</strong> {fmtRazao(r)} é menos que {fmtRazao(passo.minimo)}. Afaste mais o valor (claro × escuro) das duas cores. Mudar só o matiz quase não ajuda.
            </>
          )}
        </div>
      )}
      <div className="passo__acoes">
        {ok ? (
          avancar
        ) : (
          <button
            className="botao"
            onClick={() => {
              const acertou = r >= passo.minimo
              if (!tentou) onResultado(acertou)
              setTentou(true)
              setOk(acertou)
            }}
          >
            Verificar
          </button>
        )}
      </div>
    </section>
  )
}

// ───────────────────────── Rampa
export function RampaPasso({ passo, onResultado, avancar }: Base & { passo: Extract<Passo, { tipo: 'rampa' }> }) {
  const [rampa, setRampa] = useState<string[]>([])
  const [tentou, setTentou] = useState(false)
  const [ok, setOk] = useState(false)
  const completa = rampa.length === passo.tamanho
  const problemas = useMemo(() => {
    const p: string[] = []
    for (let i = 1; i < rampa.length; i++) if (luminancia(rampa[i]) <= luminancia(rampa[i - 1])) p.push(`A cor ${i + 1} não é mais clara que a ${i}.`)
    if (passo.matizMinimo && rampa.length >= 2) {
      const d = distanciaMatiz(matiz(rampa[0]), matiz(rampa[rampa.length - 1]))
      if (d < passo.matizMinimo) p.push(`As pontas da rampa estão com quase o mesmo matiz (${Math.round(d)}°). Desloque o matiz: sombra mais fria, luz mais quente.`)
    }
    return p
  }, [rampa, passo.matizMinimo])

  return (
    <section className="cartao passo">
      <p className="rotulo">monte a rampa</p>
      <h2>{passo.enunciado}</h2>
      {passo.dica && <p className="miudo">Dica: {passo.dica}</p>}
      <p className="rotulo">candidatas (clique para adicionar)</p>
      <div className="amostras">
        {passo.candidatas.map((c) => (
          <Amostra key={c} cor={c} on={rampa.includes(c)} onClick={() => !ok && !rampa.includes(c) && rampa.length < passo.tamanho && setRampa([...rampa, c])} />
        ))}
      </div>
      <div className="rampa">
        <div className="rampa__linha" aria-label="Sua rampa, do escuro para o claro">
          {Array.from({ length: passo.tamanho }, (_, i) => (
            <button key={i} type="button" className="rampa__slot" style={{ background: rampa[i] ?? 'transparent' }} onClick={() => !ok && setRampa(rampa.filter((_, j) => j !== i))} aria-label={rampa[i] ? `remover ${rampa[i]}` : 'vazio'}>
              {!rampa[i] && i + 1}
            </button>
          ))}
        </div>
        <div className="rampa__linha rampa__linha--cinza" aria-hidden>
          {Array.from({ length: passo.tamanho }, (_, i) => (
            <span key={i} style={{ background: rampa[i] ?? 'transparent' }} />
          ))}
        </div>
        <p className="miudo">Embaixo, a mesma rampa em tons de cinza: é assim que o olho lê o valor.</p>
      </div>
      {tentou && (
        <div className={`feedback ${ok ? 'feedback--certo' : 'feedback--errado'}`} role="status">
          {ok ? (
            <>
              <strong>Rampa sólida.</strong> <Texto>{passo.explicacao}</Texto>
            </>
          ) : (
            <>
              <strong>Quase.</strong> {problemas.join(' ')}
            </>
          )}
        </div>
      )}
      <div className="passo__acoes">
        {ok ? (
          avancar
        ) : (
          <button
            className="botao"
            disabled={!completa}
            onClick={() => {
              const acertou = problemas.length === 0
              if (!tentou) onResultado(acertou)
              setTentou(true)
              setOk(acertou)
            }}
          >
            Verificar
          </button>
        )}
      </div>
    </section>
  )
}

// ───────────────────────── Paleta (desafio)
export function PaletaPasso({ passo, chave, avancar }: Base & { passo: Extract<Passo, { tipo: 'paleta' }> }) {
  const [sel, setSel] = useState<string[]>([])
  const [salva, setSalva] = useState(false)
  const ordenada = [...sel].sort((a, b) => luminancia(a) - luminancia(b))
  const maxC = sel.length >= 2 ? contraste(ordenada[0], ordenada[ordenada.length - 1]) : 1
  const faixas = new Set(sel.map((c) => Math.min(5, Math.floor(Math.sqrt(luminancia(c)) * 6)))).size
  const criterios = [
    { ok: sel.length === passo.quantidade, txt: `${sel.length}/${passo.quantidade} cores` },
    { ok: maxC >= 7, txt: `contraste máximo ${fmtRazao(maxC)} (mín. 7:1)` },
    { ok: faixas >= 4, txt: `${faixas} faixas de valor (mín. 4)` },
    { ok: sel.some(quente) && sel.some(fria), txt: 'tem quente e fria' },
  ]
  const tudo = criterios.every((c) => c.ok)
  const fundo = ordenada[0]
  const escuro2 = ordenada[1]
  const claro = ordenada[ordenada.length - 1]
  const acento = sel.find(quente) ?? ordenada[ordenada.length - 2]
  return (
    <section className="cartao passo">
      <p className="rotulo">desafio de paleta</p>
      <h2>{passo.enunciado}</h2>
      <div className="amostras amostras--grandes">
        {passo.candidatas.map((c) => (
          <Amostra key={c} cor={c} on={sel.includes(c)} onClick={() => !salva && setSel(sel.includes(c) ? sel.filter((x) => x !== c) : sel.length < passo.quantidade ? [...sel, c] : sel)} />
        ))}
      </div>
      <div className="paleta__resultado">
        <div className="rampa__linha" aria-label="Sua paleta, ordenada por valor">
          {ordenada.map((c) => (
            <span key={c} className="rampa__slot" style={{ background: c }} />
          ))}
        </div>
        {sel.length >= 3 && (
          <div className="paleta__hud" style={{ background: fundo, color: claro, borderColor: escuro2 }} aria-label="Prévia da paleta aplicada num HUD">
            <span style={{ color: acento }}>♥♥♥♡</span>
            <span>Floresta · 2</span>
            <span className="paleta__barra" style={{ background: escuro2 }}>
              <span style={{ background: acento, width: '64%' }} />
            </span>
          </div>
        )}
      </div>
      <ul className="fiscal">
        {criterios.map((c) => (
          <li key={c.txt} className={c.ok ? 'ok' : 'nao'}>
            {c.txt}
          </li>
        ))}
      </ul>
      <div className="passo__acoes">
        {salva ? (
          avancar
        ) : (
          <button
            className="botao"
            disabled={!tudo}
            onClick={() => {
              salvarPaleta(chave, ordenada)
              setSalva(true)
            }}
          >
            Salvar paleta
          </button>
        )}
      </div>
    </section>
  )
}

// ───────────────────────── Auto layout
const ESPACOS = [0, 4, 8, 12, 16, 24, 32]

export function AutoLayoutPasso({ passo, onResultado, avancar }: Base & { passo: Extract<Passo, { tipo: 'autolayout' }> }) {
  const [c, setC] = useState<ConfigAutoLayout>(passo.inicial)
  const [tentou, setTentou] = useState(false)
  const [ok, setOk] = useState(false)
  const erradas = configIgual(c, passo.alvo, passo.campos)
  const muda = <K extends keyof ConfigAutoLayout>(k: K, v: ConfigAutoLayout[K]) => !ok && setC({ ...c, [k]: v })
  const passo8 = (k: 'espaco' | 'margem', dir: 1 | -1) => {
    const i = ESPACOS.indexOf(c[k])
    muda(k, ESPACOS[Math.min(ESPACOS.length - 1, Math.max(0, (i < 0 ? 2 : i) + dir))])
  }
  return (
    <section className="cartao passo">
      <p className="rotulo">simulador de auto layout</p>
      <h2>{passo.enunciado}</h2>
      {passo.dica && <p className="miudo">Dica: {passo.dica}</p>}
      <div className="al-sim">
        <div className="al-sim__palco">
          <Moldura c={passo.alvo} filhos={passo.filhos} rotulo="alvo" />
          <Moldura c={c} filhos={passo.filhos} rotulo="sua moldura" />
        </div>
        <div className="al-painel" aria-label="Painel de auto layout">
          <p className="al-painel__titulo">Auto layout</p>
          <div className="al-painel__linha">
            <span>direção</span>
            <div className="seg">
              <button className={c.direcao === 'horizontal' ? 'on' : ''} onClick={() => muda('direcao', 'horizontal')} aria-label="horizontal">
                →
              </button>
              <button className={c.direcao === 'vertical' ? 'on' : ''} onClick={() => muda('direcao', 'vertical')} aria-label="vertical">
                ↓
              </button>
            </div>
          </div>
          {(['espaco', 'margem'] as const).map((k) => (
            <div key={k} className="al-painel__linha">
              <span>{k === 'espaco' ? 'espaço' : 'padding'}</span>
              <div className="seg">
                <button onClick={() => passo8(k, -1)} aria-label={`diminuir ${k}`}>
                  −
                </button>
                <output>{c[k]}</output>
                <button onClick={() => passo8(k, 1)} aria-label={`aumentar ${k}`}>
                  +
                </button>
              </div>
            </div>
          ))}
          <div className="al-painel__linha">
            <span>alinhar</span>
            <div className="seg">
              {(['inicio', 'centro', 'fim'] as const).map((a) => (
                <button key={a} className={c.alinhar === a ? 'on' : ''} onClick={() => muda('alinhar', a)}>
                  {a === 'inicio' ? '⇤' : a === 'centro' ? '↔' : '⇥'}
                  <span className="sr">{a}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="al-painel__linha">
            <span>largura do frame</span>
            <div className="seg">
              {(['hug', 'fixa'] as const).map((a) => (
                <button key={a} className={c.larguraPai === a ? 'on' : ''} onClick={() => muda('larguraPai', a)}>
                  {a === 'hug' ? 'hug' : 'fixa'}
                </button>
              ))}
            </div>
          </div>
          <div className="al-painel__linha">
            <span>texto</span>
            <div className="seg">
              <button className={!c.filhoFill ? 'on' : ''} onClick={() => muda('filhoFill', false)}>
                hug
              </button>
              <button className={c.filhoFill ? 'on' : ''} onClick={() => muda('filhoFill', true)}>
                fill
              </button>
            </div>
          </div>
          {c.filhoFill && c.larguraPai === 'hug' && <p className="miudo">Repare: com um filho em "fill", o frame deixa de abraçar e vira fixo, como no Figma.</p>}
        </div>
      </div>
      {tentou && (
        <div className={`feedback ${ok ? 'feedback--certo' : 'feedback--errado'}`} role="status">
          {ok ? (
            <>
              <strong>Idêntico.</strong> <Texto>{passo.explicacao}</Texto>
            </>
          ) : (
            <>
              <strong>Ainda não.</strong> Confira: {erradas.map((k) => NOMES_CAMPOS[k]).join(', ')}.
            </>
          )}
        </div>
      )}
      <div className="passo__acoes">
        {ok ? (
          avancar
        ) : (
          <button
            className="botao"
            onClick={() => {
              const acertou = erradas.length === 0
              if (!tentou) onResultado(acertou)
              setTentou(true)
              setOk(acertou)
            }}
          >
            Verificar
          </button>
        )}
      </div>
    </section>
  )
}

// ───────────────────────── Prévia 9-slice
/** Mostra um desenho pequeno esticado como painel, usando border-image (a mesma técnica dos motores de jogo). */
export function Previa9Slice({ mapa, canto }: { mapa: string[]; canto: number }) {
  const [url, setUrl] = useState('')
  const ref = useRef<HTMLCanvasElement | null>(null)
  useEffect(() => {
    const cv = ref.current ?? document.createElement('canvas')
    ref.current = cv
    cv.width = mapa[0].length
    cv.height = mapa.length
    const ctx = cv.getContext('2d')!
    ctx.clearRect(0, 0, cv.width, cv.height)
    mapa.forEach((l, y) =>
      [...l].forEach((ch, x) => {
        if (ch === '.') return
        ctx.fillStyle = PALETA[ch]
        ctx.fillRect(x, y, 1, 1)
      }),
    )
    setUrl(cv.toDataURL())
  }, [mapa])
  const escala = 4
  return (
    <div className="nove">
      <p className="rotulo">seu painel esticado (9-slice, cantos de {canto}px)</p>
      <div
        className="nove__painel"
        style={{
          borderStyle: 'solid',
          borderWidth: canto * escala,
          borderImage: url ? `url(${url}) ${canto} fill / ${canto * escala}px stretch` : undefined,
          imageRendering: 'pixelated',
        }}
      >
        <span>Continuar</span>
        <span>Opções</span>
      </div>
    </div>
  )
}
