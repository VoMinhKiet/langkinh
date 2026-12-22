import { createScale } from '../../../../engine/models/scale.ts'
import { formatNumber, niceTicks } from '../../../../engine/models/ticks.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawBang, drawLabel, phaMau } from '../../../../engine/views/drawing.ts'
import { veMat, type NetMat } from '../../../../engine/views/nhanVat.ts'
import { BUOC, chuMoiGiay, daXong, ketQuaPhanh, loaiChuyenDong, lucKetThuc, nhanTrenHinh, phamViToaDo, soGiotSon, toaDo, tocDoLonNhat, VACH, vanToc, type XeState } from './model.ts'

const TAU = Math.PI * 2

/** Con đường nhìn ngang: xe buýt (vị trí tính ở mũi xe), giọt sơn sau mỗi giây, trục Ox. Bước Phanh lại có vạch dừng và đàn vịt. */
export function drawXe(ctx: CanvasRenderingContext2D, s: XeState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26, h / 15)
  const L = Math.min(w * 0.2, h * 0.36) // chiều dài xe (px); chỉ là hình minh họa, không theo tỉ lệ của trục
  const dayDuong = Math.max(h * 0.11, fs * 2)
  const yDuong = h - Math.max(h * 0.28, dayDuong + fs * 2.7)
  const [xMin, xMax] = phamViToaDo(p)
  const coVit = p.buoc === BUOC.phanh
  const phai = coVit ? L * 1.05 : L * 0.35
  const sc = createScale({ xMin, xMax: xMax === xMin ? xMin + 10 : xMax, yMin: 0, yMax: 1 }, { left: L * 1.15, top: 0, width: w - L * 1.15 - phai, height: 1 })
  const chu = nhanTrenHinh(s, p)

  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.6)
  ctx.fillRect(0, 0, w, yDuong)
  ctx.fillStyle = c.ground
  ctx.fillRect(0, yDuong, w, h - yDuong)
  ctx.fillStyle = phaMau(ctx, c.surface, c.ink, 0.16)
  ctx.fillRect(0, yDuong, w, dayDuong)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  for (const y of [yDuong, yDuong + dayDuong]) {
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
  }
  ctx.stroke()
  veTruc(ctx, sc.px, xMin, xMax, yDuong + dayDuong + fs * 0.9, w, c, fs)

  if (p.buoc === BUOC.roiTram) veBienTram(ctx, sc.px(0) - L * 1.02, yDuong, L, chu.tram, c, fs)
  const lo = coVit && ketQuaPhanh(s, p) === 'lo'
  if (coVit) {
    const x = sc.px(VACH)
    ctx.strokeStyle = c.surface
    ctx.lineWidth = 6 * c.line
    ctx.beginPath()
    ctx.moveTo(x, yDuong + 2)
    ctx.lineTo(x, yDuong + dayDuong - 2)
    ctx.stroke()
    for (let i = 0; i < 3; i++) {
      // Đàn vịt lạch bạch qua đường; xe lố vạch thì cả đàn nhảy lên né.
      const nhun = Math.abs(Math.sin(s.t * 4 + i)) * L * 0.03
      veVit(ctx, x + L * (0.2 + i * 0.27), yDuong + dayDuong * 0.3 - (lo ? L * (0.62 + 0.1 * (i % 2)) : daXong(s, p) ? 0 : nhun), L * 0.13, lo, c)
    }
  }

  // Giọt sơn: mỗi giây một giọt. Hai bước đầu ghi thêm quãng đường của từng giây nếu đủ chỗ.
  const soGiot = soGiotSon(s)
  const r = Math.max(3.5, fs * 0.3)
  const yGiot = yDuong + dayDuong * 0.3
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `bold ${fs * 0.8}px ${c.font}`
  for (let k = 0; k < soGiot; k++) {
    const x = sc.px(toaDo(p, k))
    ctx.fillStyle = c.accent
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 1.4 * c.line
    ctx.beginPath()
    ctx.ellipse(x, yGiot, r * 1.35, r * 0.85, 0, 0, TAU)
    ctx.fill()
    ctx.stroke()
    if (k === 0 || p.buoc > BUOC.phanh) continue
    const truoc = sc.px(toaDo(p, k - 1))
    const nhan = chuMoiGiay(p, k)
    if (Math.abs(x - truoc) > ctx.measureText(nhan).width + 6) {
      ctx.fillStyle = c.text
      ctx.fillText(nhan, (x + truoc) / 2, yDuong + dayDuong * 0.7)
    }
  }

  const xMui = sc.px(s.x)
  const loai = loaiChuyenDong(s.v, p.a)
  const net: NetMat = lo ? 'ngac' : coVit && daXong(s, p) ? 'cuoi' : loai === 'Chậm dần đều' ? 'ngac' : 'vui'
  veXeBuyt(ctx, xMui, yDuong + dayDuong * 0.08, L, s.x - p.x0, loai === 'Chậm dần đều', net, c)

  if (p.buoc < BUOC.muiTen) {
    if (lo) return // chỗ trên nóc xe đã dành cho đàn vịt đang nhảy
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'bottom'
    const nua = ctx.measureText(chu.v).width / 2 + 4
    drawLabel(ctx, chu.v, kep(xMui - L / 2, nua, w - nua), yDuong - L * 0.6, c, c.vectorV)
    return
  }
  // Hai vectơ cùng xuất phát trên nóc xe: v nét liền ở dưới, a nét đứt ở trên. Độ dài theo tỉ lệ riêng của từng đại lượng.
  const dai = Math.min(w * 0.26, h * 0.5)
  const yv = yDuong - L * 0.68
  const ya = yv - fs * 2.2
  const x = xMui - L / 2
  const vMax = tocDoLonNhat(p)
  veVecto(ctx, x, yv, vMax > 0 ? (s.v / vMax) * dai : 0, chu.v, c.vectorV, false, w, c, fs)
  if (p.a !== 0) veVecto(ctx, x, ya, (p.a / Math.max(4, Math.abs(p.a))) * dai * 0.8, chu.a, c.vectorA, true, w, c, fs)
}

const kep = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x))

/** Trục Ox: vạch chia mét, gốc O, chiều dương sang phải. */
function veTruc(ctx: CanvasRenderingContext2D, px: (x: number) => number, xMin: number, xMax: number, y: number, w: number, c: Palette, fs: number): void {
  drawArrow(ctx, 4, y, w - 6, y, c.text, 2 * c.line)
  ctx.font = `${fs * 0.9}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.strokeStyle = c.text
  ctx.lineWidth = 2 * c.line
  for (const t of niceTicks(xMin, xMax, Math.max(3, Math.floor(w / (fs * 7)))).ticks) {
    const x = px(t)
    if (x < fs || x > w - fs * 4.2) continue // chừa chỗ cho nhãn "x (m)"
    ctx.beginPath()
    ctx.moveTo(x, y - fs * 0.3)
    ctx.lineTo(x, y + fs * 0.3)
    ctx.stroke()
    drawLabel(ctx, t === 0 ? 'O' : formatNumber(t), x, y + fs * 0.45, c)
  }
  ctx.textAlign = 'right'
  drawLabel(ctx, 'x (m)', w - 6, y + fs * 0.45, c)
}

/** Vectơ có nhãn. Vectơ rất ngắn vẫn vẽ đủ dài để thấy đầu mũi tên; bằng 0 thì chỉ còn nhãn. */
function veVecto(ctx: CanvasRenderingContext2D, x: number, y: number, dx: number, nhan: string, mau: string, dut: boolean, w: number, c: Palette, fs: number): void {
  const day = (dut ? 4 : 6) * c.line
  const toi = Math.abs(dx) < 1 ? 0 : Math.abs(dx) < day * 4 ? Math.sign(dx) * day * 4 : dx
  if (toi !== 0) {
    ctx.save()
    if (dut) ctx.setLineDash([7 * c.line, 5 * c.line])
    drawArrow(ctx, x, y, x + toi, y, mau, day)
    ctx.restore()
  }
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'bottom'
  const nua = ctx.measureText(nhan).width / 2 + 4
  drawLabel(ctx, nhan, kep(x + toi / 2, nua, w - nua), y - fs * 0.45, c, mau)
}

/** Xe buýt mũi ở x, bánh chạm đường ở y. Đang phanh thì đèn sau sáng đỏ. */
function veXeBuyt(ctx: CanvasRenderingContext2D, x: number, y: number, L: number, lan: number, phanh: boolean, net: NetMat, c: Palette): void {
  const banh = L * 0.1
  const cao = L * 0.46
  const tren = y - banh * 0.9 - cao
  ctx.save()
  ctx.translate(x - L, 0)
  ctx.lineWidth = 2.4 * c.line
  ctx.lineJoin = 'round'
  ctx.strokeStyle = c.ink
  ctx.fillStyle = c.yellow
  ctx.beginPath()
  ctx.roundRect(0, tren, L, cao, [L * 0.07, L * 0.14, L * 0.05, L * 0.05])
  ctx.fill()
  ctx.stroke()
  // Dãy cửa sổ hành khách.
  ctx.fillStyle = c.sky
  for (let i = 0; i < 3; i++) {
    ctx.beginPath()
    ctx.roundRect(L * (0.07 + i * 0.185), tren + cao * 0.17, L * 0.15, cao * 0.34, L * 0.02)
    ctx.fill()
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.moveTo(0, tren + cao * 0.72)
  ctx.lineTo(L * 0.6, tren + cao * 0.72)
  ctx.stroke()
  veMat(ctx, L * 0.8, tren + cao * 0.44, L * 0.19, net, c)
  // Đèn sau.
  ctx.fillStyle = phanh ? c.red : c.surface
  ctx.beginPath()
  ctx.roundRect(-L * 0.025, tren + cao * 0.56, L * 0.05, cao * 0.2, L * 0.015)
  ctx.fill()
  ctx.stroke()
  // Bánh xe có nan, quay theo đoạn đường đã đi.
  const goc = (lan * 1.6) % TAU
  for (const bx of [L * 0.22, L * 0.76]) {
    ctx.fillStyle = c.surface
    ctx.beginPath()
    ctx.arc(bx, y - banh, banh, 0, TAU)
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(bx - Math.cos(goc) * banh, y - banh - Math.sin(goc) * banh)
    ctx.lineTo(bx + Math.cos(goc) * banh, y - banh + Math.sin(goc) * banh)
    ctx.stroke()
  }
  ctx.restore()
}

function veBienTram(ctx: CanvasRenderingContext2D, x: number, y: number, L: number, chu: string, c: Palette, fs: number): void {
  const yBien = y - L * 0.95
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 3 * c.line
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x, yBien)
  ctx.stroke()
  ctx.font = `bold ${fs * 0.9}px ${c.font}`
  const rong = ctx.measureText(chu).width + fs
  const trai = Math.max(4, x - rong / 2)
  ctx.fillStyle = c.blue
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.roundRect(trai, yBien - fs * 1.6, rong, fs * 1.7, fs * 0.35)
  ctx.fill()
  ctx.stroke()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, chu, trai + rong / 2, yBien - fs * 0.75, c)
}

/** Con vịt nhìn ngang, chân chạm (x, y); `ngac` thì xòe cánh. */
function veVit(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, ngac: boolean, c: Palette): void {
  ctx.save()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = Math.max(1.3, r * 0.12)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.fillStyle = phaMau(ctx, c.yellow, c.red, 0.4)
  ctx.beginPath()
  for (const d of [-0.25, 0.25]) {
    ctx.moveTo(x + d * r, y - r * 0.4)
    ctx.lineTo(x + d * r, y)
    ctx.lineTo(x + (d + 0.25) * r, y)
  }
  ctx.stroke()
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.ellipse(x, y - r * 0.95, r, r * 0.65, 0, 0, TAU)
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  if (ngac) ctx.ellipse(x - r * 0.25, y - r * 1.6, r * 0.3, r * 0.65, -0.5, 0, TAU)
  else ctx.ellipse(x - r * 0.2, y - r * 0.95, r * 0.5, r * 0.28, 0.2, 0, TAU)
  ctx.fill()
  ctx.stroke()
  // Mỏ rồi tới đầu, để đầu che gốc mỏ.
  ctx.fillStyle = phaMau(ctx, c.yellow, c.red, 0.4)
  ctx.beginPath()
  ctx.ellipse(x + r * 1.25, y - r * 1.7, r * 0.4, r * 0.17, 0, 0, TAU)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.arc(x + r * 0.65, y - r * 1.85, r * 0.55, 0, TAU)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x + r * 0.68, y - r * 1.85, r * 0.5, ngac ? 'ngac' : 'vui', c)
  ctx.restore()
}

/** Hình thứ hai: đồ thị v–t. Nét đứt là cả chuyến đi, nét liền là phần đã qua, phần tô là độ dịch chuyển. */
export function drawDoThiVT(ctx: CanvasRenderingContext2D, s: XeState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = Math.min(c.fontPx, w / 26, h / 15)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.25)
  ctx.fillRect(0, 0, w, h)
  const het = lucKetThuc(p)
  const vHet = vanToc(p, het)
  const vMin = Math.min(0, p.v0, vHet)
  const vMax = Math.max(0, p.v0, vHet)
  const chuaCo = vMin === vMax
  const yBang = Math.max(42, 14 + c.fontPx * 2.4) // dưới tên hình
  const tren = yBang + fs * 5.2
  const sc = createScale({ xMin: 0, xMax: het, yMin: vMin, yMax: chuaCo ? 1 : vMax }, { left: fs * 3.6, top: tren, width: w - fs * 6, height: h - tren - fs * 2.6 })
  const [x0, y0] = [sc.px(0), sc.py(0)]

  // Diện tích giữa đồ thị và trục t. Phần dưới trục (d âm) gạch chéo thêm để không chỉ phân biệt bằng màu.
  const xT = sc.px(s.t)
  const tam = new Path2D()
  tam.moveTo(x0, y0)
  tam.lineTo(x0, sc.py(p.v0))
  tam.lineTo(xT, sc.py(s.v))
  tam.lineTo(xT, y0)
  tam.closePath()
  for (const [am, mau] of [[false, c.blue], [true, c.red]] as const) {
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, am ? y0 : 0, w, am ? h - y0 : y0)
    ctx.clip()
    ctx.fillStyle = phaMau(ctx, c.surface, mau, 0.32)
    ctx.fill(tam, 'nonzero')
    if (am) {
      ctx.clip(tam)
      ctx.strokeStyle = mau
      ctx.lineWidth = 1.3 * c.line
      ctx.beginPath()
      for (let x = -h; x < w; x += 9 * c.line) {
        ctx.moveTo(x, h)
        ctx.lineTo(x + h, 0)
      }
      ctx.stroke()
    }
    ctx.restore()
  }

  drawArrow(ctx, x0 - 6, y0, w - fs * 0.8, y0, c.ink, 2 * c.line)
  drawArrow(ctx, x0, h - fs * 1.2, x0, tren - fs * 1.1, c.ink, 2 * c.line)
  ctx.font = `${fs * 0.85}px ${c.font}`
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  for (const v of niceTicks(vMin, chuaCo ? 1 : vMax, 4).ticks) if (sc.py(v) >= tren - 1 && sc.py(v) <= h - fs) drawLabel(ctx, formatNumber(v), x0 - fs * 0.5, sc.py(v), c)
  drawLabel(ctx, 'v (m/s)', x0 + fs * 3.9, tren - fs * 0.9, c)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (const t of niceTicks(0, het, 5).ticks) if (t > 0 && sc.px(t) < w - fs * 4) drawLabel(ctx, formatNumber(t), sc.px(t), y0 + fs * 0.4, c)
  ctx.textAlign = 'right'
  drawLabel(ctx, 't (s)', w - fs * 0.6, y0 + fs * 0.4, c)

  ctx.strokeStyle = c.muted
  ctx.lineWidth = 2 * c.line
  ctx.setLineDash([6 * c.line, 6 * c.line])
  ctx.beginPath()
  ctx.moveTo(x0, sc.py(p.v0))
  ctx.lineTo(sc.px(het), sc.py(vHet))
  ctx.stroke()
  ctx.setLineDash([])
  ctx.strokeStyle = c.vectorV
  ctx.lineWidth = 4 * c.line
  ctx.beginPath()
  ctx.moveTo(x0, sc.py(p.v0))
  ctx.lineTo(xT, sc.py(s.v))
  ctx.stroke()
  ctx.fillStyle = c.yellow
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.arc(xT, sc.py(s.v), Math.max(6, fs * 0.45), 0, TAU)
  ctx.fill()
  ctx.stroke()

  const chu = nhanTrenHinh(s, p)
  drawBang(ctx, [chu.v, chu.d], fs * 0.8, yBang, c, fs * 0.95)
}
