import { useCallback, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router'
import { doiCho, doiGhim, viTriTrongBo } from '../models/boBai.ts'
import { PREF_BO_BAI } from '../models/preferences.ts'
import { findEntry } from '../models/registry.ts'
import { usePersistentState } from './usePersistentState.ts'
import { usePhimTat } from './usePhimTat.ts'

/** Bộ bài của tôi: các bài đã ghim, theo thứ tự sẽ dạy. Bài không còn trong danh mục thì bỏ qua. */
export function useBoBai() {
  const [luu, setLuu] = usePersistentState(PREF_BO_BAI)
  const cac = useMemo(() => luu.flatMap((id) => findEntry(id)?.meta ?? []), [luu])
  const ids = useMemo(() => cac.map((m) => m.id), [cac])
  return {
    cac,
    ids,
    ghim: useCallback((id: string) => setLuu((cu) => doiGhim(cu, id)), [setLuu]),
    xep: useCallback((tu: number, den: number) => setLuu(doiCho(ids, tu, den)), [ids, setLuu]),
    boHet: useCallback(() => setLuu([]), [setLuu]),
  }
}

/** Bài đang mở nằm trong bộ thì cho biết bài trước, bài sau; không thì null. */
export function useViTriBo(id: string) {
  const { ids } = useBoBai()
  return useMemo(() => {
    const v = viTriTrongBo(ids, id)
    return v && { ...v, tenSau: v.sau ? (findEntry(v.sau)?.meta.title ?? '') : null }
  }, [ids, id])
}
export type ViTriBo = NonNullable<ReturnType<typeof useViTriBo>>

/** PageDown, PageUp (cũng là hai phím của bút trình chiếu) để sang bài. Nạp sẵn bài sau cho khỏi phải chờ. */
export function useSangBai({ truoc, sau }: ViTriBo): void {
  const di = useNavigate()
  usePhimTat('pagedown', () => void di(sau ? `/bai/${sau}` : '/'))
  usePhimTat('pageup', () => {
    if (truoc) void di(`/bai/${truoc}`)
  })
  useEffect(() => {
    if (sau) findEntry(sau)?.load().catch(() => {}) // mất mạng thì lúc mở bài sẽ báo
  }, [sau])
}
