import { useEffect, useMemo, useState } from 'react'
import type { MonHoc } from '../../engine/models/types.ts'
import { PREF_DA_XONG, PREF_LOP, PREF_VUA_XEM } from '../models/preferences.ts'
import { catalog } from '../models/registry.ts'
import { loadPref } from '../models/storage.ts'
import { baiHienThi, CAC_CAP, monCuaLop, nhacBanNhap, nhomBai, timBai, type LopChon } from '../models/trangChu.ts'
import { usePersistentState } from './usePersistentState.ts'

const METAS = baiHienThi(catalog.map((e) => e.meta))
/** Các ô chọn lớp theo cấp học: số bài và các môn đang có bài của từng lớp. */
const O_LOP = CAC_CAP.map((cap) => ({
  ten: cap.ten,
  lop: cap.lop.map((lop) => {
    const mon = monCuaLop(METAS, lop)
    return { lop, mon, so: mon.reduce((tong, m) => tong + m.so, 0) }
  }),
}))

/** Môn, từ khóa và chỗ đang cuộn: giữ trong lúc app mở để xem một bài rồi quay lại vẫn ở đúng chỗ cũ. */
const nho: { mon: MonHoc | null; tuKhoa: string; cuon: number } = { mon: null, tuKhoa: '', cuon: 0 }

/** State của trang chủ: lớp đã chọn (nhớ trên máy), môn, từ khóa, và danh sách bài đã gom nhóm. */
export function useTrangChu() {
  const [lop, luuLop] = usePersistentState<LopChon>(PREF_LOP)
  const [mon, setMon] = useState<MonHoc | null>(nho.mon)
  const [tuKhoa, setTuKhoa] = useState(nho.tuKhoa)

  useEffect(() => {
    nho.mon = mon
    nho.tuKhoa = tuKhoa
  }, [mon, tuKhoa])

  // Quay lại từ một bài: về chỗ đang xem dở. Ghi vị trí theo sự kiện cuộn vì lúc gỡ trang thì đã cuộn về đầu.
  useEffect(() => {
    const cu = nho.cuon
    const khung = requestAnimationFrame(() => window.scrollTo(0, cu))
    const ghi = () => {
      if (window.location.hash.replace(/^#/, '') === '/' || window.location.hash === '') nho.cuon = window.scrollY
    }
    window.addEventListener('scroll', ghi, { passive: true })
    return () => {
      cancelAnimationFrame(khung)
      window.removeEventListener('scroll', ghi)
    }
  }, [])

  const cacMon = useMemo(() => monCuaLop(METAS, lop), [lop])
  // Đổi lớp mà môn đang chọn không có bài thì coi như chưa chọn môn.
  const monDung = cacMon.some((m) => m.mon === mon) ? mon : null
  const dangTim = tuKhoa.trim() !== ''
  const nhom = useMemo(() => (dangTim ? timBai(METAS, tuKhoa, lop) : nhomBai(METAS, lop, monDung)), [dangTim, tuKhoa, lop, monDung])
  const vuaXem = useMemo(() => loadPref(PREF_VUA_XEM).flatMap((id) => METAS.find((m) => m.id === id) ?? []), [])

  const daXong = useMemo(() => loadPref(PREF_DA_XONG), [])

  return {
    daXong,
    tongSoBai: METAS.length,
    nhacNhap: nhacBanNhap(METAS),
    /** Chỉ ghi nhãn "Bản nháp" trên từng bài khi có bài đã duyệt nằm lẫn. */
    ghiNhanNhap: !METAS.every((m) => m.chuaDuyet),
    oLop: O_LOP,
    lop,
    chonLop: (l: LopChon) => {
      luuLop(l)
      setMon(null)
      window.scrollTo(0, 0)
    },
    cacMon,
    mon: monDung,
    chonMon: (m: MonHoc) => setMon((cu) => (cu === m ? null : m)),
    tuKhoa,
    setTuKhoa,
    dangTim,
    nhom,
    /** Đang ở màn chọn lớp thì hiện đủ, đã vào lớp thì chỉ hiện bài gần nhất cho đỡ chiếm chỗ. */
    vuaXem: lop === null ? vuaXem : vuaXem.slice(0, 1),
  }
}
