import { useCallback, useRef, useState } from 'react'
import { chayGon, type KetQuaGon } from '../../models/lap-trinh/cham.ts'
import type { Ngu } from '../../models/lap-trinh/may/coSo.ts'

export type LucChay = { luc: 'chua' } | { luc: 'dang' } | { luc: 'xong'; kq: KetQuaGon }

/**
 * Chạy code có gõ dữ liệu ngay trên màn hình. Chương trình chờ gõ thì `kq.canNhap` là true;
 * gõ xong thì nối dòng đó vào dữ liệu rồi chạy lại từ đầu (kết quả phần trước không đổi vì bộ chạy không có gì ngẫu nhiên).
 */
export function useChay(ngu: Ngu) {
  const [c, dat] = useState<LucChay>({ luc: 'chua' })
  const dang = useRef({ code: '', vao: '' })
  const hen = useRef(0)

  const chay = useCallback(
    (code: string, vao = '') => {
      dang.current = { code, vao }
      window.clearTimeout(hen.current)
      dat((t) => (t.luc === 'xong' && vao ? t : { luc: 'dang' }))
      // Nhường một nhịp cho trình duyệt vẽ chữ "Đang chạy" trước, phòng khi vòng lặp chạy lâu.
      hen.current = window.setTimeout(() => dat({ luc: 'xong', kq: chayGon(code, ngu, vao, true) }), 30)
    },
    [ngu],
  )
  const go = useCallback((dong: string) => chay(dang.current.code, dang.current.vao + dong + '\n'), [chay])
  const xoa = useCallback(() => {
    window.clearTimeout(hen.current)
    dat({ luc: 'chua' })
  }, [])
  /** Dữ liệu đã gõ trong lần chạy này, để xem lại từng bước. */
  const daGo = useCallback(() => dang.current.vao, [])
  return { c, chay, go, xoa, daGo }
}
export type MayChay = ReturnType<typeof useChay>
