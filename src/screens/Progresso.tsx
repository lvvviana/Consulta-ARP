import { useState } from 'react'
import { Bento } from '../components/Bento'
import { humorDoBento } from '../components/humor'
import { Icone, Pixel } from '../components/Pixel'
import { CURSOS, cursoAtivo, cursoPorSlug } from '../content'
import { totalLicoesPlanejadas } from '../data/modelo'
import { CONQUISTAS, diaLocal, licoesFeitas, moduloCompleto, percentualCurso, recordeSequencia, reiniciarProgresso, sequencia, useProgresso } from '../data/progresso'

const SEMANAS = 16
const dataCurta = (iso: string) => new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '')

function nivelDia(min?: number) {
  if (!min) return 0
  if (min < 10) return 1
  if (min < 25) return 2
  return 3
}

export function Progresso() {
  const estado = useProgresso()
  const [slug, setSlug] = useState(() => cursoAtivo(estado).slug)
  const curso = cursoPorSlug(slug) ?? CURSOS[0]
  const feitas = licoesFeitas(estado, curso.slug)
  const total = totalLicoesPlanejadas(curso)
  const pct = percentualCurso(estado, curso, total)
  const seq = sequencia(estado)
  const minutosTotais = Object.values(estado.dias).reduce((a, b) => a + b, 0)
  const bento = humorDoBento(estado)

  // canteiro: 16 semanas × 7 dias, terminando nesta semana
  const hoje = new Date()
  const inicio = new Date(hoje)
  inicio.setDate(hoje.getDate() - hoje.getDay() - (SEMANAS - 1) * 7)
  const celulas = Array.from({ length: SEMANAS * 7 }, (_, i) => {
    const d = new Date(inicio)
    d.setDate(inicio.getDate() + i)
    const chave = diaLocal(d)
    return { chave, nivel: d > hoje ? -1 : nivelDia(estado.dias[chave]), min: Math.round(estado.dias[chave] ?? 0) }
  })

  // marcos: derivados do progresso real
  const datas = Object.values(feitas).map((f) => f.data).sort()
  const marcos: { titulo: string; quando?: string; detalhe: string }[] = [
    { titulo: 'Plantou o curso', quando: datas[0] && dataCurta(datas[0]), detalhe: curso.titulo },
    ...curso.modulos.map((m) => {
      const ok = moduloCompleto(estado, curso, m)
      const fim = ok ? m.licoes.map((l) => feitas[l.id].data).sort().pop() : undefined
      return { titulo: `Módulo ${m.numero}: ${m.titulo}`, quando: fim && dataCurta(fim), detalhe: `Desafio: ${m.projeto}` }
    }),
    { titulo: 'Projeto final', detalhe: curso.projetoFinal },
  ]

  const desenhos = Object.entries(estado.desenhos)
  const reflexoes = Object.entries(estado.reflexoes)
  const paletas = Object.entries(estado.paletas ?? {})
  const origem = (k: string) => {
    const [s, l] = k.split('/')
    const c = cursoPorSlug(s)
    return `${c ? `Nº ${String(c.numero).padStart(3, '0')} · ` : ''}lição ${l}`
  }
  const balao = seq >= 3 ? `${seq} dias! O casco nunca esteve tão verde.` : Object.keys(feitas).length ? 'Cada tijolinho aqui foi você que assentou.' : 'Caderno em branco. Bom sinal: tudo por vir.'

  return (
    <div className="progresso">
      <header className="progresso__topo">
        <div>
          <p className="rotulo">Caderno de campo</p>
          <h1>Seu progresso</h1>
          <p className="saudacao__sub">Tudo o que você já cultivou, lição por lição.</p>
        </div>
        <Bento humor={seq >= 3 ? 'festa' : bento.humor} musgo={bento.musgo} tamanho={6} balao={balao} />
      </header>

      <section className="estatisticas" aria-label="Resumo">
        <div className="cartao estat">
          <Icone nome="folha" tamanho={4} />
          <strong>{pct}%</strong>
          <span>de {curso.titulo}</span>
        </div>
        <div className="cartao estat">
          <Icone nome="caderno" tamanho={4} />
          <strong>
            {Object.keys(feitas).length}/{total}
          </strong>
          <span>lições</span>
        </div>
        <div className="cartao estat">
          <Icone nome="gota" tamanho={4} />
          <strong>{seq}</strong>
          <span>dias de orvalho · recorde {recordeSequencia(estado)}</span>
        </div>
        <div className="cartao estat">
          <Icone nome="esporo" tamanho={4} />
          <strong>{estado.esporos.toLocaleString('pt-BR')}</strong>
          <span>esporos · {estado.revisoesFeitas} revisões</span>
        </div>
      </section>

      {CURSOS.length > 1 && (
        <div className="seletor-curso" role="tablist" aria-label="Escolher curso">
          {CURSOS.map((c) => (
            <button
              key={c.slug}
              role="tab"
              aria-selected={c.slug === curso.slug}
              className="seletor-curso__aba"
              style={{ ['--cor-curso' as string]: c.cor }}
              onClick={() => setSlug(c.slug)}
            >
              <span className="rotulo">Nº {String(c.numero).padStart(3, '0')}</span>
              {c.titulo}
              <span className="seletor-curso__pct">{percentualCurso(estado, c, totalLicoesPlanejadas(c))}%</span>
            </button>
          ))}
        </div>
      )}

      <div className="progresso__colunas">
        <section className="cartao curso-mapa" aria-labelledby="tit-mapa">
          <div className="secao-titulo">
            <h2 id="tit-mapa">
              <a href={`#/curso/${curso.slug}`}>{curso.titulo}</a>
            </h2>
            <p className="rotulo">
              {curso.modulos.filter((m) => moduloCompleto(estado, curso, m)).length} de {curso.modulos.length} módulos
            </p>
          </div>
          <ol className="modulos">
            {curso.modulos.map((m) => {
              const itens = m.disponivel ? m.licoes.map((l) => ({ id: l.id, titulo: l.titulo, on: !!feitas[l.id] })) : (m.plano ?? []).map((p, k) => ({ id: `${m.numero}.${k}`, titulo: p.titulo, on: false }))
              const n = itens.filter((x) => x.on).length
              const estadoM = n === itens.length && n > 0 ? 'completo' : n > 0 ? 'andamento' : 'fechado'
              return (
                <li key={m.id} className={`modulo modulo--${estadoM}`}>
                  <span className="modulo__num">{String(m.numero).padStart(2, '0')}</span>
                  <div className="modulo__info">
                    <h3>{m.titulo}</h3>
                    <p>{m.descricao}</p>
                    <ul className="modulo__licoes" aria-label={`${n} de ${itens.length} lições`}>
                      {itens.map((l) => (
                        <li key={l.id} className={l.on ? 'on' : ''} title={l.titulo} />
                      ))}
                    </ul>
                  </div>
                  <span className="modulo__estado">
                    {estadoM === 'completo' ? '✓ colhido' : !m.disponivel ? 'em cultivo' : `${n}/${itens.length}`}
                  </span>
                </li>
              )
            })}
          </ol>
        </section>

        <div className="progresso__lateral">
          <section className="cartao" aria-labelledby="tit-canteiro">
            <div className="secao-titulo">
              <h2 id="tit-canteiro">Canteiro</h2>
              <p className="rotulo">
                {minutosTotais >= 60 ? `${(minutosTotais / 60).toFixed(1).replace('.', ',')} h` : `${Math.round(minutosTotais)} min`} em 16 semanas
              </p>
            </div>
            <div className="canteiro" role="img" aria-label="Mapa de dias estudados nas últimas 16 semanas">
              {celulas.map((c) => (
                <span key={c.chave} className={`n${c.nivel}`} title={c.nivel >= 0 ? `${c.chave}: ${c.min} min` : undefined} />
              ))}
            </div>
            <div className="canteiro__legenda rotulo">
              terra <span className="n0" /> <span className="n1" /> <span className="n2" /> <span className="n3" /> musgo
            </div>
          </section>

          <section className="cartao" aria-labelledby="tit-marcos">
            <div className="secao-titulo">
              <h2 id="tit-marcos">Marcos</h2>
            </div>
            <ol className="marcos">
              {marcos.map((m) => (
                <li key={m.titulo} className={m.quando ? 'feito' : ''}>
                  <span className="marcos__data rotulo">{m.quando ?? 'a seguir'}</span>
                  <strong>{m.titulo}</strong>
                  <span>{m.detalhe}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      <section aria-labelledby="tit-herb" className="herbario">
        <div className="secao-titulo">
          <h2 id="tit-herb">Herbário de conquistas</h2>
          <p className="rotulo">
            {CONQUISTAS.filter((c) => estado.conquistas[c.id]).length} de {CONQUISTAS.length} espécimes
          </p>
        </div>
        <div className="herbario__grade">
          {CONQUISTAS.map((c, i) => {
            const data = estado.conquistas[c.id]
            return (
              <article key={c.id} className={`especime ${data ? '' : 'especime--fechado'}`}>
                <div className="especime__icone">
                  <Icone nome={data ? c.icone : 'cadeado'} tamanho={5} />
                </div>
                <p className="rotulo">Nº {String(i + 1).padStart(3, '0')}</p>
                <h3>{c.nome}</h3>
                <p className="miudo">{c.descricao}</p>
                {data && <span className="carimbo especime__data">{dataCurta(data)}</span>}
              </article>
            )
          })}
        </div>
      </section>

      {(desenhos.length > 0 || reflexoes.length > 0 || paletas.length > 0) && (
        <section className="obras" aria-labelledby="tit-obras">
          <div className="secao-titulo">
            <h2 id="tit-obras">Prancheta</h2>
            <p className="rotulo">seus desenhos, paletas e críticas</p>
          </div>
          <div className="obras__grade">
            {desenhos.map(([k, mapa]) => (
              <figure key={k} className="cartao obra">
                <Pixel mapa={mapa} tamanho={8} />
                <figcaption className="rotulo">{origem(k)} · tamanho real:</figcaption>
                <Pixel mapa={mapa} tamanho={1} />
              </figure>
            ))}
            {paletas.map(([k, cores]) => (
              <figure key={k} className="cartao obra obra--paleta">
                <div className="obra__cores">
                  {cores.map((c, i) => (
                    <span key={i} style={{ background: c }} title={c} />
                  ))}
                </div>
                <figcaption className="rotulo">{origem(k)} · sua paleta</figcaption>
              </figure>
            ))}
            {reflexoes.map(([k, t]) => (
              <blockquote key={k} className="cartao obra obra--texto">
                <p className="rotulo">{origem(k)}</p>
                <p>{t}</p>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      <footer className="progresso__rodape">
        <button
          className="link"
          onClick={() => {
            if (confirm('Apagar todo o progresso salvo neste navegador? Não dá para desfazer.')) reiniciarProgresso()
          }}
        >
          apagar progresso deste navegador
        </button>
      </footer>
    </div>
  )
}
