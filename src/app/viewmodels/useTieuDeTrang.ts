import { useEffect } from 'react'
import { tieuDeTrang } from '../models/tieuDeTrang.ts'

/** Đặt tên thẻ trình duyệt cho trang đang mở. Bỏ trống `ten` là trang chủ. */
export function useTieuDeTrang(ten?: string): void {
  useEffect(() => {
    document.title = tieuDeTrang(ten)
  }, [ten])
}
