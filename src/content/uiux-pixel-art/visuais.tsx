import { useState, type ReactNode } from 'react'
import { Pixel } from '../../components/Pixel'
import { MAPAS, silhueta } from './mapas'

/**
 * Ilustrações das lições. Telas de exemplo feitas em HTML/CSS (classes .mk-*),
 * para que cada detalhe — espaço, alinhamento, contraste — seja exatamente o que a lição discute.
 */

const Tela = ({ children, titulo, className = '' }: { children: ReactNode; titulo?: string; className?: string }) => (
  <div className={`mk-tela ${className}`}>
    {titulo && <div className="mk-barra">{titulo}</div>}
    <div className="mk-corpo">{children}</div>
  </div>
)

const MenuA = () => (
  <Tela className="mk-menu mk-menu--a">
    <p className="mk-logo">CAVERNA</p>
    <span className="mk-btn">Opções</span>
    <span className="mk-btn">Jogar</span>
    <span className="mk-btn">Créditos</span>
    <span className="mk-btn">Sair</span>
  </Tela>
)
const MenuB = () => (
  <Tela className="mk-menu mk-menu--b">
    <p className="mk-logo">CAVERNA</p>
    <span className="mk-btn mk-btn--principal">▸ Jogar</span>
    <span className="mk-link">Opções</span>
    <span className="mk-link">Créditos</span>
    <span className="mk-link">Sair</span>
  </Tela>
)

function MenuBorrado() {
  const [borrado, setBorrado] = useState(false)
  return (
    <div className="mk-par">
      <div className={borrado ? 'mk-borrado' : ''}>
        <MenuA />
      </div>
      <div className={borrado ? 'mk-borrado' : ''}>
        <MenuB />
      </div>
      <button type="button" className="botao botao--papel mk-toggle" onClick={() => setBorrado((b) => !b)} aria-pressed={borrado}>
        {borrado ? '◉ abrir os olhos' : '◎ apertar os olhos'}
      </button>
    </div>
  )
}

const Loja = () => (
  <Tela titulo="Loja do Ferreiro" className="mk-loja">
    <div className="mk-item">
      <Pixel mapa={MAPAS.espada} tamanho={4} />
      <div>
        <p className="mk-h1">Espada de Musgo</p>
        <p className="mk-preco">◆ 120</p>
        <p className="mk-desc">Leve e afiada. Cresce um pouco a cada vitória.</p>
      </div>
    </div>
  </Tela>
)

const Pontos = ({ cores = false }: { cores?: boolean }) => (
  <div className={`mk-pontos ${cores ? 'mk-pontos--cores' : 'mk-pontos--grupos'}`}>
    {Array.from({ length: 12 }, (_, i) => (
      <span key={i} />
    ))}
  </div>
)

const Form = ({ perto }: { perto: boolean }) => (
  <Tela titulo="Novo personagem" className={`mk-form ${perto ? 'mk-form--perto' : 'mk-form--longe'}`}>
    {['Nome', 'Classe', 'Reino'].map((r) => (
      <div className="mk-campo" key={r}>
        <span className="mk-rotulo">{r}</span>
        <span className="mk-input" />
      </div>
    ))}
  </Tela>
)

const Hud = () => (
  <Tela className="mk-hud">
    <div className="mk-hud__linha">
      <span className="mk-hud__v">♥ 82</span>
      <span className="mk-hud__o">● 340</span>
    </div>
    <div className="mk-hud__linha">
      <span className="mk-hud__v">✦ 40</span>
    </div>
    <div className="mk-hud__linha">
      <span className="mk-hud__v">» 65</span>
    </div>
  </Tela>
)

const Cartao = ({ alinhado }: { alinhado: boolean }) => (
  <Tela className={`mk-missao ${alinhado ? 'mk-missao--ok' : 'mk-missao--torto'}`}>
    <p className="mk-h1">A raiz perdida</p>
    <p className="mk-desc">Encontre a raiz antiga no fundo do pântano antes do anoitecer.</p>
    <p className="mk-recompensa">Recompensa: 80 esporos</p>
    <span className="mk-btn mk-btn--principal">Aceitar</span>
  </Tela>
)

const Contraste = () => (
  <div className="mk-par">
    <div className="mk-contraste" style={{ color: '#b9ae8f' }}>
      Pressione E para abrir o baú
    </div>
    <div className="mk-contraste" style={{ color: '#2b3618' }}>
      Pressione E para abrir o baú
    </div>
  </div>
)

const ITENS = ['espada', 'pocao', 'folha', 'espada', 'pocao', 'folha', 'pocao', 'espada'] as const
const Inventario = ({ modo }: { modo: 'apertado' | 'respira' | 'critica' }) => (
  <Tela titulo="Inventário" className={`mk-inv mk-inv--${modo}`}>
    <div className="mk-inv__grade">
      {ITENS.map((n, i) => (
        <span key={i} className={modo !== 'critica' && i === 1 ? 'sel' : ''}>
          <Pixel mapa={n === 'espada' ? MAPAS.espada : n === 'pocao' ? MAPAS.pocao : MAPAS.folha} tamanho={2} />
        </span>
      ))}
    </div>
    <div className="mk-inv__detalhe">
      <p className="mk-h1">Poção rubra</p>
      <p className="mk-desc">Recupera 30 de vida. Gosto de ferrugem.</p>
    </div>
    <div className="mk-inv__acoes">
      <span className="mk-btn">Equipar</span>
      <span className="mk-btn">{modo === 'critica' ? 'Destruir' : 'Usar'}</span>
      {modo !== 'critica' && <span className="mk-link">Descartar…</span>}
    </div>
  </Tela>
)

const Escala = () => (
  <div className="mk-escala">
    {[1, 2, 3].map((n) => (
      <figure key={n}>
        <Pixel mapa={MAPAS.folha} tamanho={n * 3} />
        <figcaption>{n}×</figcaption>
      </figure>
    ))}
    <figure>
      <span className="mk-blur">
        <Pixel mapa={MAPAS.folha} tamanho={4.5} />
      </span>
      <figcaption>1,5× ✗</figcaption>
    </figure>
  </div>
)

const Lado = ({ a, b, ta = 'antes', tb = 'depois', t = 5 }: { a: string[]; b: string[]; ta?: string; tb?: string; t?: number }) => (
  <div className="mk-escala">
    <figure>
      <Pixel mapa={a} tamanho={t} />
      <figcaption>{ta}</figcaption>
    </figure>
    <figure>
      <Pixel mapa={b} tamanho={t} />
      <figcaption>{tb}</figcaption>
    </figure>
  </div>
)

const Sprite = ({ mapa, t = 6 }: { mapa: string[]; t?: number }) => (
  <div className="mk-sprite">
    <Pixel mapa={mapa} tamanho={t} />
  </div>
)

export const VISUAIS: Record<string, () => ReactNode> = {
  'menu-a': () => <MenuA />,
  'menu-b': () => <MenuB />,
  'menu-borrado': () => <MenuBorrado />,
  'loja-hierarquia': () => <Loja />,
  'pontos-proximidade': () => <Pontos />,
  'pontos-semelhanca': () => <Pontos cores />,
  'form-longe': () => <Form perto={false} />,
  'form-perto': () => <Form perto />,
  'hud-semelhanca': () => <Hud />,
  'card-desalinhado': () => <Cartao alinhado={false} />,
  'card-alinhado': () => <Cartao alinhado />,
  'contraste-texto': () => <Contraste />,
  'inventario-apertado': () => <Inventario modo="apertado" />,
  'inventario-respira': () => <Inventario modo="respira" />,
  'inventario-critica': () => <Inventario modo="critica" />,
  escala: () => <Escala />,
  'linha-limpa': () => <Sprite mapa={MAPAS.linha21} t={10} />,
  'linha-irregular': () => <Sprite mapa={MAPAS.linhaIrregular} t={10} />,
  degraus: () => <Sprite mapa={MAPAS.degraus} t={8} />,
  dobrados: () => <Lado a={MAPAS.diagonalDobrada} b={MAPAS.diagonal} t={10} />,
  'curva-suave': () => <Sprite mapa={MAPAS.curva} t={9} />,
  'curva-quebrada': () => <Sprite mapa={MAPAS.curvaQuebrada} t={9} />,
  'aa-antes-depois': () => <Lado a={MAPAS.curva} b={MAPAS.curvaAA} ta="sem AA" tb="com AA" t={9} />,
  'silhueta-boa': () => <Sprite mapa={silhueta(MAPAS.espada)} t={7} />,
  'silhueta-ruim': () => <Sprite mapa={silhueta(MAPAS.espadaRuim)} t={7} />,
  'pocao-1': () => <Sprite mapa={MAPAS.pocao1} />,
  'pocao-2': () => <Sprite mapa={MAPAS.pocao2} />,
  'pocao-3': () => <Sprite mapa={MAPAS.pocao3} />,
  'pocao-4': () => <Sprite mapa={MAPAS.pocao} />,
}

export function Visual({ id }: { id?: string }) {
  if (!id) return null
  const V = VISUAIS[id]
  return V ? <div className="visual">{V()}</div> : null
}
