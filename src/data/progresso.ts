import { useSyncExternalStore } from 'react'
import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs'
import type { Curso, Licao, Modulo } from './modelo'

/**
 * Progresso do aluno: um único objeto salvo no localStorage.
 * Sem servidor, sem conta. Pode ganhar sincronização depois sem mudar as telas.
 */

export type LicaoFeita = { data: string; acertosDePrimeira: number; perguntas: number }

export type EstadoProgresso = {
  versao: 1
  licoes: Record<string, Record<string, LicaoFeita>> // curso → lição → registro
  dias: Record<string, number> // AAAA-MM-DD → minutos estudados
  esporos: number
  cartoes: Record<string, { card: Card; curso: string; licao: string }>
  revisoesFeitas: number
  conquistas: Record<string, string> // id → data ISO
  desenhos: Record<string, string[]> // chave do passo → mapa
  reflexoes: Record<string, string>
  paletas: Record<string, string[]>
}

const CHAVE = 'musgo:v1'
const vazio = (): EstadoProgresso => ({
  versao: 1,
  licoes: {},
  dias: {},
  esporos: 0,
  cartoes: {},
  revisoesFeitas: 0,
  conquistas: {},
  desenhos: {},
  reflexoes: {},
  paletas: {},
})

function reviver(_: string, v: unknown) {
  if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(v)) return new Date(v)
  return v
}

function carregar(): EstadoProgresso {
  try {
    const bruto = localStorage.getItem(CHAVE)
    if (!bruto) return vazio()
    const e = JSON.parse(bruto, reviver) as EstadoProgresso
    // datas de conquistas/lições ficam como string
    for (const k of Object.keys(e.conquistas)) e.conquistas[k] = String(toISO(e.conquistas[k]))
    for (const c of Object.values(e.licoes)) for (const l of Object.values(c)) l.data = toISO(l.data)
    return { ...vazio(), ...e }
  } catch {
    return vazio()
  }
}
const toISO = (v: unknown) => (v instanceof Date ? v.toISOString() : String(v))

let estado = carregar()
const ouvintes = new Set<() => void>()

function salvar(novo: EstadoProgresso) {
  estado = novo
  localStorage.setItem(CHAVE, JSON.stringify(novo))
  ouvintes.forEach((f) => f())
}

/** Leitura síncrona, fora do ciclo de render. */
export const lerEstado = () => estado

export function useProgresso() {
  return useSyncExternalStore(
    (f) => {
      ouvintes.add(f)
      return () => ouvintes.delete(f)
    },
    () => estado,
  )
}

// ── Datas ──
export const diaLocal = (d = new Date()) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000)
  return z.toISOString().slice(0, 10)
}
const somaDias = (d: Date, n: number) => {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}

// ── Revisão espaçada (FSRS) ──
const agendador = fsrs({ enable_fuzz: true })

/** Primeira revisão: amanhã cedo. Revisar logo após aprender não espaça nada. */
function cartaoNovo(): Card {
  const c = createEmptyCard(new Date())
  const amanha = somaDias(new Date(), 1)
  amanha.setHours(4, 0, 0, 0)
  return { ...c, due: amanha }
}

export function cartoesPendentes(e: EstadoProgresso, agora = new Date()) {
  return Object.entries(e.cartoes)
    .filter(([, v]) => new Date(v.card.due) <= agora)
    .map(([id, v]) => ({ id, ...v }))
}

export function proximaRevisao(e: EstadoProgresso) {
  const datas = Object.values(e.cartoes).map((v) => new Date(v.card.due).getTime())
  return datas.length ? new Date(Math.min(...datas)) : undefined
}

export function previsaoIntervalos(card: Card) {
  const r = agendador.repeat(card, new Date())
  return {
    [Rating.Again]: r[Rating.Again].card.due,
    [Rating.Hard]: r[Rating.Hard].card.due,
    [Rating.Good]: r[Rating.Good].card.due,
    [Rating.Easy]: r[Rating.Easy].card.due,
  } as Record<Grade, Date>
}

export function avaliarCartao(id: string, nota: Grade) {
  const atual = estado.cartoes[id]
  if (!atual) return
  const { card } = agendador.next(atual.card, new Date(), nota)
  const novo: EstadoProgresso = {
    ...estado,
    cartoes: { ...estado.cartoes, [id]: { ...atual, card } },
    revisoesFeitas: estado.revisoesFeitas + 1,
    esporos: estado.esporos + (nota === Rating.Again ? 2 : 5),
  }
  registrarMinutos(novo, 0.5)
  salvar(avaliarConquistas(novo))
}

// ── Lições ──
export const XP_LICAO = 50
export const XP_ACERTO = 10

export function concluirLicao(curso: Curso, licao: Licao, acertosDePrimeira: number, perguntas: number) {
  const jaFeita = !!estado.licoes[curso.slug]?.[licao.id]
  const novo: EstadoProgresso = structuredClone(estado)
  novo.licoes[curso.slug] ??= {}
  novo.licoes[curso.slug][licao.id] = { data: new Date().toISOString(), acertosDePrimeira, perguntas }
  // refazer uma lição vale menos: o ganho real está na revisão espaçada
  novo.esporos += jaFeita ? 10 : XP_LICAO + acertosDePrimeira * XP_ACERTO
  for (const c of licao.cartoes) {
    const id = `${curso.slug}/${c.id}`
    if (!novo.cartoes[id]) novo.cartoes[id] = { card: cartaoNovo(), curso: curso.slug, licao: licao.id }
  }
  registrarMinutos(novo, licao.minutos)
  salvar(avaliarConquistas(novo, curso))
  return novo
}

export function salvarDesenho(chave: string, mapa: string[]) {
  salvar({ ...estado, desenhos: { ...estado.desenhos, [chave]: mapa } })
}
export function salvarPaleta(chave: string, cores: string[]) {
  salvar(avaliarConquistas({ ...estado, paletas: { ...estado.paletas, [chave]: cores } }))
}
export function salvarReflexao(chave: string, texto: string) {
  salvar({ ...estado, reflexoes: { ...estado.reflexoes, [chave]: texto } })
}

export function reiniciarProgresso() {
  salvar(vazio())
}

function registrarMinutos(e: EstadoProgresso, min: number) {
  const hoje = diaLocal()
  e.dias = { ...e.dias, [hoje]: (e.dias[hoje] ?? 0) + min }
}

// ── Derivados ──
export const licoesFeitas = (e: EstadoProgresso, slug: string) => e.licoes[slug] ?? {}

export function percentualCurso(e: EstadoProgresso, c: Curso, total: number) {
  const n = Object.keys(licoesFeitas(e, c.slug)).length
  return total ? Math.round((n / total) * 100) : 0
}

export function moduloCompleto(e: EstadoProgresso, c: Curso, m: Modulo) {
  const f = licoesFeitas(e, c.slug)
  return m.disponivel && m.licoes.length > 0 && m.licoes.every((l) => f[l.id])
}

/** Próxima lição liberada: a trilha é sequencial (cada lição se apoia na anterior). */
export function proximaLicao(e: EstadoProgresso, c: Curso) {
  const f = licoesFeitas(e, c.slug)
  for (const m of c.modulos) {
    if (!m.disponivel) return undefined
    for (const l of m.licoes) if (!f[l.id]) return { modulo: m, licao: l }
  }
  return undefined
}

export function licaoLiberada(e: EstadoProgresso, c: Curso, licaoId: string) {
  const f = licoesFeitas(e, c.slug)
  if (f[licaoId]) return true
  return proximaLicao(e, c)?.licao.id === licaoId
}

/**
 * Sequência de orvalho: dias seguidos de estudo, terminando hoje ou ontem.
 * Regra de gentileza: 1 dia de folga a cada 7 não quebra a sequência (mas não conta).
 */
export function sequencia(e: EstadoProgresso, ref = new Date()) {
  let d = new Date(ref)
  if (!e.dias[diaLocal(d)]) d = somaDias(d, -1)
  let atual = 0
  let desdeFolga = 7
  for (let i = 0; i < 400; i++) {
    if (e.dias[diaLocal(d)]) {
      atual++
      desdeFolga++
    } else if (desdeFolga >= 7 && atual > 0 && e.dias[diaLocal(somaDias(d, -1))]) {
      desdeFolga = 0 // usa a folga
    } else break
    d = somaDias(d, -1)
  }
  return atual
}

export function recordeSequencia(e: EstadoProgresso) {
  const dias = Object.keys(e.dias).sort()
  let rec = 0
  for (const dia of dias) rec = Math.max(rec, sequencia(e, new Date(dia + 'T12:00:00')))
  return rec
}

export function diasSemEstudar(e: EstadoProgresso) {
  const dias = Object.keys(e.dias).sort()
  if (!dias.length) return undefined
  const ultimo = new Date(dias[dias.length - 1] + 'T12:00:00')
  const hoje = new Date(diaLocal() + 'T12:00:00')
  return Math.round((hoje.getTime() - ultimo.getTime()) / 86400000)
}

// ── Conquistas (herbário) ──
export type DefConquista = {
  id: string
  nome: string
  descricao: string
  icone: 'estrela' | 'gota' | 'folha' | 'broto' | 'esporo' | 'cartas'
  teste: (e: EstadoProgresso, c?: Curso) => boolean
}

export const CONQUISTAS: DefConquista[] = [
  { id: 'semente', nome: 'Semente', descricao: 'Concluiu a primeira lição.', icone: 'broto', teste: (e) => Object.values(e.licoes).some((c) => Object.keys(c).length > 0) },
  { id: 'olho', nome: 'Olho treinado', descricao: 'Fechou o módulo 1: Treinar o olhar.', icone: 'estrela', teste: (e) => ['1.1', '1.2', '1.3', '1.4', '1.5'].every((id) => e.licoes['uiux-pixel-art']?.[id]) },
  { id: 'tres', nome: 'Três manhãs', descricao: '3 dias seguidos de estudo.', icone: 'gota', teste: (e) => sequencia(e) >= 3 },
  { id: 'sete', nome: 'Sete manhãs', descricao: '7 dias seguidos de estudo.', icone: 'gota', teste: (e) => sequencia(e) >= 7 },
  { id: 'memoria', nome: 'Memória de musgo', descricao: '25 cartões revisados.', icone: 'cartas', teste: (e) => e.revisoesFeitas >= 25 },
  { id: 'sprite', nome: 'Primeiro sprite', descricao: 'Entregou o desafio do ícone 16×16.', icone: 'folha', teste: (e) => !!e.licoes['uiux-pixel-art']?.['2.5'] },
  { id: 'certeiro', nome: 'Mira certeira', descricao: 'Lição com todas as respostas certas de primeira.', icone: 'estrela', teste: (e) => Object.values(e.licoes).some((c) => Object.values(c).some((l) => l.perguntas >= 3 && l.acertosDePrimeira === l.perguntas)) },
  { id: 'layout', nome: 'Mão no layout', descricao: 'Fechou o módulo 1 do curso de Figma.', icone: 'estrela', teste: (e) => ['1.1', '1.2', '1.3', '1.4', '1.5'].every((id) => e.licoes['figma']?.[id]) },
  { id: 'fruta', nome: 'Fruto maduro', descricao: 'Entregou a fruta 12×12 do curso de Pixel Art.', icone: 'folha', teste: (e) => !!e.licoes['pixel-art']?.['1.5'] },
  { id: 'paleta', nome: 'Paleta própria', descricao: 'Montou e salvou uma paleta de 8 cores.', icone: 'estrela', teste: (e) => Object.values(e.paletas ?? {}).some((p) => p.length >= 8) },
  { id: 'tres-trilhas', nome: 'Três trilhas', descricao: 'Estudou lições em três cursos diferentes.', icone: 'broto', teste: (e) => Object.values(e.licoes).filter((c) => Object.keys(c).length > 0).length >= 3 },
  { id: 'esporo', nome: 'Esporulação', descricao: 'Juntou 1.000 esporos.', icone: 'esporo', teste: (e) => e.esporos >= 1000 },
]

function avaliarConquistas(e: EstadoProgresso, c?: Curso): EstadoProgresso {
  const novas = { ...e.conquistas }
  for (const q of CONQUISTAS) if (!novas[q.id] && q.teste(e, c)) novas[q.id] = new Date().toISOString()
  return { ...e, conquistas: novas }
}
