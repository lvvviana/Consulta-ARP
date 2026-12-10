import { Bento } from '../components/Bento'
import { Icone } from '../components/Pixel'
import { ALUNO, CURSOS } from '../data/exemplo'
import { modulosConcluidos, percentual, todasLicoes } from '../data/modelo'

const SEMANAS = 16

function nivelDia(min?: number) {
  if (!min) return 0
  if (min < 12) return 1
  if (min < 25) return 2
  return 3
}

export function Progresso() {
  const curso = CURSOS[0]
  const prog = ALUNO.cursos.find((c) => c.slug === curso.slug)
  const feitas = new Set(prog?.licoesFeitas)
  const pct = percentual(curso, prog)
  const totalLicoes = todasLicoes(curso).length
  const minutosTotais = Object.values(ALUNO.diasEstudados).reduce((a, b) => a + b, 0)

  // canteiro: 16 semanas × 7 dias, terminando hoje
  const hoje = new Date()
  const inicio = new Date(hoje)
  inicio.setDate(hoje.getDate() - hoje.getDay() - (SEMANAS - 1) * 7)
  const celulas = Array.from({ length: SEMANAS * 7 }, (_, i) => {
    const d = new Date(inicio)
    d.setDate(inicio.getDate() + i)
    const chave = d.toISOString().slice(0, 10)
    return { chave, nivel: d > hoje ? -1 : nivelDia(ALUNO.diasEstudados[chave]), min: ALUNO.diasEstudados[chave] ?? 0 }
  })

  return (
    <div className="progresso">
      <header className="progresso__topo">
        <div>
          <p className="rotulo">Caderno de campo</p>
          <h1>Seu progresso</h1>
          <p className="saudacao__sub">Tudo o que você já cultivou, lição por lição.</p>
        </div>
        <Bento humor="festa" musgo={3} tamanho={6} balao="12 dias! O casco nunca esteve tão verde." />
      </header>

      <section className="estatisticas" aria-label="Resumo">
        <div className="cartao estat">
          <Icone nome="folha" tamanho={4} />
          <strong>{pct}%</strong>
          <span>do curso</span>
        </div>
        <div className="cartao estat">
          <Icone nome="caderno" tamanho={4} />
          <strong>
            {prog?.licoesFeitas.length}/{totalLicoes}
          </strong>
          <span>lições</span>
        </div>
        <div className="cartao estat">
          <Icone nome="gota" tamanho={4} />
          <strong>{ALUNO.orvalho.atual}</strong>
          <span>dias de orvalho · recorde {ALUNO.orvalho.recorde}</span>
        </div>
        <div className="cartao estat">
          <Icone nome="esporo" tamanho={4} />
          <strong>{ALUNO.esporos.toLocaleString('pt-BR')}</strong>
          <span>esporos (XP)</span>
        </div>
      </section>

      <div className="progresso__colunas">
        <section className="cartao curso-mapa" aria-labelledby="tit-mapa">
          <div className="secao-titulo">
            <h2 id="tit-mapa">{curso.titulo}</h2>
            <p className="rotulo">
              {modulosConcluidos(curso, prog)} de {curso.modulos.length} módulos
            </p>
          </div>
          <ol className="modulos">
            {curso.modulos.map((m) => {
              const n = m.licoes.filter((l) => feitas.has(l.id)).length
              const estado = n === m.licoes.length ? 'completo' : n > 0 ? 'andamento' : 'fechado'
              return (
                <li key={m.id} className={`modulo modulo--${estado}`}>
                  <span className="modulo__num">{String(m.numero).padStart(2, '0')}</span>
                  <div className="modulo__info">
                    <h3>{m.titulo}</h3>
                    <p>{m.descricao}</p>
                    <ul className="modulo__licoes" aria-label={`${n} de ${m.licoes.length} lições`}>
                      {m.licoes.map((l) => (
                        <li key={l.id} className={feitas.has(l.id) ? 'on' : ''} title={l.titulo} />
                      ))}
                    </ul>
                  </div>
                  <span className="modulo__estado">
                    {estado === 'completo' ? '✓ colhido' : estado === 'andamento' ? `${n}/${m.licoes.length}` : <Icone nome="cadeado" tamanho={2} />}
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
              <p className="rotulo">{Math.round(minutosTotais / 60)} h em 16 semanas</p>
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
              {ALUNO.marcos.map((m) => (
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
            {ALUNO.conquistas.filter((c) => c.data).length} de {ALUNO.conquistas.length} espécimes
          </p>
        </div>
        <div className="herbario__grade">
          {ALUNO.conquistas.map((c, i) => (
            <article key={c.id} className={`especime ${c.data ? '' : 'especime--fechado'}`}>
              <div className="especime__icone">
                <Icone nome={c.data ? c.icone : 'cadeado'} tamanho={5} />
              </div>
              <p className="rotulo">Nº {String(i + 1).padStart(3, '0')}</p>
              <h3>{c.nome}</h3>
              <p className="miudo">{c.descricao}</p>
              {c.data && <span className="carimbo especime__data">{c.data}</span>}
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
