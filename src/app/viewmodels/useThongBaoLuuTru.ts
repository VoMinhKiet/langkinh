import { useCallback } from 'react'
import { PREF_NOTICE_SEEN } from '../models/preferences.ts'
import { usePersistentState } from './usePersistentState.ts'

/** Thông báo "app nhớ gì trên máy": hiện cho tới khi người dùng bấm "Đã hiểu", sau đó nhớ là đã đóng. */
export function useThongBaoLuuTru(): { hien: boolean; dong: () => void } {
  const [daDong, setDaDong] = usePersistentState(PREF_NOTICE_SEEN)
  return { hien: !daDong, dong: useCallback(() => setDaDong(true), [setDaDong]) }
}
