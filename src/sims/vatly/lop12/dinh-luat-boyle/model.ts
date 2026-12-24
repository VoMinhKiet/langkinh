// Model: định luật Boyle cho một lượng khí bị nhốt trong ống tiêm bịt đầu. Thuần TS, không React/DOM.
// Nguồn: Vật lí 12, Kết nối tri thức, Bài 9 "Định luật Boyle", trang 37–40 (TODO-KIEMTRA: MKiet đối chiếu sách giấy):
//   Quá trình đẳng nhiệt: biến đổi trạng thái của một khối lượng khí xác định khi nhiệt độ không đổi.
//   Định luật Boyle: nhiệt độ của một khối lượng khí xác định không đổi thì áp suất tỉ lệ nghịch với thể tích, pV = hằng số, p₁V₁ = p₂V₂.
//   Đường đẳng nhiệt trong hệ tọa độ p–V là một nhánh hypebol; nhiệt độ thấp hơn thì đường nằm dưới.
// Bước cuối đổi nhiệt độ theo phương trình trạng thái khí lí tưởng (Bài 11): p tỉ lệ với T (kelvin) khi V không đổi.
// ĐƠN GIẢN HÓA (ghi cả trong content.md):
// - Khí lí tưởng: hạt không đụng nhau, chỉ đập vào thành ống. Vẽ 12 hạt; thật ra trong 40 cm³ khí có cỡ 10²¹ phân tử.
// - Hạt vẽ bay rất chậm để mắt theo kịp. Số cú đập trong bài là của 12 hạt đó, dùng để so sánh chứ không phải số đo thật.
// - Nén tức thì mà nhiệt độ vẫn giữ nguyên. Thật ra phải nén chậm thì khí mới không nóng lên.
import { formatNumber } from '../../../../engine/models/ticks.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { nenKhi: 0, hatKhi: 1, ghiSo: 2, nhietDo: 3 }
/** Trạng thái đầu: 40 cm³ khí ở 1 bar, 27 °C (300 K). 1 bar = 10⁵ Pa, xấp xỉ áp suất không khí quanh ta. */
export const DAU = { V: 40, p: 1, nhietDo: 27 }
export const V_MIN = 10
export const V_MAX = 60
export const P_MAX_DONG_HO = 5
export const SO_COT = 5

const kelvin = (t: number) => t + 273
/** Áp suất (bar) của lượng khí trong ống khi có thể tích V (cm³) và nhiệt độ t (°C). */
export const apSuat = (V: number, t: number): number => ((DAU.p * DAU.V) / V) * (kelvin(t) / kelvin(DAU.nhietDo))

/** Vị trí ban đầu của 12 hạt (pha dọc ống, pha ngang ống), xếp rải đều để lúc đầu không chụm vào nhau. */
const PHA_DAU: readonly [number, number][] = [
  [0.52, 0.5], [0.1, 0.15], [1.88, 1.2], [0.3, 0.62], [1.72, 1.86], [0.42, 0.12], [1.45, 0.9], [0.7, 0.2], [1.34, 1.45], [0.8, 0.72], [1.1, 1.75], [0.95, 0.4],
]
/** Tốc độ theo phương dọc ống của 12 hạt (cm³ thể tích quét được mỗi giây, tức là quãng đường dọc ống) và theo phương ngang ống (phần bề rộng ống mỗi giây). */
const TOC_DOC = [5, 12, 8, 14, 7, 11, 9, 13, 6, 10, 8, 9]
const TOC_NGANG = [0.21, 0.13, 0.26, 0.17, 0.11, 0.24, 0.15, 0.22, 0.27, 0.12, 0.19, 0.16]
export const SO_HAT = TOC_DOC.length
/** Đun nóng thì hạt bay nhanh hơn, tốc độ tỉ lệ với căn bậc hai của nhiệt độ kelvin. */
const heSoToc = (t: number) => Math.sqrt(kelvin(t) / kelvin(DAU.nhietDo))

/** Số lần 12 hạt đập vào pit-tông trong 10 giây (trung bình): mỗi hạt phải đi hết ống rồi quay về mới đập lần nữa. */
export const soCuDap = (V: number, t: number): number => (10 * heSoToc(t) * TOC_DOC.reduce((a, b) => a + b, 0)) / (2 * V)

/** Một hạt: `doc`, `ngang` là pha của chuyển động đi rồi dội về, chạy từ 0 tới 2. Vị trí lấy bằng `viTri`. */
export interface Hat {
  doc: number
  ngang: number
}
/** Vị trí 0–1 giữa hai thành: pha 0 → 1 là đi, 1 → 2 là quay về. */
export const viTri = (pha: number): number => (pha < 1 ? pha : 2 - pha)

/** Dấu một cú đập vừa xảy ra vào pit-tông: chỗ đập (0–1 theo bề rộng ống) và đã qua bao lâu (s). */
export interface CuDap {
  cho: number
  tuoi: number
}
/** Khí trong một ống: ống đang kéo, hoặc ống mẫu luôn để ở trạng thái đầu. */
export interface OngKhi {
  V: number
  p: number
  hat: Hat[]
  dap: CuDap[]
  tongDap: number
}
export interface SoDo {
  V: number
  p: number
}
export interface BoyleState {
  t: number
  ong: OngKhi
  mau: OngKhi
  nhietDo: number
  /** Pit-tông đã đứng yên bao lâu (s). */
  yen: number
  bang: SoDo[]
}

export const DAP_TAT = 0.6
/** Giữ yên bấy nhiêu giây thì số đo được ghi vào bảng. */
export const GIU_YEN = 1

const taoOng = (V: number, p: number): OngKhi => ({
  V,
  p,
  hat: PHA_DAU.map(([doc, ngang]) => ({ doc, ngang })),
  dap: [],
  tongDap: 0,
})

export function initBoyle(p: Params): BoyleState {
  return { t: 0, ong: taoOng(p.V, apSuat(p.V, p.nhietDo)), mau: taoOng(DAU.V, DAU.p), nhietDo: p.nhietDo, yen: 0, bang: [] }
}

export function capNhatBoyle(s: BoyleState, p: Params): void {
  if (p.V !== s.ong.V) s.yen = 0
  s.ong.V = p.V
  s.ong.p = apSuat(p.V, p.nhietDo)
  s.nhietDo = p.nhietDo
}

function chayOng(o: OngKhi, dt: number, nhanh: number): void {
  for (const d of o.dap) d.tuoi += dt
  if (o.dap.length > 0 && o.dap[0].tuoi >= DAP_TAT) o.dap = o.dap.filter((d) => d.tuoi < DAP_TAT)
  for (let i = 0; i < o.hat.length; i++) {
    const h = o.hat[i]
    const truoc = h.doc
    h.doc = (h.doc + (TOC_DOC[i] * nhanh * dt) / o.V) % 2
    h.ngang = (h.ngang + TOC_NGANG[i] * nhanh * dt) % 2
    if (truoc < 1 && h.doc >= 1) {
      o.dap.push({ cho: viTri(h.ngang), tuoi: 0 })
      o.tongDap++
    }
  }
}

export function stepBoyle(s: BoyleState, dt: number, p: Params): void {
  capNhatBoyle(s, p)
  s.t += dt
  chayOng(s.ong, dt, heSoToc(p.nhietDo))
  chayOng(s.mau, dt, 1)
  s.yen += dt
  if (p.buoc === BUOC.ghiSo && s.yen >= GIU_YEN && !s.bang.some((d) => Math.abs(d.V - s.ong.V) < 0.5)) {
    s.bang = [...s.bang, { V: s.ong.V, p: s.ong.p }].slice(-SO_COT)
  }
}

export type TrangThai = 'dau' | 'nen' | 'gian'
export const trangThai = (V: number): TrangThai => (V < DAU.V - 1 ? 'nen' : V > DAU.V + 1 ? 'gian' : 'dau')

/** Câu lời kể phía trên hình. */
export function loiKe(s: BoyleState, p: Params): LoiKe {
  const tt = trangThai(s.ong.V)
  if (p.buoc === BUOC.nenKhi) {
    if (tt === 'nen') return { nhan: 'Nén lại', chu: 'Khí bị dồn vào chỗ chật nên đẩy lại mạnh hơn. Áp suất tăng.' }
    if (tt === 'gian') return { nhan: 'Giãn ra', chu: 'Khí có chỗ rộng hơn nên đẩy yếu đi. Áp suất giảm.' }
    return { nhan: 'Lúc đầu', chu: 'Khí trong ống có áp suất 1 bar, bằng không khí quanh ta.' }
  }
  if (p.buoc === BUOC.hatKhi) {
    if (tt === 'nen') return { nhan: 'Đập dày hơn', chu: 'Hạt vẫn bay nhanh như cũ, nhưng ống ngắn lại nên hạt đập vào pit-tông nhiều lần hơn.' }
    if (tt === 'gian') return { nhan: 'Đập thưa hơn', chu: 'Hạt vẫn bay nhanh như cũ, nhưng phải đi xa hơn mới tới pit-tông nên đập thưa.' }
    return { nhan: 'Cú đập', chu: 'Hạt khí bay tới đập vào pit-tông rồi dội lại. Mỗi cú đập là một cái đẩy nhỏ.' }
  }
  if (p.buoc === BUOC.ghiSo) {
    if (s.bang.length < 2) return { nhan: `Lần đo ${s.bang.length + 1}`, chu: 'Giữ yên pit-tông một giây, số đo sẽ tự ghi vào bảng.' }
    return { nhan: 'Boyle', chu: 'Lấy áp suất nhân với thể tích, lần nào cũng được 40. Đó là định luật Boyle.' }
  }
  if (p.nhietDo > DAU.nhietDo + 2) return { nhan: 'Nóng lên', chu: 'Hạt bay nhanh hơn nên đập mạnh hơn và dày hơn. Áp suất tăng, p × V không còn là 40.' }
  if (p.nhietDo < DAU.nhietDo - 2) return { nhan: 'Lạnh đi', chu: 'Hạt bay chậm lại nên đập nhẹ hơn và thưa hơn. Áp suất giảm, p × V không còn là 40.' }
  return { nhan: 'Đẳng nhiệt', chu: 'Nhiệt độ giữ nguyên thì p × V không đổi. Đây là quá trình đẳng nhiệt.' }
}

/** Chữ viết trên hình. */
export const NHAN = { keo: '← Kéo pit-tông →', donViV: 'cm³', dongHo: 'bar', trong10s: 'đập pit-tông trong 10 giây', bangV: 'V (cm³)', bangP: 'p (bar)', bangPV: 'p × V' }
const so = (v: number, le: number) => formatNumber(v, le)
/** Áp suất luôn viết đủ hai chữ số sau dấu phẩy cho các cột thẳng hàng. */
const chuSoP = (v: number) => formatNumber(v, 2, true)
const gonV = (V: number) => formatNumber(V, Number.isInteger(V) ? 0 : 1)
export const chuP = (o: OngKhi): string => `${chuSoP(o.p)} bar`
export const chuV = (o: OngKhi): string => `V = ${gonV(o.V)} cm³`
export const chuDap = (o: OngKhi, t: number): string => `${so(soCuDap(o.V, t), 0)} cú`
export const chuNhiet = (t: number): string => `${so(t, 0)} °C`
/** Ba dòng của bảng số đo, mỗi cột một lần đo. */
export const dongBang = (s: BoyleState): [string, string[]][] => [
  [NHAN.bangV, s.bang.map((d) => gonV(d.V))],
  [NHAN.bangP, s.bang.map((d) => chuSoP(d.p))],
  [NHAN.bangPV, s.bang.map((d) => so(d.p * d.V, 0))],
]

/** Đồ thị p–V. */
export const NHAN_DO_THI = { p: 'p (bar)', V: 'V (cm³)', dangNhiet: 'Đường đẳng nhiệt' }
export const dienTichO = (s: BoyleState): string => `p × V = ${so(s.ong.p * s.ong.V, 0)}`
/** Đang khác nhiệt độ ban đầu đủ nhiều để vẽ thêm đường mẫu 27 °C. */
export const khacNhiet = (t: number): boolean => Math.abs(t - DAU.nhietDo) > 2
/** Đun nóng bằng nến hay ướp đá, mạnh cỡ nào (0–1). */
export const nguonNhiet = (t: number): { kieu: 'nen' | 'da' | 'khong'; muc: number } => {
  if (!khacNhiet(t)) return { kieu: 'khong', muc: 0 }
  return t > DAU.nhietDo ? { kieu: 'nen', muc: (t - DAU.nhietDo) / (100 - DAU.nhietDo) } : { kieu: 'da', muc: (DAU.nhietDo - t) / DAU.nhietDo }
}
