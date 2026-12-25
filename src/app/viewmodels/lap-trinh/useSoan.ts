import { useCallback, useMemo, useReducer } from 'react'
import type { Soan } from '../../models/lap-trinh/soan.ts'

interface Tap {
  s: Soan
  truoc: Soan[]
  sau: Soan[]
  /** Lúc sửa lần cuối, để gộp các phím gõ liền nhau thành một lần hoàn tác. */
  luc: number
}
type Viec = { k: 'sua'; s: Soan; luc: number; gop: boolean } | { k: 'chon'; a: number; b: number } | { k: 'lui' } | { k: 'toi' } | { k: 'moi'; chu: string }
const NHO = 120
const GOP_MS = 700

function lam(t: Tap, v: Viec): Tap {
  if (v.k === 'moi') return { s: { chu: v.chu, a: v.chu.length, b: v.chu.length }, truoc: [...t.truoc.slice(-NHO), t.s], sau: [], luc: 0 }
  if (v.k === 'chon') return v.a === t.s.a && v.b === t.s.b ? t : { ...t, s: { ...t.s, a: v.a, b: v.b } }
  if (v.k === 'lui') return t.truoc.length ? { s: t.truoc[t.truoc.length - 1], truoc: t.truoc.slice(0, -1), sau: [t.s, ...t.sau], luc: 0 } : t
  if (v.k === 'toi') return t.sau.length ? { s: t.sau[0], truoc: [...t.truoc, t.s], sau: t.sau.slice(1), luc: 0 } : t
  if (v.s.chu === t.s.chu) return { ...t, s: v.s }
  const gop = v.gop && t.truoc.length > 0 && v.luc - t.luc < GOP_MS
  return { s: v.s, truoc: gop ? t.truoc : [...t.truoc.slice(-NHO), t.s], sau: [], luc: v.luc }
}

/** Nội dung đang soạn, vị trí con trỏ và lịch sử hoàn tác. */
export function useSoan(dau: string) {
  const [t, gui] = useReducer(lam, dau, (chu): Tap => ({ s: { chu, a: chu.length, b: chu.length }, truoc: [], sau: [], luc: 0 }))
  const sua = useCallback((s: Soan, gop = false) => gui({ k: 'sua', s, gop, luc: performance.now() }), [])
  const chon = useCallback((a: number, b: number) => gui({ k: 'chon', a, b }), [])
  const lui = useCallback(() => gui({ k: 'lui' }), [])
  const toi = useCallback(() => gui({ k: 'toi' }), [])
  const moi = useCallback((chu: string) => gui({ k: 'moi', chu }), [])
  return useMemo(() => ({ s: t.s, sua, chon, lui, toi, moi, coLui: t.truoc.length > 0, coToi: t.sau.length > 0 }), [t, sua, chon, lui, toi, moi])
}
export type SoanThao = ReturnType<typeof useSoan>
