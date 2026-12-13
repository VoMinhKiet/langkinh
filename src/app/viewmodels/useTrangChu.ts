import { useMemo, useState } from 'react'
import { cacLopCo, locBai, nhomTheoMonLop, type NhomMon } from '../models/catalogGroup.ts'
import type { MonHoc } from '../../engine/models/types.ts'
import { catalog } from '../models/registry.ts'
import { useRegistry } from './useRegistry.ts'

/** State và dữ liệu của trang chủ: chọn môn, chọn lớp, ô tìm bài. Kết quả nhóm theo môn rồi lớp. */
export function useTrangChu() {
  const tatCa = useRegistry()
  const [mon, setMon] = useState<MonHoc | null>(null)
  const [lopChon, setLopChon] = useState<number | null>(null)
  const [tuKhoa, setTuKhoa] = useState('')

  const metas = useMemo(() => catalog.map((e) => e.meta), [])
  const cacLop = useMemo(() => cacLopCo(metas, mon), [metas, mon])
  // Đổi môn mà lớp đã chọn không còn bài thì coi như "Tất cả lớp" (suy ra khi vẽ, không cần effect).
  const lop = lopChon !== null && cacLop.includes(lopChon) ? lopChon : null
  const nhom: NhomMon[] = useMemo(
    () => nhomTheoMonLop(locBai(metas, { mon, lop, tuKhoa })),
    [metas, mon, lop, tuKhoa],
  )

  const soBai = (m: MonHoc) => tatCa.find((n) => n.mon === m)?.lops.reduce((a, l) => a + l.sims.length, 0) ?? 0
  const dangLoc = mon !== null || lop !== null || tuKhoa.trim() !== ''
  const xoaBoLoc = () => {
    setMon(null)
    setLopChon(null)
    setTuKhoa('')
  }

  return {
    mon,
    chonMon: (m: MonHoc) => setMon((cu) => (cu === m ? null : m)),
    lop,
    cacLop,
    chonLop: (l: number | null) => setLopChon(l),
    tuKhoa,
    setTuKhoa,
    nhom,
    soBai,
    coBaiNao: metas.length > 0,
    dangLoc,
    xoaBoLoc,
  }
}
