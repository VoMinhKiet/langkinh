import { buocCu, vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { mauChu, phaMau } from '../../../../engine/views/drawing.ts'
import { chieu, datMay, mauSang, mauToi, veBong, veKhoi, veTheoSau } from '../../../../engine/views/khoi3d.ts'
import { veMat, type NetMat } from '../../../../engine/views/nhanVat.ts'
import { chuMat, choHangKhoi, RONG_O, veHangKhoi, veTheSo } from '../../../../engine/views/veDayKhoi.ts'
import { chuaNut, chuVua, coChu, khungPhu, nenPhang, nuaManDT, veCacBuoc, veKhung } from '../../../../engine/views/veTin.ts'
import { CAC_BUOC, CHU, KIEU, theSo, type Canh, type TrangThai } from './model.ts'

type Ctx = CanvasRenderingContext2D

/** Chỗ đứng (tính bằng số ô, có lẻ) của số thứ `k` khi đang chuyển từ cảnh `a` sang cảnh `b`. */
const choDi = (a: Canh, b: Canh, k: number, u: number) => a.cho[k] + (b.cho[k] - a.cho[k]) * u
const mauKhoi = (ctx: Ctx, view: View, k: number) => {
  const c = view.palette
  return phaMau(ctx, [c.blue, c.particle2, c.red, c.yellow][k % 4], mauSang(ctx, c), 0.18)
}
/** Thứ hạng của từng số trong dãy, từ 0 (nhỏ nhất) tới 1. */
const hang = (v: readonly number[]) => {
  const ds = [...new Set(v)].sort((a, b) => a - b)
  return (x: number) => (ds.length > 1 ? ds.indexOf(x) / (ds.length - 1) : 0.5)
}
const netCua = (so: boolean, xong: boolean): NetMat => (so ? 'ngac' : xong ? 'cuoi' : 'vui')

/** Cột nước: vị trí 1 ở trên cùng, khối nhỏ nổi dần lên. Số càng lớn khối càng dài, nên xếp xong thì cả cột thành hình tháp. */
function veCotNuoc(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const [cu, cd, u] = [s.canh[buocCu(s)], s.canh[s.i], vaoBuoc(s)]
  const n = s.v.length
  const co = coChu(view, 26)
  const tren = nuaManDT(view) ? 6 : chuaNut(view) // nửa màn điện thoại: bể nước ở giữa, tên khung ở góc trái
  const CAO = 1.12
  const tong = n * CAO + 0.3
  const m = datMay((p.goc ?? 0) * 0.9, 11, { x: w * 0.26, y: tren, w: w * 0.48, h: h - tren - co * 0.8 }, { x1: -1.7, x2: 1.7, y1: -0.3, y2: tong + 0.12, z1: -1.2, z2: 1.2 }, 15)
  const yO = (vt: number) => (n - 1 - vt) * CAO + 0.15
  veBong(ctx, m, 0, -0.3, 0, 3, 2.2, c, 0.7)
  veKhoi(ctx, m, { x: 0, y: -0.3, z: 0, w: 3, h: 0.3, d: 2.2, mau: phaMau(ctx, c.blue, mauToi(ctx, c), 0.3) }, view)
  // Mặt sau của bể vẽ trước, mặt trước để hở cho thấy rõ các khối.
  veKhoi(ctx, m, { x: 0, y: 0, z: 0, w: 2.8, h: tong, d: 2, mau: c.blue, kinh: true }, view)
  const f = hang(s.v)
  veTheoSau(m, s.v.map((v, k) => {
    const di = cd.cho[k] - cu.cho[k]
    const cong = Math.sin(Math.PI * u) * Math.min(1, Math.abs(di))
    // Hai khối đổi chỗ thì một khối ra trước, một khối lùi sau để đi qua nhau.
    const [y, z] = [yO(choDi(cu, cd, k, u)), di > 0 ? cong * 0.85 : di < 0 ? -cong * 0.45 : 0]
    const [so, xong] = [cd.so.includes(k), cd.cho[k] < cd.xong]
    const [dai, cao] = [1.02 + 1.6 * f(v), 0.8 + 0.16 * f(v)]
    return { x: 0, y: y * 0.01, z: z + (so ? 0.12 : 0), ve: () => veKhoi(ctx, m, {
      x: 0, y: y + (1 - cao) / 2, z: z + (so ? 0.12 : 0), w: dai, h: cao, d: 0.9, mau: xong ? c.green : mauKhoi(ctx, view, k), sang: so ? c.yellow : undefined,
      truoc: (g, mw, mh) => {
        chuMat(g, String(v), mw / 2 - mh * 0.26, mh * 0.53, mh * 0.72, mh * 0.72, c)
        veMat(g, mw / 2 + mh * 0.32, mh * 0.5, mh * 0.27, netCua(so, xong), { ...c, ink: mauToi(g, c), surface: mauSang(g, c) })
      },
    }, view) }
  }))
  // Nhãn vị trí ở bên trái, dấu đã xong ở bên phải.
  for (let vt = 0; vt < n; vt++) {
    const [x1, y] = chieu(m, -1.55, yO(vt) + 0.5, 0.6)
    const x2 = Math.max(...[-1, 1].map((z) => chieu(m, 1.45, yO(vt) + 0.5, z)[0]))
    const xet = vt === cd.xet
    const chu = xet ? `${vt + 1}  ${CHU.xet}` : String(vt + 1)
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'right'
    const rong = xet ? co * 6.4 : co * 1.9
    veKhung(ctx, x1 - rong - co * 0.3, y - co * 0.9, rong, co * 1.8, co * 0.6, xet ? c.red : c.surface, xet ? c.red : c.grid, 1.6 * c.line)
    ctx.fillStyle = xet ? c.surface : c.muted
    chuVua(ctx, chu, x1 - co * 0.85, y, rong - co, co, c.font, true)
    ctx.textAlign = 'left'
    ctx.fillStyle = vt < cd.xong ? mauChu(ctx, c.green, c) : c.muted
    const phai = vt < cd.xong ? CHU.xong : vt === 0 ? CHU.dauDay : vt === n - 1 ? CHU.cuoiDay : ''
    if (phai) chuVua(ctx, phai, x2 + co * 0.4, y, w - x2 - co, co, c.font, vt < cd.xong)
  }
  const t = theSo(s)
  if (t) {
    const [x, y] = chieu(m, 1.45, yO((cd.cho[cd.so[0]] + cd.cho[cd.so[1]]) / 2) + 0.5, -1)
    veTheSo(ctx, Math.min(w - co * 4.4, x + co * 5), y, t, c, co * 1.05)
  }
}

/** Hàng khối gỗ: khối càng cao mang số càng lớn. */
function veHangGo(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const [cu, cd, u] = [s.canh[buocCu(s)], s.canh[s.i], vaoBuoc(s)]
  const n = s.v.length
  const co = coChu(view, 26)
  const tren = chuaNut(view)
  const f = hang(s.v)
  const cho3D = choHangKhoi(view, tren, h - co * 1.8, co)
  const m = veHangKhoi(ctx, view, cho3D.k, {
    lun: cho3D.lun,
    so: s.v.map((_, i) => String(i + 1)),
    be: s.v.map((_, i) => (i < cd.xong ? c.green : i === cd.xet ? c.red : undefined)),
    khoi: s.v.map((v, k) => {
      const di = cd.cho[k] - cu.cho[k]
      const cong = Math.sin(Math.PI * u) * Math.min(1, Math.abs(di))
      const [so, xong] = [cd.so.includes(k), cd.cho[k] < cd.xong]
      return { o: choDi(cu, cd, k, u), truoc: Math.sign(di) * cong * 1.05, nang: di < 0 ? cong * 0.35 : 0, cao: 1.15 + 1.25 * f(v), mau: xong ? c.green : mauKhoi(ctx, view, k), chu: String(v), net: netCua(so, xong), sang: so ? c.yellow : undefined }
    }),
    mui: cd.xet >= 0 && cd.xet >= cd.xong ? [{ o: cd.xet, ten: CHU.xet, mau: c.red }] : [],
    tran: 2.9,
  }, p.goc ?? 0)
  const t = theSo(s)
  if (t) {
    const [x] = chieu(m, ((cd.cho[cd.so[0]] + cd.cho[cd.so[1]]) / 2 - (n - 1) / 2) * RONG_O, 2.6, 0)
    if (cho3D.hep) veTheSo(ctx, w * 0.14, h * 0.42, t, c, co)
    else veTheSo(ctx, Math.max(w * 0.17, Math.min(w * 0.83, x)), tren + co * 1.3, t, c, co * 1.05)
  }
}

export function draw(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  nenPhang(ctx, view)
  if (s.kieu === KIEU.noiBot) veCotNuoc(ctx, s, p, view)
  else veHangGo(ctx, s, p, view)
}
export function drawPhu(ctx: Ctx, s: TrangThai, _p: Params, view: View): void {
  nenPhang(ctx, view)
  veCacBuoc(ctx, khungPhu(view), { buoc: CAC_BUOC[s.kieu], dang: s.canh[s.i].buoc, phu: [0, 1, 1, 1, 0] }, view.palette, coChu(view, 24) * 1.05)
}
