import { Bento } from '../components/Bento'
import { BarraTijolos } from '../components/BarraTijolos'
import { Icone } from '../components/Pixel'
import { ALUNO, CURSOS } from '../data/exemplo'
import { modulosConcluidos, percentual, proximaLicao, todasLicoes } from '../data/modelo'

const DIAS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

function saudacao() {
  const h = new Date().getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

export function Inicio() {
  const curso = CURSOS[0]
  const prog = ALUNO.cursos.find((c) => c.slug === curso.slug)
  const prox = proximaLicao(curso, prog)
  const pct = percentual(curso, prog)
  const hoje = new Date()
  const dataLonga = hoje.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })

  // semana atual, de domingo a sábado
  const semana = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(hoje)
    d.setDate(hoje.getDate() - hoje.getDay() + i)
    const chave = d.toISOString().slice(0, 10)
    return { letra: DIAS[i], feito: !!ALUNO.diasEstudados[chave], hoje: i === hoje.getDay(), futuro: d > hoje }
  })

  return (
    <div className="inicio">
      <header className="saudacao">
        <div>
          <p className="rotulo">{dataLonga}</p>
          <h1>
            {saudacao()}. <em>O musgo cresceu</em> desde ontem.
          </h1>
          <p className="saudacao__sub">
            Dez minutos hoje mantêm a trilha úmida. Você está a <strong>3 lições</strong> de fechar o módulo 2.
          </p>
        </div>
        <Bento humor="feliz" musgo={2} tamanho={7} balao="Tem 8 cartões esperando. Começa por eles?" />
      </header>

      <section className="grade-inicio" aria-label="Hoje">
        {prox && (
          <article className="cartao cartao--musgo continuar">
            <p className="rotulo">Continuar de onde parou</p>
            <h2>{prox.licao.titulo}</h2>
            <p className="continuar__meta">
              {curso.titulo} · Módulo {prox.modulo.numero}: {prox.modulo.titulo} · ~{prox.licao.minutos} min
            </p>
            <BarraTijolos total={todasLicoes(curso).length} feitas={prog?.licoesFeitas.length ?? 0} />
            <ol className="continuar__proximas" aria-label="Depois desta">
              {prox.modulo.licoes
                .filter((l) => l.id > prox.licao.id)
                .map((l) => (
                  <li key={l.id}>
                    <span className="rotulo">{l.id}</span> {l.titulo}
                    <span className="continuar__tipo">{l.tipo === 'desafio' ? '★ desafio' : `${l.minutos} min`}</span>
                  </li>
                ))}
            </ol>
            <div className="continuar__rodape">
              <span className="continuar__pct">{pct}%</span>
              <button className="botao">Continuar lição ▸</button>
            </div>
            <span className="carimbo continuar__carimbo">bloom: {prox.licao.bloom}</span>
          </article>
        )}

        <article className="cartao orvalho">
          <p className="rotulo">Orvalho · sequência</p>
          <div className="orvalho__numero">
            <Icone nome="gota" tamanho={5} />
            <span>
              <strong>{ALUNO.orvalho.atual}</strong> dias
            </span>
          </div>
          <ol className="orvalho__semana" aria-label="Esta semana">
            {semana.map((d, i) => (
              <li key={i} className={`${d.feito ? 'feito' : ''} ${d.hoje ? 'hoje' : ''} ${d.futuro ? 'futuro' : ''}`}>
                <span className="orvalho__gota" aria-hidden />
                <span>{d.letra}</span>
              </li>
            ))}
          </ol>
          <p className="miudo">Recorde: {ALUNO.orvalho.recorde} dias. Um dia de folga por semana não quebra a sequência.</p>
        </article>

        <article className="cartao cartao--pergaminho revisao">
          <p className="rotulo">Revisão do dia</p>
          <div className="revisao__pilha" aria-hidden>
            <span />
            <span />
            <span>?</span>
          </div>
          <p>
            <strong>{ALUNO.revisoesPendentes} cartões</strong> no ponto certo de esquecer. Lembrar agora é o que fixa.
          </p>
          <button className="botao botao--papel">Revisar · 5 min</button>
        </article>
      </section>

      <section className="biblioteca" aria-labelledby="tit-bib">
        <div className="secao-titulo">
          <h2 id="tit-bib">Biblioteca</h2>
          <p className="rotulo">1 curso plantado · espaço para mais</p>
        </div>
        <div className="biblioteca__grade">
          {CURSOS.map((c) => {
            const p = ALUNO.cursos.find((x) => x.slug === c.slug)
            return (
              <article key={c.slug} className="capa">
                <div className="capa__lombo" style={{ background: c.cor }}>
                  <span>Nº 001</span>
                </div>
                <div className="capa__corpo">
                  <p className="rotulo">{c.nivel}</p>
                  <h3>{c.titulo}</h3>
                  <p className="capa__sub">{c.subtitulo}</p>
                  <dl className="capa__dados">
                    <div>
                      <dt>módulos</dt>
                      <dd>
                        {modulosConcluidos(c, p)}/{c.modulos.length}
                      </dd>
                    </div>
                    <div>
                      <dt>lições</dt>
                      <dd>
                        {p?.licoesFeitas.length ?? 0}/{todasLicoes(c).length}
                      </dd>
                    </div>
                    <div>
                      <dt>feito</dt>
                      <dd>{percentual(c, p)}%</dd>
                    </div>
                  </dl>
                </div>
              </article>
            )
          })}
          <article className="capa capa--vazia costura">
            <Icone nome="broto" tamanho={5} />
            <h3>Plantar novo curso</h3>
            <p className="capa__sub">Diga um tema. A pesquisa vem antes da primeira lição.</p>
          </article>
        </div>
      </section>
    </div>
  )
}
