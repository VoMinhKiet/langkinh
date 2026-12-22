import { sangBuocSau } from '../../../../engine/models/tungDong.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { mauChu, phaMau } from '../../../../engine/views/drawing.ts'
import { veDau, veDauDungSai, veLaptop, veMayChu, veRouter, veThu } from '../../../../engine/views/veDoVat.ts'
import { chuaNut, chuVua, coChu, nenPhang, phongChu, phongMa, PHONG_MA, veKhung } from '../../../../engine/views/veTin.ts'
import { BUOC, CHU, ghepThu, IP_GUI, IP_NHAN, LIEN_KET, NHIP, THU, trangThaiGoi, type Canh, type Nut, type TrangThai } from './model.ts'

type Ctx = CanvasRenderingContext2D
/** Chỗ đặt các máy, theo tỉ lệ của khung. */
const CHO: Record<Nut, readonly [number, number]> = { A: [0.12, 0.45], R1: [0.31, 0.45], R2: [0.69, 0.45], R3: [0.4, 0.77], R4: [0.6, 0.77], B: [0.88, 0.45], DNS: [0.5, 0.3] }

/** Phong bì có số thứ tự. */
function vePhongBi(ctx: Ctx, x: number, y: number, r: number, so: number, c: Palette, mau: string): void {
  veThu(ctx, x, y, r, c, phaMau(ctx, mau, c.surface, 0.35))
  if (so <= 0) return
  ctx.save()
  ctx.fillStyle = c.surface
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.6 * c.line
  ctx.beginPath()
  ctx.arc(x, y + r * 0.12, r * 0.48, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  phongChu(ctx, c, r * 0.72, true)
  ctx.fillText(String(so), x, y + r * 0.15)
  ctx.restore()
}
const mauGoi = (so: number, c: Palette): string => [c.blue, c.yellow, c.green, c.red, c.accent, c.particle2][(so - 1) % 6]

function veHaiMay(ctx: Ctx, view: View, cd: Canh, co: number, r: number): void {
  const { width: w, height: h, palette: c } = view
  for (const [nut, ten, ip] of [['A', CHU.mayGui, IP_GUI], ['B', CHU.mayNhan, IP_NHAN]] as const) {
    const [x, y] = [CHO[nut][0] * w, CHO[nut][1] * h]
    if (nut === 'A') veLaptop(ctx, x, y, r, 'vui', c)
    else veMayChu(ctx, x, y, r * 0.9, cd.nhan === 'Đủ thư' ? 'cuoi' : 'vui', c)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = c.text
    chuVua(ctx, ten, x, y + r * 1.22, w * 0.225, co, c.font, true)
    if (cd.hienIp) {
      ctx.fillStyle = mauChu(ctx, c.accent, c)
      chuVua(ctx, ip, x, y + r * 1.22 + co * 1.3, w * 0.225, co * 0.92, PHONG_MA, true)
    }
  }
}

function veDiaChi(ctx: Ctx, s: TrangThai, view: View, cd: Canh, co: number): void {
  const { width: w, height: h, palette: c } = view
  const r = Math.min(w * 0.1, h * 0.17)
  veHaiMay(ctx, view, cd, co, r)
  const [xa, ya] = [CHO.A[0] * w, CHO.A[1] * h]
  // Bạn An ngồi trên đầu máy; lá thư chờ gửi bên cạnh.
  veDau(ctx, xa, ya - r * 1.35, r * 0.5, cd.hienIp ? 'vui' : 'ngac', c)
  const u = sangBuocSau(s, NHIP, 0.7)
  veThu(ctx, xa + r * 1.75, ya + r * 0.1, r * 0.5, c, phaMau(ctx, c.yellow, c.surface, 0.4))
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (!cd.hienIp) {
    ctx.fillStyle = mauChu(ctx, c.red, c)
    phongChu(ctx, c, r * 0.9, true)
    ctx.fillText('?', xa + r * 1.75, ya - r * 0.95)
  }
  // Đường mạng mờ giữa hai máy.
  ctx.save()
  ctx.strokeStyle = c.muted
  ctx.lineWidth = 2.5 * c.line
  ctx.setLineDash([8, 8])
  ctx.beginPath()
  ctx.moveTo(xa + r * 2.6, ya + r * 0.1)
  ctx.lineTo(CHO.B[0] * w - r * 1, ya + r * 0.1)
  ctx.stroke()
  ctx.restore()
  if (!cd.dns) return
  const [xd, yd] = [0.52 * w, 0.25 * h]
  veMayChu(ctx, xd, yd, r * 0.72, 'vui', c, c.green)
  ctx.fillStyle = c.text
  ctx.textAlign = 'left'
  chuVua(ctx, CHU.dns, xd + r * 0.65, yd, w * 0.3, co, c.font, true)
  // Câu hỏi và câu trả lời là mẩu giấy bay giữa máy An và máy chủ DNS.
  for (const d of cd.di) {
    const di = d.tu === 'A' ? u : 1 - u
    const x = xa + r * 1.2 + (xd - r * 1.6 - xa - r * 1.2) * di
    const y = ya - r * 0.8 + (yd + r * 0.3 - ya + r * 0.8) * di
    phongMa(ctx, co, true)
    const rong = ctx.measureText(d.chu ?? '').width + co
    veKhung(ctx, x - rong / 2, y - co, rong, co * 2, co * 0.4, phaMau(ctx, c.surface, d.loai === 'hoi' ? c.yellow : c.green, 0.4), c.ink, 2 * c.line)
    ctx.textAlign = 'center'
    ctx.fillStyle = c.text
    ctx.fillText(d.chu ?? '', x, y + 1)
  }
}

/** Dải chữ của lá thư: nguyên vẹn, rồi tách thành từng gói có số và địa chỉ. */
function veCatThu(ctx: Ctx, s: TrangThai, view: View, cd: Canh, co: number): void {
  const { width: w, height: h, palette: c } = view
  const u = sangBuocSau(s, NHIP, 0.5)
  const tach = cd.muc >= 1 ? 1 : u
  const soKt = [...THU].length
  const khe = (co * 1.1) * tach
  const canh = Math.min((w * 0.94 - co * 1.1 * (s.goi.length - 1)) / soKt, h * 0.14)
  const rong = canh * soKt + khe * (s.goi.length - 1)
  let x = (w - rong) / 2
  const y = h * 0.4
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  s.goi.forEach((g, i) => {
    const kt = [...g]
    const wGoi = kt.length * canh
    if (cd.muc >= 2) {
      // Phần đầu gói: số thứ tự và địa chỉ.
      const cao = cd.muc >= 3 ? co * 4.6 : co * 2
      veKhung(ctx, x - 4, y - cao - 4, wGoi + 8, cao + canh + 8, co * 0.5, phaMau(ctx, c.surface, mauGoi(i + 1, c), 0.3), c.ink, 2.4 * c.line)
      ctx.fillStyle = c.text
      chuVua(ctx, `${CHU.so} ${i + 1}`, x + wGoi / 2, y - cao + co * 0.85, wGoi, co * 1.25, c.font, true)
      if (cd.muc >= 3) {
        ctx.fillStyle = mauChu(ctx, c.blue, c)
        chuVua(ctx, `từ ${IP_GUI}`, x + wGoi / 2, y - co * 2.35, wGoi - 2, co * 0.95, c.font)
        ctx.fillStyle = mauChu(ctx, c.red, c)
        chuVua(ctx, `đến ${IP_NHAN}`, x + wGoi / 2, y - co * 1.05, wGoi - 2, co * 0.95, c.font)
      }
    }
    kt.forEach((k, j) => {
      ctx.beginPath()
      ctx.rect(x + j * canh, y, canh, canh)
      ctx.fillStyle = c.surface
      ctx.fill()
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 1.6 * c.line
      ctx.stroke()
      ctx.fillStyle = c.text
      chuVua(ctx, k, x + (j + 0.5) * canh, y + canh * 0.54, canh, canh * 0.56, c.font, true)
    })
    x += wGoi + khe
  })
  // Hai bạn ở hai bên cùng xem.
  const r = Math.min(h * 0.085, w * 0.07)
  veDau(ctx, w * 0.16, h * 0.8, r, 'vui', c, 1)
  veRouter(ctx, w * 0.5, h * 0.82, r, 'cuoi', c)
  veThu(ctx, w * 0.84, h * 0.8, r, c, phaMau(ctx, c.yellow, c.surface, 0.4))
}

export function draw(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const cd = s.canh[s.i]
  const co = coChu(view, 30)
  if (p.buoc === BUOC.diaChi) return veDiaChi(ctx, s, view, cd, co * 1.1)
  if (p.buoc === BUOC.chiaGoi) return veCatThu(ctx, s, view, cd, co)
  const r = Math.min(w * 0.075, h * 0.12)
  const o = (n: Nut) => [CHO[n][0] * w, CHO[n][1] * h] as const
  // Đường nối: nét to màu nhạt như con đường.
  for (const [a, b] of LIEN_KET) {
    const [p1, p2] = [o(a), o(b)]
    for (const [day, mau] of [[r * 0.36, c.ink], [r * 0.36 - 3 * c.line, c.grid]] as const) {
      ctx.strokeStyle = mau
      ctx.lineWidth = day
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(...p1)
      ctx.lineTo(...p2)
      ctx.stroke()
    }
  }
  veHaiMay(ctx, view, cd, co, r)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (const n of ['R1', 'R2', 'R3', 'R4'] as const) {
    const [x, y] = o(n)
    veRouter(ctx, x, y, r * 0.68, 'vui', c)
    ctx.fillStyle = c.text
    chuVua(ctx, `${CHU.tram} ${n.slice(1)}`, x, y + (n === 'R1' || n === 'R2' ? -r * 1.05 : r * 0.8), w * 0.14, co * 0.95, c.font, true)
  }
  // Gói còn chờ ở máy gửi, gói đã tới ở máy nhận.
  const rp = r * 0.42
  const cho = s.goi.map((_, i) => i + 1).filter((k) => !cd.daGui.includes(k))
  cho.forEach((k, i) => vePhongBi(ctx, o('A')[0] + ((i % 3) - 1) * rp * 2.2, o('A')[1] - r * 1.35 - Math.floor(i / 3) * rp * 1.6, rp, k, c, mauGoi(k, c)))
  cd.daNhan.forEach((k, i) => vePhongBi(ctx, o('B')[0] + ((i % 3) - 1) * rp * 2.2, o('B')[1] - r * 1.45 - Math.floor(i / 3) * rp * 1.6, rp, k, c, mauGoi(k, c)))
  // Gói đang đi.
  const u = sangBuocSau(s, NHIP, 0.7)
  for (const d of cd.di) {
    const [x1, y1] = o(d.tu)
    const [x2, y2] = o(d.den)
    const di = d.roi ? Math.min(u, 0.5) : u
    const x = x1 + (x2 - x1) * di
    const y = y1 + (y2 - y1) * di + (d.roi ? Math.max(0, u - 0.5) * h * 0.3 : 0) - rp * 0.2
    if (d.loai === 'bao') {
      veKhung(ctx, x - rp * 1.7, y - rp * 0.95, rp * 3.4, rp * 1.9, rp * 0.4, c.red, c.ink, 2 * c.line)
      ctx.fillStyle = c.surface
      ctx.textAlign = 'center'
      chuVua(ctx, `thiếu ${d.so}`, x, y + 1, rp * 3.1, rp * 1.05, c.font, true)
    } else {
      vePhongBi(ctx, x, y, rp * 1.25, d.so, c, mauGoi(d.so, c))
      if (d.roi) veDauDungSai(ctx, x + rp * 1.2, y - rp * 0.9, rp * 0.5, false, c)
    }
  }
}

/** Hình thứ hai: bảng các gói và lá thư đang được ghép ở nơi nhận. */
export function drawPhu(ctx: Ctx, s: TrangThai, _p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const cd = s.canh[s.i]
  const co = Math.min(coChu(view, 30), h / 21)
  const le = Math.max(8, co * 0.8)
  const y0 = chuaNut(view)
  const cot = [0.1, 0.3, 0.3, 0.3].map((k) => k * (w - 2 * le))
  const n = s.goi.length + 1
  const hThu = co * 4.6
  const cao = Math.min(co * 2.2, (h - y0 - hThu - le * 2) / n)
  const tieuDe = [CHU.so, CHU.den, CHU.duLieu, CHU.tinhTrang]
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  for (let i = 0; i < n; i++) {
    const y = y0 + i * cao
    const tt = i > 0 ? trangThaiGoi(cd, i) : ''
    const nen = i === 0 ? phaMau(ctx, c.surface, c.accent, 0.2) : tt === 'đang đi' ? phaMau(ctx, c.surface, c.yellow, 0.5) : tt === 'đã nhận' ? phaMau(ctx, c.surface, c.green, 0.3) : tt === 'bị rơi' ? phaMau(ctx, c.surface, c.red, 0.3) : c.surface
    let x = le
    const o = i === 0 ? tieuDe : [String(i), IP_NHAN, `"${s.goi[i - 1]}"`, tt]
    o.forEach((chu, k) => {
      ctx.beginPath()
      ctx.rect(x, y, cot[k], cao)
      ctx.fillStyle = nen
      ctx.fill()
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 1.5 * c.line
      ctx.stroke()
      ctx.fillStyle = c.text
      chuVua(ctx, chu, x + cot[k] / 2, y + cao * 0.53, cot[k] - co * 0.5, co, i > 0 && (k === 1 || k === 2) ? PHONG_MA : c.font, i === 0 || k === 0 || k === 3)
      x += cot[k]
    })
  }
  const y = h - hThu - le
  veKhung(ctx, le, y, w - 2 * le, hThu, co * 0.6, c.surface, c.ink, 2.4 * c.line)
  ctx.fillStyle = c.muted
  ctx.textAlign = 'left'
  phongChu(ctx, c, co * 0.95, true)
  ctx.fillText(CHU.thuNhan, le + co * 0.8, y + co * 1.05)
  ctx.textAlign = 'center'
  ctx.fillStyle = c.text
  chuVua(ctx, ghepThu(s.goi, cd.daNhan), w / 2, y + co * 3, w - 2 * le - co * 1.4, co * 1.5, PHONG_MA, true)
}
