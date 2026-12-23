import { useEffect } from 'react'
import { PREF_DA_XEM, PREF_VUA_XEM } from '../models/preferences.ts'
import { loadPref, savePref } from '../models/storage.ts'
import { themDaXem, themVuaXem } from '../models/trangChu.ts'

/** Mở một bài thì nhớ mã bài để trang chủ hiện lại ở mục "Vừa xem" và đánh dấu trên lộ trình. */
export function useVuaXem(id: string): void {
  useEffect(() => {
    savePref(PREF_VUA_XEM, themVuaXem(loadPref(PREF_VUA_XEM), id))
    savePref(PREF_DA_XEM, themDaXem(loadPref(PREF_DA_XEM), id))
  }, [id])
}
