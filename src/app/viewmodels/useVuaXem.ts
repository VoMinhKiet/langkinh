import { useEffect } from 'react'
import { PREF_VUA_XEM } from '../models/preferences.ts'
import { loadPref, savePref } from '../models/storage.ts'
import { themVuaXem } from '../models/trangChu.ts'

/** Mở một bài thì nhớ mã bài để trang chủ hiện lại ở mục "Vừa xem". Không đánh dấu đã học: dấu đó người dùng tự đóng (useDaXong). */
export function useVuaXem(id: string): void {
  useEffect(() => savePref(PREF_VUA_XEM, themVuaXem(loadPref(PREF_VUA_XEM), id)), [id])
}
