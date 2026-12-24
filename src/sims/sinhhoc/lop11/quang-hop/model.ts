// Model: quang hợp ở thực vật C3 và ảnh hưởng của ánh sáng, CO₂, nhiệt độ. Thuần TS, không React/DOM.
// Nguồn: Sinh học 11, Kết nối tri thức, Bài 4 "Quang hợp ở thực vật", trang 26–34 (TODO-KIEMTRA: MKiet đối chiếu sách giấy):
//   Lục lạp hấp thụ ánh sáng, dùng CO₂ và nước tạo glucose C₆H₁₂O₆, giải phóng O₂. Hai pha: pha sáng (cần H₂O, ánh sáng; cho O₂, ATP, NADPH)
//   và pha tối (dùng ATP, NADPH để cố định CO₂ thành glucose).
//   Điểm bù ánh sáng I₀: cường độ quang hợp bằng cường độ hô hấp. Điểm bão hòa ánh sáng Iₘ: tăng ánh sáng nữa quang hợp cũng không tăng.
//   Điểm bão hòa CO₂ khoảng 0,06–0,1%; CO₂ khoảng 0,2% có thể làm cây chết vì ngộ độc.
//   Cây nhiệt đới bắt đầu quang hợp ở khoảng 5–7 °C, tối ưu khoảng 25–30 °C, sau đó giảm dần.
// ĐƠN GIẢN HÓA (ghi cả trong content.md):
// - Mọi cường độ là số tương đối, 100 là mức cao nhất của cây trong bài. Dạng các đường cong do bài tự chọn cho khớp các mốc trên,
//   không phải số đo của một loài cây cụ thể.
// - Hô hấp coi như không đổi (HO_HAP). Nắng quá điểm bão hòa thì đường cong nằm ngang, thật ra có thể giảm.
// - Hạt O₂, CO₂, nước, đường vẽ to và ít để dễ đếm. Không vẽ hơi nước thoát ra.
import { formatNumber } from '../../../../engine/models/ticks.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { cayAnGi: 0, nang: 1, co2: 2, nhietDo: 3 }
/** Bước đầu giới thiệu lần lượt từng thứ, mỗi thứ bắt đầu ở giây này: ánh sáng, nước, CO₂, sản phẩm, tóm lại. */
export const MOC = [0, 7, 14, 21, 32] as const
export const SO_LA = 5

const HO_HAP = 10
const CO2_BAO_HOA = 0.08
const CO2_DOC = 0.12
const NHIET = { batDau: 5, tuThap: 25, tuCao: 30, ngung: 48 }
/** Số bọt O₂ mỗi giây khi quang hợp ở mức 100, và thời gian một hạt bay hết đường (s). */
const NHIP_O2 = 1.1
const THOI_GIAN_BAY = 6

const kep = (v: number) => Math.min(1, Math.max(0, v))
const muot = (v: number) => kep(v) ** 2 * (3 - 2 * kep(v))

/** Hệ số nhiệt độ: 0 khi quá lạnh, 1 ở 25–30 °C, giảm về 0 khi quá nóng. */
export const heSoNhiet = (T: number): number =>
  T <= NHIET.tuThap ? muot((T - NHIET.batDau) / (NHIET.tuThap - NHIET.batDau)) : 1 - muot((T - NHIET.tuCao) / (NHIET.ngung - NHIET.tuCao))
/** CO₂ quá nhiều làm cây ngộ độc: hệ số giảm từ 1 xuống 0,2. */
export const heSoDoc = (co2: number): number => 1 - 0.8 * muot((co2 - CO2_DOC) / 0.1)

/** Mức quang hợp mà riêng ánh sáng cho phép, và mức mà riêng CO₂ cho phép. */
export const theoNang = (nang: number): number => 1.25 * nang
export const theoCO2 = (co2: number): number => 100 * Math.tanh(co2 / 0.04)

/** Cường độ quang hợp (0–100): bị giữ lại bởi thứ đang thiếu nhất, chỗ chuyển tiếp uốn cong nhẹ (hypebol không vuông góc). */
export function quangHop(nang: number, co2: number, T: number): number {
  const a = theoNang(nang)
  const b = theoCO2(co2)
  const CONG = 0.98
  const tong = a + b
  return ((tong - Math.sqrt(Math.max(0, tong * tong - 4 * CONG * a * b))) / (2 * CONG)) * heSoNhiet(T) * heSoDoc(co2)
}
/** O₂ cây thật sự nhả ra: quang hợp trừ hô hấp. Âm là cây đang lấy O₂ vào. */
export const o2Nha = (nang: number, co2: number, T: number): number => quangHop(nang, co2, T) - HO_HAP

/** Điểm bù ánh sáng: O₂ làm ra vừa bằng O₂ dùng cho hô hấp. null nếu nắng mấy cũng không đủ. */
export function diemBu(co2: number, T: number): number | null {
  if (o2Nha(100, co2, T) < 0) return null
  let a = 0
  let b = 100
  for (let i = 0; i < 40; i++) {
    const m = (a + b) / 2
    if (o2Nha(m, co2, T) < 0) a = m
    else b = m
  }
  return b
}
/** Điểm bão hòa ánh sáng: từ đây tăng nắng tới mức tối đa cũng không nhanh thêm quá 3%. */
export function diemBaoHoa(co2: number, T: number): number {
  const dinh = quangHop(100, co2, T)
  for (let n = 0; n < 100; n += 0.5) if (quangHop(n, co2, T) >= 0.97 * dinh) return n
  return 100
}

export type LoaiHat = 'o2' | 'co2' | 'nuoc' | 'duong'
/** Một hạt đang bay. `ra`: đi từ lá ra ngoài (O₂ ban ngày, CO₂ ban đêm) hay đi vào lá. */
export interface Hat {
  loai: LoaiHat
  ra: boolean
  la: number
  /** 0: vừa xuất phát, 1: tới nơi. */
  tien: number
}

export interface CayState {
  t: number
  quangHop: number
  o2Nha: number
  hat: Hat[]
  /** Số phân tử đường glucose đã làm ra (6 O₂ ứng với 1 glucose). */
  duong: number
  /** Phần lẻ chờ đủ một hạt. */
  choO2: number
  choNuoc: number
  choDuong: number
  soHat: number
}

/** Bước đầu đang giới thiệu tới thứ mấy (0–4). Các bước sau luôn có đủ. */
export const chang = (s: CayState, p: Params): number => (p.buoc !== BUOC.cayAnGi ? 4 : MOC.filter((m) => s.t >= m).length - 1)

export function capNhatCay(s: CayState, p: Params): void {
  s.quangHop = quangHop(p.nang, p.co2, p.nhietDo)
  s.o2Nha = s.quangHop - HO_HAP
}

export function initCay(p: Params): CayState {
  const s: CayState = { t: 0, quangHop: 0, o2Nha: 0, hat: [], duong: 0, choO2: 0, choNuoc: 0, choDuong: 0, soHat: 0 }
  capNhatCay(s, p)
  return s
}

export function stepCay(s: CayState, dt: number, p: Params): void {
  s.t += dt
  capNhatCay(s, p)
  for (const h of s.hat) h.tien += dt / THOI_GIAN_BAY
  if (s.hat.length > 0 && s.hat[0].tien >= 1) s.hat = s.hat.filter((h) => h.tien < 1)
  const c = chang(s, p)
  const them = (loai: LoaiHat, ra: boolean) => s.hat.push({ loai, ra, la: (s.soHat++ * 2) % SO_LA, tien: 0 })
  // O₂ và CO₂ trao đổi với bên ngoài theo tỉ lệ 1 : 1, đúng phương trình.
  s.choO2 += (Math.abs(s.o2Nha) / 100) * NHIP_O2 * dt
  if (s.choO2 >= 1) {
    s.choO2 -= 1
    const ngay = s.o2Nha > 0
    if (c >= 2) them('co2', !ngay)
    if (c >= 3) them('o2', ngay)
  }
  const nhip = (s.quangHop / 100) * NHIP_O2 * dt
  s.choNuoc += nhip * 0.6
  if (s.choNuoc >= 1) {
    s.choNuoc -= 1
    if (c >= 1) them('nuoc', false)
  }
  if (c >= 3) s.choDuong += nhip / 6
  if (s.choDuong >= 1) {
    s.choDuong -= 1
    s.duong++
    them('duong', true)
  }
}

export type TrangThai = 'dem' | 'toi' | 'diem-bu' | 'tang' | 'bao-hoa'
/** Cây đang ở đâu trên đường cong ánh sáng. */
export function trangThaiNang(s: CayState, p: Params): TrangThai {
  if (p.nang < 1) return 'dem'
  if (Math.abs(s.o2Nha) <= 1.5) return 'diem-bu'
  if (s.o2Nha < 0) return 'toi'
  return p.nang < diemBaoHoa(p.co2, p.nhietDo) ? 'tang' : 'bao-hoa'
}

const GIOI_THIEU: readonly LoiKe[] = [
  { nhan: 'Ánh sáng', chu: 'Lá xanh nhờ chất diệp lục. Diệp lục hứng lấy ánh sáng mặt trời.' },
  { nhan: 'Nước', chu: 'Rễ hút nước từ đất, thân đưa nước lên tận lá.' },
  { nhan: 'Khí CO₂', chu: 'Lá lấy khí CO₂ từ không khí qua những lỗ rất nhỏ gọi là khí khổng.' },
  { nhan: 'Sản phẩm', chu: 'Lá làm ra đường glucose để nuôi cây và nhả khí O₂ ra ngoài.' },
  { nhan: 'Quang hợp', chu: 'Ánh sáng, nước, CO₂ đi vào; đường và O₂ đi ra. Đó là quang hợp.' },
]
const LOI_NANG: Record<TrangThai, LoiKe> = {
  dem: { nhan: 'Ban đêm', chu: 'Không có nắng, cây chỉ hô hấp: lấy O₂ vào và nhả CO₂ ra.' },
  toi: { nhan: 'Quá tối', chu: 'Nắng quá yếu: O₂ làm ra không đủ cho chính cây hô hấp.' },
  'diem-bu': { nhan: 'Điểm bù', chu: 'O₂ làm ra vừa bằng O₂ cây dùng để hô hấp. Đây là điểm bù ánh sáng.' },
  tang: { nhan: 'Tăng dần', chu: 'Nắng mạnh hơn thì quang hợp nhanh hơn, bọt O₂ nhiều hơn.' },
  'bao-hoa': { nhan: 'Bão hòa', chu: 'Thêm nắng cũng không nhanh hơn nữa. Đây là điểm bão hòa ánh sáng.' },
}

function loiNhiet(T: number): LoiKe | null {
  if (T <= NHIET.batDau + 1) return { nhan: 'Quá lạnh', chu: 'Lạnh tới khoảng 5 °C thì cây nhiệt đới gần như ngừng quang hợp.' }
  if (T < NHIET.tuThap) return { nhan: 'Hơi lạnh', chu: 'Ấm lên thì enzyme trong lá làm việc nhanh hơn, quang hợp mạnh dần.' }
  if (T <= NHIET.tuCao) return null
  if (T < 42) return { nhan: 'Hơi nóng', chu: 'Nóng quá mức tốt nhất thì enzyme kém dần, quang hợp giảm.' }
  return { nhan: 'Quá nóng', chu: 'Nóng thế này thì quang hợp gần như ngừng.' }
}

export function loiKe(s: CayState, p: Params): LoiKe {
  if (p.buoc === BUOC.cayAnGi) return GIOI_THIEU[chang(s, p)]
  if (p.buoc === BUOC.nang) return LOI_NANG[trangThaiNang(s, p)]
  if (p.buoc === BUOC.nhietDo) {
    const nhiet = loiNhiet(p.nhietDo)
    if (nhiet) return nhiet
    if (p.nang < 1) return LOI_NANG.dem
  }
  if (p.co2 > CO2_DOC) return { nhan: 'Ngộ độc', chu: 'CO₂ quá nhiều làm cây ngộ độc. Khoảng 0,2% thì cây có thể chết.' }
  if (p.buoc === BUOC.nhietDo) {
    if (theoNang(p.nang) < theoCO2(p.co2)) return { nhan: 'Thiếu nắng', chu: '25–30 °C là vừa nhất. Giờ nắng là thứ đang thiếu: thêm nắng thì nhanh hơn.' }
    if (p.co2 < CO2_BAO_HOA) return { nhan: 'Thiếu CO₂', chu: '25–30 °C là vừa nhất. Giờ CO₂ là thứ đang thiếu: thêm CO₂ thì nhanh hơn.' }
    return { nhan: 'Tốt nhất', chu: 'Đủ nắng, đủ CO₂, nhiệt độ vừa: cây quang hợp mạnh nhất.' }
  }
  if (s.o2Nha <= 0) return { nhan: 'Thiếu CO₂', chu: 'CO₂ quá ít: nắng to mấy cây cũng không quang hợp nổi.' }
  if (p.co2 < CO2_BAO_HOA) return { nhan: 'Tăng dần', chu: 'Thêm CO₂ thì cây quang hợp nhanh hơn. Không khí hiện có khoảng 0,04%.' }
  return { nhan: 'Bão hòa', chu: 'Thêm CO₂ cũng không nhanh hơn nữa. Đây là điểm bão hòa CO₂.' }
}

/** Tâm trạng của chậu cây theo mức quang hợp. */
export type TamTrang = 'ngu' | 'buon' | 'vui' | 'cuoi'
export function tamTrang(s: CayState, p: Params): TamTrang {
  if (p.nang < 1) return 'ngu'
  if (s.o2Nha <= 0 || heSoDoc(p.co2) < 0.9 || p.nhietDo >= 38) return 'buon'
  return s.quangHop > 60 ? 'cuoi' : 'vui'
}
/** Lá khỏe tới đâu, 0–1: ngộ độc CO₂ hoặc quá nóng thì lá vàng đi. */
export const doKhoe = (p: Params): number => Math.min(heSoDoc(p.co2), 1 - 0.7 * kep((p.nhietDo - 36) / 12))

export const NHAN = {
  anhSang: 'Ánh sáng', nuoc: 'Nước', co2: 'CO₂', o2: 'O₂', duong: 'Đường',
  phaSang: 'Pha sáng', phaToi: 'Pha tối', nangLuong: 'ATP, NADPH', traLai: 'ADP, NADP⁺', lucLap: 'Lục lạp',
  keoMatTroi: '↑↓ Kéo mặt trời',
}
export const nhanCuongDo = (s: CayState): string => `Quang hợp ${formatNumber(s.quangHop, 0)}%`

export interface DoThi {
  truc: string
  max: number
  /** Khoảng cách giữa hai số trên trục hoành. */
  vach: number
  hienTai: number
  f: (x: number) => number
  /** Các mốc đáng nhớ trên trục hoành; `den` có thì là một khoảng. */
  moc: { x: number; den?: number; ten: string }[]
}
/** Đồ thị của từng bước: O₂ cây nhả ra thay đổi thế nào khi chỉ đổi một thứ. */
export function doThi(p: Params): DoThi {
  const { nang, co2, nhietDo: T } = p
  if (p.buoc === BUOC.co2) return { truc: 'Nồng độ CO₂ (%)', max: 0.2, vach: 0.05, hienTai: co2, f: (x) => o2Nha(nang, x, T), moc: [{ x: CO2_BAO_HOA, ten: 'Bão hòa' }] }
  if (p.buoc === BUOC.nhietDo) return { truc: 'Nhiệt độ (°C)', max: 50, vach: 10, hienTai: T, f: (x) => o2Nha(nang, co2, x), moc: [{ x: NHIET.tuThap, den: NHIET.tuCao, ten: 'Vừa nhất' }] }
  const bu = diemBu(co2, T)
  return {
    truc: 'Độ nắng (%)', max: 100, vach: 20, hienTai: nang, f: (x) => o2Nha(x, co2, T),
    moc: [...(bu === null ? [] : [{ x: bu, ten: 'I₀ điểm bù' }]), { x: diemBaoHoa(co2, T), ten: 'Iₘ bão hòa' }],
  }
}
export const NHAN_DO_THI = { tren: 'Cây nhả O₂', duoi: 'Cây lấy O₂' }
