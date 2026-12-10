import { useEffect, useState } from 'react'
import { Icone, type NomeIcone } from './components/Pixel'
import { Logo } from './components/Logo'
import { Inicio } from './screens/Inicio'
import { Progresso } from './screens/Progresso'

type Rota = 'inicio' | 'progresso'

const NAV: { rota: Rota | null; rotulo: string; icone: NomeIcone }[] = [
  { rota: 'inicio', rotulo: 'Início', icone: 'casa' },
  { rota: null, rotulo: 'Trilhas', icone: 'trilha' },
  { rota: null, rotulo: 'Revisão', icone: 'cartas' },
  { rota: 'progresso', rotulo: 'Caderno', icone: 'caderno' },
]

const lerRota = (): Rota => (location.hash === '#/progresso' ? 'progresso' : 'inicio')

export function App() {
  const [rota, setRota] = useState<Rota>(lerRota)

  useEffect(() => {
    const f = () => {
      setRota(lerRota())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])

  return (
    <div className="app">
      <nav className="lombada" aria-label="Navegação principal">
        <a href="#/" className="lombada__logo" aria-label="Musgo — início">
          <Logo />
        </a>
        <ul>
          {NAV.map((n) => (
            <li key={n.rotulo}>
              {n.rota ? (
                <a href={n.rota === 'inicio' ? '#/' : `#/${n.rota}`} aria-current={rota === n.rota ? 'page' : undefined}>
                  <Icone nome={n.icone} tamanho={3} />
                  <span>{n.rotulo}</span>
                </a>
              ) : (
                <span className="lombada__breve" title="Chega na Etapa 2">
                  <Icone nome={n.icone} tamanho={3} />
                  <span>{n.rotulo}</span>
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className="lombada__rodape rotulo">v0.1 · protótipo</p>
      </nav>
      <main className="conteudo">{rota === 'inicio' ? <Inicio /> : <Progresso />}</main>
    </div>
  )
}
