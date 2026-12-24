// Sân chơi "Sa bàn tự vẽ": vẽ vạch bằng ngón tay, đặt hộp cản, thả robot vào rồi xem nó xoay xở. Phần luật, thuần TS.
import type { LuatSan } from '../../../../engine/models/sanChoi.ts'
import type { DiemVe, LoiKe } from '../../../../engine/models/types.ts'
import { BAN, cachVach, chinhBanh, type D2, duongKin, type HopCan, khungBan, lan, quyetDinh, vuong, XE, type Xe, xeMoi } from './model.ts'

export interface SaBanTuVe {
  vach: D2[][]
  hop: HopCan[]
  xe: Xe
  vet: [number, number][]
  chay: boolean
  t: number
  keo: 'vach' | 'xe' | null
}
export const MON = { vach: 0, hop: 1, xe: 2, xoa: 3 }
const HOP = { w: 12, h: 12 }
const TOC = 17
const NGUONG = 9
const SO_TAM = duongKin([[30, 18], [16, 36], [30, 54], [48, 46], [60, 36], [72, 26], [90, 18], [104, 36], [90, 54], [72, 46], [60, 36], [48, 26]]).map(([x, y]): D2 => [x, y])
/** Điểm chạm đổi ra cm trên sa bàn, null khi chạm ngoài bàn. */
function veCm(d: DiemVe): D2 | null {
  const b = khungBan(d.width, d.height)
  const [x, y] = [(d.x - b.x) / b.k, (d.y - b.y) / b.k]
  return x < 0 || y < 0 || x > BAN.w || y > BAN.h ? null : [x, y]
}
const kep = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
/** Mỗi lần sửa sa bàn thì xóa vệt cũ. */
const donVet = (s: SaBanTuVe) => {
  s.vet = [[s.xe.x, s.xe.y]]
}
export const luat: LuatSan<SaBanTuVe> = {
  ten: 'Sa bàn tự vẽ',
  loiMoi: 'Kéo ngón tay để vẽ đường cho robot, đặt thêm vài cái hộp, rồi bấm Chạy. Vẽ khúc cua gắt tới đâu thì nó lạc?',
  nen: 'banHoc',
  mau: ['Đường số tám', 'Bãi hộp', 'Bàn trống'],
  hopDo: [
    { ten: 'Vẽ vạch', hinh: 'banNhap' },
    { ten: 'Đặt hộp', hinh: 'hop' },
    { ten: 'Dời robot', hinh: 'doiCho' },
    { ten: 'Xóa', hinh: 'dong' },
  ],
  khoiTao(mau) {
    const s: SaBanTuVe = {
      vach: mau === 0 ? [[...SO_TAM]] : [],
      hop: mau === 1 ? [[34, 14], [60, 40], [84, 12], [28, 48], [92, 46]].map(([x, y]) => ({ x, y, ...HOP })) : [],
      xe: mau === 0 ? xeMoi(SO_TAM[0][0], SO_TAM[0][1], Math.atan2(SO_TAM[2][1] - SO_TAM[0][1], SO_TAM[2][0] - SO_TAM[0][0])) : xeMoi(14, 34, 0),
      vet: [], chay: false, t: 0, keo: null,
    }
    donVet(s)
    return s
  },
  xuong(s, d, mon) {
    const c = veCm(d)
    if (!c) return false
    const [x, y] = c
    if (mon === MON.xoa) {
      const i = s.hop.findIndex((h) => x >= h.x - 1 && x <= h.x + h.w + 1 && y >= h.y - 5 && y <= h.y + h.h + 1)
      const j = s.vach.findIndex((v) => cachVach({ vach: [v], hop: [] }, x, y) < 4)
      if (i >= 0) s.hop.splice(i, 1)
      else if (j >= 0) s.vach.splice(j, 1)
      else return false
      donVet(s)
      return 'xong'
    }
    if (mon === MON.hop) {
      const h = { x: kep(x - HOP.w / 2, 0, BAN.w - HOP.w), y: kep(y - HOP.h / 2, 0, BAN.h - HOP.h), ...HOP }
      if (s.hop.length >= 14 || vuong({ vach: [], hop: [h] }, s.xe.x, s.xe.y)) return false
      s.hop.push(h)
      donVet(s)
      return 'xong'
    }
    if (mon === MON.xe) {
      s.keo = 'xe'
      s.chay = false
      luat.di!(s, d, mon)
      return true
    }
    if (s.vach.length >= 40) return false
    s.vach.push([[x, y]])
    s.keo = 'vach'
    donVet(s)
    return true
  },
  di(s, d) {
    const c = veCm(d)
    if (!c || !s.keo) return
    if (s.keo === 'xe') {
      const [x, y] = [kep(c[0], XE.r, BAN.w - XE.r), kep(c[1], XE.r, BAN.h - XE.r)]
      if (vuong({ vach: [], hop: s.hop }, x, y)) return
      // Robot quay mặt theo hướng đang kéo.
      if (Math.hypot(x - s.xe.x, y - s.xe.y) > 1.5) s.xe.goc = Math.atan2(y - s.xe.y, x - s.xe.x)
      ;[s.xe.x, s.xe.y] = [x, y]
      donVet(s)
      return
    }
    const v = s.vach[s.vach.length - 1]
    const cuoi = v[v.length - 1]
    if (Math.hypot(c[0] - cuoi[0], c[1] - cuoi[1]) > 1.4 && v.length < 500) v.push([c[0], c[1]])
  },
  tha(s) {
    s.keo = null
  },
  chay: {
    ten: 'Chạy hoặc dừng',
    lam(s) {
      s.chay = !s.chay
    },
  },
  buoc(s, dt) {
    if (!s.chay) return false
    const { xe } = s
    // Chia nhỏ để máy vẽ thưa khung hình thì robot vẫn đi đúng như trên máy nhanh.
    const n = Math.max(1, Math.round(dt * 60))
    for (let i = 0; i < n; i++) {
      s.t += dt / n
      const viec = quyetDinh(s, xe, NGUONG, s.vach.length > 0)
      chinhBanh(xe, viec, TOC, xe.kc < NGUONG)
      lan(s, xe, dt / n)
    }
    const c = s.vet[s.vet.length - 1]
    if (Math.hypot(xe.x - c[0], xe.y - c[1]) > 1.2) {
      s.vet.push([xe.x, xe.y])
      if (s.vet.length > 500) s.vet.shift()
    }
    return true
  },
  diem(s, k) {
    const b = khungBan(k.width, k.height)
    const [cot, hang] = [10, 6]
    return [
      { x: b.x + s.xe.x * b.k, y: b.y + s.xe.y * b.k, nhan: 'Robot' },
      ...Array.from({ length: cot * hang }, (_, i) => ({ x: b.x + (((i % cot) + 0.5) * BAN.w * b.k) / cot, y: b.y + ((Math.floor(i / cot) + 0.5) * BAN.h * b.k) / hang, nhan: `Sa bàn, hàng ${Math.floor(i / cot) + 1}, cột ${(i % cot) + 1}` })),
    ]
  },
  loiKe(s): LoiKe {
    if (!s.chay) return { nhan: 'Đang dừng', chu: s.vach.length === 0 && s.hop.length === 0 ? 'Bàn còn trống. Vẽ một đường vạch rồi bấm Chạy.' : 'Bấm Chạy để thả robot. Muốn đổi chỗ xuất phát thì chọn "Dời robot" rồi kéo.' }
    if (s.xe.kc < NGUONG) return { nhan: 'Tránh', chu: `Có vật cách ${Math.round(s.xe.kc)} cm phía trước, robot quay phải.` }
    if (s.vach.length === 0) return { nhan: 'Đi dạo', chu: 'Không có vạch nào nên robot đi thẳng tới khi gặp vật cản.' }
    return cachVach(s, s.xe.x, s.xe.y) > 12 ? { nhan: 'Tìm vạch', chu: 'Robot đang ở ngoài vạch, cứ đi thẳng tới khi gặp lại.' } : { nhan: 'Bám vạch', chu: 'Mắt nào thấy đen thì rẽ về phía đó.' }
  },
}
