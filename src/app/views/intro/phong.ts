// View: căn phòng trong phim giới thiệu. Chỉ vẽ, vị trí lấy từ bố cục (phim.ts).
import { TAU, type Diem } from '../../models/nhipPhim.ts'
import { M, MAU5 } from './bangMau.ts'
import { CHAO_DEN, gocTiepTuyen, hinhDen, VUNG_SANG, type BoCuc, type Khung } from './boCuc.ts'
import { mo, pha, type But } from './but.ts'

/** Quyển sách mở trên bàn: bốn góc theo phối cảnh, trang hơi cong. */
export function veSach(v: But, x: number, y: number, bung: number, cauVong: number): void {
  v.trong((ctx) => {
    ctx.translate(x, y); ctx.lineJoin = 'round'
    ctx.fillStyle = v.phan ? mo(M.xam1, 0.5) : mo(M.hong1, 0.28); ctx.fill(new Path2D('M-262 96 L-196 -72 L200 -72 L290 100 L0 124 Z'))
    v.h('M-258 86 L-190 -84 L190 -84 L262 86 L6 104 L-6 104 Z', M.do14, 5)
    // mép các trang giấy
    v.h('M-250 72 C-170 54 -60 58 0 90 C60 58 170 54 250 72 L250 80 C170 64 60 68 0 98 C-60 68 -170 64 -250 80 Z', M.vang23, 3)
    v.h('M0 -76 C-50 -100 -130 -98 -184 -86 L-250 70 C-170 50 -60 54 0 88 Z', v.dai(-230, 0, 0, 0, M.xam12, M.vang32, M.vang23), 4, M.vang17)
    v.h('M0 -76 C50 -100 130 -98 184 -86 L250 70 C170 50 60 54 0 88 Z', v.dai(0, 0, 230, 0, M.vang23, M.vang32, M.xam12), 4, M.vang17)
    const dong = v.phan ? M.luc30 : M.vang13
    for (let i = 0; i < 4; i++) {
      const k = i * 19, l = i * 7.6
      v.n(`M${-172 - l} ${-70 + k} C${-130 - l} ${-79 + k} ${-70 - l * 0.6} ${-79 + k} -22 ${-62 + k}`, dong, 4)
      v.n(`M${172 + l} ${-70 + k} C${130 + l} ${-79 + k} ${70 + l * 0.6} ${-79 + k} 22 ${-62 + k}`, dong, 4)
    }
    if (cauVong > 0) { // cầu vồng loang trên trang trái
      const g = ctx.createLinearGradient(-230, 0, -30, 0)
      MAU5.forEach((c, i) => g.addColorStop(0.08 + i * 0.21, mo(v.net(c), 0.42 * cauVong)))
      ctx.fillStyle = g; ctx.fill(new Path2D('M0 -76 C-50 -100 -130 -98 -184 -86 L-250 70 C-170 50 -60 54 0 88 Z'))
    }
    const chuSach = v.phan ? M.vang29 : M.cham13, f = { font: `'Cambria','Times New Roman',serif`, dam: 700 }
    v.trong(() => { ctx.transform(1, 0.04, -0.34, 1, -138, 40); v.chu('v = v₀ + at', 0, 0, 35, chuSach, f) })
    v.trong(() => { ctx.transform(1, -0.04, 0.34, 1, 138, 40); v.chu('F = m·a', 0, 0, 35, chuSach, f) })
    // trang giấy phồng lên khi Lăng đáp xuống
    if (bung > 0.01) v.h(`M0 -76 C30 ${-100 - 60 * bung} 100 ${-120 - 90 * bung} 170 ${-90 - 70 * bung} L226 ${64 - 90 * bung} C160 ${40 - 70 * bung} 60 ${50 - 30 * bung} 0 88 Z`, mo(M.xam12, 0.9), 3.5, M.vang17)
  })
}

/** Đèn bàn: đế, tay gập và chao đèn cúi về phía quyển sách. */
export function veDen(v: But, B: BoCuc, sang: number): void {
  const [x, y] = B.den, { xoay } = hinhDen(B)
  v.trong((ctx) => {
    ctx.translate(x, y); ctx.lineCap = ctx.lineJoin = 'round'
    const vienTay = v.phan ? M.vang19 : M.cham8
    v.h(v.e(0, 6, 72, 17), M.do12, 5)
    v.h('M-72 6 C-72 26 72 26 72 6 C60 24 -60 24 -72 6 Z', M.do6, 4)
    for (const [d, c] of [[17, vienTay] as const, [8, v.to(M.vang6)]] as [number, string][]) { ctx.lineWidth = d; ctx.strokeStyle = c; ctx.stroke(new Path2D('M0 0 L-46 -150 L70 -262')) }
    v.h(v.e(-46, -150, 13), M.vang6, 4)
    ctx.translate(76, -266); ctx.rotate(xoay)
    v.h('M-20 -26 C-20 -44 20 -44 20 -26 L66 52 C40 74 -40 74 -66 52 Z', v.dai(-60, 0, 60, 0, M.do19, M.do12, M.do6), 5.5, M.do12)
    const long = new Path2D('M-66 52 C-40 74 40 74 66 52 C40 40 -40 40 -66 52 Z')
    v.h(long, sang > 0.05 ? pha(M.tim9, M.vang21, sang) : M.tim9, 4)
    v.trong(() => { ctx.clip(long); v.t(v.e(0, 50, 21, 15), v.phan ? { san: pha(M.luc3, v.net(M.vang25), 0.35 + 0.65 * sang) } : pha(M.xam10, M.vang32, sang)) }) // bóng đèn ló ra trong lòng chao
  })
}

/** Ánh sáng của đèn bàn: luồng sáng đi từ đúng hai mép chao, phủ vừa vũng sáng trên quyển sách. Vẽ sau lớp tối. */
export function veAnhDen(v: But, B: BoCuc, sang: number): void {
  if (sang <= 0.01) return
  const { ctx } = v, { mieng, mepTrai, mepPhai } = hinhDen(B), { x, y, rx, ry } = VUNG_SANG
  const thu = (p: Diem, k: number): Diem => [mieng[0] + (p[0] - mieng[0]) * k, mieng[1] + (p[1] - mieng[1]) * k]
  v.trong(() => {
    if (!v.phan) ctx.globalCompositeOperation = 'soft-light' // sáng lên theo màu của vật, không phủ một lớp đục
    for (let j = 0; j < 7; j++) { // nhiều lớp mỏng lồng nhau cho mép luồng sáng mềm
      const k = 1 - j * 0.075, a = 0.13, t = thu(mepTrai, k), p = thu(mepPhai, k), g = ctx.createLinearGradient(mieng[0], mieng[1], x, y), m = v.net(M.vang24), d = (v.phan ? 0.42 : 1.5) * a * sang
      g.addColorStop(0, mo(m, d)); g.addColorStop(0.7, mo(m, d * 0.62)); g.addColorStop(1, mo(m, d * 0.5))
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(...t); ctx.lineTo(...p)
      ctx.ellipse(x, y, rx * k, ry * k, 0, gocTiepTuyen(p, 1, k), gocTiepTuyen(t, -1, k) + TAU); ctx.closePath(); ctx.fill()
    }
  })
  v.trong(() => { ctx.translate(x, y); ctx.scale(1, ry / rx); v.quang(0, 0, rx * 1.12, M.vang24, (v.phan ? 0.16 : 0.34) * sang) }) // vũng sáng
  v.quang(mieng[0], mieng[1], CHAO_DEN.nua * 1.9, M.vang24, (v.phan ? 0.5 : 0.78) * sang) // quầng quanh bóng đèn
}

/** Đồ trên tường: kệ sách, giấy nhớ công thức, đồng hồ, dây đèn. `gio`: giờ dạng số thực. */
export function veTuong(v: But, B: BoCuc, t: number, gio: number): void {
  const { ctx } = v
  ctx.lineCap = ctx.lineJoin = 'round'
  v.t(v.r(-1500, -1600, 4600, 2400), v.phan ? { san: M.luc5 } : v.dai(0, -500, 0, 700, M.cam30, M.cam28, M.cam27))
  if (!v.phan) { ctx.fillStyle = mo(M.xam13, 0.2); for (let i = -9; i < 18; i++) ctx.fillRect(i * 150, -1600, 62, 2400) }
  v.h(v.r(-1500, 556, 4600, 260), v.phan ? { san: M.luc4 } : v.dai(0, 556, 0, 700, M.cam23, M.cam20), 4, M.cam20)
  v.h(v.r(-1500, 544, 4600, 20, 0), M.cam32, 3, M.cam20)

  const [kx, ky] = B.ke
  v.trong(() => {
    ctx.translate(kx, ky)
    // tầng trên
    const sach: [string, number, number][] = [[M.do20, 30, 112], [M.vang6, 24, 96], [M.ngoc1, 34, 122], [M.cham27, 26, 104], [M.cam19, 30, 90]]
    let x = 14
    for (const [c, w, h] of sach) { v.h(v.r(x, -h, w, h, 4), c, 4); v.n(`M${x + 6} ${-h + 18} h${w - 12} M${x + 6} ${-h + 27} h${w - 12}`, M.xam13, 3); x += w + 2 }
    v.trong(() => { ctx.translate(x + 6, 0); ctx.rotate(0.24); v.h(v.r(0, -100, 26, 100, 4), M.tim7, 4) })
    // quả địa cầu
    v.trong(() => {
      ctx.translate(284, 0)
      v.h('M-30 0 C-30 -14 30 -14 30 0 Z', M.cam12, 4); v.n('M0 -10 V-22', M.cam4, 7)
      v.h(v.e(0, -68, 43), v.tam(-14, -84, 62, M.lam21, M.lam10, M.lam4), 4.5, M.lam4)
      v.t('M-32 -84 C-18 -100 2 -98 4 -84 C4 -74 -12 -76 -14 -62 C-24 -60 -34 -70 -32 -84 Z M10 -58 C22 -70 38 -62 34 -52 C28 -38 12 -40 10 -58 Z', M.luc18)
      v.n('M-34 -112 C-62 -84 -56 -40 -18 -22', M.cam4, 5)
    })
    v.h(v.r(-16, 0, 366, 19, 5), v.dai(0, 0, 0, 19, M.cam12, M.cam8), 4.5, M.cam8)
    // tầng dưới: bình thí nghiệm, chậu cây
    ctx.translate(0, 172)
    v.h('M34 -92 L34 -56 L4 -8 C0 0 4 0 10 0 L84 0 C92 0 94 0 90 -8 L60 -56 L60 -92 Z', mo(M.lam24, 0.75), 4.5, M.lam11)
    v.t('M20 -32 L6 -9 C4 -4 6 -3 11 -3 L83 -3 C88 -3 90 -4 88 -9 L74 -32 C60 -26 40 -40 20 -32 Z', M.luc16)
    v.h(v.r(28, -99, 38, 11, 5), M.xam10, 4, M.lam11)
    for (let i = 0; i < 3; i++) { const q = (t * 0.45 + i / 3) % 1; ctx.fillStyle = v.net(M.luc31); ctx.globalAlpha = 1 - q; ctx.fill(v.e(34 + i * 13, -12 - q * 34, 3.4)); ctx.globalAlpha = 1 }
    v.trong(() => {
      ctx.translate(178, 0)
      v.h('M-28 -44 L28 -44 L21 0 L-21 0 Z', M.cam22, 4.5)
      for (const [g, l] of [[-0.9, 58], [-0.42, 76], [0.05, 84], [0.5, 74], [0.95, 56]]) v.trong(() => { ctx.translate(0, -44); ctx.rotate(g + Math.sin(t * 1.3 + g * 3) * 0.03); v.h(`M0 0 C-17 ${-l * 0.4} -10 ${-l * 0.8} 0 ${-l} C10 ${-l * 0.8} 17 ${-l * 0.4} 0 0 Z`, M.luc13, 3.5) })
    })
    v.h(v.r(238, -34, 92, 17, 3), M.do21, 4); v.h(v.r(246, -51, 80, 17, 3), M.ngoc3, 4); v.h(v.r(240, -17, 98, 17, 3), M.vang6, 4)
    v.h(v.r(-16, 0, 366, 19, 5), v.dai(0, 0, 0, 19, M.cam12, M.cam8), 4.5, M.cam8)
  })

  // giấy nhớ công thức
  B.giay.forEach(([x, y, g, c, s], i) => v.trong(() => {
    ctx.translate(x, y); ctx.rotate(g + Math.sin(t * 0.9 + i) * 0.012)
    if (!v.phan) { ctx.fillStyle = mo(M.cam2, 0.18); ctx.fillRect(-76, 8, 160, 78) }
    v.h('M-80 0 L80 0 L80 62 L62 80 L-80 80 Z', c, 3.5); v.h('M80 62 L62 80 L60 60 Z', pha(c, M.xam13, 0.45), 2.5)
    v.h(v.e(0, 5, 8), M.do17, 3)
    v.chu(s, 0, 53, s.length > 12 ? 22 : s.length > 10 ? 25 : 29, v.phan ? v.net(c) : M.cham12, { font: `'Cambria','Times New Roman',serif`, dam: 700 })
  }))

  // đồng hồ
  v.trong(() => {
    ctx.translate(...B.dongHo)
    v.h(v.e(0, 0, 56), M.cham22, 5); v.h(v.e(0, 0, 44), M.xam12, 3.5, M.cham22)
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; v.n(`M${Math.sin(a) * 34} ${-Math.cos(a) * 34} L${Math.sin(a) * 39} ${-Math.cos(a) * 39}`, M.cham18, i % 3 ? 2.5 : 5) }
    const kim = (a: number, l: number, w: number, c: string) => v.n(`M0 0 L${Math.sin(a) * l} ${-Math.cos(a) * l}`, c, w)
    kim((gio / 12) * TAU, 21, 6, v.phan ? M.xam13 : M.cham8); kim((gio % 1) * TAU, 32, 4, v.phan ? M.xam13 : M.cham8); v.t(v.e(0, 0, 5), v.phan ? M.xam13 : M.do17)
  })
}

/** Dây đèn nhấp nháy: vẽ sau lớp tối để đèn tự sáng. */
export function veDayDen(v: But, B: BoCuc, t: number, dem: number): void {
  const { ctx } = v, [x0, x1, y] = B.dayDen, n = 5, w = (x1 - x0) / n
  let d = `M${x0} ${y}`
  for (let i = 0; i < n; i++) d += ` Q${x0 + (i + 0.5) * w} ${y + 86} ${x0 + (i + 1) * w} ${y}`
  v.n(d, v.phan ? M.luc30 : pha(M.tim2, M.cham6, dem), 3)
  const mau = [M.vang8, M.do24, M.lam16, M.luc27, M.tim11]
  for (let i = 0; i < n * 4; i++) {
    const u = ((i % 4) + 0.5) / 4, x = x0 + (Math.floor(i / 4) + u) * w, yy = y + 2 * u * (1 - u) * 86, c = mau[i % 5]
    const a = dem * (0.62 + 0.38 * Math.sin(t * 2.4 + i * 1.9))
    if (a > 0.02) v.quang(x, yy + 11, 36, c, 0.75 * a)
    ctx.fillStyle = v.phan ? v.net(c) : pha(pha(c, M.cham20, 0.25), pha(c, M.xam13, 0.45), a); ctx.fill(v.e(x, yy + 11, 6.5, 9))
  }
}

/** Khung cửa sổ mở: hai cánh, rèm bay, bệ cửa, mèo. Bầu trời bên trong do phim.js vẽ trước. */
export function veCuaSo(v: But, C: Khung, t: number, toi: number): void {
  const { ctx } = v, { x, y, w, h } = C, m = (c: string) => (v.phan ? c : pha(c, pha(c, M.cham11, 0.66), toi))
  ctx.lineJoin = ctx.lineCap = 'round'
  // viền khung
  const k = new Path2D(); k.roundRect(x - 24, y - 24, w + 48, h + 48, 14); k.roundRect(x, y, w, h, 6)
  ctx.fillStyle = v.to(m(M.vang32)); ctx.fill(k, 'evenodd'); v.h(v.r(x - 24, y - 24, w + 48, h + 48, 14), null, 4.5, m(M.cam18)); v.h(v.r(x, y, w, h, 6), null, 4.5, m(M.cam18))
  // hai cánh mở vào trong
  for (const d of [-1, 1]) {
    const gx = d < 0 ? x : x + w, a = (q: number) => gx + d * q
    v.h(`M${a(0)} ${y - 4} L${a(78)} ${y - 32} L${a(78)} ${y + h + 40} L${a(0)} ${y + h + 4} Z`, m(M.vang32), 4.5, m(M.cam18))
    v.h(`M${a(12)} ${y + 8} L${a(66)} ${y - 10} L${a(66)} ${y + h / 2 - 4} L${a(12)} ${y + h / 2 - 8} Z M${a(12)} ${y + h / 2 + 8} L${a(66)} ${y + h / 2 + 12} L${a(66)} ${y + h + 18} L${a(12)} ${y + h - 6} Z`, m(M.lam23), 3, m(M.cam18))
  }
  // rèm
  v.h(v.r(x - 130, y - 66, w + 260, 13, 7), m(M.cam8), 4)
  for (const d of [-1, 1]) {
    const gx = d < 0 ? x - 116 : x + w + 116, q = (n: number) => gx - d * n, b = Math.sin(t * 1.25 + d) * 10
    v.h(`M${q(0)} ${y - 56} L${q(142)} ${y - 56} C${q(138)} ${y + h * 0.3} ${q(94 + b)} ${y + h * 0.5} ${q(62)} ${y + h * 0.62} C${q(84 + b)} ${y + h * 0.8} ${q(94 + b * 1.6)} ${y + h * 0.95} ${q(88 + b * 1.8)} ${y + h + 62} L${q(-14 + b * 0.6)} ${y + h + 62} C${q(-10)} ${y + h * 0.9} ${q(2)} ${y + h * 0.7} ${q(6)} ${y + h * 0.62} C${q(-8)} ${y + h * 0.4} ${q(0)} ${y + 20} ${q(0)} ${y - 56} Z`, m(M.do23), 4.5)
    v.n(`M${q(38)} ${y - 50} C${q(40)} ${y + h * 0.3} ${q(36)} ${y + h * 0.5} ${q(28)} ${y + h * 0.6} M${q(88)} ${y - 50} C${q(86)} ${y + h * 0.3} ${q(62)} ${y + h * 0.5} ${q(44)} ${y + h * 0.6} M${q(30)} ${y + h * 0.66} C${q(34)} ${y + h * 0.8} ${q(32 + b)} ${y + h} ${q(26 + b)} ${y + h + 56} M${q(48)} ${y + h * 0.66} C${q(58 + b)} ${y + h * 0.8} ${q(62 + b)} ${y + h} ${q(58 + b)} ${y + h + 56}`, m(M.do13), 3)
    v.h(v.r(q(34) - 36, y + h * 0.62 - 9, 72, 18, 9), m(M.vang9), 4)
  }
  v.h(v.r(x - 44, y + h + 16, w + 88, 24, 7), m(M.cam32), 4.5, m(M.cam18))
}

export function veBan(v: But, B: BoCuc, t: number): void {
  const { ctx } = v
  v.h('M-1500 640 L3100 640 L3100 2300 L-1500 2300 Z', v.phan ? { san: M.luc3 } : v.dai(0, 640, 0, 1000, M.cam14, M.cam11, M.cam6), 5, M.cam6)
  for (const [y, w] of [[668, 2], [712, 3], [776, 4], [858, 5], [960, 6], [1090, 7]]) {
    const n = (y - 640) * 0.4
    v.n(`M-1500 ${y} C${100 - n} ${y - 5} ${420 - n} ${y + 7} ${760} ${y} S${1300 + n} ${y - 6} 3100 ${y + 2}`, v.phan ? M.luc20 : M.cam9, w)
  }
  if (!v.phan) { ctx.fillStyle = mo(M.vang27, 0.28); ctx.fillRect(-1500, 643, 4600, 9) }
  // ly sữa nóng
  v.trong(() => {
    ctx.translate(...B.ly); ctx.lineCap = ctx.lineJoin = 'round'
    ctx.lineWidth = 17; ctx.strokeStyle = v.phan ? M.vang19 : M.lam1; ctx.stroke(new Path2D('M36 -52 C74 -56 74 -10 34 -14'))
    ctx.lineWidth = 9; ctx.strokeStyle = v.to(M.ngoc3); ctx.stroke(new Path2D('M36 -52 C74 -56 74 -10 34 -14'))
    v.h('M-42 -72 L42 -72 L36 6 C26 16 -26 16 -36 6 Z', v.dai(-42, 0, 42, 0, M.ngoc5, M.ngoc3, M.ngoc2), 4.5, M.ngoc2); v.h(v.e(0, -72, 42, 11), M.vang32, 4, M.ngoc2)
    for (let i = 0; i < 2; i++) { const q = (t * 0.33 + i * 0.5) % 1; ctx.globalAlpha = Math.sin(q * Math.PI) * 0.6; v.n(`M${-10 + i * 20} ${-88 - q * 46} q11 -14 0 -28 q-11 -14 0 -28`, M.xam13, 5); ctx.globalAlpha = 1 }
  })
  // chồng sách, ống bút
  v.trong(() => {
    ctx.translate(...B.chong)
    v.h(v.r(-130, -34, 262, 40, 7), M.cham23, 4.5); v.t(v.r(-118, -26, 236, 8, 3), M.vang32)
    v.h(v.r(-112, -72, 230, 38, 7), M.do19, 4.5); v.t(v.r(-100, -64, 206, 8, 3), M.vang32)
    v.h(v.r(-124, -106, 220, 34, 7), M.luc11, 4.5); v.t(v.r(-112, -99, 196, 7, 3), M.vang32)
    v.trong(() => { // quả táo
      ctx.translate(-10, -106)
      v.h('M0 -52 C-18 -66 -46 -54 -42 -26 C-40 -6 -22 4 0 -2 C22 4 40 -6 42 -26 C46 -54 18 -66 0 -52 Z', v.tam(-14, -40, 60, M.do25, M.do15, M.do7), 4.5, M.do11)
      v.n('M0 -52 C0 -66 4 -72 10 -78', M.cam3, 5); v.h('M4 -66 C16 -84 34 -80 38 -74 C30 -62 16 -58 4 -66 Z', M.luc14, 3.5)
    })
  })
  v.trong(() => {
    ctx.translate(...B.but); ctx.lineJoin = 'round'
    for (const [g, c, l] of [[-0.26, M.vang6, 92], [-0.04, M.do21, 104], [0.2, M.lam10, 88]] as [number, string, number][]) v.trong(() => { ctx.translate(g * 40, -40); ctx.rotate(g); v.h(v.r(-7, -l, 14, l, 2), c, 3.5); v.h(`M-7 ${-l} L0 ${-l - 18} L7 ${-l} Z`, M.cam30, 3) })
    v.h('M-34 -62 L34 -62 L29 4 C20 12 -20 12 -29 4 Z', v.dai(-34, 0, 34, 0, M.tim10, M.tim8, M.tim3), 4.5, M.tim6)
  })
}
