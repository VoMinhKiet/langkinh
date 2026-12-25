import { useEffect, useState } from 'react'
import type { BaiHoc } from '../../models/lap-trinh/khoaHoc.ts'
import { napBai } from '../../models/lap-trinh/mucLuc.ts'

export type NapBai = { luc: 'dang-tai' } | { luc: 'loi' } | { luc: 'co'; bai: BaiHoc }

/** Nạp nội dung một bài khi mở. */
export function useBaiHoc(id: string): NapBai {
  const [kq, dat] = useState<{ id: string; nap: NapBai }>({ id, nap: { luc: 'dang-tai' } })
  useEffect(() => {
    let con = true
    napBai(id)
      .then((bai) => con && dat({ id, nap: bai ? { luc: 'co', bai } : { luc: 'loi' } }))
      .catch(() => con && dat({ id, nap: { luc: 'loi' } }))
    return () => {
      con = false
    }
  }, [id])
  return kq.id === id ? kq.nap : { luc: 'dang-tai' }
}
