import type { ReactNode } from 'react'
import { Pixel } from '../../components/Pixel'
import { MAPAS_PA as M } from './mapas'

const Lado = ({ mapa, legenda, t = 10 }: { mapa: string[]; legenda?: string; t?: number }) => (
  <figure className="pa-fig">
    <Pixel mapa={mapa} tamanho={t} />
    {legenda && <figcaption>{legenda}</figcaption>}
  </figure>
)

const Ferramentas = () => (
  <ul className="pa-ferramentas">
    <li><b>Aseprite</b><span>pago, código aberto: compile grátis. Padrão da indústria, ótimo para animar.</span></li>
    <li><b>LibreSprite</b><span>grátis, derivado de uma versão antiga do Aseprite.</span></li>
    <li><b>Pixelorama</b><span>grátis e aberto, roda no navegador e no desktop.</span></li>
    <li><b>Lospec Pixel Editor</b><span>grátis, no navegador. Bom para começar hoje.</span></li>
  </ul>
)

export const VISUAIS_PA: Record<string, () => ReactNode> = {
  ferramentas: () => <Ferramentas />,
  cogumelo: () => <Lado mapa={M.cogumelo} legenda="8×8, 4 cores" t={14} />,
  'esfera-boa': () => <Lado mapa={M.esferaBoa} />,
  'esfera-chapada': () => <Lado mapa={M.esferaChapada} />,
  'esfera-faixas': () => <Lado mapa={M.esferaFaixas} />,
  'esferas-cinza': () => (
    <div className="pa-par pa-cinza">
      <Lado mapa={M.esferaBoa} legenda="com luz" />
      <Lado mapa={M.esferaChapada} legenda="chapada" />
    </div>
  ),
  'pedra-limpa': () => <Lado mapa={M.pedraLimpa} t={14} />,
  'pedra-ruidosa': () => <Lado mapa={M.pedraRuidosa} t={14} />,
  'folha-ruidosa': () => <Lado mapa={M.folhaRuidosa} />,
  'circulo-dobrado': () => (
    <div className="pa-par">
      <Lado mapa={M.circuloDobrado} legenda="dobrado: cantos grossos" t={12} />
      <Lado mapa={M.circulo} legenda="pixel-perfect" t={12} />
    </div>
  ),
  'maca-1': () => <Lado mapa={M.maca1} />,
  'maca-2': () => <Lado mapa={M.maca2} />,
  'maca-3': () => <Lado mapa={M.maca3} />,
  'maca-4': () => <Lado mapa={M.maca} />,
}
