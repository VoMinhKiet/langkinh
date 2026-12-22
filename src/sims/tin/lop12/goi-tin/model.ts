// Model: thư được chia gói, định tuyến và ghép lại. Thuần TS, không React/DOM.
// Nguồn: Tin học 12, Kết nối tri thức, Bài 4 "Giao thức mạng" (trang 21–25), Bài 5 (26–33): TCP chia dữ liệu thành gói có đánh số và bảo đảm đủ gói,
// IP lo địa chỉ và dẫn đường, DNS đổi tên miền thành địa chỉ IP, UDP không kiểm tra và không gửi lại.
// (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Địa chỉ IP trong bài lấy từ các dải dành riêng cho ví dụ trong tài liệu (RFC 5737), không phải máy có thật.
// ĐƠN GIẢN HÓA (ghi trong content.md): mỗi chặng đi mất thời gian như nhau; TCP thật báo nhận liên tục và phải bắt tay trước khi gửi,
// ở đây chỉ vẽ lần báo thiếu gói; phần đầu gói chỉ ghi số thứ tự và hai địa chỉ.
import { moKichBan, type KichBan } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { diaChi: 0, chiaGoi: 1, duongDi: 2, roi: 3, tuThu: 4 }
export const NHIP = 2.4
export const THU = 'HẸN BẠN Ở THƯ VIỆN'
export const IP_GUI = '203.0.113.5'
export const IP_NHAN = '198.51.100.7'
export const TEN_MIEN = 'thuvien.edu.vn'

export type Nut = 'A' | 'R1' | 'R2' | 'R3' | 'R4' | 'B' | 'DNS'
/** Đường ngắn qua hai trạm, đường vòng qua bốn trạm. */
export const DUONG_NGAN: readonly Nut[] = ['A', 'R1', 'R2', 'B']
export const DUONG_VONG: readonly Nut[] = ['A', 'R1', 'R3', 'R4', 'R2', 'B']
export const LIEN_KET: readonly (readonly [Nut, Nut])[] = [['A', 'R1'], ['R1', 'R2'], ['R1', 'R3'], ['R3', 'R4'], ['R4', 'R2'], ['R2', 'B']]

/** Cắt chuỗi thành các đoạn dài `co` kí tự (đoạn cuối có thể ngắn hơn). */
export function chiaGoi(thu: string, co: number): string[] {
  const kt = [...thu]
  return Array.from({ length: Math.ceil(kt.length / co) }, (_, i) => kt.slice(i * co, (i + 1) * co).join(''))
}

/** Một vật đang đi trên một chặng trong nhịp này. */
export interface VatDi {
  loai: 'goi' | 'bao' | 'hoi' | 'dap'
  /** Số thứ tự gói, từ 1 (loại khác thì bằng 0). */
  so: number
  tu: Nut
  den: Nut
  /** Rơi giữa chặng này. */
  roi?: boolean
  chu?: string
}
export interface Canh extends LoiKe {
  di: VatDi[]
  /** Gói đang nằm chờ ở máy gửi và đã tới máy nhận. */
  daNhan: number[]
  daGui: number[]
  matRoi: number[]
  /** Mức chuẩn bị gói ở bước Chia gói: 0 thư nguyên, 1 đã cắt, 2 đã đánh số, 3 đã ghi địa chỉ. */
  muc: number
  /** Hiện địa chỉ IP dưới hai máy; hiện máy chủ tên miền. */
  hienIp: boolean
  dns: boolean
}
export interface TrangThai extends KichBan<Canh> {
  goi: string[]
  udp: boolean
}

const NEN: Omit<Canh, keyof LoiKe> = { di: [], daNhan: [], daGui: [], matRoi: [], muc: 3, hienIp: true, dns: false }

function canhDiaChi(): Canh[] {
  return [
    { ...NEN, nhan: 'Gửi thư', chu: 'Máy của An muốn gửi thư tới máy của thư viện. Biết gửi về đâu?', hienIp: false, muc: 0 },
    { ...NEN, nhan: 'Địa chỉ IP', chu: 'Mỗi máy trên mạng có một địa chỉ bằng số, gọi là địa chỉ IP.', muc: 0 },
    { ...NEN, nhan: 'Tên miền', chu: `Số khó nhớ nên người ta đặt tên, chẳng hạn ${TEN_MIEN}.`, muc: 0, dns: true },
    { ...NEN, nhan: 'Hỏi DNS', chu: `Máy An hỏi máy chủ DNS: "${TEN_MIEN} có địa chỉ là gì?"`, muc: 0, dns: true, di: [{ loai: 'hoi', so: 0, tu: 'A', den: 'DNS', chu: TEN_MIEN }] },
    { ...NEN, nhan: 'DNS trả lời', chu: `DNS đổi tên thành số: ${IP_NHAN}.`, muc: 0, dns: true, di: [{ loai: 'dap', so: 0, tu: 'DNS', den: 'A', chu: IP_NHAN }] },
    { ...NEN, nhan: 'Đã rõ', chu: 'Máy An đã biết địa chỉ nơi nhận. Giờ thì đóng gói lá thư.', muc: 0, dns: true },
  ]
}
function canhChiaGoi(goi: string[]): Canh[] {
  return [
    { ...NEN, nhan: 'Lá thư', chu: `Lá thư có ${[...THU].length} kí tự, tính cả dấu cách.`, muc: 0 },
    { ...NEN, nhan: 'Cắt nhỏ', chu: `TCP cắt thư thành ${goi.length} đoạn, mỗi đoạn nhiều nhất ${[...goi[0]].length} kí tự.`, muc: 1 },
    { ...NEN, nhan: 'Đánh số', chu: 'TCP ghi số thứ tự lên từng đoạn, để nơi nhận ghép lại cho đúng.', muc: 2 },
    { ...NEN, nhan: 'Ghi địa chỉ', chu: 'IP ghi địa chỉ nơi gửi và nơi nhận lên từng gói. Gói tin đã sẵn sàng.', muc: 3 },
  ]
}

interface Chuyen {
  so: number
  duong: readonly Nut[]
  /** Nhịp bắt đầu đi. */
  tu: number
  /** Rơi ở chặng thứ mấy (từ 0), không rơi thì -1. */
  roi: number
  loai: 'goi' | 'bao'
}
/** Lịch đi của các gói: gói lẻ đi đường vòng, gói chẵn đi đường ngắn, mỗi nhịp gửi một gói. */
export function lichDi(soGoi: number, mat: number, udp: boolean): Chuyen[] {
  const kq: Chuyen[] = Array.from({ length: soGoi }, (_, i) => ({ so: i + 1, duong: i % 2 === 0 ? DUONG_VONG : DUONG_NGAN, tu: i, roi: i + 1 === mat ? 1 : -1, loai: 'goi' }))
  if (mat >= 1 && mat <= soGoi && !udp) {
    const toi = Math.max(...kq.filter((c) => c.roi < 0).map((c) => c.tu + c.duong.length - 1), mat + 1)
    kq.push({ so: mat, duong: [...DUONG_NGAN].reverse(), tu: toi, roi: -1, loai: 'bao' })
    kq.push({ so: mat, duong: DUONG_NGAN, tu: toi + DUONG_NGAN.length - 1, roi: -1, loai: 'goi' })
  }
  return kq
}

/** Thư ghép được từ các gói đã nhận, xếp theo số thứ tự; chỗ thiếu hiện bằng dấu gạch. */
export const ghepThu = (goi: readonly string[], nhan: readonly number[]): string => goi.map((g, i) => (nhan.includes(i + 1) ? g : '_'.repeat([...g].length))).join('')

function canhDuongDi(goi: string[], mat: number, udp: boolean): Canh[] {
  const lich = lichDi(goi.length, mat, udp)
  const cuoi = Math.max(...lich.map((c) => c.tu + (c.roi < 0 ? c.duong.length - 1 : c.roi + 1)))
  const kq: Canh[] = [{ ...NEN, nhan: 'Sẵn sàng', chu: `${goi.length} gói xếp hàng ở máy gửi. Mỗi trạm là một bộ định tuyến (router).` }]
  for (let n = 0; n <= cuoi; n++) {
    const di: VatDi[] = []
    const daNhan: number[] = []
    const matRoi: number[] = []
    for (const c of lich) {
      const k = n - c.tu
      const het = c.roi < 0 ? c.duong.length - 1 : c.roi + 1
      if (k >= 0 && k < het) di.push({ loai: c.loai, so: c.so, tu: c.duong[k], den: c.duong[k + 1], roi: k === c.roi })
      else if (k >= het && c.loai === 'goi') {
        if (c.roi < 0) daNhan.push(c.so)
        else matRoi.push(c.so)
      }
    }
    // Thứ tự đến nơi: theo nhịp tới.
    daNhan.sort((a, b) => toiLuc(lich, a) - toiLuc(lich, b))
    const daGui = lich.filter((c) => c.loai === 'goi' && c.tu <= n).map((c) => c.so)
    kq.push({ ...NEN, di, daNhan, daGui, matRoi: matRoi.filter((m) => !daNhan.includes(m)), ...keNhip(goi, lich, n, daNhan, mat, cuoi) })
  }
  return kq
}
const toiLuc = (lich: readonly Chuyen[], so: number): number => {
  const c = lich.filter((x) => x.loai === 'goi' && x.so === so && x.roi < 0)[0]
  return c ? c.tu + c.duong.length - 1 : Infinity
}

function keNhip(goi: string[], lich: readonly Chuyen[], n: number, daNhan: number[], mat: number, cuoi: number): LoiKe {
  const roiNay = lich.find((c) => c.roi >= 0 && n === c.tu + c.roi)
  const bao = lich.find((c) => c.loai === 'bao' && n >= c.tu && n < c.tu + c.duong.length - 1)
  const guiLai = lich.find((c, i) => c.loai === 'goi' && i >= goi.length && n >= c.tu && n < c.tu + c.duong.length - 1)
  if (n === cuoi) {
    if (daNhan.length < goi.length) return { nhan: 'Thiếu gói', chu: `UDP không gửi lại. Thư nhận được bị khuyết: "${ghepThu(goi, daNhan)}".` }
    return { nhan: 'Đủ thư', chu: `Đủ ${goi.length} gói. Ghép theo số thứ tự, thư nguyên vẹn: "${ghepThu(goi, daNhan)}".` }
  }
  if (bao) return { nhan: 'Báo thiếu', chu: `Thấy thiếu số ${bao.so}, TCP ở nơi nhận báo về: "Gửi lại gói ${bao.so} giúp tôi!"` }
  if (guiLai) return { nhan: 'Gửi lại', chu: `Máy gửi gửi lại đúng gói ${guiLai.so}, các gói khác không phải gửi lại.` }
  if (roiNay) return { nhan: 'Rơi gói', chu: `Gói ${roiNay.so} bị rơi giữa đường vì trạm quá tải.` }
  const moiToi = lich.filter((c) => c.loai === 'goi' && c.roi < 0 && n === c.tu + c.duong.length - 1).map((c) => c.so)
  if (moiToi.length > 0) {
    const som = moiToi[0] > 1 && Array.from({ length: moiToi[0] - 1 }, (_, i) => i + 1).some((k) => k !== mat && !daNhan.includes(k))
    return { nhan: `Gói ${moiToi[0]} tới`, chu: som ? `Gói ${moiToi[0]} đi đường ngắn nên tới trước cả gói gửi sớm hơn nó.` : `Gói ${moiToi[0]} đã tới nơi, đang chờ các gói còn lại.` }
  }
  const moiDi = lich.find((c) => c.loai === 'goi' && c.tu === n)
  if (moiDi) return { nhan: `Gửi gói ${moiDi.so}`, chu: moiDi.duong === DUONG_NGAN ? `Gói ${moiDi.so} được trạm đầu chỉ cho đi đường ngắn phía trên.` : `Gói ${moiDi.so} được trạm đầu chỉ cho đi đường vòng phía dưới.` }
  return { nhan: 'Đang đi', chu: 'Mỗi trạm đọc địa chỉ nơi nhận rồi chuyển gói sang trạm kế tiếp.' }
}

export function init(p: Params): TrangThai {
  const goi = chiaGoi(THU, p.co)
  const udp = p.giaoThuc === 1
  const canh = p.buoc === BUOC.diaChi ? canhDiaChi() : p.buoc === BUOC.chiaGoi ? canhChiaGoi(goi) : canhDuongDi(goi, p.mat, udp)
  return { ...moKichBan(canh), goi, udp }
}
export const step = (s: TrangThai, dt: number): void => tienThoiGian(s, dt, NHIP)
export { loiKeCanh as loiKe } from '../../../../engine/models/kichBan.ts'

/** Chữ trên hình thứ hai. */
export const CHU = {
  thuGui: 'Lá thư ở máy gửi',
  thuNhan: 'Thư ở máy nhận',
  so: 'Số',
  tu: 'Nơi gửi',
  den: 'Nơi nhận',
  duLieu: 'Dữ liệu',
  tinhTrang: 'Tình trạng',
  mayGui: 'Máy của An',
  mayNhan: 'Máy thư viện',
  dns: 'Máy chủ DNS',
  tram: 'Trạm',
}
/** Trạng thái của từng gói để đánh dấu trong bảng (không chỉ bằng màu). */
export function trangThaiGoi(c: Canh, so: number): string {
  if (c.daNhan.includes(so)) return 'đã nhận'
  if (c.di.some((d) => d.loai === 'goi' && d.so === so)) return 'đang đi'
  if (c.matRoi.includes(so)) return 'bị rơi'
  return 'đang chờ'
}
