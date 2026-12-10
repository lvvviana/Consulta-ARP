import { Fragment, type ReactNode } from 'react'

/** Markdown mínimo para o conteúdo das lições: **negrito**, *itálico* e `código`. */
export function Texto({ children }: { children: string }) {
  const partes: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g
  let ultimo = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(children))) {
    if (m.index > ultimo) partes.push(children.slice(ultimo, m.index))
    const t = m[0]
    if (t.startsWith('**')) partes.push(<strong key={i++}>{t.slice(2, -2)}</strong>)
    else if (t.startsWith('`')) partes.push(<code key={i++}>{t.slice(1, -1)}</code>)
    else partes.push(<em key={i++}>{t.slice(1, -1)}</em>)
    ultimo = m.index + t.length
  }
  if (ultimo < children.length) partes.push(children.slice(ultimo))
  return <>{partes.map((p, k) => <Fragment key={k}>{p}</Fragment>)}</>
}
