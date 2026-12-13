import { useEffect, useState } from 'react'
import type { AnySimDefinition } from '../../engine/models/types.ts'
import { findEntry, type CatalogEntry } from '../models/registry.ts'

/** Trạng thái nạp một bài theo mã. */
export type SimLoad =
  | { status: 'khong-co' } // mã bài không có trong danh mục
  | { status: 'dang-tai'; entry: CatalogEntry }
  | { status: 'loi'; entry: CatalogEntry } // tải thất bại (thường do mất mạng)
  | { status: 'san-sang'; entry: CatalogEntry; def: AnySimDefinition }

type KetQua = { id: string; def: AnySimDefinition | null }

/** Tìm bài theo mã rồi nạp phần chạy của nó. Đổi mã bài thì tự nạp lại, không dùng nhầm kết quả của bài trước. */
export function useSim(id: string | undefined): SimLoad {
  const entry = id ? findEntry(id) : undefined
  const [ketQua, setKetQua] = useState<KetQua | null>(null)

  useEffect(() => {
    if (!entry) return
    let huy = false
    const maBai = entry.meta.id
    entry.load().then(
      (def) => {
        if (!huy) setKetQua({ id: maBai, def })
      },
      () => {
        if (!huy) setKetQua({ id: maBai, def: null })
      },
    )
    return () => {
      huy = true
    }
  }, [entry])

  if (!entry) return { status: 'khong-co' }
  if (ketQua?.id !== entry.meta.id) return { status: 'dang-tai', entry }
  return ketQua.def ? { status: 'san-sang', entry, def: ketQua.def } : { status: 'loi', entry }
}
