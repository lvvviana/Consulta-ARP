import type { CSSProperties } from 'react'
import type { ConfigAutoLayout } from '../data/modelo'

/**
 * Moldura que se comporta como um frame com auto layout do Figma.
 * Usada no simulador: o mesmo componente desenha o alvo e a tentativa.
 */
type Filho = 'icone' | 'texto' | 'selo' | 'botao' | 'imagem' | 'titulo'

const ROTULOS: Record<Filho, string> = {
  icone: '◆',
  texto: 'Poção rubra',
  selo: 'novo',
  botao: 'Comprar',
  imagem: '',
  titulo: 'Loja',
}

export function Moldura({ c, filhos, rotulo }: { c: ConfigAutoLayout; filhos: Filho[]; rotulo?: string }) {
  // regra do Figma: se um filho usa "fill", o pai deixa de abraçar naquele eixo e vira fixo
  const paiFixo = c.larguraPai === 'fixa' || c.filhoFill
  const estilo: CSSProperties = {
    flexDirection: c.direcao === 'horizontal' ? 'row' : 'column',
    gap: c.espaco,
    padding: c.margem,
    alignItems: c.alinhar === 'inicio' ? 'flex-start' : c.alinhar === 'centro' ? 'center' : 'flex-end',
    width: paiFixo ? 260 : 'fit-content',
  }
  const principal = filhos.includes('texto') ? 'texto' : filhos[0]
  return (
    <figure className="al">
      {rotulo && <figcaption className="rotulo">{rotulo}</figcaption>}
      <div className="al__frame" style={estilo}>
        <span className="al__medida al__medida--w">{paiFixo ? 'fixa 260' : 'hug'}</span>
        {filhos.map((f, i) => {
          const fill = c.filhoFill && f === principal
          const flex: CSSProperties = fill
            ? c.direcao === 'horizontal'
              ? { flex: 1 }
              : { alignSelf: 'stretch' }
            : {}
          return (
            <span key={i} className={`al__filho al__filho--${f} ${fill ? 'al__filho--fill' : ''}`} style={flex}>
              {ROTULOS[f]}
            </span>
          )
        })}
      </div>
    </figure>
  )
}

export function configIgual(a: ConfigAutoLayout, b: ConfigAutoLayout, campos: (keyof ConfigAutoLayout)[]) {
  return campos.filter((k) => a[k] !== b[k])
}

export const NOMES_CAMPOS: Record<keyof ConfigAutoLayout, string> = {
  direcao: 'direção',
  espaco: 'espaço entre itens',
  margem: 'margem interna (padding)',
  alinhar: 'alinhamento',
  larguraPai: 'largura do frame',
  filhoFill: 'redimensionamento do texto',
}
