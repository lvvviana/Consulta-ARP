import { useEffect, useState } from 'react'
import { Icone, type NomeIcone } from './components/Pixel'
import { Logo } from './components/Logo'
import { CURSOS, cursoAtivo } from './content'
import { cartoesPendentes, useProgresso } from './data/progresso'
import { Curso } from './screens/Curso'
import { Inicio } from './screens/Inicio'
import { Licao } from './screens/Licao'
import { Progresso } from './screens/Progresso'
import { Revisao } from './screens/Revisao'

type Rota =
  | { nome: 'inicio' }
  | { nome: 'progresso' }
  | { nome: 'revisao' }
  | { nome: 'curso'; slug: string }
  | { nome: 'licao'; slug: string; id: string }

function lerRota(): Rota {
  const partes = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent)
  switch (partes[0]) {
    case 'progresso':
      return { nome: 'progresso' }
    case 'revisao':
      return { nome: 'revisao' }
    case 'curso':
      return { nome: 'curso', slug: partes[1] ?? CURSOS[0].slug }
    case 'licao':
      return { nome: 'licao', slug: partes[1], id: partes[2] }
    default:
      return { nome: 'inicio' }
  }
}

const nav = (trilha: string): { nome: Rota['nome']; href: string; rotulo: string; icone: NomeIcone }[] => [
  { nome: 'inicio', href: '#/', rotulo: 'Início', icone: 'casa' },
  { nome: 'curso', href: `#/curso/${trilha}`, rotulo: 'Trilha', icone: 'trilha' },
  { nome: 'revisao', href: '#/revisao', rotulo: 'Revisão', icone: 'cartas' },
  { nome: 'progresso', href: '#/progresso', rotulo: 'Caderno', icone: 'caderno' },
]

export function App() {
  const [rota, setRota] = useState<Rota>(lerRota)
  const estado = useProgresso()
  const pendentes = cartoesPendentes(estado).length

  useEffect(() => {
    const f = () => {
      setRota(lerRota())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])

  const foco = rota.nome === 'licao' // lição em modo foco: sem navegação
  const ativo = rota.nome === 'licao' ? 'curso' : rota.nome

  return (
    <div className={`app ${foco ? 'app--foco' : ''}`}>
      {!foco && (
        <nav className="lombada" aria-label="Navegação principal">
          <a href="#/" className="lombada__logo" aria-label="Musgo — início">
            <Logo />
          </a>
          <ul>
            {nav(rota.nome === 'curso' ? rota.slug : cursoAtivo(estado).slug).map((n) => (
              <li key={n.nome}>
                <a href={n.href} aria-current={ativo === n.nome ? 'page' : undefined}>
                  <Icone nome={n.icone} tamanho={3} />
                  <span>{n.rotulo}</span>
                  {n.nome === 'revisao' && pendentes > 0 && <span className="lombada__badge">{pendentes}</span>}
                </a>
              </li>
            ))}
          </ul>
          <p className="lombada__rodape rotulo">v0.3 · etapa 3</p>
        </nav>
      )}
      <main className="conteudo">
        {rota.nome === 'inicio' && <Inicio />}
        {rota.nome === 'progresso' && <Progresso />}
        {rota.nome === 'revisao' && <Revisao />}
        {rota.nome === 'curso' && <Curso slug={rota.slug} />}
        {rota.nome === 'licao' && <Licao slug={rota.slug} id={rota.id} />}
      </main>
    </div>
  )
}
