import { createScale, type Scale } from '../../../../engine/models/scale.ts'
import { formatNumber, niceTicks } from '../../../../engine/models/ticks.ts'
import type { DiemVe, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawLabel, phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import { bangBienThien, BUOC, daToi, diem, giaTri, khungVe, nhanSan, nhanXet, SAN, vietHamSo, viTriBong, xBay, type ParabolState } from './model.ts'

const so = (v: number) => formatNumber(v)
const TAU = Math.PI * 2
const coChu = (w: number, h: number, c: Palette) => Math.min(c.fontPx, w / 26, h / 15)
/** Dải trên cùng dành cho tên hình và nút mở hình thứ hai. */
const DAI_TREN = 50
/** Chữ và bảng ở góc trên phải nằm dưới tên hình và nút, cả khi máy chiếu phóng to chúng. */
const duoiNut = (c: Palette) => Math.max(DAI_TREN, 18 + c.fontPx * 2.4)
const doiThi = (w: number, h: number, s: ParabolState, p: Params): Scale => createScale(khungVe(s, p), { left: 0, top: DAI_TREN, width: w, height: h - DAI_TREN })
function doiSan(w: number, h: number): Scale & { dat: number } {
  const dat = h - Math.max(26, h * 0.12)
  return { ...createScale({ xMin: SAN.xMin, xMax: SAN.xMax, yMin: 0, yMax: SAN.yMax }, { left: 0, top: DAI_TREN, width: w, height: dat - DAI_TREN }), dat }
}

/** Tọa độ thật dưới con trỏ, trên sân bóng hoặc trên đồ thị tùy bước. */
export function toaDo(s: ParabolState, p: Params, d: DiemVe): [number, number] {
  const sc = p.buoc === BUOC.doThi ? doiThi(d.width, d.height, s, p) : doiSan(d.width, d.height)
  return [sc.x(d.x), sc.y(d.y)]
}

/** Vật kéo được: đỉnh I hoặc điểm M (kéo M′ cũng được). */
export function timVat(s: ParabolState, p: Params, d: DiemVe): 'I' | 'M' | null {
  if (p.buoc === BUOC.heSo) return null
  const sc = p.buoc === BUOC.doThi ? doiThi(d.width, d.height, s, p) : doiSan(d.width, d.height)
  const gan = (x: number, y: number) => Math.hypot(d.x - sc.px(x), d.y - sc.py(y)) < 26
  if (p.buoc !== BUOC.nem && (gan(s.xM, s.yM) || (p.buoc === BUOC.doiXung && gan(2 * s.xI - s.xM, s.yM)))) return 'M'
  return p.buoc !== BUOC.doiXung && s.a !== 0 && gan(s.xI, s.yI) ? 'I' : null
}

/** Sân bóng rổ: bạn nhỏ ném bóng, đường bay, rổ. Mỗi bước thêm đúng một thứ cần nhìn. */
export function drawSan(ctx: CanvasRenderingContext2D, s: ParabolState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = coChu(w, h, c)
  const sc = doiSan(w, h)
  const chu = nhanSan(s, p)
  const f = (x: number) => giaTri(s.a, s.b, s.c, x)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.6)
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = c.ground
  ctx.fillRect(0, sc.dat, w, h - sc.dat)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, sc.dat)
  ctx.lineTo(w, sc.dat)
  ctx.stroke()
  veNguoi(ctx, sc, s.c, daToi(s) && s.nem.kieu !== 'vao' ? 'ngac' : daToi(s) ? 'cuoi' : 'vui', c)
  veCotRo(ctx, sc, c)

  // Đường bay dự kiến (nét đứt mảnh) và phần bóng đã đi qua (chấm tròn đều theo phương ngang).
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, 0, w, sc.dat)
  ctx.clip()
  ctx.strokeStyle = c.accent
  ctx.lineWidth = 2 * c.line
  ctx.setLineDash([6 * c.line, 6 * c.line])
  ctx.beginPath()
  for (let x = 0; x <= s.nem.x; x += 0.05) ctx.lineTo(sc.px(x), sc.py(f(x)))
  ctx.stroke()
  ctx.setLineDash([])
  ctx.fillStyle = c.accent
  for (let x = 0; x <= xBay(s) + 1e-6; x += 0.4) {
    ctx.beginPath()
    ctx.arc(sc.px(x), sc.py(f(x)), 3.6 * c.line, 0, TAU)
    ctx.fill()
  }
  ctx.restore()

  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  const r = 5.5 * c.line
  const yChan = (sc.dat + h) / 2
  if (p.buoc === BUOC.doiXung) {
    const [xi, y, trai, phai] = [sc.px(s.xI), sc.py(s.yM), sc.px(s.xM), sc.px(2 * s.xI - s.xM)]
    // Phần đường bay sau rổ vẫn thuộc parabol: vẽ mờ để M′ luôn nằm trên một đường.
    ctx.strokeStyle = c.muted
    ctx.lineWidth = 1.6 * c.line
    ctx.setLineDash([3 * c.line, 5 * c.line])
    ctx.beginPath()
    for (let x = s.nem.x; x <= SAN.xMax && f(x) > 0; x += 0.05) ctx.lineTo(sc.px(x), sc.py(f(x)))
    ctx.stroke()
    ctx.strokeStyle = c.green
    ctx.lineWidth = 2.4 * c.line
    ctx.setLineDash([9 * c.line, 6 * c.line])
    ctx.beginPath()
    ctx.moveTo(xi, DAI_TREN)
    ctx.lineTo(xi, sc.dat)
    ctx.stroke()
    ctx.setLineDash([])
    if (phai - trai > 1) {
      ctx.strokeStyle = c.blue
      ctx.lineWidth = 2 * c.line
      ctx.beginPath()
      ctx.moveTo(trai, y)
      ctx.lineTo(phai, y)
      ctx.stroke()
      if (xi - trai > fs * 3.4) for (const x of [(trai + xi) / 2, (phai + xi) / 2]) drawLabel(ctx, chu.cachTruc, x, y + fs * 0.95, c)
    }
    drawLabel(ctx, chu.truc, xi, yChan, c, c.green)
    cham(ctx, xi, sc.py(s.yI), r, c.green, c.ink, 'vuong', c.line)
    drawLabel(ctx, chu.dinh, xi + (sc.py(s.yI) < DAI_TREN + fs * 2 ? fs * 4.2 : 0), sc.py(s.yI) - fs * 1.1, c, c.green)
    vongKeo(ctx, trai, y, r * 2.4, c)
    cham(ctx, phai, y, r * 1.3, c.surface, c.ink, 'thoi', c.line)
    cham(ctx, trai, y, r * 1.3, c.blue, c.ink, 'thoi', c.line)
    if (phai - trai > fs * 2) {
      drawLabel(ctx, 'M', trai - fs * 1.1, y - fs * 0.7, c, c.blue)
      drawLabel(ctx, 'M′', phai + fs * 1.3, y - fs * 0.7, c, c.blue)
    }
  }
  if (p.buoc === BUOC.heSo) {
    const x = sc.px(0)
    drawArrow(ctx, x, sc.dat, x, sc.py(s.c) + fs * 1.1, c.blue, 2.2 * c.line)
    ctx.textAlign = 'left'
    drawLabel(ctx, chu.tay, x + fs * 0.6, (sc.dat + sc.py(s.c)) / 2, c, c.blue)
    ctx.font = `bold ${fs * 1.15}px ${c.font}`
    drawLabel(ctx, chu.hamSo, fs, duoiNut(c) + fs * 0.4, c, c.accent)
    ctx.font = `bold ${fs}px ${c.font}`
    ctx.textAlign = 'center'
  }
  drawLabel(ctx, '0', sc.px(0), yChan, c)
  drawLabel(ctx, chu.roXa, sc.px(SAN.roX), yChan, c)

  // Bóng vẽ sau cùng, lưới rổ vẽ đè lên khi bóng rơi qua.
  const [bx, by] = viTriBong(s)
  const rb = Math.max(10, sc.lenX(0.19))
  veBong(ctx, sc.px(bx), Math.min(sc.py(by), sc.dat - rb), rb, daToi(s) ? (s.nem.kieu === 'vao' ? 'cuoi' : 'ngac') : 'vui', c)
  veLuoi(ctx, sc, c)
  if (p.buoc === BUOC.nem) {
    const [x, y] = [sc.px(s.xI), sc.py(s.yI)]
    vongKeo(ctx, x, y, r * 2.4, c)
    cham(ctx, x, y, r * 1.2, c.green, c.ink, 'vuong', c.line)
    // Tên đỉnh nằm phía trên, bóng bay ngang dưới không che chữ; đỉnh sát mép trên thì mới đưa xuống dưới.
    const yTen = y - Math.max(r * 2.4, rb) - fs * 0.9
    drawLabel(ctx, chu.dinh, x, yTen < DAI_TREN * 0.5 ? y + fs * 2 : yTen, c, c.green)
  }
}

/** Vòng nét đứt quanh vật kéo được. */
function vongKeo(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: Palette): void {
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.4 * c.line
  ctx.setLineDash([3 * c.line, 3 * c.line])
  ctx.beginPath()
  ctx.arc(x, y, r, 0, TAU)
  ctx.stroke()
  ctx.setLineDash([])
}

/** Bạn nhỏ đứng sau vạch 0, tay giơ tới độ cao c. */
function veNguoi(ctx: CanvasRenderingContext2D, sc: ReturnType<typeof doiSan>, c0: number, net: 'vui' | 'cuoi' | 'ngac', c: Palette): void {
  const cao = sc.dat - sc.py(c0)
  const x = sc.px(0) - Math.max(20, cao * 0.3)
  const y = (k: number) => sc.dat - cao * k
  const r = Math.min(cao * 0.17, 24)
  ctx.lineCap = 'round'
  const que = (x1: number, y1: number, x2: number, y2: number, mau: string, day: number) => {
    for (const [m, d] of [[c.ink, day + 3 * c.line], [mau, day]] as const) {
      ctx.strokeStyle = m
      ctx.lineWidth = d
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
    }
  }
  const day = Math.max(5, cao * 0.07)
  const da = phaMau(ctx, c.surface, c.yellow, 0.55)
  que(x - r * 0.35, y(0.3), x - r * 0.45, sc.dat - day / 2, c.blue, day)
  que(x + r * 0.35, y(0.3), x + r * 0.45, sc.dat - day / 2, c.blue, day)
  que(x + r * 0.5, y(0.5), sc.px(0) - 8, y(1) + 8, da, day * 0.9)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.fillStyle = phaMau(ctx, c.red, c.surface, 0.15)
  ctx.beginPath()
  ctx.roundRect(x - r * 0.75, y(0.58), r * 1.5, cao * 0.32, r * 0.4)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = da
  ctx.beginPath()
  ctx.arc(x, y(0.72), r, 0, TAU)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x, y(0.72), r, net, c)
  ctx.lineCap = 'butt'
}

/** Cột, bảng rổ (nhìn nghiêng). */
function veCotRo(ctx: CanvasRenderingContext2D, sc: ReturnType<typeof doiSan>, c: Palette): void {
  const xCot = sc.px(SAN.bangX + 0.65)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 6 * c.line
  ctx.beginPath()
  ctx.moveTo(xCot, sc.dat)
  ctx.lineTo(xCot, sc.py(3.5))
  ctx.lineTo(sc.px(SAN.bangX), sc.py(3.5))
  ctx.stroke()
  ctx.fillStyle = c.surface
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.roundRect(sc.px(SAN.bangX), sc.py(SAN.bangTren), 8 * c.line, sc.lenY(SAN.bangTren - SAN.bangDuoi), 3)
  ctx.fill()
  ctx.stroke()
}

/** Vành và lưới rổ. */
function veLuoi(ctx: CanvasRenderingContext2D, sc: ReturnType<typeof doiSan>, c: Palette): void {
  const [x1, x2, y] = [sc.px(SAN.roX - 0.34), sc.px(SAN.roX + 0.34), sc.py(SAN.roY)]
  const cao = sc.lenY(0.62)
  const thu = (x2 - x1) * 0.2
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.2 * c.line
  ctx.beginPath()
  for (let i = 0; i <= 4; i++) {
    const [tren, duoi] = [x1 + ((x2 - x1) * i) / 4, x1 + thu + ((x2 - x1 - 2 * thu) * i) / 4]
    ctx.moveTo(tren, y)
    ctx.lineTo(duoi, y + cao)
  }
  for (const k of [0.35, 0.7]) {
    ctx.moveTo(x1 + thu * k, y + cao * k)
    ctx.lineTo(x2 - thu * k, y + cao * k)
  }
  ctx.stroke()
  for (const [m, d] of [[c.ink, 6], [c.red, 3.4]] as const) {
    ctx.strokeStyle = m
    ctx.lineWidth = d * c.line
    ctx.beginPath()
    ctx.moveTo(x1, y)
    ctx.lineTo(sc.px(SAN.bangX), y)
    ctx.stroke()
  }
}

function veBong(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, net: 'vui' | 'cuoi' | 'ngac', c: Palette): void {
  ctx.fillStyle = phaMau(ctx, c.yellow, c.red, 0.45)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.beginPath()
  ctx.arc(x, y, r, 0, TAU)
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x, y, r, net, c)
}

/** Bảng biến thiên như SGK và hai khoảng đồng biến, nghịch biến. */
export function drawBienThien(ctx: CanvasRenderingContext2D, s: ParabolState, _p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = coChu(w, h, c)
  const bang = bangBienThien(s)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.25)
  ctx.fillRect(0, 0, w, h)
  const [trai, phai, tren] = [fs * 1.2, w - fs * 1.2, duoiNut(c) + fs * 0.3]
  // Hình thấp (máy chiếu, điện thoại) thì bỏ hai dòng chữ dưới bảng để mũi tên đủ chỗ dốc lên, dốc xuống.
  const coChuDuoi = h - tren > fs * 13
  const duoi = h - fs * (coChuDuoi ? 4.4 : 0.8)
  const cotX = trai + fs * 2.6
  const hang = tren + fs * (coChuDuoi ? 2.2 : 1.7)
  ctx.fillStyle = c.surface
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.8 * c.line
  ctx.beginPath()
  ctx.rect(trai, tren, phai - trai, duoi - tren)
  ctx.fill()
  ctx.moveTo(trai, hang)
  ctx.lineTo(phai, hang)
  ctx.moveTo(cotX, tren)
  ctx.lineTo(cotX, duoi)
  ctx.stroke()
  ctx.font = `bold ${fs * 1.1}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  drawLabel(ctx, 'x', (trai + cotX) / 2, (tren + hang) / 2, c)
  drawLabel(ctx, 'y', (trai + cotX) / 2, (hang + duoi) / 2, c)
  const X = (i: number) => cotX + fs * 1.9 + ((phai - cotX - fs * 3.8) * i) / (bang.x.length - 1)
  const [cao, thap] = [hang + fs * 1.2, duoi - fs * 1.2]
  // Mốc i ở trên hay ở dưới tùy mũi tên kề nó.
  const Y = (i: number) => {
    const k = i === 0 ? bang.chieu[0] : bang.chieu[i - 1]
    return k === 'ngang' ? (cao + thap) / 2 : (k === 'xuong') === (i === 0) ? cao : thap
  }
  bang.x.forEach((chu, i) => {
    const giua = bang.x.length === 3 && i === 1
    drawLabel(ctx, chu, X(i), (tren + hang) / 2, c, giua ? c.green : c.text)
    drawLabel(ctx, bang.y[i], X(i), Y(i), c, giua ? c.green : c.text)
    if (i === 0) return
    const [x1, y1, x2, y2] = [X(i - 1), Y(i - 1), X(i), Y(i)]
    const [lx, ly] = [fs * 2.1, Math.sign(y2 - y1) * fs * 0.5]
    drawArrow(ctx, x1 + lx, y1 + ly, x2 - lx, y2 - ly, c.accent, 2.4 * c.line)
  })
  ctx.font = `${fs}px ${c.font}`
  if (coChuDuoi && s.a !== 0) nhanXet(s).slice(2, 4).forEach((d, i) => drawLabel(ctx, d, w / 2, duoi + fs * (1.3 + i * 1.5), c))
}

/** Đồ thị trên hệ trục: parabol, trục đối xứng, đỉnh I, giao điểm với hai trục, điểm M; kèm nhận xét bằng chữ. Ba bước ném bóng: tô đậm phần bóng đã bay. */
export function drawDoThi(ctx: CanvasRenderingContext2D, s: ParabolState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = coChu(w, h, c)
  const nem = p.buoc !== BUOC.doThi
  const coM = !nem || p.buoc === BUOC.doiXung
  const { xMin: X_MIN, xMax: X_MAX, yMin: Y_MIN, yMax: Y_MAX } = khungVe(s, p)
  const sc = doiThi(w, h, s, p)
  const ox = sc.px(0)
  const oy = sc.py(0)

  // Lưới.
  ctx.font = `${fs * 0.9}px ${c.font}`
  ctx.strokeStyle = c.grid
  ctx.lineWidth = c.line
  ctx.beginPath()
  const vachX = niceTicks(X_MIN, X_MAX, w < 500 ? 4 : 8).ticks
  const vachY = niceTicks(Y_MIN, Y_MAX, h < 300 ? 4 : 8).ticks
  // Mỗi khoảng chia thêm một đường lưới ở giữa.
  const nuaX = (vachX[1] - vachX[0]) / 2
  for (let x = vachX[0] - nuaX; x < X_MAX; x += nuaX) {
    ctx.moveTo(sc.px(x), DAI_TREN)
    ctx.lineTo(sc.px(x), h)
  }
  for (const y of vachY) {
    ctx.moveTo(0, sc.py(y))
    ctx.lineTo(w, sc.py(y))
  }
  ctx.stroke()

  // Hai trục và số trên trục.
  drawArrow(ctx, 0, oy, w - 4, oy, c.text, 2 * c.line)
  drawArrow(ctx, ox, h, ox, DAI_TREN - 6, c.text, 2 * c.line)
  ctx.fillStyle = c.muted
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  for (const t of vachX) {
    if (t !== 0 && t > X_MIN && t < X_MAX * 0.95) ctx.fillText(so(t), sc.px(t), oy + fs * 0.3)
  }
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  for (const t of vachY) {
    if (t !== 0 && t > Y_MIN && t < Y_MAX * 0.95) ctx.fillText(so(t), ox - fs * 0.4, sc.py(t))
  }
  ctx.fillStyle = c.text
  ctx.textBaseline = 'top'
  ctx.fillText('O', ox - fs * 0.4, oy + fs * 0.3)
  ctx.fillText('x', w - fs * 0.5, oy + fs * 0.5)
  ctx.fillText('y', ox - fs * 0.7, DAI_TREN - 4)

  // Trục đối xứng (nét đứt).
  if (s.a !== 0) {
    ctx.strokeStyle = c.green
    ctx.lineWidth = 2 * c.line
    ctx.setLineDash([8 * c.line, 6 * c.line])
    ctx.beginPath()
    ctx.moveTo(sc.px(s.xI), DAI_TREN)
    ctx.lineTo(sc.px(s.xI), h)
    ctx.stroke()
    ctx.setLineDash([])
  }

  // Đồ thị.
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, DAI_TREN, w, h)
  ctx.clip()
  ctx.strokeStyle = c.accent
  ctx.lineWidth = (nem ? 1.8 : 3.5) * c.line
  if (nem) ctx.setLineDash([6 * c.line, 5 * c.line])
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (let px = 0; px <= w; px += 2) {
    const y = sc.py(giaTri(s.a, s.b, s.c, sc.x(px)))
    if (px === 0) ctx.moveTo(px, y)
    else ctx.lineTo(px, y)
  }
  ctx.stroke()
  ctx.setLineDash([])
  if (nem) {
    ctx.lineWidth = 4.5 * c.line
    ctx.beginPath()
    for (let px = ox; px <= sc.px(xBay(s)); px += 1) ctx.lineTo(px, sc.py(giaTri(s.a, s.b, s.c, sc.x(px))))
    ctx.stroke()
  }
  ctx.restore()

  // Điểm M chạy trên đồ thị, có đường gióng xuống hai trục.
  const mx = sc.px(s.xM)
  const my = sc.py(s.yM)
  if (coM && s.yM <= Y_MAX && s.yM >= Y_MIN) {
    ctx.strokeStyle = c.blue
    ctx.lineWidth = 1.5 * c.line
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(mx, oy)
    ctx.lineTo(mx, my)
    ctx.lineTo(ox, my)
    ctx.stroke()
    ctx.setLineDash([])
  }

  // Các điểm đặc biệt: hình dạng khác nhau (tròn: giao điểm, vuông: đỉnh, thoi: M), không chỉ khác màu.
  const r = 5 * c.line
  for (const x of s.nghiem) cham(ctx, sc.px(x), oy, r, c.red, c.ink, 'tron', c.line)
  cham(ctx, ox, sc.py(s.c), r, c.red, c.ink, 'tron', c.line)
  if (s.a !== 0) cham(ctx, sc.px(s.xI), sc.py(s.yI), r * 1.1, c.green, c.ink, 'vuong', c.line)
  if (coM) cham(ctx, mx, my, r * 1.3, c.blue, c.ink, 'thoi', c.line)
  if (nem && !daToi(s)) veBong(ctx, sc.px(xBay(s)), sc.py(giaTri(s.a, s.b, s.c, xBay(s))), 9, 'vui', c)

  ctx.font = `bold ${fs}px ${c.font}`
  if (s.a !== 0 && s.yI > Y_MIN && s.yI < Y_MAX && s.xI > X_MIN && s.xI < X_MAX) {
    // Nhãn đỉnh nằm phía ngoài bề lõm để không đè lên parabol.
    ctx.textAlign = sc.px(s.xI) > w * 0.8 ? 'right' : sc.px(s.xI) < w * 0.2 ? 'left' : 'center'
    ctx.textBaseline = s.a > 0 ? 'top' : 'bottom'
    drawLabel(ctx, `I${diem(s.xI, s.yI)}`, sc.px(s.xI), sc.py(s.yI) + (s.a > 0 ? 1 : -1) * fs * 0.8, c, c.green)
  }
  if (coM && s.yM > Y_MIN && s.yM < Y_MAX) {
    // Bước Đối xứng M luôn ở nửa trái của parabol nên nhãn đặt bên trái.
    const trai = nem || mx > w * 0.8
    ctx.textAlign = trai ? 'right' : 'left'
    ctx.textBaseline = 'middle'
    drawLabel(ctx, `M${diem(s.xM, s.yM)}`, mx + (trai ? -1 : 1) * fs * 0.9, my, c, c.blue)
  }

  // Khung chữ đặt ở góc ít bị parabol và các điểm đi qua nhất. Màn hình hẹp chỉ ghi công thức, số liệu còn lại xem ở bảng số đo.
  const tieuDe = vietHamSo(s.a, s.b, s.c)
  const cacDong = !nem && w >= 500 ? nhanXet(s) : []
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.font = `${fs * 0.95}px ${c.font}`
  let rong = 0
  for (const d of cacDong) rong = Math.max(rong, rongChu(ctx, d))
  ctx.font = `bold ${fs * 1.2}px ${c.font}`
  rong = Math.max(rong, rongChu(ctx, tieuDe)) + fs * 1.6
  const cao = fs * (2.4 + cacDong.length * 1.4)
  const [gx, gy] = gocTrong(s, sc, w, h, rong, cao, duoiNut(c))
  ctx.fillStyle = c.surface
  ctx.globalAlpha = 0.85
  ctx.fillRect(gx, gy, rong, cao)
  ctx.globalAlpha = 1
  drawLabel(ctx, tieuDe, gx + fs * 0.8, gy + fs * 0.5, c, c.accent)
  ctx.font = `${fs * 0.95}px ${c.font}`
  cacDong.forEach((d, i) => drawLabel(ctx, d, gx + fs * 0.8, gy + fs * (2.2 + i * 1.4), c))
}

/** Góc (trái trên, phải trên, trái dưới, phải dưới) mà khung rong × cao che ít đồ thị và điểm đặc biệt nhất. */
function gocTrong(s: ParabolState, sc: Scale, w: number, h: number, rong: number, cao: number, tren: number): [number, number] {
  let chon: [number, number] = [0, tren]
  let itNhat = Infinity
  for (const [gx, gy] of [[0, tren], [w - rong, tren], [0, h - cao], [w - rong, h - cao]] as [number, number][]) {
    const trong = (px: number, py: number, le: number) => px > gx - le && px < gx + rong + le && py > gy - le && py < gy + cao + le
    let diemPhat = 0
    for (let px = 0; px <= w; px += 6) if (trong(px, sc.py(giaTri(s.a, s.b, s.c, sc.x(px))), 0)) diemPhat++
    if (trong(sc.px(s.xI), sc.py(s.yI), 40)) diemPhat += 200
    if (trong(sc.px(s.xM), sc.py(s.yM), 40)) diemPhat += 100
    if (diemPhat < itNhat) {
      itNhat = diemPhat
      chon = [gx, gy]
    }
  }
  return chon
}

function cham(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  mau: string,
  vien: string,
  hinh: 'tron' | 'vuong' | 'thoi',
  net: number,
): void {
  ctx.fillStyle = mau
  ctx.strokeStyle = vien
  ctx.lineWidth = 1.8 * net
  ctx.beginPath()
  if (hinh === 'tron') ctx.arc(x, y, r, 0, Math.PI * 2)
  else if (hinh === 'vuong') ctx.rect(x - r, y - r, 2 * r, 2 * r)
  else {
    ctx.moveTo(x, y - r)
    ctx.lineTo(x + r, y)
    ctx.lineTo(x, y + r)
    ctx.lineTo(x - r, y)
    ctx.closePath()
  }
  ctx.fill()
  ctx.stroke()
}
