import { Bento } from '../components/Bento'
import { BarraTijolos } from '../components/BarraTijolos'
import { humorDoBento } from '../components/humor'
import { Icone } from '../components/Pixel'
import { CURSOS, cursoParaContinuar } from '../content'
import { totalLicoesPlanejadas } from '../data/modelo'
import {
  cartoesPendentes,
  diaLocal,
  diasSemEstudar,
  licoesFeitas,
  moduloCompleto,
  percentualCurso,
  proximaLicao,
  recordeSequencia,
  sequencia,
  useProgresso,
} from '../data/progresso'

const DIAS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

function saudacao() {
  const h = new Date().getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

export function Inicio() {
  const estado = useProgresso()
  const curso = cursoParaContinuar(estado)
  const total = totalLicoesPlanejadas(curso)
  const feitas = Object.keys(licoesFeitas(estado, curso.slug)).length
  const feitasTodas = CURSOS.reduce((n, c) => n + Object.keys(licoesFeitas(estado, c.slug)).length, 0)
  const prox = proximaLicao(estado, curso)
  const pendentes = cartoesPendentes(estado).length
  const seq = sequencia(estado)
  const estudouHoje = !!estado.dias[diaLocal()]
  const sem = diasSemEstudar(estado)
  const bento = humorDoBento(estado)
  const hoje = new Date()
  const dataLonga = hoje.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })

  const semana = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(hoje)
    d.setDate(hoje.getDate() - hoje.getDay() + i)
    return { letra: DIAS[i], feito: !!estado.dias[diaLocal(d)], hoje: i === hoje.getDay(), futuro: d > hoje && i !== hoje.getDay() }
  })

  const restantesModulo = prox ? prox.modulo.licoes.filter((l) => !licoesFeitas(estado, curso.slug)[l.id]).length : 0

  // frase do dia: muda com o estado real
  const titulo =
    feitasTodas === 0 ? (
      <>
        {saudacao()}. <em>Vamos plantar</em> o primeiro curso.
      </>
    ) : estudouHoje ? (
      <>
        {saudacao()}. <em>Trilha regada</em> por hoje.
      </>
    ) : sem && sem >= 2 ? (
      <>
        {saudacao()}. <em>O musgo sentiu</em> sua falta.
      </>
    ) : (
      <>
        {saudacao()}. <em>O musgo cresceu</em> desde ontem.
      </>
    )

  const sub =
    feitasTodas === 0
      ? 'Comece pela lição 1.1. São 8 minutos, e ela abre com um palpite: errar ali faz parte.'
      : prox
        ? `Você está a ${restantesModulo} ${restantesModulo === 1 ? 'lição' : 'lições'} de fechar o módulo ${prox.modulo.numero}.`
        : 'Você concluiu todos os módulos disponíveis. Os próximos estão em cultivo.'

  const balao = pendentes
    ? `Tem ${pendentes} ${pendentes === 1 ? 'cartão esperando' : 'cartões esperando'}. Começa por eles?`
    : feitasTodas === 0
      ? 'Oi! Eu sou o Bento. Vou acompanhar seu musgo.'
      : estudouHoje
        ? 'Hoje já tem musgo novo no casco.'
        : 'Dez minutos hoje mantêm a trilha úmida.'

  return (
    <div className="inicio">
      <header className="saudacao">
        <div>
          <p className="rotulo">{dataLonga}</p>
          <h1>{titulo}</h1>
          <p className="saudacao__sub">{sub}</p>
        </div>
        <Bento humor={bento.humor} musgo={bento.musgo} tamanho={7} balao={balao} />
      </header>

      <section className="grade-inicio" aria-label="Hoje">
        <article className="cartao cartao--musgo continuar">
          {prox ? (
            <>
              <p className="rotulo">{feitas ? 'Continuar de onde parou' : 'Comece aqui'}</p>
              <h2>{prox.licao.titulo}</h2>
              <p className="continuar__meta">
                {curso.titulo} · Módulo {prox.modulo.numero}: {prox.modulo.titulo} · ~{prox.licao.minutos} min
              </p>
              <BarraTijolos total={total} feitas={feitas} />
              <ol className="continuar__proximas" aria-label="Depois desta">
                {prox.modulo.licoes
                  .slice(prox.modulo.licoes.indexOf(prox.licao) + 1)
                  .slice(0, 3)
                  .map((l) => (
                    <li key={l.id}>
                      <span className="rotulo">{l.id}</span> {l.titulo}
                      <span className="continuar__tipo">{l.tipo === 'desafio' ? '★ desafio' : `${l.minutos} min`}</span>
                    </li>
                  ))}
              </ol>
              <div className="continuar__rodape">
                <span className="continuar__pct">{percentualCurso(estado, curso, total)}%</span>
                <a className="botao" href={`#/licao/${curso.slug}/${prox.licao.id}`}>
                  {feitas ? 'Continuar lição' : 'Começar'} ▸
                </a>
              </div>
              <span className="carimbo continuar__carimbo">bloom: {prox.licao.bloom}</span>
            </>
          ) : (
            <>
              <p className="rotulo">Trilha em dia</p>
              <h2>Módulos disponíveis colhidos.</h2>
              <p className="continuar__meta">{curso.titulo}: os próximos módulos estão em cultivo. Enquanto isso, a revisão mantém tudo vivo.</p>
              <div className="continuar__rodape">
                <span className="continuar__pct">{percentualCurso(estado, curso, total)}%</span>
                <a className="botao" href={`#/curso/${curso.slug}`}>
                  Ver trilha ▸
                </a>
              </div>
            </>
          )}
        </article>

        <article className="cartao orvalho">
          <p className="rotulo">Orvalho · sequência</p>
          <div className="orvalho__numero">
            <Icone nome="gota" tamanho={5} />
            <span>
              <strong>{seq}</strong> {seq === 1 ? 'dia' : 'dias'}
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
          <p className="miudo">Recorde: {recordeSequencia(estado)} dias. Um dia de folga por semana não quebra a sequência.</p>
        </article>

        <article className="cartao cartao--pergaminho revisao">
          <p className="rotulo">Revisão do dia</p>
          <div className="revisao__pilha" aria-hidden>
            <span />
            <span />
            <span>?</span>
          </div>
          {pendentes ? (
            <p>
              <strong>{pendentes} cartões</strong> no ponto certo de esquecer. Lembrar agora é o que fixa.
            </p>
          ) : (
            <p>Nenhum cartão pendente. Cada lição concluída planta cartões para os dias seguintes.</p>
          )}
          <a className="botao botao--papel" href="#/revisao">
            {pendentes ? `Revisar · ~${Math.max(1, Math.round(pendentes / 3))} min` : 'Abrir revisão'}
          </a>
        </article>
      </section>

      <section className="biblioteca" aria-labelledby="tit-bib">
        <div className="secao-titulo">
          <h2 id="tit-bib">Biblioteca</h2>
          <p className="rotulo">
            {CURSOS.length} {CURSOS.length === 1 ? 'curso plantado' : 'cursos plantados'} · espaço para mais
          </p>
        </div>
        <div className="biblioteca__grade">
          {CURSOS.map((c) => {
            const t = totalLicoesPlanejadas(c)
            return (
              <a key={c.slug} className="capa" href={`#/curso/${c.slug}`}>
                <div className="capa__lombo" style={{ background: c.cor }}>
                  <span>Nº {String(c.numero).padStart(3, '0')}</span>
                </div>
                <div className="capa__corpo">
                  <p className="rotulo">{c.nivel}</p>
                  <h3>{c.titulo}</h3>
                  <p className="capa__sub">{c.subtitulo}</p>
                  <dl className="capa__dados">
                    <div>
                      <dt>módulos</dt>
                      <dd>
                        {c.modulos.filter((m) => moduloCompleto(estado, c, m)).length}/{c.modulos.length}
                      </dd>
                    </div>
                    <div>
                      <dt>lições</dt>
                      <dd>
                        {Object.keys(licoesFeitas(estado, c.slug)).length}/{t}
                      </dd>
                    </div>
                    <div>
                      <dt>feito</dt>
                      <dd>{percentualCurso(estado, c, t)}%</dd>
                    </div>
                  </dl>
                </div>
              </a>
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
