import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { loiBaoXoa, xoaDuLieuTrenMay } from '../models/duLieuMay.ts'

/**
 * Xóa dữ liệu theo hai bước: bấm nút rồi xác nhận. Focus đi theo từng bước để dùng được bằng bàn phím:
 * mở xác nhận thì vào nút "Giữ lại", hủy (nút hoặc Esc) hoặc xóa xong thì về nút ban đầu.
 */
export function useXoaDuLieu(): {
  dangHoi: boolean
  ketQua: string
  hoi: () => void
  huy: () => void
  xoa: () => void
  nutMoRef: RefObject<HTMLButtonElement | null>
  nutGiuRef: RefObject<HTMLButtonElement | null>
} {
  const [dangHoi, setDangHoi] = useState(false)
  const [ketQua, setKetQua] = useState('')
  const nutMoRef = useRef<HTMLButtonElement | null>(null)
  const nutGiuRef = useRef<HTMLButtonElement | null>(null)
  const daHoi = useRef(false)

  useEffect(() => {
    if (dangHoi) {
      daHoi.current = true
      nutGiuRef.current?.focus()
    } else if (daHoi.current) {
      daHoi.current = false
      nutMoRef.current?.focus()
    }
  }, [dangHoi])

  const hoi = useCallback(() => {
    setKetQua('')
    setDangHoi(true)
  }, [])
  const huy = useCallback(() => setDangHoi(false), [])
  const xoa = useCallback(() => {
    setKetQua(loiBaoXoa(xoaDuLieuTrenMay()))
    setDangHoi(false)
  }, [])

  return { dangHoi, ketQua, hoi, huy, xoa, nutMoRef, nutGiuRef }
}
