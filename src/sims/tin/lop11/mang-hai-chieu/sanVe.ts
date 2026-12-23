// Hình của "Thành phố từ bảng số": bàn 3D xoay được, bấm vào nhà nào thì đúng nhà đó cao lên.
import { type KhungSan, taoSan } from '../../../../engine/models/sanChoi.ts'
import type { DiemVe, Palette, View } from '../../../../engine/models/types.ts'
import { taoAnhNho } from '../../../../engine/views/anhNho.ts'
import { mauRgb, phaMau } from '../../../../engine/views/drawing.ts'
import { chieu, datMay, type May, veKhoi, veTheoSau } from '../../../../engine/views/khoi3d.ts'
import { chuVua, coTo, nenPhang, PHONG_MA, veKhung } from '../../../../engine/views/veTin.ts'
import { CO, doiO, luat, MON, type ThanhPho } from './san.ts'

type Ctx = CanvasRenderingContext2D
const TANG = 0.36
const nua = CO / 2
/** Khung hẹp (điện thoại) thì bỏ bảng số bên cạnh, dành hết chỗ cho thành phố. */
const coBang = (k: KhungSan) => k.width > 560
const mayNhin = (s: ThanhPho, k: KhungSan): May => {
  const x = coBang(k) ? k.width * 0.3 : 8
  return datMay(s.goc, 36, { x, y: 10, w: k.width - x - 10, h: k.height - 20 }, { x1: -nua - 0.5, x2: nua + 0.5, y1: -0.3, y2: TANG * 6.5, z1: -nua - 0.5, z2: nua + 0.5 }, 15)
}
/** Nhà và ô bảng đứng yên được chép sẵn thành ảnh; chỉ nhà đang mọc hoặc lúc xoay mới vẽ từng mặt. */
const anhNha = taoAnhNho(CO * CO * 3, 5)
const anhBang = taoAnhNho(3)
const tam = (i: number, j: number): [number, number] => [j - nua + 0.5, i - nua + 0.5]
/** Tòa nhà dưới ngón tay: gần trục đứng của nhà nào nhất, nhà đứng trước được ưu tiên. */
function oDuoiTay(s: ThanhPho, d: DiemVe): { i: number; j: number } | null {
  const m = mayNhin(s, d)
  let tot: { i: number; j: number } | null = null
  let gan = -Infinity
  s.a.forEach((dong, i) => dong.forEach((v, j) => {
    const [x, z] = tam(i, j)
    const day = chieu(m, x, 0, z)
    const dinh = chieu(m, x, v * TANG, z)
    const y = Math.max(dinh[1], Math.min(day[1], d.y))
    const r = m.zoom * 0.47
    if (Math.hypot((d.x - day[0]) / r, (d.y - y) / (r * 0.72)) < 1 && day[2] > gan) {
      gan = day[2]
      tot = { i, j }
    }
  }))
  return tot
}
const xay = (s: ThanhPho, d: DiemVe, mon: number, dauTien: boolean): boolean => {
  const o = oDuoiTay(s, d)
  if (!o || (!dauTien && s.o?.i === o.i && s.o.j === o.j)) return false
  return doiO(s, o.i, o.j, mon === MON.bot ? -1 : 1)
}
function veBangSo(ctx: Ctx, s: ThanhPho, view: View, c: Palette): void {
  const co = coTo(view)
  const o = Math.min((view.width * 0.27) / (CO + 0.9), co * 2)
  const [x, y] = [view.width * 0.025 + o * 0.8, (view.height - o * CO) / 2 + o * 0.4]
  veKhung(ctx, x - o, y - o * 1.95, o * (CO + 1.3), o * (CO + 2.4), 12, c.surface, c.ink, 2.4 * c.line)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = c.text
  chuVua(ctx, 'a[i][j]', x + (o * CO) / 2, y - o * 1.35, o * CO, o * 0.55, PHONG_MA, true)
  for (let t = 0; t < CO; t++) {
    ctx.fillStyle = c.muted
    chuVua(ctx, String(t), x + (t + 0.5) * o, y - o * 0.45, o, o * 0.42, PHONG_MA)
    chuVua(ctx, String(t), x - o * 0.42, y + (t + 0.5) * o, o, o * 0.42, PHONG_MA)
  }
  s.a.forEach((d, i) => d.forEach((v, j) => {
    const dang = s.o?.i === i && s.o.j === j
    veKhung(ctx, x + j * o + 1.5, y + i * o + 1.5, o - 3, o - 3, 5, dang ? c.yellow : phaMau(ctx, c.surface, c.blue, v / 20), dang ? c.red : c.grid, (dang ? 3 : 1.2) * c.line)
    ctx.fillStyle = c.text
    chuVua(ctx, String(v), x + (j + 0.5) * o, y + (i + 0.53) * o, o, o * 0.5, PHONG_MA, true)
  }))
}
function draw(ctx: Ctx, s: ThanhPho, view: View): void {
  nenPhang(ctx, view)
  const c = view.palette
  const m = mayNhin(s, view)
  veKhoi(ctx, m, { x: 0, y: -0.3, z: 0, w: CO + 0.7, h: 0.28, d: CO + 0.7, mau: phaMau(ctx, c.green, c.surface, 0.25) }, view)
  const mau = [c.blue, c.particle2, c.accent, c.red, c.yellow]
  const cuaSo = phaMau(ctx, c.yellow, c.surface, 0.45)
  const toi = mauRgb(ctx, c.ink).reduce((a, b) => a + b, 0) < 380 ? c.ink : c.surface
  veTheoSau(m, s.hien.flatMap((dong, i) => dong.map((h, j) => {
    const [x, z] = tam(i, j)
    const dang = s.o?.i === i && s.o.j === j
    return {
      x, y: 0, z,
      ve: () => {
        // Ô chứa trọn khối nhà trên màn hình, chừa viền phát sáng.
        const goc = [-0.5, 0.5].flatMap((a) => [-0.5, 0.5].flatMap((b) => [0, Math.max(0.03, h) * TANG].map((y) => chieu(m, x + a, y, z + b))))
        const [gx, gy] = [goc.map((p) => p[0]), goc.map((p) => p[1])]
        const [x0, y0] = [Math.min(...gx) - 14, Math.min(...gy) - 14]
        anhNha(ctx, view, [i, j, h, s.a[i][j], dang, s.goc].join(','), { x: x0, y: y0, w: Math.max(...gx) + 14 - x0, h: Math.max(...gy) + 14 - y0 }, (g) => veNha(g))
      },
    }
    function veNha(ctx: Ctx): void {
      if (h < 0.03) {
        veKhoi(ctx, m, { x, y: 0, z, w: 0.84, h: 0.03, d: 0.84, mau: phaMau(ctx, c.ground, c.surface, 0.2), sang: dang ? c.yellow : undefined }, view)
        return
      }
      const soTang = Math.max(1, Math.ceil(h - 0.02))
      const matNha = (g: Ctx, w: number, cao: number) => {
        const t = cao / soTang
        g.fillStyle = cuaSo
        for (let k = 0; k < soTang; k++) for (const q of [0.16, 0.58]) g.fillRect(w * q, k * t + t * 0.28, w * 0.26, t * 0.46)
      }
      veKhoi(ctx, m, {
        x, y: 0, z, w: 0.78, h: h * TANG, d: 0.78, mau: mau[(i * 2 + j * 3) % 5], sang: dang ? c.yellow : undefined,
        truoc: matNha, phai: matNha, trai: matNha,
        tren: (g, w, d) => {
          g.fillStyle = toi
          g.textAlign = 'center'
          g.textBaseline = 'middle'
          g.font = `800 ${w * 0.62}px ${c.font}`
          g.fillText(String(s.a[i][j]), w / 2, d * 0.54)
        },
      }, view)
    }
  })))
  if (coBang(view)) anhBang(ctx, view, `${s.a.join(';')}|${s.o?.i},${s.o?.j}`, { x: 0, y: 0, w: view.width * 0.32, h: view.height }, (g) => veBangSo(g, s, view, c))
}
export const san = taoSan<ThanhPho>({
  ...luat,
  xuong(s, d, mon) {
    if (mon === MON.xoay) {
      s.keo = { x: d.x, goc: s.goc }
      return true
    }
    if (!oDuoiTay(s, d)) return false
    xay(s, d, mon, true)
    return true
  },
  di(s, d, mon) {
    if (s.keo) s.goc = Math.max(-80, Math.min(80, s.keo.goc + ((d.x - s.keo.x) / d.width) * 160))
    else xay(s, d, mon, false)
  },
  diem(s, k) {
    const m = mayNhin(s, k)
    return s.a.flatMap((dong, i) => dong.map((v, j) => {
      const [x, z] = tam(i, j)
      const p = chieu(m, x, v * TANG, z)
      return { x: p[0], y: p[1] + m.zoom * 0.12, nhan: `a[${i}][${j}] đang là ${v}` }
    }))
  },
  draw,
})
