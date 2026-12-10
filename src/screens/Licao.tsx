import { useMemo, useState } from 'react'
import { Bento } from '../components/Bento'
import { BarraTijolos } from '../components/BarraTijolos'
import { diferencas, EditorPixel, fiscal } from '../components/EditorPixel'
import { Icone, Pixel } from '../components/Pixel'
import { Texto } from '../components/Texto'
import { AutoLayoutPasso, ContrastePasso, PaletaPasso, Previa9Slice, RampaPasso } from './PassosExtra'
import { cursoPorSlug, VISUAIS } from '../content'
import type { Curso, Licao as TLicao, Passo } from '../data/modelo'
import { concluirLicao, lerEstado, licaoLiberada, proximaLicao, salvarDesenho, salvarReflexao, useProgresso, XP_ACERTO, XP_LICAO } from '../data/progresso'

export function Licao({ slug, id }: { slug: string; id: string }) {
  const curso = cursoPorSlug(slug)
  const estado = useProgresso()
  const achado = curso?.modulos.flatMap((m) => m.licoes.map((l) => ({ m, l }))).find((x) => x.l.id === id)
  if (!curso || !achado) return <Aviso texto="Lição não encontrada." />
  if (!licaoLiberada(estado, curso, id)) return <Aviso texto="Essa lição ainda está fechada. Conclua as anteriores da trilha primeiro." voltar={`#/curso/${slug}`} />
  return <Player key={id} curso={curso} licao={achado.l} moduloNum={achado.m.numero} />
}

function Aviso({ texto, voltar = '#/' }: { texto: string; voltar?: string }) {
  return (
    <div className="cartao aviso">
      <Bento humor="sonolento" musgo={1} tamanho={5} />
      <p>{texto}</p>
      <a className="botao" href={voltar}>
        Voltar
      </a>
    </div>
  )
}

type Resultado = { acertou: boolean } | null

function Player({ curso, licao, moduloNum }: { curso: Curso; licao: TLicao; moduloNum: number }) {
  const [i, setI] = useState(-1) // -1 = abertura
  const [resultados, setResultados] = useState<Record<number, boolean>>({})
  const [fim, setFim] = useState<null | { esporos: number; cartoes: number }>(null)
  const visuais = VISUAIS[curso.slug] ?? {}
  const total = licao.passos.length
  const perguntas = licao.passos.filter((p) => ['escolha', 'contraste', 'rampa', 'autolayout'].includes(p.tipo) || (p.tipo === 'pixel' && p.verificacao.modo === 'exato')).length

  function terminar() {
    const acertos = Object.values(resultados).filter(Boolean).length
    const antes = lerEstado()
    concluirLicao(curso, licao, acertos, perguntas)
    const depois = lerEstado()
    setFim({ esporos: depois.esporos - antes.esporos, cartoes: licao.cartoes.length })
  }

  if (fim) return <Conclusao curso={curso} licao={licao} ganho={fim} acertos={Object.values(resultados).filter(Boolean).length} perguntas={perguntas} />

  return (
    <div className="licao">
      <header className="licao__topo">
        <a href={`#/curso/${curso.slug}`} className="licao__fechar" aria-label="Sair da lição">
          ✕
        </a>
        <BarraTijolos total={total} feitas={Math.max(0, i)} rotulo="Progresso da lição" />
        <span className="rotulo">
          {Math.max(0, i) + (i >= 0 ? 1 : 0)}/{total}
        </span>
      </header>

      {i === -1 ? (
        <section className="cartao licao__abertura">
          <p className="rotulo">
            Módulo {moduloNum} · Lição {licao.id} · ~{licao.minutos} min
          </p>
          <h1>{licao.titulo}</h1>
          <p className="licao__objetivo">
            <span className="carimbo">bloom: {licao.bloom}</span> Ao final, você vai conseguir: <strong>{licao.objetivo}</strong>
          </p>
          <ul className="licao__formato">
            <li>começa com um palpite: errar ali é parte do método</li>
            <li>cada resposta vem com o porquê</li>
            <li>
              no fim, <strong>{licao.cartoes.length} cartões</strong> entram na sua revisão espaçada
            </li>
          </ul>
          <button className="botao" onClick={() => setI(0)} autoFocus>
            Começar ▸
          </button>
        </section>
      ) : (
        <PassoView
          key={i}
          passo={licao.passos[i]}
          chave={`${curso.slug}/${licao.id}/${i}`}
          visuais={visuais}
          onResultado={(acertou) => setResultados((r) => (i in r ? r : { ...r, [i]: acertou }))}
          onAvancar={() => (i + 1 < total ? setI(i + 1) : terminar())}
          ultimo={i + 1 === total}
        />
      )}
    </div>
  )
}


// ───────────────────────── Passos
type PropsPasso = {
  passo: Passo
  chave: string
  visuais: Record<string, () => React.ReactNode>
  onResultado: (acertou: boolean) => void
  onAvancar: () => void
  ultimo: boolean
}

function V({ id, visuais }: { id?: string; visuais: PropsPasso['visuais'] }) {
  if (!id || !visuais[id]) return null
  return <div className="visual">{visuais[id]()}</div>
}

function Avancar({ onClick, ultimo, texto }: { onClick: () => void; ultimo: boolean; texto?: string }) {
  return (
    <button className="botao" onClick={onClick} autoFocus>
      {texto ?? (ultimo ? 'Concluir lição ✓' : 'Continuar ▸')}
    </button>
  )
}

function PassoView(p: PropsPasso) {
  switch (p.passo.tipo) {
    case 'conceito':
      return (
        <section className="cartao passo passo--conceito">
          <p className="rotulo">conceito</p>
          <h2>{p.passo.titulo}</h2>
          {p.passo.texto.map((t, k) => (
            <p key={k}>
              <Texto>{t}</Texto>
            </p>
          ))}
          {p.passo.visual && (
            <figure className="passo__figura">
              <V id={p.passo.visual} visuais={p.visuais} />
              {p.passo.legenda && <figcaption>{p.passo.legenda}</figcaption>}
            </figure>
          )}
          <div className="passo__acoes">
            <Avancar onClick={p.onAvancar} ultimo={p.ultimo} />
          </div>
        </section>
      )
    case 'exemplo':
      return <Exemplo {...p} passo={p.passo} />
    case 'palpite':
    case 'escolha':
      return <Escolha {...p} passo={p.passo} />
    case 'pixel':
      return <PixelPasso {...p} passo={p.passo} />
    case 'checklist':
      return <Checklist {...p} passo={p.passo} />
    case 'reflexao':
      return <Reflexao {...p} passo={p.passo} />
    case 'contraste':
      return <ContrastePasso passo={p.passo} chave={p.chave} onResultado={p.onResultado} avancar={<Avancar onClick={p.onAvancar} ultimo={p.ultimo} />} />
    case 'rampa':
      return <RampaPasso passo={p.passo} chave={p.chave} onResultado={p.onResultado} avancar={<Avancar onClick={p.onAvancar} ultimo={p.ultimo} />} />
    case 'paleta':
      return <PaletaPasso passo={p.passo} chave={p.chave} onResultado={p.onResultado} avancar={<Avancar onClick={p.onAvancar} ultimo={p.ultimo} />} />
    case 'autolayout':
      return <AutoLayoutPasso passo={p.passo} chave={p.chave} onResultado={p.onResultado} avancar={<Avancar onClick={p.onAvancar} ultimo={p.ultimo} />} />
  }
}

function Exemplo(p: PropsPasso & { passo: Extract<Passo, { tipo: 'exemplo' }> }) {
  const [n, setN] = useState(1)
  const todas = n >= p.passo.etapas.length
  return (
    <section className="cartao passo passo--exemplo">
      <p className="rotulo">exemplo resolvido</p>
      <h2>{p.passo.titulo}</h2>
      <ol className="etapas">
        {p.passo.etapas.slice(0, n).map((e, k) => (
          <li key={k} className="etapa">
            <span className="etapa__n">{k + 1}</span>
            <div>
              <p>
                <Texto>{e.texto}</Texto>
              </p>
              <V id={e.visual} visuais={p.visuais} />
            </div>
          </li>
        ))}
      </ol>
      <div className="passo__acoes">
        {todas ? (
          <Avancar onClick={p.onAvancar} ultimo={p.ultimo} />
        ) : (
          <button className="botao botao--papel" onClick={() => setN(n + 1)} autoFocus>
            Próxima etapa ({n}/{p.passo.etapas.length})
          </button>
        )}
      </div>
    </section>
  )
}

function Escolha(p: PropsPasso & { passo: Extract<Passo, { tipo: 'palpite' | 'escolha' }> }) {
  const palpite = p.passo.tipo === 'palpite'
  const passo = p.passo
  const corretas = passo.tipo === 'palpite' ? [passo.correta] : passo.corretas
  const multipla = corretas.length > 1
  const [sel, setSel] = useState<number[]>([])
  const [res, setRes] = useState<Resultado>(null)
  const temVisual = p.passo.opcoes.some((o) => o.visual)

  function verificar(selecao = sel) {
    const acertou = selecao.length === corretas.length && selecao.every((s) => corretas.includes(s))
    setRes({ acertou })
    if (!palpite) p.onResultado(acertou)
  }

  function escolher(k: number) {
    if (res) return
    if (palpite) {
      setSel([k])
      verificar([k])
    } else if (multipla) setSel((s) => (s.includes(k) ? s.filter((x) => x !== k) : [...s, k]))
    else setSel([k])
  }

  return (
    <section className={`cartao passo passo--${p.passo.tipo}`}>
      <p className="rotulo">{palpite ? 'palpite · errar aqui não custa nada' : multipla ? 'marque todas as certas' : 'pratique'}</p>
      <h2>{p.passo.pergunta}</h2>
      <V id={p.passo.visual} visuais={p.visuais} />
      <div className={`opcoes ${temVisual ? 'opcoes--visuais' : ''}`} role={multipla ? 'group' : 'radiogroup'}>
        {p.passo.opcoes.map((o, k) => {
          const marcada = sel.includes(k)
          const certa = corretas.includes(k)
          const estado = res ? (certa ? 'certa' : marcada ? 'errada' : 'neutra') : marcada ? 'marcada' : ''
          return (
            <button
              key={k}
              type="button"
              role={multipla ? 'checkbox' : 'radio'}
              aria-checked={marcada}
              className={`opcao opcao--${estado}`}
              onClick={() => escolher(k)}
              disabled={!!res}
            >
              {o.visual && <V id={o.visual} visuais={p.visuais} />}
              <span className="opcao__texto">
                <span className="opcao__marca" aria-hidden>
                  {res ? (certa ? '✓' : marcada ? '✗' : '') : marcada ? '■' : ''}
                </span>
                <Texto>{o.texto ?? ''}</Texto>
              </span>
              {res && o.porque && (marcada || certa) && <span className="opcao__porque">{o.porque}</span>}
            </button>
          )
        })}
      </div>
      {res && (
        <div className={`feedback ${res.acertou ? 'feedback--certo' : 'feedback--errado'}`} role="status">
          <strong>{res.acertou ? (palpite ? 'Bom palpite.' : 'Isso!') : palpite ? 'Palpite registrado.' : 'Ainda não.'}</strong>{' '}
          <Texto>{p.passo.explicacao}</Texto>
          {!res.acertou && !palpite && <span className="miudo"> A resposta certa está marcada com ✓.</span>}
        </div>
      )}
      <div className="passo__acoes">
        {res ? (
          <Avancar onClick={p.onAvancar} ultimo={p.ultimo} />
        ) : (
          !palpite && (
            <button className="botao" disabled={!sel.length} onClick={() => verificar()}>
              Verificar
            </button>
          )
        )}
      </div>
    </section>
  )
}

function PixelPasso(p: PropsPasso & { passo: Extract<Passo, { tipo: 'pixel' }> }) {
  const v = p.passo.verificacao
  const [mapa, setMapa] = useState(p.passo.inicial)
  const [tentativas, setTentativas] = useState(0)
  const [ok, setOk] = useState(false)
  const [mostrarDif, setMostrarDif] = useState(false)
  const [conferido, setConferido] = useState(false)
  const difs = useMemo(() => (v.modo === 'exato' ? diferencas(mapa, v.alvo) : new Set<string>()), [mapa, v])
  const f = useMemo(() => fiscal(mapa), [mapa])
  const livreOk = v.modo === 'livre' && f.cores <= v.maxCores && f.preenchidos >= v.minPreenchido && f.orfaos <= 2

  function verificar() {
    if (v.modo === 'exato') {
      const acertou = difs.size === 0
      if (tentativas === 0) p.onResultado(acertou)
      setTentativas((t) => t + 1)
      setOk(acertou)
      setMostrarDif(false)
    } else {
      setConferido(true)
      if (livreOk) {
        setOk(true)
        salvarDesenho(p.chave, mapa)
      }
    }
  }

  return (
    <section className="cartao passo passo--pixel">
      <p className="rotulo">mão no pixel</p>
      <h2>{p.passo.enunciado}</h2>
      {p.passo.dica && <p className="miudo">Dica: {p.passo.dica}</p>}
      <div className="pixel-area">
        {p.passo.referencia && (
          <figure className="pixel-ref">
            <Pixel mapa={p.passo.referencia} tamanho={14} />
            <figcaption className="rotulo">modelo</figcaption>
          </figure>
        )}
        <EditorPixel
          valor={mapa}
          onChange={(m) => {
            setMapa(m)
            if (v.modo === 'exato') setOk(false)
          }}
          paleta={p.passo.paleta}
          destaques={mostrarDif ? difs : undefined}
          travado={ok}
        />
      </div>

      {p.passo.previa9slice && <Previa9Slice mapa={mapa} canto={p.passo.previa9slice} />}

      {v.modo === 'exato' && tentativas > 0 && (
        <div className={`feedback ${ok ? 'feedback--certo' : 'feedback--errado'}`} role="status">
          {ok ? (
            <>
              <strong>Perfeito.</strong> {v.explicacao}
            </>
          ) : (
            <>
              <strong>Quase.</strong> {difs.size} {difs.size === 1 ? 'pixel diferente' : 'pixels diferentes'} do esperado.{' '}
              <button className="link" onClick={() => setMostrarDif((m) => !m)}>
                {mostrarDif ? 'esconder' : 'mostrar onde'}
              </button>
              {tentativas >= 2 && (
                <>
                  {' · '}
                  <button
                    className="link"
                    onClick={() => {
                      setMapa(v.alvo.map((l) => l.replace(/\?/g, '.')))
                      setOk(true)
                    }}
                  >
                    ver a solução
                  </button>
                </>
              )}
            </>
          )}
        </div>
      )}

      {v.modo === 'livre' && (
        <ul className="fiscal" aria-label="Fiscal automático">
          <li className={f.cores <= v.maxCores ? 'ok' : 'nao'}>
            cores: {f.cores}/{v.maxCores}
          </li>
          <li className={f.preenchidos >= v.minPreenchido ? 'ok' : 'nao'}>
            pixels: {f.preenchidos} (mín. {v.minPreenchido})
          </li>
          <li className={f.orfaos <= 2 ? 'ok' : 'nao'}>pixels órfãos: {f.orfaos}</li>
          {conferido && !livreOk && <li className="nao">ajuste os itens em vermelho e confira de novo</li>}
        </ul>
      )}

      <div className="passo__acoes">
        {ok ? (
          <Avancar onClick={p.onAvancar} ultimo={p.ultimo} />
        ) : (
          <button className="botao" onClick={verificar}>
            {v.modo === 'exato' ? 'Verificar' : 'Conferir e salvar'}
          </button>
        )}
      </div>
    </section>
  )
}

function Checklist(p: PropsPasso & { passo: Extract<Passo, { tipo: 'checklist' }> }) {
  const [marc, setMarc] = useState<boolean[]>(p.passo.itens.map(() => false))
  const faltam = marc.filter((m) => !m).length
  return (
    <section className="cartao passo passo--checklist">
      <p className="rotulo">autocrítica</p>
      <h2>{p.passo.enunciado}</h2>
      <ul className="checklist">
        {p.passo.itens.map((it, k) => (
          <li key={k}>
            <label>
              <input type="checkbox" checked={marc[k]} onChange={() => setMarc((m) => m.map((x, j) => (j === k ? !x : x)))} />
              <span>{it}</span>
            </label>
          </li>
        ))}
      </ul>
      {faltam > 0 && <p className="miudo">Os itens desmarcados são sua lista de melhorias. Vale voltar a eles na próxima versão.</p>}
      <div className="passo__acoes">
        <Avancar onClick={p.onAvancar} ultimo={p.ultimo} />
      </div>
    </section>
  )
}

function Reflexao(p: PropsPasso & { passo: Extract<Passo, { tipo: 'reflexao' }> }) {
  const [txt, setTxt] = useState('')
  return (
    <section className="cartao passo passo--reflexao">
      <p className="rotulo">por escrito</p>
      <h2>{p.passo.pergunta}</h2>
      {p.passo.apoio && <p className="miudo">{p.passo.apoio}</p>}
      <textarea rows={7} value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Escreva aqui. Fica salvo no seu caderno." />
      <div className="passo__acoes">
        <button className="link" onClick={p.onAvancar}>
          pular
        </button>
        <button
          className="botao"
          disabled={txt.trim().length < 20}
          onClick={() => {
            salvarReflexao(p.chave, txt)
            p.onAvancar()
          }}
        >
          {p.ultimo ? 'Salvar e concluir ✓' : 'Salvar ▸'}
        </button>
      </div>
    </section>
  )
}

// ───────────────────────── Conclusão
function Conclusao({ curso, licao, ganho, acertos, perguntas }: { curso: Curso; licao: TLicao; ganho: { esporos: number; cartoes: number }; acertos: number; perguntas: number }) {
  const estado = useProgresso()
  const prox = proximaLicao(estado, curso)
  return (
    <section className="cartao conclusao">
      <Bento humor="festa" musgo={3} tamanho={7} balao={acertos === perguntas && perguntas > 0 ? 'Tudo certo de primeira. Que olho!' : 'Mais um tufo de musgo no casco.'} />
      <p className="rotulo">lição {licao.id} concluída</p>
      <h1>{licao.titulo}</h1>
      <dl className="conclusao__dados">
        <div>
          <dt>
            <Icone nome="esporo" tamanho={4} />
          </dt>
          <dd>
            +{ganho.esporos} <span>esporos</span>
          </dd>
        </div>
        <div>
          <dt>
            <Icone nome="estrela" tamanho={4} />
          </dt>
          <dd>
            {acertos}/{perguntas} <span>de primeira</span>
          </dd>
        </div>
        <div>
          <dt>
            <Icone nome="cartas" tamanho={4} />
          </dt>
          <dd>
            {ganho.cartoes} <span>cartões p/ amanhã</span>
          </dd>
        </div>
      </dl>
      <p className="miudo">
        Base: {XP_LICAO} esporos pela lição + {XP_ACERTO} por acerto de primeira. Os cartões aparecem na Revisão a partir de amanhã: é o espaçamento que fixa.
      </p>
      <div className="passo__acoes">
        <a className="botao botao--papel" href={`#/curso/${curso.slug}`}>
          Ver trilha
        </a>
        {prox && (
          <a className="botao" href={`#/licao/${curso.slug}/${prox.licao.id}`}>
            Próxima: {prox.licao.titulo} ▸
          </a>
        )}
      </div>
    </section>
  )
}
