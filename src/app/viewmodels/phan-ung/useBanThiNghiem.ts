import { startTransition, useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { canhCho, noiTiep, taHienTuong } from '../../models/phan-ung/canh.ts'
import { layChat } from '../../models/phan-ung/chat.ts'
import { ionRutGon } from '../../models/phan-ung/ionRutGon.ts'
import { ghiSo, khoaCap, LOI_BI_AN, moSo, rutBiAn, type Cap } from '../../models/phan-ung/khamPha.ts'
import { bamLo, DOAN_DUN, DOAN_THU, docLuaChon, ketLuan, loiMoi } from '../../models/phan-ung/moTa.ts'
import type { PhanUng } from '../../models/phan-ung/phanUng.ts'
import { traCuu } from '../../models/phan-ung/quyTac.ts'
import { PREF_SO_KHAM_PHA } from '../../models/preferences.ts'
import { usePersistentState } from '../usePersistentState.ts'
import { BanRunner } from './BanRunner.ts'

export type O = 'a' | 'b'
interface Chon { a: string | null; b: string | null; dun: boolean }

/** State của phòng thí nghiệm: hai chất đang chọn (ghi trên địa chỉ trang để gửi cho nhau được), kết quả và hoạt cảnh. */
export function useBanThiNghiem() {
  const [params, setParams] = useSearchParams()
  const { a, b, dun } = useMemo(() => docLuaChon(params.get('a'), params.get('b'), params.get('dun')), [params])
  /** Chất thật sự trên bàn: mới có mỗi chất ở thẻ thứ hai thì nó là chất đầu tiên. */
  const x = a ?? b, y = a ? b : null
  const [so, setSo] = usePersistentState(PREF_SO_KHAM_PHA)
  /** Lọ vừa bấm khi bàn đã đủ hai chất, đang chờ chọn thay chất nào. */
  const [hoi, setHoi] = useState<string | null>(null)
  /** Khóa của cặp do lọ bí ẩn đưa ra. */
  const [biAn, setBiAn] = useState<string | null>(null)
  /** Khóa của lần trộn đang hiện kết quả; đổi chất hoặc nhiệt độ thì kết quả cũ ẩn đi. */
  const khoa = `${a}|${b}|${dun}`
  const [daTron, setDaTron] = useState<{ khoa: string; them: PhanUng[]; moi: boolean } | null>(null)
  const [, veLai] = useState(0)
  const [runner] = useState(() => new BanRunner(() => startTransition(() => veLai((n) => n + 1))))
  const kq = useMemo(() => (x ? traCuu(x, y, dun) : null), [x, y, dun])

  const daBam = daTron?.khoa === khoa && kq !== null
  /** Chất còn đang cho vào: chưa hiện kết quả, để người xem kịp đoán. */
  const dangVao = daBam && runner.pha === 'dang-chay' && runner.them < 1
  const hien = daBam && !dangVao
  // Có lệnh "trộn ngay" (bấm Đun nóng trong thẻ kết quả) thì diễn luôn khi cảnh mới vừa đặt xong.
  // Dùng layout effect để thẻ kết quả không kịp nháy lên trước khi cảnh mới bắt đầu.
  useLayoutEffect(() => {
    runner.dat(x && kq ? canhCho(x, y, kq, dun) : null)
    runner.datLua(dun)
    if (daBam && kq.loai !== 'chua') runner.tron()
    return () => runner.dung()
    // chỉ dựng lại cảnh khi đổi chất hoặc nhiệt độ; bấm Trộn lại được xử lí riêng ở tron()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runner, x, y, dun])

  /** Đặt chất và nhiệt độ lên bàn. Không trộn: chỉ nút Trộn (hoặc nút "đun" trong thẻ kết quả) mới làm phản ứng chạy. */
  const dat = useCallback(
    (c: Chon) => {
      setDaTron(null)
      setHoi(null)
      setBiAn(null)
      const q = new URLSearchParams()
      if (c.a) q.set('a', c.a)
      if (c.b) q.set('b', c.b)
      if (c.dun) q.set('dun', '1')
      setParams(q, { replace: true, preventScrollReset: true })
    },
    [setParams],
  )
  const bam = (id: string) => {
    const c = bamLo(a, b, id)
    if (c) dat({ ...c, dun })
    else setHoi(id)
  }
  // Hàm bấm lọ giữ nguyên một địa chỉ, để tủ hơn 200 lọ không phải vẽ lại mỗi khi hoạt cảnh sang bước khác.
  const chonMoi = useRef(bam)
  useLayoutEffect(() => {
    chonMoi.current = bam
  })
  const chonTuKe = useCallback((id: string) => chonMoi.current(id), [])
  const datVaTron = (c: Chon) => {
    const k = `${c.a}|${c.b}|${c.dun}`
    if (k === khoa) runner.tron()
    else dat(c)
    const dau = c.a ?? c.b, them = dau ? ghiSo(so, { a: dau, b: c.a ? c.b : null, dun: c.dun }) : null
    if (them) setSo(them)
    setDaTron({ khoa: k, them: [], moi: them !== null })
  }

  // Các phản ứng đã xảy ra, gồm cả những lần cho thêm chất tới dư.
  const cac = hien && kq.loai === 'co' ? [...kq.cac, ...daTron.them] : []
  const cuoi = cac[cac.length - 1] as PhanUng | undefined
  const buoc = runner.canh?.buoc ?? []

  return {
    a: a ? layChat(a) : null,
    b: b ? layChat(b) : null,
    dun,
    /** Đặt hoặc bỏ một chất ở đúng thẻ của nó. */
    chonChat: (o: O, id: string | null) => dat({ a, b, dun, [o]: id }),
    /** Bấm một lọ trong tủ, xem bamLo. */
    chonTuKe,
    hoi,
    thay: (o: O) => dat({ a, b, dun, [o]: hoi }),
    thoiThay: () => setHoi(null),
    setDun: (d: boolean) => dat({ a, b, dun: d }),
    tronDuoc: x !== null && (y !== null || dun),
    /** Chỉ có một chất và đang đun: nút ghi "Đun" thay cho "Trộn". */
    chiDun: x !== null && y === null && dun,
    tron: () => datVaTron({ a, b, dun }),
    /** Bấm một ví dụ hoặc một dòng trong sổ: chỉ đặt sẵn, chưa trộn. */
    datSan: (c: Cap) => dat({ a: c.a, b: c.b, dun: c.dun }),
    rutBiAn: () => {
      const c = rutBiAn(x ? { a: x, b: y, dun } : null, so, Math.random())
      dat(c)
      setBiAn(khoaCap(c))
    },
    loiBiAn: biAn && !daBam ? LOI_BI_AN : null,
    so: useMemo(() => moSo(so), [so]),
    /** Lần trộn này vừa thêm một phản ứng mới vào sổ. */
    vuaKhamPha: hien && daTron.moi,
    dunRoiTron: () => datVaTron({ a, b, dun: true }),
    runner,
    loiMoi: loiMoi(Number(a !== null) + Number(b !== null), x !== null && (y !== null || dun)),
    doanThu: dangVao ? (y ? DOAN_THU : DOAN_DUN) : null,
    ketQua: hien ? kq : null,
    tieuDe: hien ? ketLuan(kq) : null,
    phanUng: cac.map((p, i) => ({ p, hienTuong: buoc[i]?.pu ? taHienTuong(buoc[i]) : (p.hienTuong ?? ''), ion: ionRutGon(p), dangDien: runner.pha === 'dang-chay' && runner.i === i })),
    /** Còn làm tiếp được một phản ứng nữa (cho dư, để ngoài không khí...). */
    tiep: cuoi?.tiep && runner.pha === 'xong' ? cuoi.tiep.nut : null,
    lamTiep: () => {
      const t = cuoi?.tiep
      if (!t || !runner.canh) return
      setDaTron((d) => d && { ...d, them: [...d.them, t.pu] })
      runner.noi(noiTiep(runner.canh.buoc[runner.canh.buoc.length - 1].den, t.pu, dun))
    },
  }
}
export type BanThiNghiem = ReturnType<typeof useBanThiNghiem>
