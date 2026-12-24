// Vẽ đồ thị phẳng trên nền đen: lưới chính đậm, lưới phụ nhạt, trục có số.
import type { DoThiPhang, HamSo } from '../../models/do-thi/kieu.ts'
import { buocDep, so, td, vietPi } from '../../models/do-thi/so.ts'
import { xCua, yCua, type DiemDo, type NhinPhang } from '../../viewmodels/do-thi/khungNhin.ts'
import { chamTron, chuVien, phongChu, type MauVe } from './mauVe.ts'

type Ctx = CanvasRenderingContext2D
type Hop = readonly [number, number, number, number]
interface DuongVe {
  t: DoThiPhang
  mau: string
}
/** Phần công cụ vẽ thêm lên đồ thị. */
export type VeCongCu =
  | { kieu: 'tiep'; k: number; m: number }
  | { kieu: 'dt'; f: HamSo; g?: HamSo; a: number; b: number; hong: boolean }
  | { kieu: 'bang'; diem: { x: number; y: number }[] }
interface Khung {
  ctx: Ctx
  W: number
  H: number
  v: NhinPhang
  sx: (x: number) => number
  sy: (y: number) => number
  x0: number
  x1: number
  y0: number
  y1: number
  M: MauVe
}
const moKhung = (ctx: Ctx, v: NhinPhang, M: MauVe): Khung => {
  const { rong: W, cao: H } = v
  ctx.fillStyle = M.nen
  ctx.fillRect(0, 0, W, H)
  return {
    ctx, W, H, v, M,
    sx: (x) => W / 2 + (x - v.tx) * v.don, sy: (y) => H / 2 - (y - v.ty) * v.don,
    x0: xCua(v, 0), x1: xCua(v, W), y0: yCua(v, H), y1: yCua(v, 0),
  }
}

function veTruc({ ctx, W, H, sx, sy, M }: Khung, day: number, coMui: boolean) {
  const [ox, oy] = [Math.round(sx(0)) + 0.5, Math.round(sy(0)) + 0.5]
  ctx.strokeStyle = ctx.fillStyle = M.truc
  ctx.lineWidth = day
  ctx.beginPath()
  ctx.moveTo(0, oy)
  ctx.lineTo(W, oy)
  ctx.moveTo(ox, 0)
  ctx.lineTo(ox, H)
  ctx.stroke()
  if (!coMui) return
  ctx.beginPath()
  ctx.moveTo(W, oy)
  ctx.lineTo(W - 12, oy - 6)
  ctx.lineTo(W - 12, oy + 6)
  ctx.moveTo(ox, 0)
  ctx.lineTo(ox - 6, 12)
  ctx.lineTo(ox + 6, 12)
  ctx.fill()
}

/** Tạo đường đi của đồ thị (chưa tô nét). `phan`: vẽ tới đâu, 0 tới 1. Trả về true nếu có chỗ nằm trong khung. */
function duongDi(k: Khung, t: DoThiPhang, phan: number, nho: boolean): boolean {
  const { ctx, W, H, v, sx, sy, x0, x1, y0, y1 } = k
  let thay = false
  ctx.beginPath()
  const { ham } = t
  if (ham) {
    const dut = (t.cuc?.(x0, x1) ?? []).map(sx)
    const het = W * phan
    // Ngoài mỗi điểm ảnh một mẫu, lấy thêm sát hai bên chỗ đứt và đúng mép tập xác định.
    const them = [...dut.flatMap((c) => [c - 0.02, c + 0.02]), ...(t.dau === undefined ? [] : [sx(t.dau) + 1e-6]), ...(nho ? [] : (t.mep?.(x0, x1) ?? []).map(sx))].filter((x) => x > 0 && x < W && x <= het)
    const moc: number[] = []
    for (let px = 0; px <= het; px++) moc.push(px)
    if (them.length) moc.push(...them)
    moc.sort((a, b) => a - b)
    let noi = false
    let truoc = 0
    for (const px of moc) {
      const y = ham(v.tx + (px - W / 2) / v.don)
      if (!Number.isFinite(y)) {
        noi = false
        continue
      }
      const py = Math.max(-1e4, Math.min(1e4, sy(y)))
      if (py >= 0 && py <= H) thay = true
      const tu = truoc
      if (noi && !dut.some((c) => c > tu && c <= px)) ctx.lineTo(px, py)
      else ctx.moveTo(px, py)
      noi = true
      truoc = px
    }
    return thay
  }
  const xa = (p: number) => Math.max(-2e4, Math.min(2e4, p))
  for (const c of t.cong ?? []) {
    const N = nho ? 90 : 700
    for (let j = 0; j <= Math.round(N * phan); j++) {
      // Nhánh mở (parabol, hypebol) lấy điểm dày ở gần đỉnh.
      const s = c.kin ? j / N : 0.5 + 4 * (j / N - 0.5) ** 3
      const [x, y] = c.f(c.t0 + (c.t1 - c.t0) * s)
      if (x >= x0 && x <= x1 && y >= y0 && y <= y1) thay = true
      if (j) ctx.lineTo(xa(sx(x)), xa(sy(y)))
      else ctx.moveTo(xa(sx(x)), xa(sy(y)))
    }
  }
  return thay
}

/** Hình nhỏ trong kho phương trình: chỉ có trục và đường. */
export function veNho2d(ctx: Ctx, v: NhinPhang, t: DoThiPhang, mau: string, M: MauVe): void {
  const k = moKhung(ctx, v, M)
  veTruc(k, 1, false)
  if (t.rong) return
  duongDi(k, t, 1, true)
  ctx.strokeStyle = mau
  ctx.lineJoin = ctx.lineCap = 'round'
  ctx.lineWidth = 2.4
  ctx.stroke()
}

export interface Ve2d {
  ds: DuongVe[]
  /** Đồ thị trước khi chỉnh, vẽ chấm mờ. */
  bong: DuongVe | null
  phan: number
  /** Trục Ox chia theo π. */
  pi: boolean
  giao: readonly { x: number; y: number }[]
  congCu: VeCongCu | null
  nam: readonly { x: number; y: number; mau: string }[]
  namDang: number
  diemDo: DiemDo | null
  /** Chỗ của các nút đè lên hình, nhãn phải tránh. */
  tranh: readonly Hop[]
}

/** Vẽ cả hình. Trả về true nếu thấy được ít nhất một đoạn của đồ thị trong khung. */
export function ve2d(ctx: Ctx, v: NhinPhang, M: MauVe, o: Ve2d): boolean {
  const k = moKhung(ctx, v, M)
  const { W, H, sx, sy, x0, x1, y0, y1 } = k
  const { don } = v
  const { congCu: cc } = o

  /* Lưới */
  const toi = (W < 500 ? 52 : 68) / don
  const chinh = buocDep(toi)
  const phu = chinh / (String(chinh).includes('2') ? 4 : 5)
  const chinhX = (o.pi && [0.25, 0.5, 1, 2, 5, 10, 20, 50, 100].map((n) => n * Math.PI).find((n) => n >= toi)) || chinh
  const phuX = o.pi ? chinhX / 3 : phu
  const keLuoi = (bx: number, by: number, mau: string, day: number, boX: number, boY: number) => {
    ctx.strokeStyle = mau
    ctx.lineWidth = day
    ctx.beginPath()
    for (let i = Math.ceil(x0 / bx); i * bx <= x1; i++) {
      if (boX && i % boX === 0) continue
      const x = Math.round(sx(i * bx)) + 0.5
      ctx.moveTo(x, 0)
      ctx.lineTo(x, H)
    }
    for (let i = Math.ceil(y0 / by); i * by <= y1; i++) {
      if (boY && i % boY === 0) continue
      const y = Math.round(sy(i * by)) + 0.5
      ctx.moveTo(0, y)
      ctx.lineTo(W, y)
    }
    ctx.stroke()
  }
  keLuoi(phuX, phu, M.luoiPhu, 1, Math.round(chinhX / phuX), Math.round(chinh / phu))
  keLuoi(chinhX, chinh, M.luoi, 1.2, 0, 0)
  veTruc(k, 2, true)

  /* Miền diện tích nằm dưới nét đồ thị */
  if (cc?.kieu === 'dt') {
    const [a, b] = [Math.min(cc.a, cc.b), Math.max(cc.a, cc.b)]
    if (!cc.hong) {
      const n = Math.max(2, Math.min(900, Math.round((b - a) * don)))
      const X = (i: number) => a + ((b - a) * i) / n
      const Y = (y: number) => Math.max(-2e3, Math.min(H + 2e3, sy(y)))
      ctx.beginPath()
      for (let i = 0; i <= n; i++) ctx.lineTo(sx(X(i)), Y(cc.f(X(i))))
      for (let i = n; i >= 0; i--) ctx.lineTo(sx(X(i)), Y(cc.g ? cc.g(X(i)) : 0))
      ctx.closePath()
      ctx.fillStyle = M.nhan
      ctx.globalAlpha = 0.3
      ctx.fill()
      ctx.globalAlpha = 1
    }
    ctx.strokeStyle = M.nhan
    ctx.lineWidth = 2
    ctx.setLineDash([6, 5])
    ctx.beginPath()
    for (const x of [a, b]) {
      ctx.moveTo(sx(x), 0)
      ctx.lineTo(sx(x), H)
    }
    ctx.stroke()
    ctx.setLineDash([])
  }

  /* Đồ thị */
  ctx.lineJoin = ctx.lineCap = 'round'
  if (o.bong && !o.bong.t.rong) {
    duongDi(k, o.bong.t, 1, false)
    ctx.globalAlpha = 0.4
    ctx.setLineDash([3, 6])
    ctx.lineWidth = 2
    ctx.strokeStyle = o.bong.mau
    ctx.stroke()
    ctx.setLineDash([])
    ctx.globalAlpha = 1
  }
  let thay = false
  for (const { t, mau } of o.ds) {
    if (t.rong) continue
    ctx.strokeStyle = mau
    // Đường phụ nét đứt: tiệm cận, đường chuẩn, bán kính.
    const dung = [...(t.tiemCan ?? []).flatMap((c) => ('x' in c ? [c.x] : [])), ...(t.tiemCanTheoCuc ? (t.cuc?.(x0, x1) ?? []) : []), ...(t.duongChuan === undefined ? [] : [t.duongChuan])]
    ctx.beginPath()
    for (const x of dung) {
      ctx.moveTo(sx(x), 0)
      ctx.lineTo(sx(x), H)
    }
    for (const c of t.tiemCan ?? []) {
      if ('x' in c) continue
      ctx.moveTo(0, sy(c.a * x0 + c.b))
      ctx.lineTo(W, sy(c.a * x1 + c.b))
    }
    for (const [a, b, c, d] of t.doan ?? []) {
      ctx.moveTo(sx(a), sy(b))
      ctx.lineTo(sx(c), sy(d))
    }
    ctx.lineWidth = 1.5
    ctx.globalAlpha = 0.75
    ctx.setLineDash([7, 6])
    ctx.stroke()
    ctx.setLineDash([])

    if (duongDi(k, t, o.phan, false)) thay = true
    if (o.phan === 1 && t.cong?.some((c) => c.kin || c.trong)) {
      ctx.globalAlpha = 0.16
      ctx.fillStyle = mau
      ctx.fill()
    }
    ctx.globalAlpha = 0.22
    ctx.lineWidth = 9
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.lineWidth = 3.2
    ctx.stroke()
  }
  if (cc?.kieu === 'tiep') {
    ctx.strokeStyle = M.nhan
    ctx.lineWidth = 2.6
    ctx.beginPath()
    ctx.moveTo(-10, sy(cc.k * (x0 - 10 / don) + cc.m))
    ctx.lineTo(W + 10, sy(cc.k * (x1 + 10 / don) + cc.m))
    ctx.stroke()
  }

  /* Số trên trục: trục ra khỏi khung thì số bám mép */
  const ox = sx(0)
  const oy = sy(0)
  const ghi = (s: string, x: number, y: number, can: CanvasTextAlign, nen: CanvasTextBaseline, mau: string, co = 13) => {
    ctx.font = phongChu(co)
    ctx.textAlign = can
    ctx.textBaseline = nen
    chuVien(ctx, s, x, y, mau, M.nen)
  }
  const le = Math.max(0, -Math.floor(Math.log10(chinh) + 1e-9))
  const ySo = Math.max(4, Math.min(H - 22, oy + 6))
  const xSo = Math.max(34, Math.min(W - 6, ox - 7))
  for (let i = Math.ceil(x0 / chinhX); i * chinhX <= x1; i++) {
    const x = sx(i * chinhX)
    if (i && x > 14 && x < W - 30) ghi(o.pi ? vietPi(i * chinhX) : so(i * chinhX, le), x, ySo, 'center', 'top', M.so)
  }
  for (let i = Math.ceil(y0 / chinh); i * chinh <= y1; i++) {
    const y = sy(i * chinh)
    if (i && y > 22 && y < H - 10) ghi(so(i * chinh, le), xSo, y, 'right', 'middle', M.so)
  }
  const thayOx = oy > 0 && oy < H
  const thayOy = ox > 0 && ox < W
  if (thayOx && thayOy) ghi('O', ox - 7, oy + 5, 'right', 'top', M.so)
  if (thayOx) ghi('x', W - 12, oy - 10, 'center', 'bottom', M.truc, 16)
  if (thayOy) ghi('y', ox + 12, 4, 'left', 'top', M.truc, 16)
  if (o.phan < 1) return true

  /* Điểm đặc biệt có nhãn; nhãn nào đè nhau thì bỏ, tọa độ vẫn còn trong bảng bên cạnh */
  const chiem: Hop[] = [...o.tranh]
  const nhan = (s: string, x: number, y: number, mau: string) => {
    ctx.font = phongChu(13)
    const w = ctx.measureText(s).width + 12
    const h = 21
    for (const [dx, dy] of [[10, -h - 8], [-w - 10, -h - 8], [10, 8], [-w - 10, 8], [-w / 2, -h - 14], [-w / 2, 14]]) {
      const [bx, by] = [x + dx, y + dy]
      if (bx < 2 || by < 2 || bx + w > W - 2 || by + h > H - 2) continue
      if (chiem.some((q) => bx < q[0] + q[2] && q[0] < bx + w && by < q[1] + q[3] && q[1] < by + h)) continue
      chiem.push([bx, by, w, h])
      ctx.beginPath()
      ctx.roundRect(bx, by, w, h, 6)
      ctx.globalAlpha = 0.86
      ctx.fillStyle = M.nen
      ctx.fill()
      ctx.globalAlpha = 1
      ctx.strokeStyle = mau
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.fillStyle = M.chu
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillText(s, bx + 6, by + h / 2 + 0.5)
      return
    }
  }
  const cham = (x: number, y: number, mau: string, rong?: boolean) => {
    chamTron(ctx, x, y, 5.5, rong ? M.nen : mau)
    ctx.lineWidth = 2
    ctx.strokeStyle = rong ? mau : M.nen
    ctx.stroke()
  }
  const toaDo = (x: number, y: number) => (o.pi ? `(${vietPi(x)}; ${so(y)})` : td(x, y))
  const trong = (q: { x: number; y: number }) => q.x >= x0 && q.x <= x1 && q.y >= y0 && q.y <= y1
  const cac = [
    ...o.giao.map((q) => ({ x: q.x, y: q.y, ten: 'Giao điểm', rong: false, mau: M.chu })),
    ...o.ds.flatMap(({ t, mau }) => [...t.diem.map((q) => ({ x: q.x, y: q.y, ten: q.ten, rong: !!q.rong, mau })), ...(t.thung ?? []).map((q) => ({ ...q, ten: '', rong: true, mau }))]),
  ]
    .filter(trong)
    .filter((q, i, d) => d.findIndex((r) => Math.abs(q.x - r.x) + Math.abs(q.y - r.y) < 1e-6) === i)
  if (cc?.kieu === 'bang')
    for (const q of cc.diem.filter(trong)) {
      chamTron(ctx, sx(q.x), sy(q.y), 4, M.nhan)
      ctx.strokeStyle = M.nen
      ctx.lineWidth = 1.5
      ctx.stroke()
    }
  for (const q of o.nam) chiem.push([sx(q.x) - 11, sy(q.y) - 11, 22, 22])
  for (const q of cac) {
    chiem.push([sx(q.x) - 7, sy(q.y) - 7, 14, 14])
    cham(sx(q.x), sy(q.y), q.mau, q.rong)
  }
  // Điểm nắm: vòng trắng to có lõi màu, khác hẳn các chấm chỉ để xem.
  o.nam.forEach((q, i) => {
    const [x, y] = [sx(q.x), sy(q.y)]
    ctx.globalAlpha = 0.35
    chamTron(ctx, x, y, o.namDang === i ? 20 : 15, q.mau)
    ctx.globalAlpha = 1
    chamTron(ctx, x, y, 9.5, M.chu)
    chamTron(ctx, x, y, 5, q.mau)
  })
  const it = o.ds.length < 2 && cac.length < 7
  for (const q of cac.sort((a, b) => Number(!a.ten) - Number(!b.ten))) nhan((it && q.ten ? q.ten + ' ' : q.ten.length === 1 ? q.ten : '') + toaDo(q.x, q.y), sx(q.x), sy(q.y), q.mau)

  /* Có từ hai đồ thị thì ghi số thứ tự lên từng đường, để không phải phân biệt chỉ bằng màu */
  if (o.ds.length > 1)
    o.ds.forEach(({ t, mau }, i) => {
      if (t.rong) return
      for (let j = 1; j < 40; j++) {
        const c = t.cong?.[0]
        const x = v.tx + (W * (0.4 - i * 0.05) - j * 9) / don
        const q = t.ham ? [x, t.ham(x)] : c ? c.f(c.t0 + (c.t1 - c.t0) * (0.1 + j * 0.02)) : [NaN, NaN]
        const [X, Y] = [sx(q[0]), sy(q[1])]
        if (!(X > 16 && X < W - 16 && Y > 16 && Y < H - 16) || chiem.some((b) => X + 13 > b[0] && X - 13 < b[0] + b[2] && Y + 13 > b[1] && Y - 13 < b[1] + b[3])) continue
        chamTron(ctx, X, Y, 11, mau)
        ctx.strokeStyle = M.nen
        ctx.lineWidth = 2
        ctx.stroke()
        ctx.fillStyle = M.nen
        ctx.font = phongChu(14)
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(String(i + 1), X, Y + 0.5)
        return
      }
    })

  if (o.diemDo) {
    const { x, y, q } = o.diemDo
    const [X, Y] = [sx(x), sy(y)]
    ctx.setLineDash([4, 4])
    ctx.strokeStyle = M.chu
    ctx.globalAlpha = 0.6
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.moveTo(X, Y)
    ctx.lineTo(X, oy)
    ctx.moveTo(X, Y)
    ctx.lineTo(ox, Y)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.globalAlpha = 1
    cham(X, Y, M.duong[q])
    chiem.length = 0
    nhan(toaDo(x, y), X, Y, M.chu)
  }
  return thay
}
