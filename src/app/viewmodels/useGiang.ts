import { useEffect, useMemo, useState } from 'react'
import { conTroSau } from '../../engine/models/giang.ts'
import { ButVe } from '../../engine/viewmodels/ButVe.ts'
import type { Giang } from '../../engine/viewmodels/giangContext.ts'
import { PREF_CON_TRO } from '../models/preferences.ts'
import { usePersistentState } from './usePersistentState.ts'
import { usePhimTat } from './usePhimTat.ts'

/** Đồ dùng khi giảng của trang bài: con trỏ (phím L), bút vẽ (phím B, Esc để cất, Ctrl+Z hoàn tác). `coBut = false` trên điện thoại. */
export function useGiang(coBut: boolean): Giang & { but: ButVe } {
  const [conTro, setConTro] = usePersistentState(PREF_CON_TRO)
  const [but] = useState(() => new ButVe())
  usePhimTat('l', () => setConTro(conTroSau))
  usePhimTat('b', () => coBut && but.moCat())

  useEffect(() => {
    if (!coBut) but.moCat(false)
    const nghe = (e: KeyboardEvent) => {
      if (!but.ui.mo || e.defaultPrevented) return
      if (e.key === 'Escape') but.moCat(false)
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        but.hoanTac()
      }
    }
    document.addEventListener('keydown', nghe)
    return () => document.removeEventListener('keydown', nghe)
  }, [but, coBut])

  return useMemo(() => ({ conTro, but }), [conTro, but])
}
