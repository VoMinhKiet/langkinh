// Model: tốc độ phản ứng. Hai cốc viên sủi (nhiệt độ, diện tích bề mặt) và phản ứng đơn giản A + B → C theo thuyết va chạm,
// các hạt chuyển động trong hộp hai chiều. Thuần TS, không React/DOM.
// Nguồn: Hóa học 10, Kết nối tri thức, Bài 19 "Tốc độ phản ứng", trang 92–100 (TODO-KIEMTRA: MKiet đối chiếu sách giấy).
//   v = k·C_A·C_B                 (phản ứng đơn giản, số mũ bằng hệ số)
//   v₂/v₁ = γ^((T₂ − T₁)/10)      (γ: hệ số nhiệt độ Van't Hoff)
// ĐƠN GIẢN HÓA (ghi cả trong content.md):
// - Hộp hai chiều, hạt là hình tròn bằng nhau, chỉ xét va chạm A–B (A–A, B–B, C với các hạt khác đi xuyên qua nhau).
// - Không tính năng lượng từng va chạm. Mỗi va chạm A–B có một XÁC SUẤT hiệu quả, tăng γ = 2 lần khi tăng 10 °C và
//   tăng 3 lần khi có xúc tác. P25, γ và hệ số xúc tác là số chọn để dễ quan sát, KHÔNG phải số liệu của một phản ứng thật.
// - Số hạt trong hộp (thể tích không đổi) đóng vai trò nồng độ.
// - Viên sủi: tốc độ tan tỉ lệ với diện tích mặt ngoài còn lại và tăng γ = 2 lần khi tăng 10 °C, bọt khí không cản nước.
//   Viên và mảnh vỡ giữ nguyên hình dạng khi nhỏ dần nên kích thước giảm đều: khối lượng còn lại = (1 − t/τ)³.
//   Chia viên thành N mảnh cùng dạng thì diện tích mặt ngoài tăng N^(1/3) lần. Thời gian tan 24 s ở 25 °C là số tự chọn.
import { ngauNhien, ngauNhienChuan, type Rng } from '../../../../engine/models/rng.ts'
import { formatNumber } from '../../../../engine/models/ticks.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { nongLanh: 0, beNho: 1, vaCham: 2, nongDo: 3 }
/** Nhiệt độ của cốc và hộp đem ra so (°C). */
export const T_CHUAN = 25

/** Kích thước hộp và bán kính hạt (đơn vị tùy ý, không phải số đo thật). */
export const HOP = { rong: 200, cao: 80 }
export const BAN_KINH = 1.7
export const GAMMA = 2
export const HE_SO_XUC_TAC = 3
const P25 = 0.07
/** Độ lệch chuẩn mỗi thành phần vận tốc ở 25 °C (đơn vị/giây). */
const V25 = 20
const O = 2 * BAN_KINH // cạnh ô lưới: hai hạt chạm nhau luôn ở cùng ô hoặc ô kề
const COT = Math.ceil(HOP.rong / O)
const HANG = Math.ceil(HOP.cao / O)

export const LOAI = { A: 0, B: 1, C: 2, MAT: 3 } as const
/** Số "chớp" đánh dấu va chạm hiệu quả gần nhất được giữ lại để vẽ. */
const SO_CHOP = 12

export interface PhanUngState {
  t: number
  /** Kích thước hộp đang dùng, không lớn hơn HOP. */
  rong: number
  cao: number
  /** Số ô mảng đang dùng (hạt đã mất vẫn chiếm chỗ, loai = MAT). */
  n: number
  x: Float32Array
  y: Float32Array
  vx: Float32Array
  vy: Float32Array
  loai: Uint8Array
  nA: number
  nB: number
  nC: number
  vaCham: number
  hieuQua: number
  /** Vị trí và thời điểm các va chạm hiệu quả gần nhất (vòng tròn, ghi đè cái cũ). */
  chopX: Float32Array
  chopY: Float32Array
  chopT: Float32Array
  /** Lưới dò va chạm: hạt B đầu tiên của mỗi ô và hạt kế tiếp trong cùng ô (−1 là hết). */
  dau: Int32Array
  ke: Int32Array
  rng: Rng
}

/** Xác suất để một va chạm A–B là va chạm hiệu quả. */
export function xacSuatHieuQua(nhietDo: number, coXucTac: boolean): number {
  return Math.min(1, P25 * GAMMA ** ((nhietDo - 25) / 10) * (coXucTac ? HE_SO_XUC_TAC : 1))
}

/** Tốc độ chuyển động tỉ lệ với căn bậc hai của nhiệt độ tuyệt đối. */
export const doLechVanToc = (nhietDo: number): number => V25 * Math.sqrt((nhietDo + 273) / 298)

/** Tốc độ trung bình tính từ đầu: số hạt C tạo ra trong một giây. */
export const tocDoTrungBinh = (s: PhanUngState): number => (s.t > 0 ? s.nC / s.t : 0)

export function initPhanUng(p: Params, seed = 2026, rong = HOP.rong, cao = HOP.cao): PhanUngState {
  const n = p.nA + p.nB
  const s: PhanUngState = {
    t: 0,
    rong,
    cao,
    n,
    x: new Float32Array(n),
    y: new Float32Array(n),
    vx: new Float32Array(n),
    vy: new Float32Array(n),
    loai: new Uint8Array(n),
    nA: p.nA,
    nB: p.nB,
    nC: 0,
    vaCham: 0,
    hieuQua: 0,
    chopX: new Float32Array(SO_CHOP),
    chopY: new Float32Array(SO_CHOP),
    chopT: new Float32Array(SO_CHOP).fill(-1e3),
    dau: new Int32Array(COT * HANG),
    ke: new Int32Array(n),
    rng: { seed },
  }
  const sigma = doLechVanToc(p.nhietDo)
  for (let i = 0; i < n; i++) {
    s.loai[i] = i < p.nA ? LOAI.A : LOAI.B
    s.x[i] = BAN_KINH + ngauNhien(s.rng) * (rong - 2 * BAN_KINH)
    s.y[i] = BAN_KINH + ngauNhien(s.rng) * (cao - 2 * BAN_KINH)
    s.vx[i] = ngauNhienChuan(s.rng) * sigma
    s.vy[i] = ngauNhienChuan(s.rng) * sigma
  }
  return s
}

const oLuoi = (v: number, so: number) => Math.min(so - 1, Math.max(0, Math.floor(v / O)))

export function stepPhanUng(s: PhanUngState, dt: number, p: Params): void {
  s.t += dt
  const { x, y, vx, vy, loai, dau, ke } = s
  dau.fill(-1)
  for (let i = 0; i < s.n; i++) {
    if (loai[i] === LOAI.MAT) continue
    x[i] += vx[i] * dt
    y[i] += vy[i] * dt
    // Dội lại ở thành hộp.
    if (x[i] < BAN_KINH) { x[i] = BAN_KINH; vx[i] = Math.abs(vx[i]) }
    else if (x[i] > s.rong - BAN_KINH) { x[i] = s.rong - BAN_KINH; vx[i] = -Math.abs(vx[i]) }
    if (y[i] < BAN_KINH) { y[i] = BAN_KINH; vy[i] = Math.abs(vy[i]) }
    else if (y[i] > s.cao - BAN_KINH) { y[i] = s.cao - BAN_KINH; vy[i] = -Math.abs(vy[i]) }
    if (loai[i] === LOAI.B) {
      const o = oLuoi(y[i], HANG) * COT + oLuoi(x[i], COT)
      ke[i] = dau[o]
      dau[o] = i
    }
  }

  const xs = xacSuatHieuQua(p.nhietDo, p.xucTac === 1)
  for (let i = 0; i < s.n; i++) {
    if (loai[i] !== LOAI.A) continue
    const cot = oLuoi(x[i], COT)
    const hang = oLuoi(y[i], HANG)
    timB: for (let h = Math.max(0, hang - 1); h <= Math.min(HANG - 1, hang + 1); h++) {
      for (let k = Math.max(0, cot - 1); k <= Math.min(COT - 1, cot + 1); k++) {
        for (let j = dau[h * COT + k]; j >= 0; j = ke[j]) {
          if (loai[j] === LOAI.B && vaCham(s, i, j, xs)) break timB // A đã thành C, hết việc
        }
      }
    }
  }
}

/** Xử lý cặp A (i), B (j) nếu đang chạm và tiến lại gần nhau. Trả về true nếu phản ứng xảy ra. */
function vaCham(s: PhanUngState, i: number, j: number, xacSuat: number): boolean {
  const { x, y, vx, vy, loai } = s
  const dx = x[j] - x[i]
  const dy = y[j] - y[i]
  const d2 = dx * dx + dy * dy
  if (d2 >= O * O || d2 === 0) return false
  const gan = (vx[j] - vx[i]) * dx + (vy[j] - vy[i]) * dy
  if (gan >= 0) return false // đang rời xa nhau: đã tính va chạm này rồi
  s.vaCham++
  if (ngauNhien(s.rng) < xacSuat) {
    // A + B → C: C nằm ở giữa, vận tốc theo bảo toàn động lượng (A và B coi như cùng khối lượng).
    x[i] = (x[i] + x[j]) / 2
    y[i] = (y[i] + y[j]) / 2
    vx[i] = (vx[i] + vx[j]) / 2
    vy[i] = (vy[i] + vy[j]) / 2
    loai[i] = LOAI.C
    loai[j] = LOAI.MAT
    s.nA--
    s.nB--
    s.nC++
    const k = s.hieuQua++ % s.chopT.length
    s.chopX[k] = x[i]
    s.chopY[k] = y[i]
    s.chopT[k] = s.t
    return true
  }
  // Va chạm không hiệu quả: hai hạt bật ra (đàn hồi, cùng khối lượng nên đổi thành phần vận tốc dọc đường nối tâm).
  const q = gan / d2
  vx[i] += q * dx
  vy[i] += q * dy
  vx[j] -= q * dx
  vy[j] -= q * dy
  return false
}

// ---------- Hai cốc viên sủi ----------

/** Viên sủi rơi tới đáy cốc lúc này (s) rồi mới bắt đầu tan. */
export const CHAM_NUOC = 1.2
/** Nguyên viên ở 25 °C tan hết trong bấy nhiêu giây. */
export const TAN_HET_CHUAN = 24
/** Số mảnh ứng với từng lựa chọn của tham số `nghien`. */
export const SO_MANH = [1, 8, 64] as const
/** Diện tích mặt ngoài so với nguyên viên. */
export const lanDienTich = (nghien: number): number => Math.cbrt(SO_MANH[nghien])
/** Tốc độ tan lúc đầu so với nguyên viên ở 25 °C. */
export const lanNhanhHon = (nhietDo: number, nghien: number): number => GAMMA ** ((nhietDo - T_CHUAN) / 10) * lanDienTich(nghien)
export const thoiGianTan = (nhietDo: number, nghien: number): number => TAN_HET_CHUAN / lanNhanhHon(nhietDo, nghien)

export interface CocState {
  nhietDo: number
  nghien: number
  /** Thời gian tan hết (s), tính từ lúc chạm đáy cốc. */
  tanHet: number
  /** Kích thước còn lại so với lúc đầu: 1 → 0. */
  co: number
  /** Phần khối lượng đã tan: 0 → 1. */
  daTan: number
  /** Độ sủi bọt: tốc độ tan hiện tại so với lúc đầu của nguyên viên ở 25 °C. */
  sui: number
}

export function cocTai(t: number, nhietDo: number, nghien: number): CocState {
  const tanHet = thoiGianTan(nhietDo, nghien)
  const co = Math.min(1, Math.max(0, 1 - (t - CHAM_NUOC) / tanHet))
  return { nhietDo, nghien, tanHet, co, daTan: 1 - co ** 3, sui: t < CHAM_NUOC ? 0 : co * co * lanNhanhHon(nhietDo, nghien) }
}

/** Số ô vuông của viên sủi vẽ dạng ô (6 × 6) có cạnh chạm nước. Bước Bẻ nhỏ dùng để đếm mặt ngoài. */
export const O_VIEN = 6
export const SO_MANH_MOI_CANH = [1, 2, 6] as const
export const laMatNgoai = (cot: number, hang: number, nghien: number): boolean => {
  const k = O_VIEN / SO_MANH_MOI_CANH[nghien]
  return [cot % k, hang % k].some((v) => v === 0 || v === k - 1)
}
export function demMatNgoai(nghien: number): number {
  let dem = 0
  for (let i = 0; i < O_VIEN; i++) for (let j = 0; j < O_VIEN; j++) if (laMatNgoai(i, j, nghien)) dem++
  return dem
}

// ---------- Trạng thái của cả bài ----------

export interface TocDoState {
  t: number
  /** Cốc để so (25 °C, nguyên viên) và cốc đang chỉnh. */
  cocSo: CocState
  coc: CocState
  /** Hộp hạt của bạn và hộp để so (25 °C, không xúc tác, số hạt mặc định của bước). */
  hop: PhanUngState
  hopSo: PhanUngState
}

/** Số hạt mỗi loại trong hộp để so và cỡ hộp, theo bước. Các bước đều cùng mật độ hạt nên so được với nhau. */
const HOP_BUOC = [
  { n: 8, rong: 100, cao: 21 },
  { n: 8, rong: 100, cao: 21 },
  { n: 15, rong: 100, cao: 40 },
  { n: 60, rong: HOP.rong, cao: HOP.cao },
]

export function initTocDo(p: Params): TocDoState {
  const { n, rong, cao } = HOP_BUOC[p.buoc]
  const so = { ...p, nA: n, nB: n, nhietDo: T_CHUAN, xucTac: 0 }
  const cua = p.buoc < BUOC.vaCham ? { ...so, nhietDo: p.nhietDo } : p
  return {
    t: 0,
    cocSo: cocTai(0, T_CHUAN, 0),
    coc: cocTai(0, p.nhietDo, p.nghien),
    hop: initPhanUng(cua, 2026, rong, cao),
    hopSo: initPhanUng(so, 2026, rong, cao),
  }
}

export function stepTocDo(s: TocDoState, dt: number, p: Params): void {
  s.t += dt
  if (p.buoc <= BUOC.beNho) {
    s.cocSo = cocTai(s.t, T_CHUAN, 0)
    s.coc = cocTai(s.t, p.nhietDo, p.nghien)
    if (p.buoc === BUOC.beNho) return
  }
  stepPhanUng(s.hop, dt, { nhietDo: p.nhietDo, xucTac: p.buoc < BUOC.vaCham ? 0 : p.xucTac })
  stepPhanUng(s.hopSo, dt, { nhietDo: T_CHUAN, xucTac: 0 })
}

/** Hai cốc tan hết, hoặc hộp của bạn không còn cặp A–B nào, thì dừng lại sau một chút. */
export function daXong(s: TocDoState, p: Params): boolean {
  if (p.buoc <= BUOC.beNho) return s.t > CHAM_NUOC + Math.max(s.coc.tanHet, s.cocSo.tanHet) + 1.5
  return Math.min(s.hop.nA, s.hop.nB) === 0 && Math.min(s.hopSo.nA, s.hopSo.nB) === 0
}

const giay = (v: number) => `${formatNumber(v, 1)} s`
const phanTram = (v: number) => `${formatNumber(v * 100, 0)}%`

/** Câu lời kể phía trên hình. */
export function loiKe(s: TocDoState, p: Params): LoiKe {
  if (p.buoc <= BUOC.beNho) return keHaiCoc(s, p)
  const { hop, hopSo } = s
  if (s.t < 1.5 && p.buoc === BUOC.vaCham) return { nhan: 'Nhìn thật gần', chu: 'Hạt A tròn, hạt B vuông. Chúng chạy lung tung và đụng nhau. Đụng đủ mạnh thì dính thành C.' }
  if (Math.min(hop.nA, hop.nB) === 0) return { nhan: 'Hết hạt', chu: `Một loại hạt đã dùng hết nên phản ứng dừng lại, được ${hop.nC} hạt C.` }
  if (p.buoc === BUOC.vaCham) return { nhan: 'Va chạm', chu: `A và B đụng nhau ${hop.vaCham} lần, chỉ ${hop.hieuQua} lần đủ mạnh để tạo ra C. Đó là va chạm hiệu quả.` }
  return { nhan: `${hop.nC} hạt C`, chu: `${viSao(p)} Hộp để so (60 A, 60 B, 25 °C) được ${hopSo.nC} hạt C.` }
}

function viSao(p: Params): string {
  if (p.nA * p.nB > 3600) return 'Hạt đông hơn nên va chạm nhiều hơn.'
  if (p.nA * p.nB < 3600) return 'Hạt thưa hơn nên ít va chạm hơn.'
  if (p.nhietDo > T_CHUAN) return 'Nóng hơn nên hạt đụng nhau mạnh hơn.'
  if (p.nhietDo < T_CHUAN) return 'Lạnh hơn nên hạt đụng nhau nhẹ hơn.'
  return p.xucTac === 1 ? 'Có xúc tác nên va chạm dễ thành công.' : 'Hai hộp đang giống nhau.'
}

function keHaiCoc(s: TocDoState, p: Params): LoiKe {
  const nong = p.buoc === BUOC.nongLanh
  const giong = nong ? p.nhietDo === T_CHUAN : p.nghien === 0
  if (giong) return { nhan: 'Như nhau', chu: nong ? 'Hai cốc cùng 25 °C nên tan như nhau. Kéo nhiệt kế bên phải để đổi nhiệt độ.' : 'Hai viên đều để nguyên nên tan như nhau. Bấm vào cốc bên phải để bẻ nhỏ.' }
  if (s.t < CHAM_NUOC) return { nhan: 'Thả vào', chu: nong ? 'Hai viên sủi giống hệt nhau, chỉ khác nhiệt độ của nước.' : 'Hai cốc cùng 25 °C, cùng một lượng chất. Chỉ khác viên bên phải đã bẻ nhỏ.' }
  const { coc, cocSo } = s
  const lan = lanNhanhHon(p.nhietDo, p.nghien)
  if (coc.co === 0 && cocSo.co === 0) {
    const chenh = `nhanh ${lan > 1 ? 'gấp' : 'bằng'} ${formatNumber(lan, 2)} lần`
    return { nhan: 'So kết quả', chu: `Cốc bên phải tan hết trong ${giay(coc.tanHet)}, cốc bên trái ${giay(cocSo.tanHet)}: ${chenh}.` }
  }
  if (coc.co === 0) return { nhan: 'Tan hết rồi', chu: `Cốc bên phải tan hết chỉ trong ${giay(coc.tanHet)}. Cốc bên trái mới tan ${phanTram(cocSo.daTan)}.` }
  if (cocSo.co === 0) return { nhan: 'Còn chờ', chu: `Cốc bên trái đã tan hết sau ${giay(cocSo.tanHet)}. Cốc lạnh bên phải mới tan ${phanTram(coc.daTan)}.` }
  if (!nong) return { nhan: 'Rộng hơn', chu: `Bẻ nhỏ thì phần chạm nước rộng gấp ${formatNumber(lanDienTich(p.nghien), 0)} lần, nên bọt sủi mạnh hơn.` }
  return p.nhietDo > T_CHUAN
    ? { nhan: 'Nóng thì nhanh', chu: 'Nước nóng làm các hạt chạy nhanh, đụng nhau nhiều và mạnh hơn, nên bọt sủi ào ào.' }
    : { nhan: 'Lạnh thì chậm', chu: 'Nước lạnh làm các hạt chạy chậm, đụng nhau ít và nhẹ hơn, nên bọt sủi lăn tăn.' }
}

/** Chữ trên hình. */
export const nhanCoc = (c: CocState, buoc: number): string => (buoc === BUOC.nongLanh ? `Nước ${formatNumber(c.nhietDo, 1)} °C` : ['Nguyên viên', 'Bẻ 8 miếng', 'Nghiền 64 mẩu'][c.nghien])
export const trangThaiCoc = (c: CocState): string => (c.co === 0 ? `tan hết: ${giay(c.tanHet)}` : `đã tan ${phanTram(c.daTan)}`)
export const chuHopNho = (h: PhanUngState, nhietDo: number): string => `${formatNumber(nhietDo, 1)} °C: ${h.hieuQua} va chạm hiệu quả`
export const chuMatNgoai = (nghien: number): string => `Chạm nước: ${demMatNgoai(nghien)}/${O_VIEN * O_VIEN} ô`
export const chuPhuongTrinh = (coXucTac: boolean): string => `A + B → C${coXucTac ? ', có xúc tác' : ''}`
export const chuDongHo = (s: TocDoState): string => giay(Math.max(0, Math.min(s.t - CHAM_NUOC, Math.max(s.coc.tanHet, s.cocSo.tanHet))))
