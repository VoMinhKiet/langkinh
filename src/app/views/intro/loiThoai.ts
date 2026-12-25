// View: bong bóng suy nghĩ của bạn học sinh và bong bóng lời nói của Lăng.
import { LOI, MOC, soTiengHien } from '../../models/intro.ts'
import { TAU, doan, giua, muot, nay, ra, vao, type Diem } from '../../models/nhipPhim.ts'
import { M, MAU5 } from './bangMau.ts'
import type { BoCuc } from './boCuc.ts'
import { lanPhong, pha, PHONG_PHAN, type But } from './but.ts'

/** Kiến thức rối bời quanh bong bóng suy nghĩ. */
const ROI = ['F = m·a', 'H₂O', '?', 'x² − 2x − 3', 'ADN', '?', '01']

/** Bề rộng từng dòng, đo một lần. */
const beRong = new Map<string, number>()

/** Viết các dòng chữ, hiện dần từng tiếng. `giay`: đã qua bao lâu từ tiếng đầu tiên. */
function vietDan(v: But, dong: readonly string[], x: number, y: number, co: number, giay: number): void {
  let con = soTiengHien(giay)
  const cach = co * 1.28
  dong.forEach((d, i) => {
    if (con <= 0) return
    const tu = d.split(' '), hien = tu.slice(0, con).join(' ')
    con -= tu.length
    // căn trái theo bề rộng cả dòng để chữ đã hiện không bị xê dịch
    v.ctx.font = `700 ${co}px ${v.phan ? PHONG_PHAN : `'Segoe UI',system-ui,sans-serif`}`
    const khoa = lanPhong() + v.ctx.font + d
    let w = beRong.get(khoa)
    if (w === undefined) beRong.set(khoa, (w = v.ctx.measureText(d).width))
    v.chu(hien, x - w / 2, y + (i - (dong.length - 1) / 2) * cach + co * 0.34, co, v.phan ? M.vang29 : M.cham8, { dam: 700, can: 'left' })
  })
}

/** Đám mây suy nghĩ: các cụm tròn quanh hình bầu dục. Viền vẽ trước, ruột phủ lên sau nên không lộ nét ở giữa. */
function dam(v: But, rx: number, ry: number, t: number): void {
  const p = new Path2D(), n = 13
  for (let i = 0; i < n; i++) {
    const g = (i / n) * TAU, r = 52 + 9 * Math.sin(i * 2.4) + 2.5 * Math.sin(t * 2 + i * 1.7), x = Math.cos(g) * (rx - 34), y = Math.sin(g) * (ry - 34)
    p.moveTo(x + r, y); p.arc(x, y, r, 0, TAU)
  }
  p.moveTo(rx - 30, 0); p.ellipse(0, 0, rx - 30, ry - 20, 0, 0, TAU)
  v.n(p, v.phan ? M.vang29 : M.cham16, 9); v.t(p, v.phan ? { san: M.luc2 } : M.xam13)
}

/** Bong bóng suy nghĩ trên đầu bạn học sinh. Vẽ trong lớp của bạn ấy để trôi cùng máy quay. `mep`: góc trên bên trái màn hình, tính trong lớp đó. */
export function veSuyNghi(v: But, B: BoCuc, t: number, trongLop: (e: number, f: () => void) => void, mep: Diem): void {
  const tan = vao(doan(t, MOC.dap - 0.62, MOC.dap - 0.22)), hien = nay(doan(t, MOC.nghi + 0.12, MOC.nghi + 0.55)) * (1 - tan)
  if (t < MOC.nghi - 0.2 || tan >= 1) return
  const { ctx } = v, dau = B.dau, rx = B.doc ? 312 : 292, W = rx + 32, H = 142
  // màn hình 4:3 hoặc rất rộng bị cắt mép: giữ góc dưới bên phải của đám mây, thu nhỏ cho vừa khoảng trống
  const px = B.nghi[0] + W, py = B.nghi[1] + H, co = Math.min(1, (px - mep[0] - 8) / (2 * W), (py - mep[1] - 8) / (2 * H)), x = px - W * co, y = py - H * co
  trongLop(0.12, () => {
    // công thức lơ lửng quanh đám mây
    ROI.forEach((s, i) => {
      const k = muot(doan(t, MOC.nghi + 0.3 + i * 0.12, MOC.nghi + 0.8 + i * 0.12)) * (1 - tan); if (k <= 0 || B.roi[i][0] < mep[0] + 60) return
      const hoi = s === '?', [bx, by] = B.roi[i]
      ctx.globalAlpha = k
      v.trong(() => {
        ctx.translate(giua(x, bx, giua(0.7, 1, k)) + Math.cos(t * 1.1 + i * 2) * 12, giua(y, by, giua(0.7, 1, k)) + tan * 90 + Math.sin(t * 1.5 + i) * 9); ctx.rotate(Math.sin(t * 1.4 + i * 2) * 0.16)
        v.chu(s, 0, 12, hoi ? 62 : 36, v.phan ? v.net(M.vang16) : pha(MAU5[i % 5], M.xam13, 0.35), { font: hoi ? undefined : `'Cambria','Times New Roman',serif`, dam: hoi ? 900 : 700, vien: v.phan ? 0 : 9, mauVien: M.cham15 })
      })
      ctx.globalAlpha = 1
    })
    // các chấm tròn từ đầu lên đám mây
    for (let i = 0; i < 2; i++) {
      const k = nay(doan(t, MOC.nghi - 0.15 + i * 0.14, MOC.nghi + 0.15 + i * 0.14)) * (1 - tan), u = B.doc ? 0.22 + i * 0.36 : i * 0.62
      if (k > 0) v.h(v.e(giua(dau[0], px - (B.doc ? 384 : 182), u), giua(dau[1], py - (B.doc ? 38 : 42), u), (9 + i * 7) * k), v.phan ? { san: M.luc2 } : M.xam13, 4.5, v.phan ? M.vang29 : M.cham16)
    }
    if (hien <= 0) return
    v.trong(() => {
      ctx.translate(x, y + Math.sin(t * 1.8) * 4); ctx.scale(hien * co, hien * co)
      dam(v, rx, 118, t)
      vietDan(v, LOI.nghi, 0, 0, B.doc ? 43 : 41, t - MOC.nghi - 0.35)
    })
  })
}

/** Lời của Lăng, đuôi chỉ về miệng. `L`: giữa thân Lăng trên màn hình, `co`: cỡ Lăng. */
export function veLoiLang(v: But, B: BoCuc, t: number, L: Diem, co: number): void {
  const mat = ra(doan(t, MOC.binhMinh, MOC.binhMinh + 0.25)), k = nay(doan(t, MOC.noi, MOC.noi + 0.4)) * (1 - mat)
  if (k <= 0) return
  const { ctx } = v, doc = B.doc, chu = doc ? 46 : 44, w = doc ? 338 : 620, h = doc ? 158 : 98
  // không để tràn khỏi mép phải màn hình
  const dx = Math.min(doc ? 128 : 330, B.VW - 26 - w / 2 - L[0] - co * 0.4), dy = doc ? -226 : -138
  v.trong(() => {
    ctx.translate(L[0] + co * 0.4, L[1]); ctx.scale(k, k); ctx.lineJoin = 'round' // nở ra từ miệng Lăng
    const p = new Path2D(), x = dx - w / 2, y = dy - h / 2, r = 40, c = Math.max(34, Math.min(w - 100, 20 - x)) // chân đuôi nằm gần phía trên Lăng
    p.roundRect(x, y, w, h, r)
    const duoi = new Path2D(`M${x + c} ${y + h - 6} L0 -8 L${x + c + 56} ${y + h - 6} Z`)
    const vien = v.phan ? M.vang29 : M.cham16, nen = v.phan ? { san: M.luc2 } : M.xam13
    ctx.globalAlpha = 1 - mat; v.n(p, vien, 10); v.n(duoi, vien, 10); v.t(p, nen); v.t(duoi, nen)
    vietDan(v, doc ? LOI.langHep : [LOI.lang], dx, dy, chu, t - MOC.noi - 0.2)
  })
}
