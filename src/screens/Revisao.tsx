import { useEffect, useMemo, useState } from 'react'
import { Rating, type Grade } from 'ts-fsrs'
import { Bento } from '../components/Bento'
import { BarraTijolos } from '../components/BarraTijolos'
import { CURSOS } from '../content'
import { avaliarCartao, cartoesPendentes, lerEstado, previsaoIntervalos, proximaRevisao, useProgresso } from '../data/progresso'

/** Índice de todos os cartões de todos os cursos, por id completo ("curso/cartão"). */
const CARTOES = new Map<string, { id: string; frente: string; verso: string; curso: string; licao: string }>(
  CURSOS.flatMap((c) => c.modulos.flatMap((m) => m.licoes.flatMap((l) => l.cartoes.map((k) => [`${c.slug}/${k.id}`, { ...k, curso: c.titulo, licao: `${l.id} ${l.titulo}` }] as const)))),
)

function embaralhar<T>(xs: T[]) {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function quando(d: Date) {
  const min = Math.round((d.getTime() - Date.now()) / 60000)
  if (min < 60) return `${Math.max(1, min)} min`
  if (min < 60 * 24) return `${Math.round(min / 60)} h`
  const dias = Math.round(min / 1440)
  return dias < 31 ? `${dias} d` : `${Math.round(dias / 30)} mês`
}

const NOTAS: { nota: Grade; rotulo: string; tecla: string }[] = [
  { nota: Rating.Again, rotulo: 'Esqueci', tecla: '1' },
  { nota: Rating.Hard, rotulo: 'Difícil', tecla: '2' },
  { nota: Rating.Good, rotulo: 'Lembrei', tecla: '3' },
  { nota: Rating.Easy, rotulo: 'Fácil', tecla: '4' },
]

export function Revisao() {
  const estado = useProgresso()
  // a fila é montada uma vez por sessão: intercala cartões de lições diferentes
  const [fila, setFila] = useState(() => embaralhar(cartoesPendentes(lerEstado()).map((c) => c.id)))
  const [treino, setTreino] = useState(false)
  const [pos, setPos] = useState(0)
  const [virado, setVirado] = useState(false)
  const [feitos, setFeitos] = useState(0)

  const id = fila[pos]
  const conteudo = id ? CARTOES.get(id) : undefined
  const card = id ? estado.cartoes[id]?.card : undefined
  const intervalos = useMemo(() => (card && !treino ? previsaoIntervalos(card) : undefined), [card, treino])

  function avaliar(nota?: Grade) {
    if (!id) return
    if (!treino && nota) {
      avaliarCartao(id, nota)
      // "Esqueci" volta para o fim da fila desta sessão
      if (nota === Rating.Again) setFila((f) => [...f, id])
    }
    setFeitos((n) => n + 1)
    setPos((p) => p + 1)
    setVirado(false)
  }

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (!conteudo || (e.target as HTMLElement).tagName === 'TEXTAREA') return
      if (!virado && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault()
        setVirado(true)
      } else if (virado) {
        if (treino && (e.key === ' ' || e.key === 'Enter')) avaliar()
        const n = NOTAS.find((x) => x.tecla === e.key)
        if (n && !treino) avaliar(n.nota)
      }
    }
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  })

  const totalCartoes = Object.keys(estado.cartoes).length

  if (!conteudo) {
    const prox = proximaRevisao(estado)
    return (
      <div className="revisao-tela">
        <header className="progresso__topo">
          <div>
            <p className="rotulo">Revisão espaçada</p>
            <h1>{feitos ? 'Regado!' : 'Nada para regar agora'}</h1>
            <p className="saudacao__sub">
              {feitos
                ? `${feitos} cartões revisados. Voltam quando você estiver quase esquecendo: é aí que lembrar fixa mais.`
                : totalCartoes
                  ? `Seus ${totalCartoes} cartões estão descansando. Próxima revisão: ${prox ? prox.toLocaleString('pt-BR', { weekday: 'long', hour: '2-digit', minute: '2-digit' }) : '—'}.`
                  : 'Conclua uma lição e os cartões dela aparecem aqui a partir do dia seguinte.'}
            </p>
          </div>
          <Bento humor={feitos ? 'festa' : 'neutro'} musgo={2} tamanho={6} />
        </header>
        <div className="revisao-tela__acoes">
          <a className="botao" href="#/">
            Voltar ao início
          </a>
          {totalCartoes > 0 && (
            <button
              className="botao botao--papel"
              onClick={() => {
                setTreino(true)
                setFila(embaralhar(Object.keys(estado.cartoes)))
                setPos(0)
                setFeitos(0)
              }}
            >
              Treino livre (não altera a agenda)
            </button>
          )}
        </div>
        <section className="cartao cartao--pergaminho revisao-tela__porque">
          <h3>Por que esperar?</h3>
          <p>
            Revisar logo depois de aprender parece produtivo, mas quase não fortalece a memória. O algoritmo <strong>FSRS</strong> estima quando cada cartão está prestes a ser esquecido e o
            traz de volta nessa hora. Cada resposta sua ajusta o próximo intervalo.
          </p>
        </section>
      </div>
    )
  }

  return (
    <div className="revisao-tela">
      <header className="licao__topo">
        <a href="#/" className="licao__fechar" aria-label="Sair da revisão">
          ✕
        </a>
        <BarraTijolos total={fila.length} feitas={pos} rotulo="Progresso da revisão" />
        <span className="rotulo">
          {pos + 1}/{fila.length}
          {treino ? ' · treino' : ''}
        </span>
      </header>

      <article className={`flash ${virado ? 'flash--virado' : ''}`}>
        <p className="rotulo">
          {conteudo.curso} · {conteudo.licao}
        </p>
        <h2 className="flash__frente">{conteudo.frente}</h2>
        {virado ? (
          <p className="flash__verso">{conteudo.verso}</p>
        ) : (
          <p className="miudo">Responda de cabeça (ou em voz alta) antes de virar. É o esforço de lembrar que fixa.</p>
        )}
      </article>

      <div className="flash__acoes">
        {!virado ? (
          <button className="botao" onClick={() => setVirado(true)} autoFocus>
            Mostrar resposta <kbd>espaço</kbd>
          </button>
        ) : treino ? (
          <button className="botao" onClick={() => avaliar()} autoFocus>
            Próximo ▸
          </button>
        ) : (
          NOTAS.map((n) => (
            <button key={n.nota} className={`botao nota nota--${n.nota}`} onClick={() => avaliar(n.nota)}>
              <span>{n.rotulo}</span>
              <span className="nota__quando">{intervalos ? quando(intervalos[n.nota]) : ''}</span>
              <kbd>{n.tecla}</kbd>
            </button>
          ))
        )}
      </div>
    </div>
  )
}
