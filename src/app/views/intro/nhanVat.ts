// View: các nhân vật của phim giới thiệu (Lăng, bạn học sinh, mèo).
import { giua, type Diem } from '../../models/nhipPhim.ts'
import { M } from './bangMau.ts'
import { mo, pha, type But } from './but.ts'

export interface NetLang { mo: number; mieng: 'vui' | 'ngac' | 'cuoi'; nhin: Diem; sang: number; bep: number; /** Độ mở miệng khi cười hoặc nói, mặc định 1. */ ha?: number }
export interface NetHocSinh { mo: number; nga: number; cao: number; ngac: number; vui: number; nhin: Diem; tho: number; /** 0..1: đang nghĩ, mày nhướng lên bối rối. */ nghi?: number }

/**
 * Lăng: thân là khối lăng trụ thủy tinh. Gốc (0, 0) ở giữa đáy, cao `co` đơn vị.
 * o: { mo: mắt mở 0..1, mieng: 'vui' | 'ngac' | 'cuoi', nhin: [x, y] từ -1 tới 1, sang: 0..1, bep: + dẹt / - dài }
 */
export function veLang(v: But, x: number, y: number, co: number, xoay: number, o: NetLang): void {
  v.trong((ctx) => {
    const s = co / 76
    ctx.translate(x, y)
    ctx.scale(1 + o.bep * 0.5, 1 - o.bep * 0.5)
    ctx.translate(0, -co * 0.42); ctx.rotate(xoay); ctx.translate(0, co * 0.42)
    ctx.scale(s, s)
    if (o.sang > 0) v.quang(0, -34, 100, M.vang14, 0.75 * o.sang)
    ctx.lineJoin = 'round'
    // mặt bên phải, tạo khối
    v.h('M4 -76 L38 0 L50 -11 L15 -80 Z', v.dai(10, -78, 46, 0, M.lam20, M.lam12, M.cham24), 3.6, M.cham25)
    v.h('M0 -76 L36 0 L-36 0 Z', v.dai(-30, -60, 30, 6, M.xam13, M.lam23, M.lam18), 4.2, v.phan ? M.lam18 : M.cham16)
    if (!v.phan) {
      ctx.fillStyle = mo(M.xam13, 0.62); ctx.fill(new Path2D('M-2 -66 L-28 -8 L-19 -8 L2 -58 Z'))
      ctx.fillStyle = mo(M.xam13, 0.4); ctx.fill(new Path2D('M5 -50 L-13 -8 L-9 -8 L8 -44 Z'))
      ctx.fillStyle = mo(M.vang16, 0.5 * o.sang); ctx.fill(new Path2D('M0 -76 L36 0 L-36 0 Z'))
    } else v.n('M-4 -62 L-27 -9 M2 -50 L-14 -14', M.xam13, 1.6)
    // mắt
    const [nx, ny] = o.nhin
    for (const d of [-1, 1]) {
      const mx = d * 11.5, my = -28
      if (o.mo > 0.15) {
        ctx.save(); ctx.translate(mx, my); ctx.scale(1, o.mo)
        ctx.fillStyle = v.phan ? M.luc3 : M.xam13; ctx.fill(v.e(0, 0, 8.4, 9.4))
        ctx.lineWidth = 2; ctx.strokeStyle = v.muc; ctx.stroke(v.e(0, 0, 8.4, 9.4))
        ctx.fillStyle = v.muc; ctx.fill(v.e(nx * 3, ny * 3, 5.2, 6))
        ctx.fillStyle = v.phan ? M.luc3 : M.xam13; ctx.fill(v.e(nx * 3 + 1.8, ny * 3 - 2.2, 1.9)); ctx.restore()
      } else v.n(`M${mx - 7} ${my} Q${mx} ${my + 5} ${mx + 7} ${my}`, v.muc, 2.6)
      if (!v.phan) { ctx.fillStyle = mo(M.do22, 0.45); ctx.fill(v.e(d * 20, -17, 4.6, 2.8)) }
    }
    if (o.mieng === 'ngac') { ctx.fillStyle = v.muc; ctx.fill(v.e(0, -12, 3.6, 4.6)) }
    else if (o.mieng === 'cuoi') {
      ctx.fillStyle = v.phan ? M.luc3 : M.hong2; const h = 12 * (o.ha || 1), y = -16 + h, p = new Path2D(`M-8.5 -16 Q0 -13.5 8.5 -16 Q7 ${y} 0 ${y} Q-7 ${y} -8.5 -16 Z`); ctx.fill(p)
      ctx.lineWidth = 2.2; ctx.strokeStyle = v.muc; ctx.stroke(p)
      if (!v.phan && h > 9) { ctx.fillStyle = M.do24; ctx.fill(v.e(0, y - 2.4, 4, 2.2)) }
    } else v.n('M-7 -15 Q0 -7 7 -15', v.muc, 2.6)
  })
}

/** Bàn tay thả lỏng. Gốc ở cổ tay, ngón hướng theo +x. */
function veBanTay(v: But): void {
  v.h('M-6 -15 C10 -19 26 -17 35 -11 C41 -6 41 7 35 12 C24 18 8 18 -6 15 Z', M.cam26, 3.4, M.cam15)
  v.h('M0 -13 C8 -25 22 -25 27 -18 C27 -12 16 -8 8 -8 Z', M.cam26, 3, M.cam15)
  v.n('M23 -5 H38 M24 2 H39 M22 9 H36', M.cam15, 2.4)
}

/** Cánh tay áo: vai, khuỷu, cổ tay. Gập ở khuỷu như tay thật. `ben`: -1 tay bên trái hình, 1 bên phải; mỗi bên lấy đúng màu của thân áo tại vai nên không lộ chỗ ghép. */
export function veTayHS(v: But, vai: Diem, khuyu: Diem, tay: Diem, ben: -1 | 1): void {
  const { ctx } = v, dx = tay[0] - khuyu[0], dy = tay[1] - khuyu[1], g = Math.atan2(dy, dx)
  v.trong(() => { ctx.translate(...tay); ctx.rotate(g); ctx.lineCap = ctx.lineJoin = 'round'; veBanTay(v) })
  ctx.lineCap = ctx.lineJoin = 'round'
  const p = new Path2D(), m = 0.24 // bo nhẹ ở khuỷu
  const mau = v.phan ? M.lam5 : ben < 0 ? pha(M.lam7, M.lam5, 0.42) : pha(M.lam5, M.lam3, 0.62)
  p.moveTo(...vai); p.lineTo(giua(khuyu[0], vai[0], m), giua(khuyu[1], vai[1], m)); p.quadraticCurveTo(...khuyu, giua(khuyu[0], tay[0], m), giua(khuyu[1], tay[1], m)); p.lineTo(...tay)
  ctx.lineWidth = 55; ctx.strokeStyle = v.phan ? pha(M.luc3, M.vang29, 0.9) : M.lam2; ctx.stroke(p)
  ctx.lineWidth = 48; ctx.strokeStyle = v.to(mau); ctx.stroke(p)
  // xóa viền tròn ở đầu vai để tay liền với thân áo
  const d = Math.sign(vai[0] - khuyu[0]) || 1
  v.t(v.e(vai[0] + d * 13, vai[1] - 3, 27, 26), mau); v.t(v.e(vai[0] + d * 4, vai[1] + 6, 23, 22), mau)
  if (!v.phan) { // mặt khuất của ống tay, nhạt dần về phía vai
    const g = ctx.createLinearGradient(...vai, ...khuyu); g.addColorStop(0.08, mo(M.cham7, 0)); g.addColorStop(0.5, mo(M.cham7, 0.2))
    ctx.save(); ctx.translate(5, 7); ctx.lineWidth = 26; ctx.strokeStyle = g; ctx.stroke(p); ctx.restore()
  }
  v.trong(() => { // nếp áo ở khuỷu và bo cổ tay
    ctx.translate(...tay); ctx.rotate(g)
    v.h(v.r(-15, -25, 17, 50, 7), M.lam3, 3.4, M.lam3); v.n('M-10 -17 V17 M-4 -17 V17', M.lam9, 1.8)
    v.n('M-40 -14 q7 9 3 20 M-54 -6 q6 8 3 18', M.lam3, 2.8)
  })
}

/**
 * Học sinh, nửa người trên, dáng gần người thật. Gốc (0, 0) là giữa cổ áo, đỉnh đầu cao khoảng 230.
 * o: { mo: mắt, nga: góc đầu, cao: nhấc người, ngac, vui: 0..1, nhin, tho: nhịp thở }
 */
export function veHocSinh(v: But, x: number, y: number, s: number, o: NetHocSinh): void {
  v.trong((ctx) => {
    ctx.translate(x, y - o.cao); ctx.scale(s, s)
    ctx.lineCap = ctx.lineJoin = 'round'
    const th = o.tho * 2.4
    // mũ áo sau gáy
    v.h(`M-88 ${54 - th} C-104 6 -58 -20 0 -20 C58 -20 104 6 88 ${54 - th} Z`, M.lam3, 4, M.lam3)
    // cổ
    v.h(`M-29 -52 L-31 8 C-30 ${40 - th} 30 ${40 - th} 31 8 L29 -52 Z`, M.cam26, 3.6, M.cam15)
    if (!v.phan) { ctx.fillStyle = mo(M.do8, 0.42); ctx.fill(new Path2D('M-29 -40 L29 -40 L30 -4 C14 14 -10 8 -30 -12 Z')) }
    // áo thun trắng bên trong
    v.h(`M-37 ${8 - th} C-24 ${38 - th} 24 ${38 - th} 37 ${8 - th} L52 ${70 - th} L-52 ${70 - th} Z`, M.xam11, 3.2, M.cham26)
    // thân áo khoác
    v.h(`M-172 260 C-176 ${132 - th} -158 ${74 - th} -100 ${54 - th} C-74 ${45 - th} -50 ${32 - th} -40 ${2 - th} C-34 ${34 - th} -20 ${62 - th} 0 ${74 - th} C20 ${62 - th} 34 ${34 - th} 40 ${2 - th} C50 ${32 - th} 74 ${45 - th} 100 ${54 - th} C158 ${74 - th} 176 ${132 - th} 172 260 Z`, v.dai(-150, 0, 150, 160, M.lam7, M.lam5, M.lam3), 4, M.lam5)
    v.n(`M0 ${76 - th} V260`, v.phan ? M.xam13 : M.lam22, 3.4)
    v.n(`M-24 ${58 - th} C-29 86 -23 98 -26 118 M24 ${58 - th} C29 84 23 94 26 110`, M.xam11, 3.8)
    v.n(`M-118 ${78 - th} C-106 108 -112 140 -120 170 M118 ${78 - th} C106 108 112 140 120 170 M-70 ${66 - th} q10 22 4 44 M72 ${66 - th} q-10 20 -4 40`, M.lam3, 3)

    // ---- đầu ----
    ctx.translate(0, -8); ctx.rotate(o.nga); ctx.scale(1.1, 1.1); ctx.translate(0, -88)
    v.h('M-69 2 C-84 -66 -62 -121 2 -121 C66 -121 84 -66 69 2 L60 22 L-60 22 Z', M.xam4, 4, M.xam4)
    for (const d of [-1, 1]) { v.h(`M${d * 62} -4 C${d * 76} -12 ${d * 82} 2 ${d * 77} 18 C${d * 74} 30 ${d * 66} 34 ${d * 60} 28 Z`, M.cam26, 3.2, M.cam15); v.n(`M${d * 73} 3 q${-d * 7} 6 ${-d * 4} 16`, M.cam15, 2.2) }
    const mat = 'M-66 -24 C-69 6 -67 30 -59 47 C-49 67 -22 83 0 83 C22 83 49 67 59 47 C67 30 69 6 66 -24 C64 -88 -64 -88 -66 -24 Z'
    v.h(mat, v.dai(-50, -40, 56, 80, M.cam29, M.cam26, M.cam24), 3.8, M.cam15)
    if (!v.phan) v.trong(() => { // bóng tóc trên trán, bóng một bên mặt, má hơi hồng
      ctx.clip(new Path2D(mat)); ctx.fillStyle = mo(M.do9, 0.26)
      ctx.fill(new Path2D('M-70 -90 H70 V-14 C44 -34 20 -22 -12 -21 C-34 -20 -52 -20 -66 0 Z')); ctx.fill(new Path2D('M70 -40 C58 0 62 40 34 92 L80 92 Z'))
      ctx.fillStyle = mo(M.do16, 0.13 + 0.13 * o.vui); ctx.fill(v.e(-42, 34, 14, 8)); ctx.fill(v.e(42, 34, 14, 8))
    })
    const [nx, ny] = o.nhin, to = 1 + 0.2 * o.ngac - 0.12 * o.vui
    for (const d of [-1, 1]) {
      const mx = d * 30, my = 6, mo2 = o.mo * to
      if (o.mo > 0.14) {
        const m = new Path2D(`M${-15.5} ${1.5} C${-9} ${-10.5 * mo2} ${8} ${-11 * mo2} ${15.5} ${-0.5} C${8} ${8.6 * mo2} ${-8} ${8.8 * mo2} ${-15.5} ${1.5} Z`)
        v.trong(() => {
          ctx.translate(mx, my); ctx.scale(d * 1.24, 1.36) // đuôi mắt hướng ra ngoài
          ctx.fillStyle = v.phan ? M.luc3 : M.xam13; ctx.fill(m)
          ctx.save(); ctx.clip(m); const ix = nx * d * 4.4, iy = ny * 2.6 - 0.5
          ctx.fillStyle = v.phan ? v.muc : M.cam1; ctx.fill(v.e(ix, iy, 8)); ctx.fillStyle = v.phan ? M.luc3 : M.xam2; ctx.fill(v.e(ix, iy, v.phan ? 2.4 : 3.9))
          ctx.fillStyle = M.xam13; if (!v.phan) ctx.fill(v.e(ix * d * d + 2.4 * d, iy - 2.8, 1.9))
          ctx.restore()
          v.n(`M-16 2 C-9 ${-11 * mo2} 8 ${-11.8 * mo2} 17 -1.5`, v.phan ? v.muc : M.xam3, 3.3)
          v.n(`M-13 ${-9 * mo2 - 1} C-6 ${-15 * mo2 - 1} 6 ${-15 * mo2 - 1} 14 ${-8 * mo2 - 1}`, v.phan ? M.luc28 : M.cam21, 1.3)
        })
      } else v.n(`M${mx - 15} ${my + 2} Q${mx} ${my + 10} ${mx + 15} ${my + 2}`, v.phan ? v.muc : M.xam3, 4)
      // lông mày thuôn
      const c = -21 - 7 * o.ngac - 1.5 * o.vui + 3 * (1 - Math.min(1, o.mo))
      const g = o.nghi ?? 0, nh = d > 0 ? 6 * g : 0, tr = c - 6 * g - nh, ng = c + 5 * g - nh // bối rối: đầu trong nhướng lên, một bên cao hơn
      v.t(`M${mx - d * 17} ${tr + 2} C${mx - d * 6} ${giua(tr, ng, 0.35) - 4} ${mx + d * 9} ${ng - 5} ${mx + d * 19} ${ng + 2} C${mx + d * 9} ${ng - 2} ${mx - d * 5} ${giua(tr, ng, 0.35)} ${mx - d * 16} ${tr + 6} Z`, v.phan ? { san: v.muc } : M.xam5)
    }
    // mũi
    v.n('M5 25 C9 31 7 35 1 35 C-1 35 -3 34 -4 33', v.phan ? M.vang19 : M.cam15, 2.7)
    // miệng
    if (o.vui > 0.3) {
      const k = o.vui, p = new Path2D(`M${-18 * k} 49 C${-8 * k} 54 ${8 * k} 54 ${18 * k} 49 C${16 * k} ${49 + 20 * k} ${-16 * k} ${49 + 20 * k} ${-18 * k} 49 Z`)
      ctx.fillStyle = v.phan ? M.vang29 : M.xam13; ctx.fill(p)
      if (!v.phan) v.trong(() => { ctx.clip(p); ctx.fillStyle = M.do2; ctx.fillRect(-24, 57.5, 48, 16); ctx.fillStyle = M.do18; ctx.fill(v.e(0, 68, 9, 5)) })
      ctx.lineWidth = 2.8; ctx.strokeStyle = v.phan ? v.muc : M.do3; ctx.stroke(p)
    } else if (o.ngac > 0.2) { ctx.fillStyle = v.phan ? v.muc : M.do2; ctx.fill(v.e(0, 57, 6.5 * o.ngac, 8 * o.ngac)); ctx.lineWidth = 2.4; ctx.strokeStyle = v.phan ? v.muc : M.do1; ctx.stroke(v.e(0, 57, 6.5 * o.ngac, 8 * o.ngac)) }
    else if ((o.nghi ?? 0) > 0.5) v.n('M-10 57 C-5 52 1 52 4 55 C7 57 10 56 12 53', v.phan ? v.muc : M.do5, 3) // mím lệch
    else { const c = 52.5 + 26 * o.vui; v.n(`M-11 55 C-4 ${c} 4 ${c} 11 55`, v.phan ? v.muc : M.do5, 3) }
    // tóc mái rẽ lệch
    v.h('M-68 14 C-80 -46 -76 -98 -30 -118 C4 -132 54 -124 70 -84 C78 -58 76 -18 68 14 C65 -2 62 -16 57 -31 C50 -37 43 -47 39 -58 C34 -44 14 -30 -14 -26 C-6 -34 -2 -42 -2 -50 C-16 -34 -36 -26 -55 -26 C-61 -14 -65 0 -68 14 Z', v.dai(-40, -120, 30, 10, M.xam7, M.xam4, M.xam4), 3.6, M.xam4)
    v.n('M-52 -40 C-54 -68 -42 -92 -20 -104 M-24 -38 C-12 -56 -2 -78 4 -106 M34 -62 C36 -80 30 -98 20 -110 M54 -44 C58 -66 54 -84 44 -96', v.phan ? M.luc28 : M.hong3, 2.4)
    v.h('M-12 -120 C-10 -132 4 -138 16 -134 C10 -130 10 -124 14 -119 Z', M.xam4, 3, M.xam4)
  })
}

/** Mèo ngồi bệ cửa, quay lưng nhìn ra ngoài. Gốc ở giữa đáy. */
export function veMeo(v: But, x: number, y: number, s: number, t: number, ngo: number): void {
  v.trong((ctx) => {
    ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = ctx.lineJoin = 'round'
    const c = M.cam19, q = Math.sin(t * 2.2) * 9
    const duoi = `M26 -8 C58 -4 ${66 + q} -22 ${58 + q} -46`
    ctx.lineWidth = 19; ctx.strokeStyle = v.phan ? M.vang19 : M.do4; ctx.stroke(new Path2D(duoi))
    ctx.lineWidth = 12; ctx.strokeStyle = v.to(c); ctx.stroke(new Path2D(duoi))
    v.h('M-34 0 C-42 -38 -24 -62 0 -62 C24 -62 42 -38 34 0 Z', c, 4)
    ctx.translate(ngo * 7, -74); ctx.rotate(ngo * 0.2)
    v.h('M-29 -8 L-30 -40 L-10 -26 Q0 -29 10 -26 L30 -40 L29 -8 C30 14 14 21 0 21 C-14 21 -30 14 -29 -8 Z', c, 4)
    v.n('M-7 -22 L-7 -10 M0 -24 L0 -9 M7 -22 L7 -10', M.cam10, 4)
    v.n('M-14 48 q14 7 28 0 M-17 60 q17 7 34 0', M.cam10, 4)
  })
}
