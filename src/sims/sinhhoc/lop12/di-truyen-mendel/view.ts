import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawLabel, phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { veMat, type NetMat } from '../../../../engine/views/nhanVat.ts'
import {
  BUOC, changF1, chuGiaoTu, chuHat, chuSoCay, giaoTuThu, haiTinhTrang, kieuGene, kieuHinh, LI_THUYET, MENDEL, MOC, NHAN, NHIP, soGiaoTu, TEN_KIEU_HINH, xemTungCay,
  type GiaoTu, type MendelState,
} from './model.ts'

const TAU = Math.PI * 2
const kep = (v: number) => Math.min(1, Math.max(0, v))
const em = (v: number) => kep(v) ** 2 * (3 - 2 * kep(v))

function boCuc(w: number, h: number) {
  const U = Math.min(h, w * 0.625) / 10
  return { U, X: (x: number) => w / 2 + (x - 8) * U, Y: (y: number) => h / 2 + (y - 5) * U }
}

function nen(ctx: CanvasRenderingContext2D, w: number, h: number, yDat: number, c: Palette): void {
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.45)
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = c.ground
  ctx.fillRect(0, yDat, w, h - yDat)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, yDat)
  ctx.lineTo(w, yDat)
  ctx.stroke()
}

const mauTim = (ctx: CanvasRenderingContext2D, c: Palette) => phaMau(ctx, c.particle2, c.surface, 0.15)

/** Bông hoa năm cánh; có mặt nếu đủ to. */
function veHoa(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, trang: boolean, net: NetMat | null, c: Palette): void {
  ctx.fillStyle = trang ? c.surface : mauTim(ctx, c)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = Math.max(1, Math.min(2.2, r * 0.1)) * c.line
  const canh = r * 0.52
  // Viền trước, cánh sau, để nét không cắt ngang giữa hoa.
  for (const lop of [0, 1]) {
    for (let i = 0; i < 5; i++) {
      const g = -Math.PI / 2 + (i / 5) * TAU
      ctx.beginPath()
      ctx.arc(x + Math.cos(g) * r * 0.55, y + Math.sin(g) * r * 0.55, canh, 0, TAU)
      if (lop === 0) ctx.stroke()
      else ctx.fill()
    }
  }
  ctx.fillStyle = c.yellow
  ctx.beginPath()
  ctx.arc(x, y, r * (net ? 0.52 : 0.36), 0, TAU)
  ctx.fill()
  ctx.stroke()
  if (net) veMat(ctx, x, y, r * 0.52, net, c)
}

/** Cây đậu đứng trên đất: thân, hai lá, một bông hoa. */
function veCay(ctx: CanvasRenderingContext2D, x: number, yHoa: number, yGoc: number, r: number, trang: boolean, net: NetMat, c: Palette): void {
  ctx.strokeStyle = c.ink
  ctx.lineCap = 'round'
  ctx.lineWidth = r * 0.3
  ctx.beginPath()
  ctx.moveTo(x, yHoa)
  ctx.lineTo(x, yGoc)
  ctx.stroke()
  ctx.strokeStyle = c.green
  ctx.lineWidth = Math.max(1.5, r * 0.3 - 3.6 * c.line)
  ctx.stroke()
  ctx.lineCap = 'butt'
  ctx.fillStyle = c.green
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.8 * c.line
  const yLa = yHoa + (yGoc - yHoa) * 0.72
  for (const d of [-1, 1]) {
    ctx.beginPath()
    ctx.moveTo(x, yLa)
    ctx.quadraticCurveTo(x + d * r * 0.5, yLa - r * 0.85, x + d * r * 1.15, yLa - r * 0.45)
    ctx.quadraticCurveTo(x + d * r * 0.7, yLa + r * 0.15, x, yLa)
    ctx.fill()
    ctx.stroke()
  }
  veHoa(ctx, x, yHoa, r, trang, net, c)
}

/** Hạt đậu: vàng hay xanh, vỏ trơn (tròn) hay nhăn (viền lượn sóng, có nếp). */
function veHatDau(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, kieu: number, net: NetMat | null, c: Palette): void {
  const xanh = kieu >= 2
  const nhan = kieu % 2 === 1
  ctx.fillStyle = xanh ? c.green : c.yellow
  ctx.strokeStyle = c.ink
  ctx.lineWidth = Math.max(1, Math.min(2.2, r * 0.12)) * c.line
  ctx.beginPath()
  if (!nhan) ctx.arc(x, y, r, 0, TAU)
  else {
    for (let i = 0; i <= 72; i++) {
      const g = (i / 72) * TAU
      const k = r * (0.93 + 0.06 * Math.cos(6 * g + 0.6) + 0.035 * Math.sin(4 * g))
      ctx.lineTo(x + Math.cos(g) * k, y + Math.sin(g) * k)
    }
    ctx.closePath()
  }
  ctx.fill()
  ctx.stroke()
  if (nhan) {
    ctx.lineWidth *= 0.75
    ctx.beginPath()
    for (const [a, b] of net ? [[-0.62, -0.62], [0.62, -0.62], [0, 0.78]] : [[-0.3, -0.3], [0.3, 0.05], [-0.2, 0.42]]) {
      ctx.moveTo(x + (a - 0.17) * r, y + b * r)
      ctx.quadraticCurveTo(x + a * r, y + (b + 0.17) * r, x + (a + 0.17) * r, y + b * r)
    }
    ctx.stroke()
  }
  if (net) veMat(ctx, x, y, r, net, c)
}

const mauAllele = (ctx: CanvasRenderingContext2D, chu: string, c: Palette) =>
  chu === 'A' ? c.yellow : chu === 'a' ? phaMau(ctx, c.surface, c.yellow, 0.3) : chu === 'B' ? c.blue : phaMau(ctx, c.surface, c.blue, 0.28)

/** Đồng xu allele. `dep` là độ dẹt khi đang quay (1 = nhìn thẳng mặt xu). */
function veXu(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, chu: string, dep: number, c: Palette): void {
  const kx = Math.max(0.08, Math.abs(dep))
  ctx.fillStyle = mauAllele(ctx, chu, c)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.ellipse(x, y, r * kx, r, 0, 0, TAU)
  ctx.fill()
  ctx.stroke()
  if (kx < 0.35) return
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(kx, 1)
  ctx.fillStyle = c.ink
  ctx.font = `bold ${r * 1.15}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(chu, 0, r * 0.06)
  ctx.restore()
}

/** Đồng xu đang quay chậm dần rồi dừng ở mặt `la` (0 trội, 1 lặn). Trả về chữ đang thấy và độ dẹt. */
function xuQuay(q: number, la: number, chu: readonly [string, string]): [string, number] {
  const k = kep(q / NHIP.dung)
  const goc = (1 - (1 - k) ** 2) * Math.PI * 5 // đủ 5 nửa vòng thì dừng thẳng mặt
  const cos = Math.cos(goc)
  // Nửa vòng cuối phải là mặt `la`: 5 nửa vòng nên cos cuối = −1.
  return [cos < 0 ? chu[la] : chu[1 - la], cos]
}

export function drawMendel(ctx: CanvasRenderingContext2D, s: MendelState, p: Params, view: View): void {
  if (p.buoc === BUOC.f1) veDoiF1(ctx, s, view)
  else if (p.buoc === BUOC.gieoNhieu) veBonLo(ctx, s.dem, p.soHat, view)
  else veTungXu(ctx, s, p, view)
}

/** P: hai cây thuần chủng, mỗi cây trao một allele cho cây con ở giữa. */
function veDoiF1(ctx: CanvasRenderingContext2D, s: MendelState, view: View): void {
  const { width: w, height: h, palette: c } = view
  const { U, X, Y } = boCuc(w, h)
  const fs = Math.min(c.fontPx, w / 26)
  const yDat = Y(7.1)
  nen(ctx, w, h, yDat, c)
  const g = changF1(s)
  const di = em((s.t - MOC[1] - 1) / 4)
  const moc = em((s.t - MOC[2]) / 2)
  const r = 1.12 * U
  veCay(ctx, X(3), Y(3.5), yDat, r, false, 'vui', c)
  veCay(ctx, X(13), Y(3.5), yDat, r, true, 'vui', c)
  if (g >= 2) {
    ctx.save()
    ctx.translate(X(8), yDat)
    ctx.scale(0.25 + 0.75 * moc, 0.25 + 0.75 * moc)
    ctx.translate(-X(8), -yDat)
    veCay(ctx, X(8), Y(4), yDat, r, false, 'cuoi', c)
    ctx.restore()
  }
  // Allele của bố mẹ nằm dưới gốc; một cái đi sang cây con.
  const rXu = Math.max(9, 0.52 * U)
  const y = yDat + 1.15 * U
  const cach = rXu * 1.15
  veXu(ctx, X(3) - cach, y, rXu, 'A', 1, c)
  veXu(ctx, X(13) + cach, y, rXu, 'a', 1, c)
  const cong = Math.sin(Math.PI * di) * 1.6 * U
  veXu(ctx, X(3) + cach + (X(8) - cach - X(3) - cach) * di, y - cong * 0.35, rXu, 'A', 1, c)
  veXu(ctx, X(13) - cach + (X(8) + cach - X(13) + cach) * di, y - cong * 0.35, rXu, 'a', 1, c)
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const yTen = y + rXu + fs * 0.85
  drawLabel(ctx, `${NHAN.P}: ${NHAN.tim}`, X(3), yTen, c)
  drawLabel(ctx, `${NHAN.P}: ${NHAN.trang}`, X(13), yTen, c)
  if (g >= 2) drawLabel(ctx, `${NHAN.F1}: ${NHAN.tim}`, X(8), yTen, c)
  ctx.font = `bold ${1.3 * U}px ${c.font}`
  if (g < 2) drawLabel(ctx, NHAN.nhan, X(8), Y(4.2), c)
}

/** F₁ × F₁: hai cây tung xu, allele ghép ở giữa thành cây con, cây con về luống của kiểu hình đó. */
function veTungXu(ctx: CanvasRenderingContext2D, s: MendelState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const { U, X, Y } = boCuc(w, h)
  const fs = Math.min(c.fontPx, w / 26)
  const hai = haiTinhTrang(p.buoc)
  const yDat = Y(5.75)
  nen(ctx, w, h, yDat, c)
  const q = s.pha
  const tung = xemTungCay(s, p)

  // Bố mẹ F₁.
  const xBo = [X(2.6), X(13.4)]
  for (const [k, x] of xBo.entries()) {
    const net = tung && q > NHIP.dung && q < NHIP.ve ? 'cuoi' : 'vui'
    if (hai) veHatDau(ctx, x, Y(3.7), 1.08 * U, 0, net, c)
    else veCay(ctx, x, Y(3.15), yDat, 0.95 * U, false, net, c)
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    drawLabel(ctx, `${k === 0 ? NHAN.me : NHAN.bo}: ${hai ? 'AaBb' : 'Aa'}`, x, yDat - fs * 0.15 + (hai ? -fs * 0.35 : fs * 0.95), c)
  }

  const luong = veLuong(ctx, s, hai, yDat, w, h, fs, U, c)
  const xCon = X(8)
  const yCon = Y(3.6)
  if (tung) {
    const con = kieuHinh(s.me, s.bo, hai)
    // Đồng xu: quay, dừng, rồi allele bay vào giữa.
    const bay = em((q - NHIP.dung - 0.05) / (NHIP.ghep - NHIP.dung - 0.05))
    const rXu = (hai ? 0.66 : 0.82) * U
    for (const [k, g] of [s.me, s.bo].entries()) {
      const huong = k === 0 ? 1 : -1
      const x0 = xBo[k] + huong * 2.55 * U
      const cap: [number, [string, string], number][] = hai ? [[g.a, ['A', 'a'], Y(2.75)], [g.b, ['B', 'b'], Y(4.45)]] : [[g.a, ['A', 'a'], Y(3.5)]]
      for (const [i, [la, chu, y0]] of cap.entries()) {
        const [thay, dep] = xuQuay(q, la, chu)
        if (q < NHIP.ghep) {
          // Chỗ allele dừng ở giữa: hàng trên là A/a, hàng dưới là B/b.
          const x1 = xCon - huong * 0.55 * U
          const y1 = yCon + (hai ? (i - 0.5) * 1.15 * U : 0)
          const nhay = q < NHIP.dung ? Math.sin((Math.PI * q) / NHIP.dung) * 0.55 * U : 0
          veXu(ctx, x0 + (x1 - x0) * bay, y0 + (y1 - y0) * bay - nhay, rXu * (1 - 0.2 * bay), thay, q < NHIP.dung ? dep : 1, c)
        }
      }
    }
    // Cây con hiện ra rồi về luống.
    if (q >= NHIP.ghep) {
      const lon = em((q - NHIP.ghep) / 0.08)
      const ve = em((q - NHIP.ve) / (1 - NHIP.ve))
      const [xo, yo, ro] = luong.o(con)
      const x = xCon + (xo - xCon) * ve
      const y = yCon + (yo - yCon) * ve
      const r = (1.02 * U * lon + 0.01) * (1 - ve) + ro * ve
      const net = ve < 0.3 ? 'cuoi' : null
      if (hai) veHatDau(ctx, x, y, r, con, net, c)
      else veHoa(ctx, x, y, r, con === 1, net, c)
      if (ve === 0) {
        ctx.font = `bold ${fs * 1.15}px ${c.font}`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        drawLabel(ctx, kieuGene(s.me, s.bo, hai), xCon, yCon + 1.05 * U + fs * 0.8, c)
      }
    }
  } else {
    ctx.font = `bold ${1.5 * U}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    drawLabel(ctx, NHAN.nhan, xCon, yCon, c)
  }
  if (!hai && s.n > 0) {
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    drawLabel(ctx, chuSoCay(s), xCon, yDat + fs * 0.8, c)
  }
}

/** Các luống rộng theo tỉ lệ lí thuyết (12 : 4 hay 9 : 3 : 3 : 1 cột, mỗi cột 3 cây), nên nếu đúng tỉ lệ thì đầy cùng lúc. */
function veLuong(ctx: CanvasRenderingContext2D, s: MendelState, hai: boolean, yDat: number, w: number, h: number, fs: number, U: number, c: Palette) {
  const cot = hai ? [9, 3, 3, 1] : [12, 4]
  const HANG = 3
  const tren = yDat + (hai ? 0.35 * U : Math.max(0.35 * U, fs * 1.7))
  const duoi = h - fs * 1.55
  const khe = 0.55
  const oVuong = Math.min((duoi - tren) / HANG, (w * 0.95) / (16 + khe * (cot.length - 1)), 1.15 * U)
  const rong = oVuong * (16 + khe * (cot.length - 1))
  const yTren = tren + (duoi - tren - HANG * oVuong) / 2
  const dat = phaMau(ctx, phaMau(ctx, c.red, c.yellow, 0.4), c.ink, 0.45)
  const lo = phaMau(ctx, dat, c.surface, 0.28)
  const r = oVuong * 0.36
  const goc: number[] = []
  let x = (w - rong) / 2
  for (const [k, so] of cot.entries()) {
    goc.push(x)
    ctx.fillStyle = dat
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2 * c.line
    ctx.beginPath()
    ctx.roundRect(x, yTren, so * oVuong, HANG * oVuong, oVuong * 0.22)
    ctx.fill()
    ctx.stroke()
    // Đầy luống thì chỗ trồng bắt đầu lại từ đầu, số đếm bên dưới vẫn tăng.
    const sucChua = so * HANG
    const dem = Math.min(s.dem[k], sucChua)
    for (let i = 0; i < sucChua; i++) {
      const cx = x + (Math.floor(i / HANG) + 0.5) * oVuong
      const cy = yTren + ((i % HANG) + 0.5) * oVuong
      if (i < dem) {
        if (hai) veHatDau(ctx, cx, cy, r, k, null, c)
        else veHoa(ctx, cx, cy, r, k === 1, null, c)
      } else {
        ctx.fillStyle = lo
        ctx.beginPath()
        ctx.arc(cx, cy, Math.max(1.5, oVuong * 0.09), 0, TAU)
        ctx.fill()
      }
    }
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const dayDu = `${hai ? TEN_KIEU_HINH[k] : k === 0 ? NHAN.tim : NHAN.trang}: ${s.dem[k]}`
    // Luống hẹp không đủ chỗ cho tên thì chỉ ghi số, hình hạt trong luống đã cho biết là kiểu nào.
    const ten = rongChu(ctx, dayDu) < (so + khe) * oVuong ? dayDu : `${s.dem[k]}`
    drawLabel(ctx, ten, x + (so * oVuong) / 2, yTren + HANG * oVuong + fs * 0.8, c)
    x += (so + khe) * oVuong
  }
  return {
    /** Tâm ô trống kế tiếp của luống `k` và bán kính cây trong luống. */
    o: (k: number): [number, number, number] => {
      const i = Math.min(s.dem[k], cot[k] * HANG - 1)
      return [goc[k] + (Math.floor(i / HANG) + 0.5) * oVuong, yTren + ((i % HANG) + 0.5) * oVuong, r]
    },
  }
}

/** Hình thứ hai của bước Gieo nhiều: cũng bốn lọ ấy, với số hạt Mendel đã đếm. */
export function drawLoMendel(ctx: CanvasRenderingContext2D, _s: MendelState, _p: Params, view: View): void {
  const n = MENDEL.reduce((a, b) => a + b, 0)
  veBonLo(ctx, MENDEL, n, view)
}

/** Bốn lọ đựng hạt. Lọ đầy theo tỉ lệ của tổng số; vạch đứt là mức 9 : 3 : 3 : 1. */
function veBonLo(ctx: CanvasRenderingContext2D, dem: readonly number[], dich: number, view: View): void {
  const { width: w, height: h, palette: c } = view
  const { U } = boCuc(w, h)
  const fs = Math.min(c.fontPx, w / 26)
  const yBan = h - fs * 3.1
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.45)
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.35)
  ctx.fillRect(0, yBan, w, h - yBan)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, yBan)
  ctx.lineTo(w, yBan)
  ctx.stroke()

  const tren = Math.max(h * 0.2, fs * 4.6)
  // Mỗi hạt vẽ trong lọ là 1/48 tổng số hạt: đúng tỉ lệ thì bốn lọ có 27, 9, 9, 3 hạt.
  const DON_VI = 48
  // Khung thấp (máy chiếu) thì lọ lùn và rộng hơn: chọn số hạt mỗi hàng sao cho hạt vẽ được to nhất.
  let HANG_COT = 4
  let d = 0
  for (let k = 4; k <= 9; k++) {
    const dk = Math.min((yBan - tren - 0.2 * U) / (Math.ceil(27 / k) + 1), (w * 0.17) / k)
    if (dk > d * 1.05) {
      d = dk
      HANG_COT = k
    }
  }
  const HANG = Math.ceil(27 / HANG_COT) + 1
  const rongLo = d * HANG_COT + 0.3 * U
  const buocX = Math.min(w * 0.242, Math.max(rongLo * 1.75, fs * 6.2))
  const x0 = w / 2 - 1.5 * buocX
  for (let k = 0; k < 4; k++) {
    const cx = x0 + k * buocX
    const trai = cx - rongLo / 2
    ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.15)
    ctx.beginPath()
    ctx.roundRect(trai, tren, rongLo, yBan - tren, [0, 0, 0.35 * U, 0.35 * U])
    ctx.fill()
    // Đang gieo dở thì tính theo số hạt sẽ gieo, để lọ đầy lên dần.
    const so = dich === 0 ? 0 : (dem[k] / dich) * DON_VI
    ctx.save()
    ctx.clip()
    for (let i = 0; i < Math.min(so, HANG_COT * (HANG + 1)); i++) {
      const hang = Math.floor(i / HANG_COT)
      ctx.globalAlpha = Math.min(1, so - i)
      veHatDau(ctx, trai + 0.15 * U + ((i % HANG_COT) + 0.5) * d, yBan - 0.08 * U - (hang + 0.5) * d, d * 0.46, k, null, c)
    }
    ctx.restore()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.6 * c.line
    ctx.beginPath()
    ctx.moveTo(trai - 0.12 * U, tren)
    ctx.lineTo(trai, tren)
    ctx.lineTo(trai, yBan - 0.35 * U)
    ctx.quadraticCurveTo(trai, yBan, trai + 0.35 * U, yBan)
    ctx.lineTo(trai + rongLo - 0.35 * U, yBan)
    ctx.quadraticCurveTo(trai + rongLo, yBan, trai + rongLo, yBan - 0.35 * U)
    ctx.lineTo(trai + rongLo, tren)
    ctx.lineTo(trai + rongLo + 0.12 * U, tren)
    ctx.stroke()
    // Vạch dự đoán.
    const yDoan = yBan - 0.08 * U - ((LI_THUYET.hai[k] / 16) * DON_VI * d) / HANG_COT
    ctx.save()
    ctx.strokeStyle = c.red
    ctx.lineWidth = 3 * c.line
    ctx.setLineDash([7 * c.line, 5 * c.line])
    ctx.beginPath()
    ctx.moveTo(trai - 0.22 * U, yDoan)
    ctx.lineTo(trai + rongLo + 0.22 * U, yDoan)
    ctx.stroke()
    ctx.restore()
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `bold ${fs * 0.95}px ${c.font}`
    drawLabel(ctx, TEN_KIEU_HINH[k], cx, yBan + fs * 0.95, c)
    ctx.font = `${fs * 0.95}px ${c.font}`
    drawLabel(ctx, chuHat(dem[k]), cx, yBan + fs * 2.2, c)
  }
  // Chú giải vạch đứt, đặt phía trên miệng lọ.
  const xChu = x0 - rongLo / 2
  const yChu = tren - fs * 0.85
  ctx.save()
  ctx.strokeStyle = c.red
  ctx.lineWidth = 3 * c.line
  ctx.setLineDash([7 * c.line, 5 * c.line])
  ctx.beginPath()
  ctx.moveTo(xChu, yChu)
  ctx.lineTo(xChu + fs * 1.7, yChu)
  ctx.stroke()
  ctx.restore()
  ctx.font = `bold ${fs * 0.95}px ${c.font}`
  ctx.textAlign = 'left'
  drawLabel(ctx, NHAN.duDoan, xChu + fs * 2.2, yChu, c, c.red)
}

/** Hình thứ hai của bước F₁: cùng câu chuyện ấy nhìn trong tế bào, allele nằm trên cặp nhiễm sắc thể tương đồng. */
export function drawNhiemSacThe(ctx: CanvasRenderingContext2D, s: MendelState, _p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const { U, X, Y } = boCuc(w, h)
  const fs = Math.min(c.fontPx, w / 26)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.45)
  ctx.fillRect(0, 0, w, h)
  const g = changF1(s)
  const di = em((s.t - MOC[1] - 1) / 4)
  const teBao = (x: number, y: number, r: number, ten: string) => {
    ctx.fillStyle = phaMau(ctx, c.surface, c.particle2, 0.14)
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.4 * c.line
    ctx.beginPath()
    ctx.arc(x, y, r, 0, TAU)
    ctx.fill()
    ctx.stroke()
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    drawLabel(ctx, ten, x, y + r + fs * 0.9, c)
  }
  const yTren = Y(4.1)
  const yCon = Y(7.35)
  const R = 1.55 * U
  teBao(X(3.2), yTren, R, NHAN.teBaoTim)
  teBao(X(12.8), yTren, R, NHAN.teBaoTrang)
  if (g >= 1) {
    ctx.save()
    if (g === 1) ctx.globalAlpha = Math.min(1, s.t - MOC[1])
    teBao(X(8), yCon, R, NHAN.hopTu)
    ctx.restore()
  }
  const nst = (x: number, y: number, chu: 'A' | 'a') => {
    const cao = 0.95 * U
    const nua = 0.27 * U
    ctx.fillStyle = chu === 'A' ? mauTim(ctx, c) : phaMau(ctx, c.surface, c.muted, 0.18)
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2 * c.line
    ctx.beginPath()
    ctx.roundRect(x - nua, y - cao, 2 * nua, 2 * cao, nua)
    ctx.fill()
    ctx.stroke()
    // Chỗ mang allele.
    veXu(ctx, x, y - 0.25 * U, Math.max(7.5, 0.36 * U), chu, 1, c)
  }
  const d = 0.55 * U
  nst(X(3.2) - d, yTren, 'A')
  nst(X(12.8) + d, yTren, 'a')
  nst(X(3.2) + d + (X(8) - d - X(3.2) - d) * di, yTren + (yCon - yTren) * di, 'A')
  nst(X(12.8) - d + (X(8) + d - X(12.8) + d) * di, yTren + (yCon - yTren) * di, 'a')
  if (g === 0) {
    ctx.font = `${fs * 0.92}px ${c.font}`
    ctx.textAlign = 'center'
    drawLabel(ctx, NHAN.capNST, X(8), Y(3.4), c)
    drawArrow(ctx, X(8) - fs * 2.5, Y(3.4) + fs * 1.1, X(3.2) + R * 0.95, yTren + 0.3 * U, c.ink, 2 * c.line)
    drawArrow(ctx, X(8) + fs * 2.5, Y(3.4) + fs * 1.1, X(12.8) - R * 0.95, yTren + 0.3 * U, c.ink, 2 * c.line)
  }
}

/** Hình thứ hai của hai bước tung xu: bảng Punnett, ô nào vừa trúng thì sáng lên, mỗi ô có số lần đã trúng. */
export function drawPunnett(ctx: CanvasRenderingContext2D, s: MendelState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26)
  const hai = haiTinhTrang(p.buoc)
  const N = hai ? 4 : 2
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.3)
  ctx.fillRect(0, 0, w, h)
  const tren = Math.max(h * 0.17, fs * 4.3)
  const dauHang = Math.min(fs * 2.1, h * 0.12)
  const duoi = h - fs * 0.7
  const caoO = (duoi - tren - dauHang) / N
  const rongO = Math.min(caoO * (hai ? 2.3 : 1.9), (w * 0.79) / N)
  // Mỗi giao tử là một hoặc hai đồng xu nhỏ xếp ngang; cột đầu phải đủ chỗ cho chúng.
  const rGiaoTu = Math.min(dauHang * 0.42, fs * 0.85)
  const cotDau = (hai ? 4.6 : 2.6) * rGiaoTu
  const x0 = Math.max(cotDau + 4, (w - N * rongO) / 2 + cotDau * 0.4)
  const y0 = tren + dauHang
  const tung = xemTungCay(s, p)
  const chon = tung && s.pha > NHIP.dung ? [soGiaoTu(s.me, hai), soGiaoTu(s.bo, hai)] : null
  const veGiaoTu = (g: GiaoTu, x: number, y: number, sang: boolean) => {
    const chu = [...chuGiaoTu(g, hai)]
    const r = rGiaoTu
    chu.forEach((k, i) => veXu(ctx, x + (i - (chu.length - 1) / 2) * r * 2.05, y, sang ? r * 1.12 : r, k, 1, c))
  }
  for (let i = 0; i < N; i++) {
    veGiaoTu(giaoTuThu(i, hai), x0 + (i + 0.5) * rongO, tren + dauHang * 0.45, chon?.[1] === i)
    veGiaoTu(giaoTuThu(i, hai), x0 - cotDau * 0.55, y0 + (i + 0.5) * caoO, chon?.[0] === i)
  }
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const me = giaoTuThu(i, hai)
      const bo = giaoTuThu(j, hai)
      const x = x0 + j * rongO
      const y = y0 + i * caoO
      const sang = chon?.[0] === i && chon[1] === j
      ctx.fillStyle = sang ? phaMau(ctx, c.surface, c.yellow, 0.6) : c.surface
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 1.6 * c.line
      ctx.beginPath()
      ctx.rect(x, y, rongO, caoO)
      ctx.fill()
      ctx.stroke()
      const con = kieuHinh(me, bo, hai)
      const r = Math.min(caoO * (hai ? 0.3 : 0.26), rongO * 0.16)
      if (hai) veHatDau(ctx, x + rongO * 0.23, y + caoO * 0.5, r, con, null, c)
      else veHoa(ctx, x + rongO * 0.27, y + caoO * 0.5, r, con === 1, null, c)
      ctx.fillStyle = c.text
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'center'
      const co = Math.min(fs, caoO * 0.4, rongO * 0.21)
      ctx.font = `bold ${co}px ${c.font}`
      ctx.fillText(kieuGene(me, bo, hai), x + rongO * 0.66, y + caoO * 0.36)
      ctx.font = `${co * 0.92}px ${c.font}`
      ctx.fillText(`${s.o[i * N + j]}`, x + rongO * 0.66, y + caoO * 0.72)
    }
  }
  if (chon) {
    ctx.strokeStyle = c.accent
    ctx.lineWidth = 4 * c.line
    ctx.strokeRect(x0 + chon[1] * rongO, y0 + chon[0] * caoO, rongO, caoO)
  }
  ctx.font = `bold ${fs * 0.9}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, NHAN.gtBo, x0 + (N * rongO) / 2, tren - fs * 0.75, c)
}
