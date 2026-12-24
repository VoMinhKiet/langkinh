// Vẽ trang web nhỏ lên canvas từ cây HTML và các mẫu CSS. Màu trong mã CSS là dữ liệu của bài nên đưa thẳng vào nét vẽ.
import { conNut, cssTrong, docCss, docHtml, luoiBang, px, soMuc, tinhKieu, type Kieu, type NutHtml, type QuyTac } from '../models/html.ts'
import type { Palette } from '../models/types.ts'
import { BIEU_TUONG, veBieuTuong, type TenBieuTuong } from './bieuTuong.ts'
import { phaMau, rongChu } from './drawing.ts'
import { chuVua, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
interface O { x: number; y: number; w: number; h: number }
interface Trang { ve: (() => void)[]; vien: Map<NutHtml, O>; cao: number }
export interface TrangVe {
  ma: string
  /** Mã CSS nằm ngoài tệp HTML. */
  css?: string
  /** Dòng HTML đang chạy: phần tử sinh ra từ dòng này được đóng khung. */
  dang?: number
  /** Các phần tử cần đóng khung thêm. */
  noi?: (n: NutHtml) => boolean
  /** Bộ chọn phần tử đang chỉ chuột. */
  chiChuot?: (n: NutHtml) => boolean
  /** Mã đầy đủ, để cỡ chữ không đổi khi trang dài dần ra. */
  du?: string
  /** Cỡ chữ chuẩn lớn nhất, px màn hình. */
  co: number
  /** Tên ảnh có thật trong thư mục và biểu tượng tương ứng. */
  anh?: Record<string, TenBieuTuong>
  nhap?: Record<string, string>
}
/** Lề hai bên trang chừa cho khung đỏ, để nét khung không đè lên chữ đầu dòng. */
const LE_VIEN = 6
interface Hat { w: number; h: number; ve: (x: number, y: number) => void; n: NutHtml; dong?: boolean; trang?: boolean }

const phongCua = (k: Kieu, c: Palette, s: number) => `${k.nghieng ? 'italic ' : ''}${k.dam ? 'bold ' : ''}${k.co * s}px ${k.phong ? `${k.phong}, ` : ''}${c.font}`

/** Dàn trang vào bề rộng w (px màn hình), s = px màn hình cho 1 px CSS. */
function dan(ctx: Ctx, p: TrangVe, x0: number, y0: number, w0: number, s: number, c: Palette): Trang {
  const goc = docHtml(p.ma)
  const css: QuyTac[] = docCss(`${cssTrong(goc)}\n${p.css ?? ''}`)
  const re = p.chiChuot ? (tatCa(goc).find(p.chiChuot) ?? null) : null
  const kieu = tinhKieu(goc, css, re)
  const ve: (() => void)[] = []
  const vien = new Map<NutHtml, O>()
  const mauCua = (k: Kieu) => (k.mauLienKet ? c.blue : (k.mau ?? c.text))
  const them = (n: NutHtml, o: O) => {
    const cu = vien.get(n)
    if (!cu) vien.set(n, { ...o })
    else {
      const [x, y] = [Math.min(cu.x, o.x), Math.min(cu.y, o.y)]
      vien.set(n, { x, y, w: Math.max(cu.x + cu.w, o.x + o.w) - x, h: Math.max(cu.y + cu.h, o.y + o.h) - y })
    }
  }
  // Màu nền của body phủ cả vùng trang chứ không dừng ở chỗ hết chữ, giống trình duyệt thật.
  const nenTrang = tatCa(goc).find((n) => n.the === 'body')
  const mauTrang = nenTrang && kieu.get(nenTrang)?.nen
  if (mauTrang)
    ve.push(() => {
      ctx.fillStyle = mauTrang
      ctx.fillRect(x0 - LE_VIEN, y0 - 1, w0 + LE_VIEN * 2, 1e5)
    })
  const nenVien = (o: O, k: Kieu) => {
    if (k.nen) {
      ctx.fillStyle = k.nen
      ctx.fillRect(o.x, o.y, o.w, o.h)
    }
    if (k.vien && k.vien.day > 0) {
      const d = Math.max(1, k.vien.day * s)
      ctx.strokeStyle = k.vien.mau ?? mauCua(k)
      ctx.lineWidth = k.vien.kieu === 'double' ? d / 3 : d
      ctx.setLineDash(k.vien.kieu === 'dashed' ? [d * 3, d * 2] : k.vien.kieu === 'dotted' ? [d, d] : [])
      ctx.strokeRect(o.x + d / 2, o.y + d / 2, Math.max(0, o.w - d), Math.max(0, o.h - d))
      if (k.vien.kieu === 'double') ctx.strokeRect(o.x + d * 1.2, o.y + d * 1.2, Math.max(0, o.w - d * 2.4), Math.max(0, o.h - d * 2.4))
      ctx.setLineDash([])
    }
  }
  /** Gom nội dung cùng dòng thành các hạt: từng từ, ảnh, ô nhập. */
  const hatCua = (n: NutHtml, ds: Hat[], con: (NutHtml | string)[] = n.con): void => {
    const k = kieu.get(n)!
    if (k.hien === 'none') return
    for (const x of con) {
      if (typeof x !== 'string') {
        const kc = kieu.get(x)!
        if (kc.hien === 'none') continue
        const h = hatRieng(x, kc)
        if (h) ds.push(h)
        else hatCua(x, ds)
        continue
      }
      ctx.font = phongCua(k, c, s)
      const cach = rongChu(ctx, ' ')
      const f = ctx.font
      for (const t of x.match(/[ \t\r\n]+|[^ \t\r\n]+/g) ?? []) {
        const trang = /^[ \t\r\n]/.test(t)
        const w = trang ? cach : rongChu(ctx, t)
        const lech = n.the === 'sup' ? -k.co * s * 0.45 : n.the === 'sub' ? k.co * s * 0.25 : 0
        ds.push({
          w, h: k.co * s * k.cach, n, trang,
          ve: (px0, y) => {
            const nen = k.hien === 'inline' && (k.nen || k.vien)
            if (nen) nenVien({ x: px0, y: y - k.co * s * 0.62, w: w + 0.5, h: k.co * s * 1.24 }, k)
            ctx.font = f
            ctx.textAlign = 'left'
            ctx.textBaseline = 'middle'
            ctx.fillStyle = mauCua(k)
            if (!trang) ctx.fillText(t, px0, y + lech)
            if (k.gach) ctx.fillRect(px0, y + k.co * s * 0.46, w, Math.max(1, k.co * s * 0.06))
          },
        })
      }
    }
  }
  const o = (n: NutHtml, w: number, h: number, veO: (x: number, y: number) => void): Hat => ({ w: w + 4 * s, h: h + 6 * s, n, ve: (x, y) => veO(x + 2 * s, y - h / 2) })
  const viet = (t: string, x: number, y: number, rong: number, can: CanvasTextAlign, mau: string, co = 14) => {
    ctx.fillStyle = mau
    ctx.textAlign = can
    ctx.textBaseline = 'middle'
    chuVua(ctx, t, x, y, rong, co * s, c.font)
  }
  const hatRieng = (n: NutHtml, k: Kieu): Hat | null => {
    if (n.the === 'br') return { w: 0, h: 0, n, dong: true, ve: () => {} }
    if (n.the === 'img') {
      const [w, h] = [(Number(n.tt.width) || 90) * s, (Number(n.tt.height) || Number(n.tt.width) || 90) * s]
      const hinh = p.anh?.[n.tt.src ?? '']
      return o(n, w, h, (x, y) => {
        if (hinh) {
          ctx.fillStyle = c.sky
          ctx.fillRect(x, y, w, h)
          veBieuTuong(ctx, hinh, x + w / 2, y + h / 2, Math.min(w, h) * 0.4, c)
        } else {
          veKhung(ctx, x, y, w, h, 0, null, c.muted, 1.5)
          viet(n.tt.alt || '?', x + w / 2, y + h / 2, w * 0.92, 'center', c.text)
        }
      })
    }
    if (n.the === 'audio' || n.the === 'video' || n.the === 'iframe') {
      const phim = n.the === 'video'
      const [w, h] = [(Number(n.tt.width) || (n.the === 'audio' ? 220 : 180)) * s, (Number(n.tt.height) || (n.the === 'audio' ? 30 : 90)) * s]
      return o(n, w, h, (x, y) => {
        veKhung(ctx, x, y, w, h, n.the === 'audio' ? h / 2 : 0, phim ? c.ink : phaMau(ctx, c.surface, c.sky, 0.6), c.ink, 1.6)
        const r = Math.min(h * 0.3, 14 * s)
        if (n.the === 'iframe') return viet(n.tt.src ?? '', x + w / 2, y + h / 2, w * 0.9, 'center', c.text)
        ctx.fillStyle = phim ? c.surface : c.ink
        const xP = phim ? x + w / 2 : x + h * 0.6
        ctx.beginPath()
        ctx.moveTo(xP - r * 0.6, y + h / 2 - r)
        ctx.lineTo(xP + r, y + h / 2)
        ctx.lineTo(xP - r * 0.6, y + h / 2 + r)
        ctx.fill()
        if (!phim) ctx.fillRect(x + h * 1.2, y + h / 2 - 1.5 * s, w - h * 1.8, 3 * s)
      })
    }
    if (n.the === 'input' || n.the === 'select' || n.the === 'textarea' || n.the === 'button') return hatNhap(n, k)
    return null
  }
  const hatNhap = (n: NutHtml, k: Kieu): Hat => {
    const loai = n.the === 'input' ? (n.tt.type ?? 'text') : n.the
    const gt = p.nhap?.[n.tt.id ?? ''] ?? n.tt.value ?? ''
    const net = 1.6
    if (loai === 'radio' || loai === 'checkbox') {
      const r = 7 * s
      const bat = p.nhap?.[n.tt.id ?? ''] !== undefined ? gt === '1' : 'checked' in n.tt
      return o(n, r * 2, r * 2, (x, y) => {
        ctx.beginPath()
        if (loai === 'radio') ctx.arc(x + r, y + r, r, 0, Math.PI * 2)
        else ctx.rect(x, y, r * 2, r * 2)
        ctx.fillStyle = c.surface
        ctx.fill()
        ctx.strokeStyle = c.ink
        ctx.lineWidth = net
        ctx.stroke()
        if (!bat) return
        ctx.beginPath()
        if (loai === 'radio') {
          ctx.arc(x + r, y + r, r * 0.55, 0, Math.PI * 2)
          ctx.fillStyle = c.accent
          ctx.fill()
        } else {
          ctx.moveTo(x + r * 0.45, y + r)
          ctx.lineTo(x + r * 0.9, y + r * 1.5)
          ctx.lineTo(x + r * 1.6, y + r * 0.5)
          ctx.strokeStyle = c.accent
          ctx.lineWidth = 3 * s
          ctx.stroke()
        }
      })
    }
    const nutBam = loai === 'submit' || loai === 'reset' || loai === 'button'
    const chon = n.the === 'select' ? conNut(n).filter((x) => x.the === 'option').map((x) => x.con.join('').trim()) : []
    const chu = nutBam ? (n.the === 'button' ? n.con.join('') : gt || { submit: 'Gửi', reset: 'Nhập lại', button: '' }[loai as 'submit']) : n.the === 'select' ? gt || chon[0] || '' : n.the === 'textarea' ? gt || n.con.join('').trim() : loai === 'password' ? '•'.repeat(gt.length) : gt
    ctx.font = `${14 * s}px ${c.font}`
    const w = nutBam ? rongChu(ctx, chu) + 26 * s : k.rong ? px(k.rong, k.co, 300) * s : (n.the === 'textarea' ? 210 : n.the === 'select' ? 130 : loai === 'number' ? 70 : loai === 'color' ? 44 : 150) * s
    const h = (n.the === 'textarea' ? 46 : 24) * s
    return o(n, w, h, (x, y) => {
      veKhung(ctx, x, y, w, h, (nutBam ? 5 : 2) * s, nutBam ? phaMau(ctx, c.surface, c.sky, 0.8) : c.surface, c.ink, net)
      if (loai === 'color') {
        ctx.fillStyle = gt || c.ink
        ctx.fillRect(x + 4 * s, y + 4 * s, w - 8 * s, h - 8 * s)
      } else viet(chu, nutBam ? x + w / 2 : x + 6 * s, n.the === 'textarea' ? y + 13 * s : y + h / 2, w - (n.the === 'select' ? 28 : 12) * s, nutBam ? 'center' : 'left', nutBam || gt || n.the !== 'input' ? c.text : c.muted)
      if (n.the === 'select') {
        ctx.fillStyle = c.ink
        ctx.beginPath()
        ctx.moveTo(x + w - 16 * s, y + h * 0.38)
        ctx.lineTo(x + w - 6 * s, y + h * 0.38)
        ctx.lineTo(x + w - 11 * s, y + h * 0.66)
        ctx.fill()
      }
    })
  }
  /** Xếp các hạt thành dòng, trả về chiều cao đã dùng. */
  const xepDong = (n: NutHtml, ds: Hat[], x: number, y: number, w: number): number => {
    const k = kieu.get(n)!
    const dong: Hat[][] = [[]]
    let dai = k.thut * s
    for (const h of ds) {
      const nay = dong[dong.length - 1]
      if (h.dong) {
        nay.push(h)
        dong.push([])
        dai = 0
        continue
      }
      if (h.trang && (nay.length === 0 || nay[nay.length - 1].trang)) continue
      if (!h.trang && nay.length && dai + h.w > w + 0.5) {
        dong.push([h])
        dai = h.w
      } else {
        nay.push(h)
        dai += h.w
      }
    }
    let yy = y
    dong.forEach((d, i) => {
      while (d.length && d[d.length - 1].trang) d.pop()
      if (d.length === 0 && i > 0) return
      if (d.length === 0) return
      const cao = Math.max(...d.map((h) => h.h || k.co * s * k.cach))
      const tong = d.reduce((a, h) => a + h.w, 0)
      const du = Math.max(0, w - tong - (i ? 0 : k.thut * s))
      const cachDeu = k.can === 'justify' && i < dong.length - 1 ? d.filter((h) => h.trang).length : 0
      let xx = x + (i ? 0 : k.thut * s) + (k.can === 'center' ? du / 2 : k.can === 'right' ? du : 0)
      for (const h of d) {
        const [xH, yH] = [xx, yy + cao / 2]
        ve.push(() => h.ve(xH, yH))
        if (h.n !== n && !h.dong) {
          const cn = kieu.get(h.n)!.co * s
          const coO = typeof h.n.con[0] === 'string' && h.n.con.length > 0 && !['select', 'textarea', 'button'].includes(h.n.the)
          them(h.n, coO ? { x: xH, y: yH - cn * 0.62, w: h.w, h: cn * 1.24 } : { x: xH, y: yH - h.h / 2, w: h.w, h: h.h })
          for (let cha = h.n.cha; cha && cha !== n; cha = cha.cha) them(cha, vien.get(h.n)!)
        }
        xx += h.w + (h.trang && cachDeu ? du / cachDeu : 0)
      }
      yy += cao
    })
    return yy - y
  }
  const bang = (n: NutHtml, k: Kieu, x: number, y: number, w: number): number => {
    const cap = conNut(n).find((t) => t.the === 'caption')
    const l = luoiBang(n)
    if (l.cot === 0) return 0
    // Bề rộng cột theo nội dung dài nhất.
    const cot = Array.from({ length: l.cot }, () => 0)
    const rongO = (o1: (typeof l.o)[number]) => {
      const ds: Hat[] = []
      hatCua(o1.n, ds)
      const kk = kieu.get(o1.n)!
      return Math.max(kk.rong ? px(kk.rong, kk.co, w / s) * s : 0, ds.reduce((a, h) => a + h.w, 0) + (kk.dem[1] + kk.dem[3] + 14) * s)
    }
    for (const o1 of l.o) if (o1.cs === 1) cot[o1.c] = Math.max(cot[o1.c], rongO(o1))
    for (const o1 of l.o.filter((q) => q.cs > 1)) {
      const co = cot.slice(o1.c, o1.c + o1.cs).reduce((a, b) => a + b, 0)
      const thieu = rongO(o1) - co
      if (thieu > 0) for (let i = 0; i < o1.cs; i++) cot[o1.c + i] += thieu / o1.cs
    }
    const muon = k.rong ? px(k.rong, k.co, w / s) * s : 0
    let tong = cot.reduce((a, b) => a + b, 0)
    const f = muon > tong || tong > w ? Math.max(muon, Math.min(tong, w)) / tong : 1
    cot.forEach((_, i) => (cot[i] *= f))
    tong *= f
    const xB = x + (k.leGiua ? (w - tong) / 2 : 0)
    let yy = y
    if (cap) {
      const ds: Hat[] = []
      hatCua(cap, ds)
      const h = xepDong(cap, ds, xB, yy, tong)
      them(cap, { x: xB, y: yy, w: tong, h })
      yy += h + 3 * s
    }
    const xC = [xB]
    for (const r of cot) xC.push(xC[xC.length - 1] + r)
    const dem = 4 * s
    const hang = Array.from({ length: l.hang }, () => 0)
    const caoO = (o1: (typeof l.o)[number]) => {
      const luu = ve.length
      const ds: Hat[] = []
      hatCua(o1.n, ds)
      const h = xepDong(o1.n, ds, 0, 0, xC[o1.c + o1.cs] - xC[o1.c] - dem * 2)
      ve.length = luu
      const kk = kieu.get(o1.n)!
      return h + dem * 2 + (kk.dem[0] + kk.dem[2]) * s
    }
    for (const o1 of l.o) if (o1.hs === 1) hang[o1.h] = Math.max(hang[o1.h], caoO(o1))
    for (const o1 of l.o.filter((q) => q.hs > 1)) {
      const den = Math.min(l.hang, o1.h + o1.hs)
      const thieu = caoO(o1) - hang.slice(o1.h, den).reduce((a, b) => a + b, 0)
      if (thieu > 0) hang[den - 1] += thieu
    }
    // Hàng không còn ô nào của riêng nó vẫn cao một dòng.
    for (let i = 0; i < l.hang; i++) if (hang[i] === 0) hang[i] = k.co * s * 1.3 + dem * 2
    const yH = [yy]
    for (const h of hang) yH.push(yH[yH.length - 1] + h)
    const kieuVien = k.vien ?? ('border' in n.tt && n.tt.border !== '0' ? { day: 1, kieu: 'solid' } : undefined)
    for (const o1 of l.o) {
      const kk = kieu.get(o1.n)!
      const hop: O = { x: xC[o1.c], y: yH[o1.h], w: xC[o1.c + o1.cs] - xC[o1.c], h: yH[Math.min(l.hang, o1.h + o1.hs)] - yH[o1.h] }
      ve.push(() => nenVien(hop, { ...kk, vien: kk.vien ?? ('border' in n.tt ? kieuVien : undefined) }))
      const ds: Hat[] = []
      hatCua(o1.n, ds)
      const luu = ve.length
      const h = xepDong(o1.n, ds, hop.x + dem, 0, hop.w - dem * 2)
      ve.length = luu
      vien.delete(o1.n)
      xepDong(o1.n, ds, hop.x + dem, hop.y + (hop.h - h) / 2, hop.w - dem * 2)
      them(o1.n, hop)
      them(o1.n.cha!, hop)
    }
    const yC = yH[l.hang]
    ve.push(() => nenVien({ x: xB, y: yy, w: tong, h: yC - yy }, { ...k, nen: undefined, vien: kieuVien }))
    them(n, { x: xB, y, w: tong, h: yC - y })
    return yC - y
  }
  /** Dàn một phần tử khối; trả về chiều cao không kể lề ngoài. */
  const khoi = (n: NutHtml, x: number, y: number, w: number, muc: number): number => {
    const k = kieu.get(n)!
    if (n.the === 'table') return bang(n, k, x, y, w)
    if (n.the === 'hr') {
      ve.push(() => {
        ctx.fillStyle = c.muted
        ctx.fillRect(x, y, w, Math.max(1.5, 2 * s))
      })
      them(n, { x, y, w, h: 2 * s })
      return 2 * s
    }
    const vienDay = (k.vien?.day ?? 0) * s
    const [t, p1, d, tr] = k.dem.map((v) => v * s + vienDay)
    const rong = k.rong ? Math.min(w, px(k.rong, k.co, w / s) * s + (k.rong.endsWith('%') ? 0 : p1 + tr)) : w
    const xK = x + (k.leGiua ? (w - rong) / 2 : 0)
    const cho = ve.length
    ve.push(() => {})
    const [xT, wT] = [xK + tr, Math.max(20, rong - tr - p1)]
    let yy = y + t
    let leTruoc = 0
    let dau = true
    let ds: Hat[] = []
    const xa = () => {
      if (ds.some((h) => !h.trang)) {
        if (!dau) yy += leTruoc
        yy += xepDong(n, ds, xT, yy, wT)
        leTruoc = 0
        dau = false
      }
      ds = []
    }
    let so = Number(n.tt.start) || 1
    const laKhoi = (z: NutHtml) => kieu.get(z)!.hien === 'block' || z.the === 'table'
    const di = (con: (NutHtml | string)[]) => {
      for (const z of con) {
        if (typeof z === 'string') hatCua(n, ds, [z])
        else if (kieu.get(z)!.hien === 'none') continue
        else if (laKhoi(z)) {
          xa()
          const kz = kieu.get(z)!
          const [lt, lp, ld, ltr] = kz.le.map((v) => v * s)
          yy += dau ? (n.the === '#goc' || n.the === 'html' ? lt : lt * 0.3) : Math.max(leTruoc, lt)
          const h = khoi(z, xT + ltr, yy, wT - ltr - lp, z.the === 'li' ? so++ : 0)
          yy += h
          leTruoc = ld
          dau = false
        } else {
          const h = hatRieng(z, kieu.get(z)!)
          if (h) ds.push(h)
          else hatCua(z, ds)
        }
      }
    }
    di(n.con)
    xa()
    if (n.the === 'li' && muc) {
      const yD = y + t + (k.co * s * k.cach) / 2
      ve.push(() => veDau(k, xT - 9 * s, yD, muc))
    }
    if (dau && n.the !== '#goc') yy = Math.max(yy, y + t)
    const cao = k.cao ? px(k.cao, k.co, 0) * s + t + d : yy - y + d
    const hop: O = { x: xK, y, w: rong, h: cao }
    ve[cho] = () => nenVien(hop, k)
    them(n, hop)
    return cao
  }
  const veDau = (k: Kieu, x: number, y: number, so: number) => {
    const r = k.co * s * 0.17
    ctx.fillStyle = ctx.strokeStyle = mauCua(k)
    ctx.lineWidth = 1.5
    ctx.beginPath()
    if (k.dau === 'none') return
    if (k.dau === 'square') ctx.fillRect(x - r * 1.6, y - r, r * 2, r * 2)
    else if (k.dau === 'disc' || k.dau === 'circle') {
      ctx.arc(x - r, y, r, 0, Math.PI * 2)
      if (k.dau === 'disc') ctx.fill()
      else ctx.stroke()
    } else {
      ctx.font = phongCua({ ...k, dam: false, nghieng: false }, c, s)
      ctx.textAlign = 'right'
      ctx.textBaseline = 'middle'
      ctx.fillText(`${soMuc(k.dau === 'decimal' ? '1' : k.dau, so)}.`, x + 3 * s, y)
    }
  }
  const cao = khoi(goc, x0, y0, w0, 0)
  return { ve, vien, cao }
}
const tatCa = (n: NutHtml): NutHtml[] => [n, ...conNut(n).flatMap(tatCa)]

const nho = new Map<string, number>()
/** Cỡ lớn nhất để cả trang vừa khung; trang quá dài thì giữ chữ đủ to rồi cuộn như trình duyệt thật. */
function tiLe(ctx: Ctx, k: Khung, p: TrangVe, c: Palette): number {
  const khoa = `${p.du ?? p.ma}|${p.css ?? ''}|${Math.round(k.w)}|${Math.round(k.h)}|${p.co.toFixed(1)}|${c.font}`
  const co = nho.get(khoa)
  if (co) return co
  let s = p.co / 16
  const nhoNhat = s * 0.72
  for (let i = 0; i < 24; i++) {
    const t = dan(ctx, { ...p, ma: p.du ?? p.ma }, k.x, k.y, k.w, s, c)
    const phai = Math.max(0, ...[...t.vien.values()].map((o) => o.x + o.w))
    if ((t.cao <= k.h || s < nhoNhat) && phai <= k.x + k.w + 1) break
    s *= 0.94
  }
  if (nho.size > 200) nho.clear()
  nho.set(khoa, s)
  return s
}
/** Vẽ nội dung trang vào khung; trả về vị trí từng phần tử để bắt chỗ bấm. */
export function veHtml(ctx: Ctx, k: Khung, p: TrangVe, c: Palette): Map<NutHtml, { x: number; y: number; w: number; h: number }> {
  const s = tiLe(ctx, k, p, c)
  ctx.save()
  ctx.beginPath()
  ctx.rect(k.x - LE_VIEN - 1, k.y - 1, k.w + LE_VIEN * 2 + 2, k.h + 2)
  ctx.clip()
  let t = dan(ctx, p, k.x, k.y, k.w, s, c)
  const thua = t.cao - k.h
  if (thua > 1) {
    t = dan(ctx, p, k.x, k.y - thua, k.w, s, c)
    // Thanh cuộn ở mép phải cho biết trang còn phần phía trên.
    const cao = (k.h * k.h) / t.cao
    veKhung(ctx, k.x + k.w - 5, k.y + k.h - cao, 5, cao, 2.5, c.muted, null)
  }
  t.ve.forEach((f) => f())
  ctx.setLineDash([])
  const cuaDong = (n: NutHtml | undefined | null) => Boolean(p.dang && n && n.the[0] !== '#' && n.dong === p.dang && t.vien.has(n))
  for (const [n, o] of t.vien) {
    // Thẻ lồng trong thẻ cùng dòng thì chỉ khoanh thẻ ngoài, khỏi hai khung chồng nhau.
    if (n.the[0] === '#' || !((cuaDong(n) && !cuaDong(n.cha)) || p.noi?.(n))) continue
    const [x, phai] = [Math.max(k.x - LE_VIEN + 1, o.x - 5), Math.min(k.x + k.w + LE_VIEN - 1, o.x + o.w + 5)]
    if (o.h < 1) continue // thẻ còn trống, chưa có gì trên trang để khoanh
    const [y, day] = [Math.max(k.y + 1, o.y - 2), Math.min(k.y + k.h - 1, o.y + o.h + 2)]
    if (day > y) veKhung(ctx, x, y, phai - x, day - y, 4, null, c.red, 2.6 * c.line)
  }
  ctx.restore()
  return t.vien
}
/** Khung trình duyệt: thẻ trang mang tên, thanh địa chỉ và vùng trang. Trả về vùng trang. */
export function veTrinhDuyet(ctx: Ctx, k: Khung, p: { ten: string; diaChi?: string; hinh?: TenBieuTuong; le?: number; cao?: number }, c: Palette, co: number): Khung {
  const cT = Math.max(co * 1.55, (p.cao ?? 0) - co * 0.3)
  const le = p.le ?? co * 0.5
  const cD = p.diaChi === undefined ? 0 : co * 1.6
  veKhung(ctx, k.x, k.y, k.w, k.h, 10, phaMau(ctx, c.surface, c.grid, 0.75), c.ink, 2.6 * c.line)
  const rT = Math.min(k.w - le * (p.le ? 2 : 1) - co, co * 17)
  veKhung(ctx, k.x + le, k.y + co * 0.3, rT, cT, 6, c.surface, null)
  if (p.hinh && p.hinh in BIEU_TUONG) veBieuTuong(ctx, p.hinh, k.x + le + co * 0.9, k.y + co * 0.3 + cT * 0.48, co * 0.5, c)
  ctx.fillStyle = p.ten ? c.text : c.muted
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  chuVua(ctx, p.ten || '…', k.x + le + co * (p.hinh ? 1.7 : 0.6), k.y + co * 0.3 + cT * 0.5, rT - co * (p.hinh ? 2.3 : 1.2), co * 0.95, c.font, true)
  const yT = k.y + co * 0.3 + cT
  ctx.fillStyle = c.surface
  ctx.fillRect(k.x + 1.5, yT - 1, k.w - 3, cD + 2)
  if (p.diaChi !== undefined) {
    veKhung(ctx, k.x + co * 0.6, yT + co * 0.15, k.w - co * 1.2, cD - co * 0.35, cD / 2, phaMau(ctx, c.surface, c.grid, 0.6), null)
    ctx.fillStyle = c.text
    chuVua(ctx, p.diaChi, k.x + co * 1.3, yT + cD * 0.5, k.w - co * 2.6, co * 0.85, c.font)
  }
  const y = yT + cD
  veKhung(ctx, k.x + 1.5, y, k.w - 3, k.y + k.h - y - 1.5, 8, c.surface, null)
  return { x: k.x + co * 0.45 + LE_VIEN * 0.6, y: y + co * 0.1, w: k.w - co * 0.9 - LE_VIEN * 1.2, h: k.y + k.h - y - co * 0.4 }
}
