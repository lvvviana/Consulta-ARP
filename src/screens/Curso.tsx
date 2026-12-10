import { useState } from 'react'
import { BarraTijolos } from '../components/BarraTijolos'
import { Icone } from '../components/Pixel'
import { cursoPorSlug } from '../content'
import { totalLicoesPlanejadas, type Curso as TCurso, type Modulo } from '../data/modelo'
import { licoesFeitas, moduloCompleto, percentualCurso, proximaLicao, useProgresso, type EstadoProgresso } from '../data/progresso'

type Aba = 'trilha' | 'metodo' | 'fontes'

export function Curso({ slug }: { slug: string }) {
  const curso = cursoPorSlug(slug)
  const estado = useProgresso()
  const [aba, setAba] = useState<Aba>('trilha')
  if (!curso) return <p>Curso não encontrado.</p>
  const total = totalLicoesPlanejadas(curso)
  const feitas = Object.keys(licoesFeitas(estado, slug)).length
  const prox = proximaLicao(estado, curso)

  return (
    <div className="curso">
      <header className="curso__topo">
        <div className="curso__lombo" style={{ background: curso.cor }}>
          <span>Nº {String(curso.numero).padStart(3, '0')}</span>
        </div>
        <div className="curso__info">
          <p className="rotulo">{curso.nivel} · {curso.modulos.length} módulos · {total} lições</p>
          <h1>{curso.titulo}</h1>
          <p className="saudacao__sub">{curso.subtitulo}</p>
          <BarraTijolos total={total} feitas={feitas} />
          <div className="curso__acoes">
            <span className="continuar__pct">{percentualCurso(estado, curso, total)}%</span>
            {prox ? (
              <a className="botao" href={`#/licao/${slug}/${prox.licao.id}`}>
                {feitas ? 'Continuar' : 'Começar'}: {prox.licao.id} {prox.licao.titulo} ▸
              </a>
            ) : (
              <span className="carimbo">módulos disponíveis concluídos</span>
            )}
          </div>
          <p className="curso__projeto">
            <strong>Projeto final:</strong> {curso.projetoFinal}
          </p>
        </div>
      </header>

      <nav className="abas" role="tablist" aria-label="Seções do curso">
        {(
          [
            ['trilha', 'Trilha'],
            ['metodo', 'Como este curso ensina'],
            ['fontes', `Fontes (${curso.fontes.length})`],
          ] as [Aba, string][]
        ).map(([k, t]) => (
          <button key={k} role="tab" aria-selected={aba === k} className={aba === k ? 'on' : ''} onClick={() => setAba(k)}>
            {t}
          </button>
        ))}
      </nav>

      {aba === 'trilha' && (
        <div className="trilha">
          {curso.modulos.map((m) => (
            <ModuloTrilha key={m.id} curso={curso} modulo={m} estado={estado} proxId={prox?.licao.id} />
          ))}
        </div>
      )}

      {aba === 'metodo' && (
        <div className="metodo">
          {curso.metodologia.map((m, i) => (
            <article key={m.nome} className="cartao metodo__item">
              <span className="rotulo">Nº {String(i + 1).padStart(2, '0')}</span>
              <h3>{m.nome}</h3>
              <p>{m.porque}</p>
            </article>
          ))}
          <article className="cartao cartao--pergaminho metodo__item metodo__anatomia">
            <h3>Anatomia de uma lição (8 a 20 min)</h3>
            <ol>
              <li>
                <strong>Palpite</strong>: uma pergunta antes de qualquer explicação
              </li>
              <li>
                <strong>Conceito</strong>: curto, com exemplo visual
              </li>
              <li>
                <strong>Exemplo resolvido</strong>: o raciocínio de quem sabe, em etapas
              </li>
              <li>
                <strong>Prática</strong>: perguntas e exercícios no editor de pixel, com feedback explicado
              </li>
              <li>
                <strong>Cartões</strong>: vão para a revisão espaçada a partir do dia seguinte
              </li>
            </ol>
          </article>
        </div>
      )}

      {aba === 'fontes' && (
        <div className="fontes">
          {(['universidade', 'documentação', 'livro', 'comunidade', 'pesquisa'] as const).map((t) => (
            <section key={t} className="fontes__grupo">
              <h3 className="rotulo">{t}</h3>
              <ul>
                {curso.fontes
                  .filter((f) => f.tipo === t)
                  .map((f) => (
                    <li key={f.titulo}>
                      {f.url ? (
                        <a href={f.url} target="_blank" rel="noreferrer">
                          {f.titulo}
                        </a>
                      ) : (
                        <span>{f.titulo}</span>
                      )}{' '}
                      <span className="miudo">— {f.autor}</span>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

// posições horizontais (em %) da trilha sinuosa
const XS = [50, 70, 78, 66, 46, 28, 22, 34]
const ALTURA = 104

function ModuloTrilha({ curso, modulo, estado, proxId }: { curso: TCurso; modulo: Modulo; estado: EstadoProgresso; proxId?: string }) {
  const feitas = licoesFeitas(estado, curso.slug)
  const nos = modulo.disponivel
    ? modulo.licoes.map((l) => ({
        id: l.id,
        titulo: l.titulo,
        desafio: l.tipo === 'desafio',
        estado: feitas[l.id] ? 'feita' : l.id === proxId ? 'atual' : 'fechada',
        meta: `${l.minutos} min · ${l.bloom}`,
      }))
    : (modulo.plano ?? []).map((p, k) => ({
        id: `${modulo.numero}.${k + 1}`,
        titulo: p.titulo,
        desafio: k === (modulo.plano?.length ?? 0) - 1,
        estado: 'cultivo',
        meta: p.bloom,
      }))
  const completo = moduloCompleto(estado, curso, modulo)
  const h = nos.length * ALTURA

  return (
    <section className={`clareira ${modulo.disponivel ? '' : 'clareira--cultivo'}`} aria-labelledby={`mod-${modulo.id}`}>
      <header className="clareira__topo">
        <span className="modulo__num">{String(modulo.numero).padStart(2, '0')}</span>
        <div>
          <h2 id={`mod-${modulo.id}`}>{modulo.titulo}</h2>
          <p className="miudo">{modulo.descricao}</p>
          <p className="miudo">
            <strong>Desafio:</strong> {modulo.projeto}
          </p>
        </div>
        {completo && <span className="carimbo clareira__selo">colhido</span>}
        {!modulo.disponivel && <span className="carimbo clareira__selo clareira__selo--cultivo">em cultivo</span>}
      </header>

      {!modulo.disponivel ? (
        <ol className="plano">
          {nos.map((n) => (
            <li key={n.id}>
              <span className="rotulo">{n.id}</span> {n.titulo} <span className="miudo">· {n.meta}</span>
            </li>
          ))}
        </ol>
      ) : (
      <div className="caminho" style={{ height: h }}>
        <svg className="caminho__linha" viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" aria-hidden>
          <polyline
            points={nos.map((_, k) => `${XS[k % XS.length]},${k * ALTURA + ALTURA / 2}`).join(' ')}
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {nos.map((n, k) => {
          const x = XS[k % XS.length]
          const esquerda = x >= 50
          const conteudo = (
            <>
              <span className="no__marca">
                <span>{n.estado === 'feita' ? '✓' : n.desafio ? <Icone nome="estrela" tamanho={3} /> : n.estado === 'atual' ? n.id : <Icone nome="cadeado" tamanho={2} />}</span>
              </span>
              <span className={`no__rotulo ${esquerda ? 'no__rotulo--esq' : ''}`}>
                <span className="rotulo">
                  {n.id}
                  {n.desafio ? ' · desafio' : ''}
                </span>
                <strong>{n.titulo}</strong>
                <span className="miudo">{n.meta}</span>
              </span>
            </>
          )
          return (
            <div key={n.id} className={`no no--${n.estado} ${n.desafio ? 'no--desafio' : ''}`} style={{ left: `${x}%`, top: k * ALTURA + ALTURA / 2 }}>
              {n.estado === 'feita' || n.estado === 'atual' ? (
                <a href={`#/licao/${curso.slug}/${n.id}`} aria-label={`Lição ${n.id}: ${n.titulo}${n.estado === 'feita' ? ' (feita, refazer)' : ''}`}>
                  {conteudo}
                </a>
              ) : (
                <span aria-label={`Lição ${n.id}: ${n.titulo} (fechada)`}>{conteudo}</span>
              )}
            </div>
          )
        })}
      </div>
      )}
    </section>
  )
}
