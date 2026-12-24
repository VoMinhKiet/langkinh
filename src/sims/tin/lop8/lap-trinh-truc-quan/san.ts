// Sân chơi "Bút vẽ hoa văn": ghép khối lệnh trong một vòng lặp, hình vẽ ra ngay. Phần luật, thuần TS.
import type { DiemPhim, KhungSan, LuatSan } from '../../../../engine/models/sanChoi.ts'
import type { DiemVe, LoiKe } from '../../../../engine/models/types.ts'

export type LoaiLenh = 'tien' | 'phai' | 'trai' | 'mau'
export interface Lenh {
  loai: LoaiLenh
  gt: number
}
export interface ButVe {
  lap: number
  lenh: Lenh[]
  /** Số đoạn thẳng đã vẽ, phần lẻ là đang vẽ dở. */
  t: number
  /** Khối đang kéo: chỗ cũ, chỗ con trỏ đang ở. */
  keo: { i: number; y: number; y0: number; xa: boolean } | null
}
export const MON = { tien: 0, phai: 1, trai: 2, mau: 3, xoa: 4 }
const LOAI: LoaiLenh[] = ['tien', 'phai', 'trai', 'mau']
/** Các giá trị xoay vòng khi bấm vào khối. */
const GIA_TRI: Record<LoaiLenh, readonly number[]> = { tien: [20, 40, 60, 80, 100], phai: [15, 30, 45, 60, 72, 90, 120, 144, 170], trai: [15, 30, 45, 60, 72, 90, 120, 144, 170], mau: [1] }
const SO_LAP = [1, 2, 3, 4, 5, 6, 8, 10, 12, 18, 24, 36]
const BAN_DAU: Record<LoaiLenh, number> = { tien: 60, phai: 90, trai: 45, mau: 1 }
export const TOI_DA = 8
export const chuLenh = (l: Lenh): string => (l.loai === 'tien' ? `Tiến ${l.gt}` : l.loai === 'mau' ? 'Đổi màu bút' : `Quay ${l.loai === 'phai' ? 'phải' : 'trái'} ${l.gt}°`)

export interface Doan {
  x1: number
  y1: number
  x2: number
  y2: number
  mau: number
}
/** Chạy cả chương trình, trả về các đoạn thẳng đã vẽ và chỗ bút dừng. Góc 0 là hướng lên trên, quay phải là góc dương. */
export function chayBut(lenh: readonly Lenh[], lap: number): { doan: Doan[]; cuoi: { x: number; y: number; goc: number } } {
  const doan: Doan[] = []
  let [x, y, goc, mau] = [0, 0, 0, 0]
  for (let i = 0; i < lap; i++)
    for (const l of lenh) {
      if (l.loai === 'tien') {
        const [x2, y2] = [x + Math.sin((goc * Math.PI) / 180) * l.gt, y - Math.cos((goc * Math.PI) / 180) * l.gt]
        doan.push({ x1: x, y1: y, x2, y2, mau })
        ;[x, y] = [x2, y2]
      } else if (l.loai === 'mau') mau++
      else goc += l.loai === 'phai' ? l.gt : -l.gt
    }
  return { doan, cuoi: { x, y, goc } }
}
/** Bút về đúng chỗ cũ, quay đúng hướng cũ thì hình khép kín. */
export function khepKin(s: Pick<ButVe, 'lenh' | 'lap'>): boolean {
  const { doan, cuoi } = chayBut(s.lenh, s.lap)
  return doan.length > 2 && Math.hypot(cuoi.x, cuoi.y) < 0.5 && Math.abs(Math.cos((cuoi.goc * Math.PI) / 180) - 1) < 1e-6
}

/** Bố cục: cột khối lệnh bên trái, giấy vẽ bên phải. */
export function boCuc(k: KhungSan, soLenh: number): { x: number; y: number; w: number; h: number; giay: { x: number; y: number; w: number; h: number } } {
  const w = Math.min(k.width * 0.4, 330)
  const h = Math.min(k.height / (Math.max(soLenh, 4) + 2.6), 52)
  return { x: k.width * 0.02, y: (k.height - h * (soLenh + 2.2)) / 2, w, h, giay: { x: w + k.width * 0.05, y: k.height * 0.04, w: k.width * 0.93 - w, h: k.height * 0.92 } }
}
/** Chỗ bấm trong cột khối: 'lap', số thứ tự khối, hoặc 'them'. */
function choBam(s: ButVe, d: DiemVe): 'lap' | 'them' | number | null {
  const b = boCuc(d, s.lenh.length)
  if (d.x < b.x || d.x > b.x + b.w) return null
  const hang = Math.floor((d.y - b.y) / b.h)
  return hang === 0 ? 'lap' : hang > 0 && hang <= s.lenh.length ? hang - 1 : hang === s.lenh.length + 1 ? 'them' : null
}
const keTiep = (ds: readonly number[], v: number): number => ds[(ds.indexOf(v) + 1) % ds.length]
const veLai = (s: ButVe) => {
  s.t = 0
}
const L = (loai: LoaiLenh, gt = 1): Lenh => ({ loai, gt })
const MAU: { lap: number; lenh: Lenh[] }[] = [
  { lap: 12, lenh: [L('tien', 60), L('phai', 60), L('tien', 60), L('phai', 120), L('tien', 60), L('phai', 60), L('tien', 60), L('phai', 90)] },
  { lap: 36, lenh: [L('tien', 100), L('phai', 170), L('mau')] },
  { lap: 4, lenh: [L('tien', 60), L('phai', 90)] },
  { lap: 1, lenh: [] },
]
export const luat: LuatSan<ButVe> = {
  ten: 'Bút vẽ hoa văn',
  loiMoi: 'Bấm vào một khối để đổi số, kéo khối lên xuống để đổi thứ tự. Đổi một góc quay thôi là hình khác hẳn đấy.',
  nen: 'soTay',
  mau: ['Bông hoa', 'Ngôi sao nhiều cánh', 'Hình vuông', 'Giấy trắng'],
  hopDo: [
    { ten: 'Tiến', hinh: 'diToi' },
    { ten: 'Quay phải', hinh: 'quayPhai' },
    { ten: 'Quay trái', hinh: 'quayTrai' },
    { ten: 'Đổi màu', hinh: 'doiMau' },
    { ten: 'Xóa', hinh: 'dong' },
  ],
  khoiTao: (mau) => ({ lap: MAU[mau].lap, lenh: MAU[mau].lenh.map((l) => ({ ...l })), t: 0, keo: null }),
  xuong(s, d, mon) {
    const o = choBam(s, d)
    if (o === null) return false
    if (o === 'lap') {
      s.lap = keTiep(SO_LAP, s.lap)
      veLai(s)
      return 'xong'
    }
    if (o === 'them') {
      if (mon === MON.xoa || s.lenh.length >= TOI_DA) return false
      const loai = LOAI[mon]
      s.lenh.push({ loai, gt: BAN_DAU[loai] })
      veLai(s)
      return 'xong'
    }
    if (mon === MON.xoa) {
      s.lenh.splice(o, 1)
      veLai(s)
      return 'xong'
    }
    s.keo = { i: o, y: d.y, y0: d.y, xa: false }
    return true
  },
  di(s, d) {
    if (!s.keo) return
    s.keo.y = d.y
    if (Math.abs(d.y - s.keo.y0) > 8) s.keo.xa = true
    if (!s.keo.xa) return
    const b = boCuc(d, s.lenh.length)
    const toi = Math.max(0, Math.min(s.lenh.length - 1, Math.floor((d.y - b.y) / b.h) - 1))
    if (toi === s.keo.i) return
    const [l] = s.lenh.splice(s.keo.i, 1)
    s.lenh.splice(toi, 0, l)
    s.keo.i = toi
    veLai(s)
  },
  tha(s) {
    const k = s.keo
    s.keo = null
    if (!k || k.xa) return
    const l = s.lenh[k.i]
    l.gt = keTiep(GIA_TRI[l.loai], l.gt)
    veLai(s)
  },
  buoc(s, dt) {
    const tong = s.lap * s.lenh.filter((l) => l.loai === 'tien').length
    // Hình ít nét thì vẽ thong thả từng nét, hình nhiều nét thì cả hình vẽ xong trong khoảng 4 giây.
    s.t = Math.min(tong, s.t + dt * Math.max(3, tong / 4))
    return s.t < tong
  },
  diem(s, k): DiemPhim[] {
    const b = boCuc(k, s.lenh.length)
    const o = (hang: number, nhan: string): DiemPhim => ({ x: b.x + b.w / 2, y: b.y + (hang + 0.5) * b.h, nhan })
    return [o(0, `Lặp ${s.lap} lần, bấm để đổi`), ...s.lenh.map((l, i) => o(i + 1, `Khối ${i + 1}: ${chuLenh(l)}`)), ...(s.lenh.length < TOI_DA ? [o(s.lenh.length + 1, 'Chỗ thêm khối')] : [])]
  },
  loiKe(s): LoiKe {
    const nTien = s.lenh.filter((l) => l.loai === 'tien').length
    if (nTien === 0) return { nhan: 'Giấy trắng', chu: 'Cầm khối "Tiến" rồi bấm vào ô nét đứt dưới vòng lặp để ghép.' }
    if (s.t < s.lap * nTien) return { nhan: `Lượt ${Math.min(s.lap, Math.floor(s.t / nTien) + 1)}/${s.lap}`, chu: `Bút đang vẽ, mỗi lượt lặp vẽ ${nTien} nét.` }
    return { nhan: `${s.lap * nTien} nét`, chu: khepKin(s) ? `Chỉ ${s.lenh.length} khối trong vòng lặp mà vẽ được ${s.lap * nTien} nét, bút về đúng chỗ xuất phát.` : 'Hình chưa khép kín. Đổi góc quay hoặc số lần lặp thử xem.' }
  },
}
