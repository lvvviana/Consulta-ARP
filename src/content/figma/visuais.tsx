import type { ReactNode } from 'react'
import { Moldura } from '../../components/AutoLayout'

/** Ilustrações do curso de Figma: réplicas simplificadas da interface, desenhadas em HTML/CSS. */

const Mesa = () => (
  <div className="fg-mesa" aria-label="Esquema da interface do Figma">
    <div className="fg-mesa__camadas">
      <p className="fg-rot">Camadas</p>
      <p>▾ Tela / Início</p>
      <p className="fg-ind">▸ Cabeçalho</p>
      <p className="fg-ind">▸ Lista</p>
      <p className="fg-ind">T Título</p>
    </div>
    <div className="fg-mesa__canvas">
      <p className="fg-rot">Canvas</p>
      <div className="fg-frame">
        <span className="fg-frame__nome">Tela / Início</span>
        <span className="fg-bloco" />
        <span className="fg-bloco fg-bloco--curto" />
        <span className="fg-bloco" />
      </div>
      <div className="fg-barra">▢ ◯ T ✎ ⌘</div>
    </div>
    <div className="fg-mesa__props">
      <p className="fg-rot">Design · Protótipo</p>
      <p>Frame</p>
      <p>W 390 · H 844</p>
      <p>Auto layout ↓ 16</p>
      <p>Preenchimento</p>
    </div>
  </div>
)

const FrameGrupo = () => (
  <div className="fg-par">
    <figure>
      <div className="fg-grupo">
        <span className="fg-bloco fg-bloco--curto" />
        <span className="fg-texto">Texto</span>
      </div>
      <figcaption>grupo: só junta</figcaption>
    </figure>
    <figure>
      <div className="fg-frame fg-frame--cartao">
        <span className="fg-bloco fg-bloco--curto" />
        <span className="fg-texto">Texto</span>
      </div>
      <figcaption>frame: fundo, cantos, padding, clip</figcaption>
    </figure>
  </div>
)

const Camadas = ({ boas }: { boas: boolean }) => (
  <div className="fg-camadas">
    <p className="fg-rot">Camadas</p>
    {(boas
      ? [
          ['▾', 'Tela / Produto', 0],
          ['▸', 'Cabeçalho', 1],
          ['▸', 'Galeria', 1],
          ['▾', 'Compra', 1],
          ['T', 'preço', 2],
          ['▸', 'Botão / Comprar', 2],
        ]
      : [
          ['▾', 'Frame 427', 0],
          ['▸', 'Group 18', 1],
          ['▸', 'Frame 431', 1],
          ['▾', 'Group 22', 1],
          ['T', '129,90', 2],
          ['▢', 'Rectangle 12', 2],
          ['T', 'Comprar', 2],
        ]
    ).map(([i, n, nivel]) => (
      <p key={String(n)} style={{ paddingLeft: Number(nivel) * 14 }}>
        <span className="fg-ico">{i}</span> {n}
      </p>
    ))}
  </div>
)

const BotaoVazado = () => (
  <div className="fg-par">
    <span className="fg-bt-solto">
      <span className="fg-bt-solto__ret" />
      <span className="fg-bt-solto__txt">Adicionar ao carrinho</span>
    </span>
  </div>
)

export const VISUAIS_FIGMA: Record<string, () => ReactNode> = {
  'figma-mesa': () => <Mesa />,
  'frame-grupo': () => <FrameGrupo />,
  'camadas-ruins': () => <Camadas boas={false} />,
  'camadas-boas': () => <Camadas boas />,
  'botao-vazado': () => <BotaoVazado />,
  'botao-al': () => <Moldura c={{ direcao: 'horizontal', espaco: 8, margem: 12, alinhar: 'centro', larguraPai: 'hug', filhoFill: false }} filhos={['icone', 'texto']} rotulo="auto layout: cresce com o texto" />,
  'hug-fill-fixed': () => (
    <div className="fg-par fg-par--col">
      <Moldura c={{ direcao: 'horizontal', espaco: 8, margem: 12, alinhar: 'centro', larguraPai: 'hug', filhoFill: false }} filhos={['icone', 'texto', 'selo']} rotulo="frame em hug" />
      <Moldura c={{ direcao: 'horizontal', espaco: 8, margem: 12, alinhar: 'centro', larguraPai: 'fixa', filhoFill: false }} filhos={['icone', 'texto', 'selo']} rotulo="frame fixo, texto em hug" />
      <Moldura c={{ direcao: 'horizontal', espaco: 8, margem: 12, alinhar: 'centro', larguraPai: 'fixa', filhoFill: true }} filhos={['icone', 'texto', 'selo']} rotulo="frame fixo, texto em fill" />
    </div>
  ),
}
