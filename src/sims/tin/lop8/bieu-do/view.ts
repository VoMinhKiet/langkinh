import type { DiemVe, KeoDef, Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import { chuaNut, chuVua, coChu, khungPhu, nenPhang, phongChu, type Khung } from '../../../../engine/views/veTin.ts'
import { veBangTinh } from '../../../../engine/views/veBangTinh.ts'
import { BUOC, danhGia, DE, dinhTruc, LOAI, moc, phanTram, type TrangThai } from './model.ts'

type Ctx = CanvasRenderingContext2D
const mauMuc = (c: View['palette']) => [c.blue, c.red, c.green, c.yellow, c.particle2]

/** Vùng vẽ các cột (không tính tên trục). Chỉ dựa vào kích thước khung để kéo chuột tính lại được. */
function vungCot(width: number, height: number): Khung {
  const tren = Math.max(56, height * 0.24)
  const x = Math.max(width * 0.13, 66) // chừa gáy lò xo của trang vở, tên trục đứng và các số trên trục
  return { x, y: tren, w: width * 0.96 - x, h: height - tren - Math.max(38, height * 0.17) }
}

export function draw(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const d = DE[p.de]
  const co = coChu(view, 28)
  const mau = mauMuc(c)
  const u = moc(s)
  const net = danhGia(p.loai, p.de).hop ? 'vui' : 'ngac'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = c.text
  // Hai hình thì góc trên trái là nhãn tên hình: tên biểu đồ nằm bên phải nhãn, cùng một dòng.
  const yTen = view.haiHinh ? chuaNut(view) * 0.5 : Math.max(co * 1.4, h * 0.08)
  // Điện thoại một hình thì góc trên phải là nút bật bảng số liệu: tên nằm bên trái nút.
  const hep = w < 480 && !view.haiHinh
  chuVua(ctx, d.ten, w * (view.haiHinh ? 0.62 : hep ? 0.32 : 0.5), yTen, w * (view.haiHinh ? 0.7 : hep ? 0.6 : 0.9), co * 1.2, c.font, true)
  if (p.loai === LOAI.tron) {
    const r = Math.min(w * 0.24, (h - yTen - co * 2) / 2)
    const [x, y] = [w * 0.3, yTen + co * 1.2 + r]
    const pt = phanTram(s.v)
    let goc = -Math.PI / 2
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2.2 * c.line
    ctx.lineJoin = 'round'
    s.v.forEach((v, i) => {
      if (v <= 0) return
      const g2 = goc + ((v / s.tong) * Math.PI * 2) * u
      ctx.fillStyle = phaMau(ctx, mau[i], c.surface, 0.25)
      ctx.beginPath()
      if (v < s.tong) ctx.moveTo(x, y)
      ctx.arc(x, y, r, goc, g2)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
      if (u > 0.95 && v / s.tong > 0.05) {
        const m = (goc + g2) / 2
        ctx.fillStyle = c.text
        chuVua(ctx, `${pt[i]}%`, x + Math.cos(m) * r * 0.68, y + Math.sin(m) * r * 0.68, r * 0.5, co * 1.05, c.font, true)
      }
      goc = g2
    })
    // Chú giải: ô màu, tên và phần trăm.
    const x1 = w * 0.6
    const cao = Math.min(co * 2.2, (r * 2) / 5)
    ctx.textAlign = 'left'
    d.muc.forEach((ten, i) => {
      const yy = y - cao * 2 + i * cao
      ctx.fillStyle = phaMau(ctx, mau[i], c.surface, 0.25)
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 1.8 * c.line
      ctx.beginPath()
      ctx.rect(x1, yy - co * 0.5, co, co)
      ctx.fill()
      ctx.stroke()
      ctx.fillStyle = c.text
      chuVua(ctx, `${ten}: ${pt[i]}%`, x1 + co * 1.6, yy, w - x1 - co * 2, co, c.font)
    })
    if (s.tong === 0) veMat(ctx, x, y, r * 0.5, 'ngu', c)
    return
  }
  const k = vungCot(w, h)
  const vach = dinhTruc(s.v, p.buoc === BUOC.tuThu)
  const dinh = vach[vach.length - 1]
  const yS = (v: number) => k.y + k.h * (1 - v / dinh)
  ctx.lineWidth = 1.2 * c.line
  ctx.textAlign = 'right'
  phongChu(ctx, c, co * 0.95)
  for (const v of vach) {
    ctx.strokeStyle = c.grid
    ctx.beginPath()
    ctx.moveTo(k.x, yS(v))
    ctx.lineTo(k.x + k.w, yS(v))
    ctx.stroke()
    ctx.fillStyle = c.muted
    ctx.fillText(String(v), k.x - co * 0.5, yS(v))
  }
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.beginPath()
  ctx.moveTo(k.x, k.y - 6)
  ctx.lineTo(k.x, k.y + k.h)
  ctx.lineTo(k.x + k.w, k.y + k.h)
  ctx.stroke()
  // Tên trục.
  ctx.fillStyle = c.muted
  // Tên trục đứng viết ngang ở đầu trục: đọc không phải nghiêng đầu, cũng không đè gáy sổ.
  phongChu(ctx, c, co, true)
  ctx.textAlign = 'left'
  ctx.fillText(d.cot2, k.x - co * 1.6, k.y - co * 1.35)
  ctx.textAlign = 'center'
  const o = k.w / 5
  ctx.fillText(d.cot1, k.x + k.w / 2, Math.min(h - co * 0.7, k.y + k.h + co * 2.3))
  const xO = (i: number) => k.x + (i + 0.5) * o
  if (p.loai === LOAI.doan) {
    const toi = u * 4
    ctx.strokeStyle = c.blue
    ctx.lineWidth = 4 * c.line
    ctx.lineJoin = 'round'
    ctx.beginPath()
    s.v.forEach((v, i) => {
      if (i <= toi) ctx.lineTo(xO(i), yS(v))
      else if (i - 1 < toi) ctx.lineTo(xO(toi), yS(s.v[i - 1] + (v - s.v[i - 1]) * (toi - i + 1)))
    })
    ctx.stroke()
    s.v.forEach((v, i) => {
      if (i > toi + 1e-6) return
      const r = Math.min(o * 0.2, co * 0.95)
      ctx.fillStyle = phaMau(ctx, c.surface, c.blue, 0.35)
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 2 * c.line
      ctx.beginPath()
      ctx.arc(xO(i), yS(v), r, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
      veMat(ctx, xO(i), yS(v), r * 0.85, net, c)
    })
  } else {
    s.v.forEach((v, i) => {
      const y = yS(v * u)
      const cw = o * 0.6
      ctx.fillStyle = phaMau(ctx, mau[i], c.surface, 0.25)
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 2.2 * c.line
      ctx.beginPath()
      ctx.rect(xO(i) - cw / 2, y, cw, k.y + k.h - y)
      ctx.fill()
      ctx.stroke()
      const r = Math.min(cw * 0.42, co * 1.4)
      if (k.y + k.h - y > r * 2.2) veMat(ctx, xO(i), y + r * 1.15, r, net, c)
    })
  }
  s.v.forEach((v, i) => {
    ctx.textAlign = 'center'
    ctx.fillStyle = c.text
    if (u > 0.95 || (p.loai === LOAI.doan && i <= u * 4)) {
      // Điểm sát mép trên thì số ghi bên dưới điểm để không đè tên biểu đồ.
      const tren = p.loai === LOAI.doan ? co * 1.7 : co * 0.8
      chuVua(ctx, String(v), xO(i), yS(v) - tren < yTen + co * 1.3 ? yS(v) + co * 1.7 : yS(v) - tren, o, co * 1.1, c.font, true)
    }
    chuVua(ctx, d.muc[i], xO(i), k.y + k.h + co * 0.95, o * 0.96, co, c.font)
  })
}

/** Hình thứ hai: bảng số liệu, mỗi hàng cùng màu với cột của nó. */
export function drawPhu(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  nenPhang(ctx, view)
  const c = view.palette
  const d = DE[p.de]
  const mau = mauMuc(c)
  veBangTinh(ctx, khungPhu(view), {
    rongCot: [1.6, 1],
    soHang: 6,
    o: (cot, hang) => (hang === 0 ? { chu: cot === 0 ? d.cot1 : d.cot2, dam: true, giua: true, nen: phaMau(ctx, c.surface, c.accent, 0.22) } : { chu: cot === 0 ? d.muc[hang - 1] : String(s.v[hang - 1]), so: cot === 1, nen: phaMau(ctx, c.surface, mau[hang - 1], 0.22) }),
  }, c)
}

const cotTai = (d: DiemVe): number => {
  const k = vungCot(d.width, d.height)
  return Math.floor((d.x - k.x) / (k.w / 5))
}
/** Kéo lên xuống trong một cột để đổi số của cột đó (chỉ ở bước Tự thử, biểu đồ cột và đoạn thẳng). */
export const keo: KeoDef<TrangThai> = {
  tim(_s, p, d) {
    const k = vungCot(d.width, d.height)
    const i = cotTai(d)
    return p.buoc === BUOC.tuThu && p.loai !== LOAI.tron && i >= 0 && i < 5 && d.y > k.y - 20 && d.y < k.y + k.h + 6 ? `v${i + 1}` : null
  },
  toi(s, p, ten, d) {
    const k = vungCot(d.width, d.height)
    const vach = dinhTruc(s.v, true)
    const v = Math.round((1 - (d.y - k.y) / k.h) * vach[vach.length - 1])
    return { ...p, [ten]: Math.max(0, Math.min(vach[vach.length - 1], v)) }
  },
}
