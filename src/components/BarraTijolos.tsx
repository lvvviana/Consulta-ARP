/** Progresso em tijolinhos: cada lição é um bloco. Você vê o que falta, não só uma porcentagem. */
export function BarraTijolos({ total, feitas, rotulo = 'Progresso do curso' }: { total: number; feitas: number; rotulo?: string }) {
  return (
    <div className="barra" role="progressbar" aria-label={rotulo} aria-valuemin={0} aria-valuemax={total} aria-valuenow={feitas}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < feitas ? 'on' : i === feitas ? 'meio' : ''} />
      ))}
    </div>
  )
}
