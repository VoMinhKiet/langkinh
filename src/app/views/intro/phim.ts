// View: ghép các lớp của phim giới thiệu thành một khung hình ở thời điểm bất kỳ.
// Đơn giản hóa: góc lệch của năm tia chỉ minh họa hiện tượng tán sắc (đỏ lệch ít nhất, tím lệch nhiều nhất), không tính theo chiết suất.
import { MOC, TIENG_CACH } from '../../models/intro.ts'
import { TAU, bezier, doan, muot, giua, kep, nay, ngau, ra, rung, vao, vaoRa, type Diem } from '../../models/nhipPhim.ts'
import { M, MAU5 } from './bangMau.ts'
import { boCuc, VUNG_SANG, type BoCuc } from './boCuc.ts'
import { But, mo, pha, tach } from './but.ts'
import { diemCauVong, veBongBong, veGo, veTen, veTroi, viTriMatTroi } from './ngoaiTroi.ts'
import { veHocSinh, veLang, veMeo, veTayHS } from './nhanVat.ts'
import { veLoiLang, veSuyNghi } from './loiThoai.ts'
import { veAnhDen, veBan, veCuaSo, veDayDen, veDen, veSach, veTuong } from './phong.ts'

interface TrangThaiLang { p: Diem; co: number; xoay: number; bay?: number; duong?: Diem[]; q?: number; cao?: number; nhay?: boolean }

let hatPhan: CanvasPattern | null = null
/** Hạt bụi phấn: làm nét vẽ sần và đứt nhẹ. Tạo một lần. */
function layHatPhan(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  if (hatPhan) return hatPhan
  const c = document.createElement('canvas'); c.width = c.height = 256
  const g = c.getContext('2d')!, a = g.createImageData(256, 256), bui = tach(M.luc2)
  for (let i = 0; i < 65536; i++) { const n = ngau(i), m = ngau((i >> 1) * 3 + 7); a.data.set([bui[0], bui[1], bui[2], n > 0.74 ? 40 + 120 * m : n > 0.5 ? 16 : 0], i * 4) }
  g.putImageData(a, 0, 0)
  return (hatPhan = ctx.createPattern(c, 'repeat'))
}

/** Vẽ một khung hình ở thời điểm t (giây). Không giữ trạng thái: tua tới đâu cũng ra đúng hình. */
export function veKhung(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, phan: boolean, B: BoCuc = boCuc(w, h)): void {
  const v = new But(ctx, phan), { VW, VH, z0, goc, cua } = B
  ctx.setTransform(B.s, 0, 0, B.s, 0, 0)
  ctx.globalAlpha = 1; ctx.lineCap = ctx.lineJoin = 'round'

  const ngay = muot(doan(t, MOC.binhMinh, 9.3)), dem = 1 - ngay
  const bm = t < 8.75 ? muot(doan(t, MOC.binhMinh, 8.75)) : 1 + muot(doan(t, 8.75, 9.75))
  v.mauHoa = 0.12 + 0.88 * muot(doan(t, MOC.tia, MOC.xoe + 0.4))

  // ---- Máy quay: đẩy chậm vào bạn học sinh, rồi bay qua cửa sổ ra ngoài ----
  const kBay = vaoRa(doan(t, MOC.bay, MOC.toi)), kDay = muot(doan(t, 0, 9.6))
  const cx = cua.x + cua.w / 2, cy = cua.y + cua.h / 2
  const z1 = z0 * (1 + 0.1 * kDay), zc = Math.max(VW / cua.w, VH / cua.h) * 1.04
  const z = z1 * (zc / z1) ** kBay
  const rungDap = rung(t - MOC.dap, 4, 9) * 5
  const nx = giua(goc[0], goc[0] - 26, kDay), ny = giua(goc[1], goc[1] + 22, kDay)
  const px = (cx - nx) * z1 * (1 - kBay), py = (cy - ny) * z1 * (1 - kBay)
  const mx = cx - px / z, my = cy - py / z - rungDap / z
  /** Lớp càng gần (e lớn) thì trôi và phóng càng nhanh. */
  const lop = (e: number): [number, number, number] => { const zl = z * (z / z0) ** (e * 0.5), f = 1 + e * 0.5; return [zl, goc[0] + (mx - goc[0]) * f, goc[1] + (my - goc[1]) * f] }
  const trongLop = (e: number, f: () => void) => { const [zl, x, y] = lop(e); ctx.save(); ctx.translate(VW / 2, VH / 2); ctx.scale(zl, zl); ctx.translate(-x, -y); f(); ctx.restore() }
  const manHinh = (e: number, x: number, y: number): Diem => { const [zl, a, b] = lop(e); return [VW / 2 + (x - a) * zl, VH / 2 + (y - b) * zl] }

  // ---- Khung trời: từ trong cửa sổ nở ra kín màn hình ----
  const [ux, uy] = manHinh(0, cua.x, cua.y), uw = cua.w * z, uh = cua.h * z
  const st = Math.max(uw / VW, (0.8 * uh) / B.hz, (0.22 * uh) / (VH - B.hz))
  const sk = giua(st, 1, kBay), ox = giua(ux + (uw - VW * st) / 2, 0, kBay), oy = giua(uy + 0.8 * uh - B.hz * st, 0, kBay)
  const troi = (x: number, y: number): Diem => [ox + x * sk, oy + y * sk]
  const conPhong = kBay < 0.995

  // ---- Chuyển động của Lăng ----
  const dich: Diem = B.doc ? [792, 742] : [846, 752]
  const noi: Diem = [dich[0] + (B.doc ? 6 : 66), dich[1] - (B.doc ? 178 : 196)] // chỗ Lăng bay lên đón nắng
  const datSach = manHinh(0.3, ...dich), coSach = (B.doc ? 142 : 138) * lop(0.3)[0]
  const cuoi: Diem = [VW / 2 - B.coLang * 0.06, B.go + 8]
  let lang: TrangThaiLang | null = null
  if (t >= MOC.saoBang && t < MOC.dap) {
    const u = doan(t, MOC.saoBang, MOC.dap), q = u * u * 0.45 + u * 0.55, a: Diem = [ux + uw * 0.2, uy + uh * 0.1]
    const duong: Diem[] = [a, [ux + uw * 1.0, uy + uh * 0.12], [datSach[0] + 330, datSach[1] - 560], datSach]
    lang = { p: bezier(duong, q), co: coSach * giua(0.1, 1, muot(doan(u, 0.35, 0.95))), xoay: (1 - u) * -7, bay: u, duong, q }
  } else if (t >= MOC.dap && t < MOC.bay) {
    const k = nay(doan(t, 8.45, 8.95)), len = manHinh(0.3, ...noi)
    lang = { p: [giua(datSach[0], len[0], k), giua(datSach[1], len[1], k) + Math.sin(t * 3) * 5 * k], co: coSach, xoay: rung(t - MOC.dap, 1.6, 4) * 0.12, cao: k }
  }
  else if (t >= MOC.bay) {
    const u = doan(t, MOC.bay, 11.5), q = vaoRa(u)
    const [gx, gy, gco] = manHinhLucBay(B, noi), duong: Diem[] = [[gx, gy], [gx - 40, gy - VH * 0.62], [cuoi[0] + 60, cuoi[1] - VH * 0.7], cuoi]
    lang = { p: bezier(duong, q), co: giua(gco, B.coLang, q), xoay: Math.sin(muot(u) * Math.PI) * -0.25 + muot(u) * TAU * -1, duong, q, bay: u < 1 ? u : 0, nhay: true }
  }

  // ================= TRONG PHÒNG =================
  if (conPhong) {
    trongLop(0, () => { v.trong(() => { const k = new Path2D(); k.rect(-1500, -1600, 4600, 4200); k.rect(cua.x, cua.y, cua.w, cua.h); ctx.clip(k, 'evenodd'); veTuong(v, B, t, giua(23.3, 30.5, muot(doan(t, MOC.binhMinh, 9.4)))) }) })
    // Trước khi Lăng tới: đọc trang sách, rồi tay phải đưa lên gãi đầu, mắt nhìn lên bong bóng suy nghĩ
    const nghi = muot(doan(t, MOC.nghi - 0.35, MOC.nghi + 0.3)), gai = nghi * (1 - ra(doan(t, MOC.dap - 0.3, MOC.dap + 0.1)))
    const nhinLang: Diem = lang ? [kep((lang.p[0] - manHinh(0.12, 610, 430)[0]) / 260, -1, 1), kep((lang.p[1] - manHinh(0.12, 610, 430)[1]) / 260, -1, 1)] : [0.1 + 0.25 * nghi, giua(0.75, -0.75, nghi)]
    const tinh = ra(doan(t, MOC.dap - 0.12, MOC.dap + 0.2)), ngacH = tinh * (1 - muot(doan(t, 5.8, 6.4))), vui = Math.max(0.28 * muot(doan(t, 6.1, 6.7)), muot(doan(t, MOC.xoe - 0.15, MOC.xoe + 0.3)))
    const nga = giua(-0.1 - 0.05 * nghi + Math.sin(t * 1.6) * 0.02, 0.05 * Math.sin(t * 1.4), tinh), cao = giua(-12, 12 * vui, tinh) + rung(t - MOC.dap + 0.08, 1.7, 5) * 26
    const mat = giua(giua(0.7, 0.92, nghi), 1, tinh) * ([1.5, 3.3, 6.5, 8.62, 9.92].some((g) => Math.abs(t - g) < 0.07) ? 0.1 : 1)
    const hs = B.doc ? [600, 522] : [612, 516], cs = 1.08
    trongLop(0.12, () => veHocSinh(v, hs[0], hs[1], cs, { mo: mat, nga, cao, ngac: ngacH, vui, nhin: nhinLang, nghi: 1 - tinh, tho: Math.sin(t * 2.1) }))
    const sangDen = 1 - muot(doan(t, 8.7, 9.2))
    trongLop(0.3, () => {
      veBan(v, B, t); veDen(v, B, sangDen)
      veSach(v, 700, 760, rung(t - MOC.dap, 1.4, 4.5) > 0 ? rung(t - MOC.dap, 1.4, 4.5) : 0, muot(doan(t, MOC.xoe, MOC.xoe + 0.5)))
      // tay trái (bên trái hình) chống má, tay phải gãi đầu; Lăng đáp xuống thì đặt cả hai xuống bàn
      const [hx, hy] = hs, l = (a: Diem, b: Diem): Diem => [giua(a[0], b[0], tinh), giua(a[1], b[1], tinh)]
      veTayHS(v, [hx - 148, hy + 104 - cao], l([hx - 168, hy + 248], [hx - 196, hy + 224]), l([hx - 88, hy - 34 - cao * 0.8], [hx - 122, hy + 238]), -1)
      const r = (a: Diem, b: Diem): Diem => [giua(a[0], b[0], gai), giua(a[1], b[1], gai)], cao2 = Math.sin(t * 15) * 5 * kep(Math.sin(t * 2.2) * 3)
      veTayHS(v, [hx + 148, hy + 104 - cao], r([hx + 194, hy + 226], [hx + 236, hy - 8]), r([hx + 122, hy + 236], [hx + 88 + cao2, hy - 156 - cao2]), 1)
    })

    // ---- Lớp ánh sáng: đêm xanh thẫm quanh vùng đèn, bình minh cam, ngày trong ----
    const den = manHinh(0.3, VUNG_SANG.x - 60, VUNG_SANG.y - 90), R = 760 * lop(0.3)[0], am = kep(1 - Math.abs(bm - 1)) * (phan ? 0.3 : 0.75)
    if (dem > 0.01 || am > 0.01) {
      ctx.globalCompositeOperation = 'multiply'
      const g = ctx.createRadialGradient(den[0], den[1], 0, den[0], den[1], R), k = (d: string) => pha(pha(M.xam13, d, dem), M.cam27, am)
      const nap = Math.sin(t * 7) * 0.008
      if (phan) { g.addColorStop(0, k(M.vang32)); g.addColorStop(0.45 + nap, k(M.xam9)); g.addColorStop(1, k(M.ngoc4)) }
      else { g.addColorStop(0, k(M.vang27)); g.addColorStop(0.28 + nap, k(M.cam25)); g.addColorStop(0.55 + nap, k(M.tim4)); g.addColorStop(0.82, k(M.cham17)); g.addColorStop(1, k(M.cham14)) }
      ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.globalCompositeOperation = 'source-over'
    }
    trongLop(0.3, () => veAnhDen(v, B, sangDen))
    trongLop(0, () => veDayDen(v, B, t, kep(dem * 1.2)))

    // ---- Trời trong khung cửa, rồi khung cửa và mèo ở trước ----
    v.trong(() => { ctx.beginPath(); ctx.rect(ux, uy, uw, uh); ctx.clip(); ctx.translate(ox, oy); ctx.scale(sk, sk); veTroi(v, B, t, bm, kBay) })
    trongLop(0, () => {
      veCuaSo(v, cua, t, phan ? 0 : dem)
      v.toi = phan ? 0 : dem
      veMeo(v, cua.x + 74, cua.y + cua.h + 18, 0.92, t, muot(doan(t, 4.2, 4.6)) * (1 - muot(doan(t, 7.9, 8.3))))
      v.toi = 0
    })

    // ---- Nắng tràn vào phòng ----
    const nang = muot(doan(t, 8.4, 9.4)) * (1 - muot(doan(t, MOC.bay, 10.8)))
    if (nang > 0.01) {
      const [a, b] = manHinh(0, cua.x, cua.y), [c, d] = manHinh(0.3, 250, 960)
      ctx.save(); if (!phan) ctx.globalCompositeOperation = 'soft-light' // tia nắng làm sáng vật, không phủ bạc lên mặt và tóc
      const ngoaiCua = new Path2D(); ngoaiCua.rect(0, 0, VW, VH); ngoaiCua.rect(ux, uy, uw, uh); ctx.clip(ngoaiCua, 'evenodd')
      for (let i = 0; i < 3; i++) {
        const u0 = 0.05 + i * 0.33, u1 = u0 + 0.22, g = ctx.createLinearGradient(a + uw / 2, b + uh / 2, c, d), al = ((phan ? 0.3 : B.doc ? 0.4 : 0.66) + 0.05 * Math.sin(t * 1.3 + i)) * nang
        g.addColorStop(0, mo(v.net(M.vang27), al)); g.addColorStop(1, mo(v.net(M.vang22), 0)); ctx.fillStyle = g
        ctx.beginPath(); ctx.moveTo(a + uw * u0, b + uh * 0.1); ctx.lineTo(a + uw * u1, b + uh * 0.96); ctx.lineTo(c + (u1 * 900 + 60) * z0, d); ctx.lineTo(c + (u0 * 900 - 160) * z0, d); ctx.fill()
      }
      ctx.restore()
      for (let i = 0; i < 34; i++) { // bụi bay trong nắng
        const x = VW * ngau(i) + Math.sin(t * 0.6 + i) * 24, y = VH * ngau(i + 50) - t * 9 * ngau(i + 9)
        ctx.fillStyle = mo(v.net(M.vang28), nang * (0.35 + 0.35 * Math.sin(t * 2 + i))); ctx.fill(v.e(x, y, 1.5 + ngau(i + 20) * 3))
      }
    }

    const [zn, xn, yn] = lop(0.12)
    veSuyNghi(v, B, t, trongLop, [xn - VW / 2 / zn, yn - VH / 2 / zn])
    // giật mình: vài nét quanh đầu
    const gm = doan(t, MOC.dap - 0.05, MOC.dap + 0.45)
    if (gm > 0 && gm < 1) trongLop(0.12, () => { ctx.globalAlpha = 1 - gm; for (let i = 0; i < 7; i++) { const g = -Math.PI * (0.12 + i * 0.127), r = 172 + 40 * ra(gm); v.n(`M${612 + Math.cos(g) * r} ${400 + Math.sin(g) * r} L${612 + Math.cos(g) * (r + 30)} ${400 + Math.sin(g) * (r + 30)}`, M.vang24, 8) } ctx.globalAlpha = 1 })
  } else veTroi(v, B, t, bm, 1)

  // ================= NGOÀI TRỜI =================
  const kGo = ra(doan(t, 10.95, 11.6))
  // Tia: nắng -> Lăng -> năm màu -> uốn thành cầu vồng
  const xoe = ra(doan(t, MOC.xoe, MOC.xoe + 0.45)), uon = B.doc ? 0 : doan(t, MOC.bay + 0.12, 11.5)
  // Khung dọc: chân cầu vồng thẳng đứng nên kéo tia uốn vào sẽ bị xoắn. Tia tắt dần, cầu vồng mọc từ chân phải sang chân trái, nhìn qua khung cửa.
  const tat = B.doc ? muot(doan(t, MOC.bay + 0.3, 10.75)) : 0, moc = B.doc ? muot(doan(t, 10.5, 11.42)) : 0
  const L: Diem = lang ? [lang.p[0], lang.p[1] - lang.co * 0.45] : [0, 0]
  if (t > MOC.tia && t < 10.75) {
    const S = troi(...viTriMatTroi(B, t)), k = vao(doan(t, MOC.tia, MOC.xoe)), a = 1 - doan(t, 10.1, 10.6), E = [giua(S[0], L[0], k), giua(S[1], L[1], k)]
    ctx.globalAlpha = a
    for (const [w1, al] of [[46, 0.16], [26, 0.3], [11, 0.95]]) { ctx.globalAlpha = a * al; v.n(`M${S} L${E}`, al > 0.9 ? M.vang33 : M.vang15, w1 * z0 * (al > 0.9 ? 1 : 1 + 0.08 * Math.sin(t * 14))) }
    ctx.globalAlpha = 1
  }
  if (xoe > 0 && tat < 1) {
    const N = 44, /* đỏ lệch ít nhất so với tia nắng tới, tím lệch nhiều nhất */ dich5 = B.doc ? [[40, 74], [-34, 58], [-100, 36], [-162, 8], [-216, -28]] : [[-226, -34], [-172, 4], [-112, 34], [-48, 56], [20, 74]]
    for (let i = 0; i < 5; i++) {
      const [ex, ey] = manHinh(0.3, 700 + dich5[i][0], 760 + dich5[i][1]), p = new Path2D()
      for (let j = 0; j <= N; j++) {
        const u = j / N, a: Diem = [giua(L[0], ex, u * xoe), giua(L[1], ey, u * xoe)], q = diemCauVong(B, i, u), k = vaoRa(kep((uon - (1 - u) * 0.16) / 0.84))
        // ở giữa đường, dải màu vồng lên như dải lụa
        const x = giua(a[0], q[0], k), y = giua(a[1], q[1], k) - Math.sin(k * Math.PI) * 120 * Math.sin(u * Math.PI)
        if (j) p.lineTo(x, y)
        else p.moveTo(x, y)
      }
      const d = giua(13 * z0, B.vong.day * 1.04, muot(uon)); ctx.lineCap = 'round'
      if (uon < 1) { ctx.globalAlpha = 0.24 * (1 - uon) * (1 - tat); v.n(p, MAU5[i], d * 2.6) }
      ctx.globalAlpha = giua(0.95, phan ? 0.85 : 0.8, uon) * (1 - tat); v.n(p, MAU5[i], d); ctx.globalAlpha = 1
      if (uon < 1 && !phan) { ctx.globalAlpha = 0.6 * (1 - uon) * (1 - tat); v.n(p, M.xam13, d * 0.28); ctx.globalAlpha = 1 }
    }
  }
  if (moc > 0) v.trong(() => {
    if (conPhong) { ctx.beginPath(); ctx.rect(ux, uy, uw, uh); ctx.clip() }
    ctx.translate(ox, oy); ctx.scale(sk, sk); ctx.lineCap = 'butt'; ctx.globalAlpha = phan ? 0.85 : 0.8
    for (let i = 0; i < 5; i++) {
      const p = new Path2D(), N = Math.max(2, Math.ceil(200 * moc))
      for (let j = 0; j <= N; j++) p.lineTo(...diemCauVong(B, i, (j / N) * moc))
      v.n(p, MAU5[i], B.vong.day * 1.04)
    }
    ctx.globalAlpha = 1
    if (moc < 1) { const [x, y] = diemCauVong(B, 2, moc); v.quang(x, y, 130, M.vang33, 0.9 * Math.sin(moc * Math.PI)) }
  })
  // kiến thức bay ra khỏi trang sách, theo Lăng ra ngoài
  const chu = ['F = m·a', 'v = v₀ + at', 'H₂O', 'π', 'x²', 'ADN', '01']
  chu.forEach((s, i) => {
    const u = doan(t, MOC.xoe + 0.1 + i * 0.16, 10.9 + i * 0.13); if (u <= 0 || u >= 1) return
    const a = manHinh(0.3, 720 + i * 22, 760), b = [VW * (0.1 + 0.8 * ngau(i * 3 + 2)), VH * (0.1 + 0.28 * ngau(i + 31))], q = muot(u)
    const c = manHinh(0.3, B.doc ? 860 : 930 + i * 14, 470), w = 1 - q, x = w * w * a[0] + 2 * w * q * c[0] + q * q * b[0] + Math.sin(u * 7 + i) * 16, y = w * w * a[1] + 2 * w * q * c[1] + q * q * b[1]
    ctx.globalAlpha = kep(u * 7) * kep((1 - u) * 3.5)
    v.trong(() => { ctx.translate(x, y); ctx.rotate(Math.sin(u * 6 + i * 2) * 0.25); v.chu(s, 0, 0, giua(34, 66, q) * z0, v.net(MAU5[i % 5]), { font: `'Cambria','Times New Roman',serif`, dam: 700, vien: phan ? 0 : 10, mauVien: M.xam13 }) })
    ctx.globalAlpha = 1
  })

  if (kGo > 0) veGo(v, B, kGo)

  // ---- Lăng (vẽ trên cùng, dưới tên app) ----
  if (lang) {
    const { duong: duongBay, q: qBay = 0, bay = 0 } = lang
    if (duongBay && bay) for (let i = 26; i > 0; i--) { // đuôi sao băng
      const q = qBay - i * 0.012 * (lang.nhay ? 0.9 : 1); if (q < 0) continue
      const [a, b] = bezier(duongBay, q), r = lang.co * 0.2 * (1 - i / 27), y = b - (lang.nhay ? lang.co * 0.4 : lang.co * 0.3)
      ctx.globalAlpha = (1 - i / 27) * 0.55 * (lang.nhay ? kep((1 - bay) * 4) : 1); ctx.fillStyle = v.net(lang.nhay ? MAU5[i % 5] : M.vang20)
      ctx.fill(v.e(a + (ngau(i) - 0.5) * r * 2, y + (ngau(i + 40) - 0.5) * r * 2, r)); ctx.globalAlpha = 1
    }
    const d = t - MOC.dap, bep = d > 0 && t < MOC.bay ? rung(d + 0.06, 2.2, 5.5) * 0.75 + 0.45 * muot(doan(t, 9.86, MOC.bay)) : t > 11.5 ? rung(t - 11.5, 2.2, 5) * 0.6 : lang.bay ? -0.16 * Math.sin(Math.min(1, lang.bay) * Math.PI) : 0
    if (!lang.bay) { const bk = lang.cao ? manHinh(0.3, giua(dich[0], noi[0], lang.cao), dich[1] + 6) : lang.p; ctx.fillStyle = mo(M.tim1, 0.22 - 0.1 * (lang.cao ?? 0)); ctx.fill(v.e(bk[0] + lang.co * 0.06, bk[1] + 2, lang.co * 0.6, lang.co * 0.085)) }
    const sang = Math.max(lang.bay && !lang.nhay ? 1 : 0, muot(doan(t, MOC.xoe - 0.12, MOC.xoe + 0.12)) * (1 - 0.7 * doan(t, 11.4, 12)), (1 - doan(d, 0, 0.7)) * (d > 0 ? 1 : 0))
    // miệng mở theo từng tiếng, nói xong thì cười
    const ha = t < MOC.noi + 0.2 || t > MOC.binhMinh ? 0 : t < MOC.noi + 0.2 + 6 * TIENG_CACH ? 0.35 + 0.65 * Math.abs(Math.sin(((t - MOC.noi - 0.2) / TIENG_CACH) * Math.PI * 0.5)) : 0.8
    const nhay = t > 12.4 ? Math.max(0, Math.sin((t - 12.4) * 2.4)) ** 6 * 12 : 0, chop = (t % 2.9) < 0.12 && t > MOC.dap + 0.3 ? 0.08 : 1
    if (lang.bay && !lang.nhay && bay < 0.4) v.quang(lang.p[0], lang.p[1] - lang.co * 0.4, 40 + lang.co, M.vang25, 1)
    veLang(v, lang.p[0], lang.p[1] - nhay, lang.co, lang.xoay, { mo: chop, ha, mieng: t < MOC.noi ? 'ngac' : ha > 0 ? 'cuoi' : t > MOC.xoe ? 'cuoi' : 'vui', nhin: t < MOC.dap ? [0, 0] : t < 8.5 ? [-0.8, -0.7] : t < MOC.xoe ? [0.9, -0.8] : t < MOC.bay ? [-0.7, 0.2] : [0, 0], sang, bep })
    // vòng sáng lúc đáp
    if (d > 0 && d < 0.6) { const k = ra(d / 0.6); ctx.globalAlpha = 1 - d / 0.6; v.n(v.e(lang.p[0], lang.p[1], lang.co * (0.4 + 1.5 * k), lang.co * (0.1 + 0.36 * k)), M.vang24, 9 * (1 - k) + 1); for (let i = 0; i < 11; i++) { const g = -Math.PI * (i / 10), r = lang.co * (0.5 + 1.2 * k); v.t(v.e(lang.p[0] + Math.cos(g) * r, lang.p[1] - lang.co * 0.2 + Math.sin(g) * r * 0.75, 7 * (1 - k) + 1), { san: v.net(M.vang14) }) } ctx.globalAlpha = 1 }
  }
  if (lang && t < 8.6) veLoiLang(v, B, t, L, lang.co)
  veBongBong(v, B, t, MOC.bong)
  veTen(v, B, t, MOC.ten)

  if (phan) { // hạt phấn, nhích vị trí 8 lần mỗi giây cho nét "sống"
    const n = Math.floor(t * 8), g = kep(B.s * (B.doc ? 1.3 : 1.05), 0.45, 1.3) // hạt nhỏ theo cỡ hình để chữ trên điện thoại vẫn đọc được
    ctx.setTransform(g, 0, 0, g, Math.floor(ngau(n) * 256 * g) - 256 * g, Math.floor(ngau(n + 500) * 256 * g) - 256 * g)
    ctx.fillStyle = layHatPhan(ctx) ?? 'transparent'; ctx.fillRect(0, 0, w / g + 512, h / g + 512)
  }
  const mo0 = 1 - doan(t, 0, 0.35)
  if (mo0 > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = mo(M.cham1, mo0); ctx.fillRect(0, 0, w, h) }
}

/** Vị trí Lăng trên màn hình đúng lúc bật nhảy (máy quay chưa bay): [x, y, cỡ]. */
function manHinhLucBay(B: BoCuc, dich: Diem): [number, number, number] {
  const z = B.z0 * 1.1, e = 0.3, f = 1 + e * 0.5, zl = z * (z / B.z0) ** (e * 0.5), mx = B.goc[0] - 26, my = B.goc[1] + 22
  return [B.VW / 2 + (dich[0] - (B.goc[0] + (mx - B.goc[0]) * f)) * zl, B.VH / 2 + (dich[1] - (B.goc[1] + (my - B.goc[1]) * f)) * zl, (B.doc ? 142 : 138) * zl]
}
