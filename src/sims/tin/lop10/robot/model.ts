// Model: robot hai bánh, cảm biến khoảng cách và hai mắt dò vạch. Thuần TS, không React/DOM.
// Nguồn: Chuyên đề học tập Tin học 10 (Khoa học máy tính), Kết nối tri thức: Bài 1 "Cấu tạo chung của robot giáo dục", Bài 3 "Cảm biến và phụ kiện dùng trong robot", Bài 9 "Điều khiển robot chuyển động", Bài 10 "Điều khiển robot nhận biết vật cản", Bài 11 "Dẫn đường tự động cho robot". (TODO-KIEMTRA: tên bài lấy từ trang giáo án trên mạng, MKiet đối chiếu sách giấy.)
// Robot hai bánh: tốc độ xe = (vT + vP)/2, tốc độ quay = (vT − vP)/khoảng cách hai bánh. Bánh trái nhanh hơn thì xe rẽ phải.
// ĐƠN GIẢN HÓA (ghi trong content.md): bánh không trượt, đổi tốc độ tức thì, cảm biến không bị nhiễu; mọi độ dài tính bằng cm trên sa bàn tưởng tượng.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { banh: 0, vatCan: 1, vach: 2 }
export type D2 = readonly [number, number]
export interface HopCan {
  x: number
  y: number
  w: number
  h: number
}
export interface SaBan {
  /** Các nét vạch đen, mỗi nét là một dãy điểm. */
  vach: readonly (readonly D2[])[]
  hop: readonly HopCan[]
}
export const BAN = { w: 120, h: 72 }
/** Chỗ đặt sa bàn trong khung hình. */
export interface KhungBan {
  x: number
  y: number
  /** Số điểm ảnh cho 1 cm. */
  k: number
}
export function khungBan(w: number, h: number, tren = 10): KhungBan {
  const k = Math.min((w * 0.96) / BAN.w, (h - tren - 18) / BAN.h)
  return { x: (w - BAN.w * k) / 2, y: tren + (h - tren - 12 - BAN.h * k) / 2, k }
}
export const XE = { r: 6.5, banh: 11, mat: 7.5, lech: 2.7, rongVach: 1.7 }
export const CAM_BIEN_XA = 80
export type Viec = 'thang' | 'trai' | 'phai' | 'dung'
export interface Xe {
  x: number
  y: number
  /** Hướng xe, radian: 0 là sang phải, tăng theo chiều kim đồng hồ. */
  goc: number
  vT: number
  vP: number
  kc: number
  mat: [boolean, boolean]
  viec: Viec
  /** Thời gian tới lần đọc cảm biến kế tiếp. */
  cho: number
}
export interface TrangThai {
  xe: Xe
  vet: [number, number][]
  t: number
  /** Đã rời vạch hẳn. */
  lac: boolean
  cham: boolean
  /** Đã xoay liên tục được bao nhiêu radian mà chưa đi thẳng lần nào. */
  quay: number
  san: SaBan
}

/** Đường cong trơn khép kín đi qua các điểm (Catmull–Rom). */
export function duongKin(p: readonly D2[], chia = 10): D2[] {
  const n = p.length
  const kq = p.flatMap((_, i) => {
    const [a, b, c, d] = [p[(i + n - 1) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]]
    return Array.from({ length: chia }, (_, k): D2 => {
      const t = k / chia
      const f = (u: 0 | 1) => 0.5 * (2 * b[u] + (c[u] - a[u]) * t + (2 * a[u] - 5 * b[u] + 4 * c[u] - d[u]) * t * t + (3 * b[u] - a[u] - 3 * c[u] + d[u]) * t * t * t)
      return [f(0), f(1)]
    })
  })
  return [...kq, kq[0]]
}
const DUONG_DUA = duongKin([[24, 56], [14, 34], [28, 14], [50, 20], [66, 32], [84, 14], [106, 20], [106, 46], [90, 58], [70, 50], [48, 58]])
export const SA_BAN: readonly SaBan[] = [
  { vach: [], hop: [] },
  { vach: [], hop: [{ x: 38, y: 12, w: 12, h: 18 }, { x: 70, y: 36, w: 20, h: 12 }, { x: 22, y: 50, w: 14, h: 10 }, { x: 92, y: 8, w: 10, h: 14 }] },
  { vach: [DUONG_DUA], hop: [] },
]
export const xeMoi = (x: number, y: number, goc: number): Xe => ({ x, y, goc, vT: 0, vP: 0, kc: CAM_BIEN_XA, mat: [false, false], viec: 'dung', cho: 0 })

const cachDoan = (x: number, y: number, a: D2, b: D2): number => {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]]
  const d2 = dx * dx + dy * dy
  const t = d2 === 0 ? 0 : Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / d2))
  return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy)
}
/** Khoảng cách từ một điểm tới vạch gần nhất, Infinity khi sa bàn không có vạch. */
export function cachVach(san: SaBan, x: number, y: number): number {
  let gan = Infinity
  for (const v of san.vach) for (let i = 0; i + 1 < v.length; i++) gan = Math.min(gan, cachDoan(x, y, v[i], v[i + 1]))
  return gan
}
/** Chỗ của hai mắt dò vạch: trước mũi xe, lệch sang hai bên. */
export function choMat(xe: Xe): [D2, D2] {
  const [c, s] = [Math.cos(xe.goc), Math.sin(xe.goc)]
  const m = (l: number): D2 => [xe.x + c * XE.mat - s * l, xe.y + s * XE.mat + c * l]
  return [m(-XE.lech), m(XE.lech)]
}
/** Tia từ (x, y) theo hướng g đi được bao xa thì gặp hộp hoặc thành sa bàn. */
function tia(san: SaBan, x: number, y: number, g: number): number {
  const [c, s] = [Math.cos(g), Math.sin(g)]
  const toi = (o: number, d: number, a: number, b: number): [number, number] => {
    if (Math.abs(d) < 1e-9) return o >= a && o <= b ? [-Infinity, Infinity] : [Infinity, -Infinity]
    const [p, q] = [(a - o) / d, (b - o) / d]
    return p < q ? [p, q] : [q, p]
  }
  let gan = Math.min(toi(x, c, 0, BAN.w)[1], toi(y, s, 0, BAN.h)[1])
  for (const h of san.hop) {
    const [a, b] = [toi(x, c, h.x, h.x + h.w), toi(y, s, h.y, h.y + h.h)]
    const [vao, ra] = [Math.max(a[0], b[0]), Math.min(a[1], b[1])]
    if (vao <= ra && ra >= 0) gan = Math.min(gan, Math.max(0, vao))
  }
  return gan
}
export const GOC_QUET = [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6]
/** Cảm biến khoảng cách đặt ở mũi xe, quét một góc hẹp phía trước, lấy vật gần nhất. */
export function doKhoangCach(san: SaBan, xe: Xe): number {
  const gan = Math.min(...GOC_QUET.map((g) => tia(san, xe.x, xe.y, xe.goc + g)))
  return Math.max(0, Math.min(CAM_BIEN_XA, gan - XE.r))
}
/** Xe có đè lên hộp hoặc lọt ra ngoài thành sa bàn ở (x, y) không. */
export const vuong = (san: SaBan, x: number, y: number): boolean =>
  x < XE.r || y < XE.r || x > BAN.w - XE.r || y > BAN.h - XE.r || san.hop.some((h) => Math.hypot(x - Math.max(h.x, Math.min(h.x + h.w, x)), y - Math.max(h.y, Math.min(h.y + h.h, y))) < XE.r)

/** Đọc cảm biến rồi chọn việc. `nguong`: gần hơn thì tránh, `theoVach`: có dò vạch không. */
export function quyetDinh(san: SaBan, xe: Xe, nguong: number, theoVach: boolean): Viec {
  xe.kc = doKhoangCach(san, xe)
  const m = choMat(xe)
  xe.mat = [cachVach(san, ...m[0]) <= XE.rongVach, cachVach(san, ...m[1]) <= XE.rongVach]
  if (xe.kc < nguong) return 'phai'
  if (!theoVach || xe.mat[0] === xe.mat[1]) return 'thang'
  return xe.mat[0] ? 'trai' : 'phai'
}
/** Tốc độ hai bánh cho mỗi việc. Đang tránh vật cản thì xoay tại chỗ, đang dò vạch thì một bánh đứng yên. */
export function chinhBanh(xe: Xe, viec: Viec, v: number, taiCho: boolean): void {
  xe.viec = viec
  const cham = taiCho ? -v * 0.6 : 0
  const nhanh = taiCho ? v * 0.6 : v
  ;[xe.vT, xe.vP] = viec === 'dung' ? [0, 0] : viec === 'thang' ? [v, v] : viec === 'phai' ? [nhanh, cham] : [cham, nhanh]
}
/** Lăn thêm dt giây theo tốc độ hai bánh; trả về false khi bị chặn lại. */
export function lan(san: SaBan, xe: Xe, dt: number): boolean {
  const [v, w] = [(xe.vT + xe.vP) / 2, (xe.vT - xe.vP) / XE.banh]
  const g = xe.goc + (w * dt) / 2
  xe.goc += w * dt
  const [x, y] = [xe.x + Math.cos(g) * v * dt, xe.y + Math.sin(g) * v * dt]
  if (vuong(san, x, y)) return false
  ;[xe.x, xe.y] = [x, y]
  return true
}
const XUAT_PHAT: [number, number, number][] = [[60, 38, -Math.PI / 2], [14, 28, 0], [DUONG_DUA[0][0], DUONG_DUA[0][1], Math.atan2(DUONG_DUA[1][1] - DUONG_DUA[0][1], DUONG_DUA[1][0] - DUONG_DUA[0][0])]]
export function init(p: Params): TrangThai {
  const san = SA_BAN[p.buoc]
  const xe = xeMoi(...XUAT_PHAT[p.buoc])
  xe.kc = doKhoangCach(san, xe)
  return { xe, vet: [[xe.x, xe.y]], t: 0, lac: false, cham: false, quay: 0, san }
}
export const XA_VACH = 11
export function step(s: TrangThai, dt: number, p: Params): void {
  const { xe, san } = s
  s.t += dt
  if (p.buoc === BUOC.banh) {
    ;[xe.vT, xe.vP] = [p.vT, p.vP]
    xe.viec = p.vT === p.vP ? (p.vT === 0 ? 'dung' : 'thang') : p.vT > p.vP ? 'phai' : 'trai'
    s.cham = !lan(san, xe, dt)
    xe.kc = doKhoangCach(san, xe)
  } else {
    xe.cho -= dt
    if (xe.cho <= 1e-9) {
      // Giữa hai lần đọc cảm biến, robot vẫn làm việc cũ.
      xe.cho += p.buoc === BUOC.vach ? 1 / p.doc : 1 / 20
      const viec = quyetDinh(san, xe, p.buoc === BUOC.vatCan ? p.nguong : 0, p.buoc === BUOC.vach)
      chinhBanh(xe, viec, p.buoc === BUOC.vach ? p.toc : 14, p.buoc === BUOC.vatCan)
    }
    s.lac ||= p.buoc === BUOC.vach && cachVach(san, xe.x, xe.y) > XA_VACH
    if (s.lac) chinhBanh(xe, 'dung', 0, false)
    s.quay = xe.viec === 'phai' ? s.quay + (Math.abs(xe.vT - xe.vP) / XE.banh) * dt : 0
    s.cham = !lan(san, xe, dt)
  }
  const c = s.vet[s.vet.length - 1]
  if (Math.hypot(xe.x - c[0], xe.y - c[1]) > 1.2) {
    s.vet.push([xe.x, xe.y])
    if (s.vet.length > 700) s.vet.shift()
  }
}
/** Chương trình của từng bước và dòng đang chạy. Tên lệnh tự đặt, robot thật có thư viện riêng. */
export function chuongTrinh(s: TrangThai, p: Params): { dong: string[]; dang: number } {
  const { viec } = s.xe
  if (p.buoc === BUOC.banh) return { dong: [`banh_trai(${p.vT})`, `banh_phai(${p.vP})`], dang: 0 }
  if (p.buoc === BUOC.vatCan)
    return { dong: ['while True:', `    if khoang_cach() < ${p.nguong}:`, '        quay_phai()', '    else:', '        tien()'], dang: s.t === 0 ? 0 : viec === 'phai' ? 3 : 5 }
  return {
    dong: ['while True:', '    if mat_trai() and not mat_phai():', '        re_trai()', '    elif mat_phai() and not mat_trai():', '        re_phai()', '    else:', '        tien()'],
    dang: s.t === 0 || s.lac ? 0 : { trai: 3, phai: 5, thang: 7, dung: 0 }[viec],
  }
}
export const CHU = { cm: 'cm', truoc: 'Phía trước', trai: 'Trái', phai: 'Phải' }
export function loiKe(s: TrangThai, p: Params): LoiKe {
  const { xe } = s
  if (p.buoc === BUOC.banh) {
    if (s.cham) return { nhan: 'Chạm thành', chu: 'Robot tới mép sa bàn nên không đi tiếp được. Bấm Đặt lại rồi thử cặp số khác.' }
    const { vT, vP } = p
    if (vT === 0 && vP === 0) return { nhan: 'Đứng yên', chu: 'Cả hai bánh không quay. Đặt tốc độ cho từng bánh xem.' }
    if (vT === vP) return { nhan: vT > 0 ? 'Đi thẳng' : 'Đi lùi', chu: 'Hai bánh quay bằng nhau nên xe không đổi hướng.' }
    if (vT === -vP) return { nhan: 'Xoay tại chỗ', chu: 'Hai bánh quay ngược chiều, nhanh bằng nhau: tâm xe đứng yên, thân xe xoay.' }
    return { nhan: vT > vP ? 'Rẽ phải' : 'Rẽ trái', chu: `Bánh ${vT > vP ? 'trái' : 'phải'} quay nhanh hơn nên đẩy xe vòng sang ${vT > vP ? 'phải' : 'trái'}.` }
  }
  if (p.buoc === BUOC.vatCan) {
    const d = formatDecimal(xe.kc, 0)
    if (s.t === 0) return { nhan: 'Sẵn sàng', chu: `Robot sẽ tránh khi vật cản gần hơn ${p.nguong} cm.` }
    if (s.cham) return { nhan: 'Quệt rồi', chu: `Tới cách ${p.nguong} cm mới quay thì trễ quá, hông xe đã quệt vào vật cản. Tăng số này lên xem.` }
    if (s.quay > 6.3) return { nhan: 'Quay mãi', chu: `Phía nào cũng có vật gần hơn ${p.nguong} cm nên robot không dám đi. Giảm số này xuống xem.` }
    return xe.viec === 'phai' ? { nhan: 'Tránh', chu: `Vật cản cách ${d} cm, gần hơn ${p.nguong} cm: quay phải tới khi trống đường.` } : { nhan: 'Đi thẳng', chu: `Vật gần nhất phía trước cách ${d} cm, còn xa: cứ đi.` }
  }
  if (s.lac) return { nhan: 'Lạc vạch', chu: `Chạy ${p.toc} cm/s mà mỗi giây chỉ đọc ${p.doc} lần nên không kịp sửa hướng. Bấm Đặt lại rồi chỉnh xem.` }
  if (s.t === 0) return { nhan: 'Sẵn sàng', chu: 'Hai mắt nằm hai bên vạch đen. Mắt nào thấy đen thì xe rẽ về phía đó.' }
  return { trai: { nhan: 'Rẽ trái', chu: 'Mắt trái thấy vạch đen: xe đang lệch sang phải, rẽ trái để về.' }, phai: { nhan: 'Rẽ phải', chu: 'Mắt phải thấy vạch đen: xe đang lệch sang trái, rẽ phải để về.' }, thang: { nhan: 'Đi thẳng', chu: 'Vạch nằm giữa hai mắt, xe đang đi đúng.' }, dung: { nhan: 'Đứng yên', chu: '' } }[xe.viec]
}
