// Ghép trạng thái của trang Đồ thị với hai hàm vẽ, dùng chung cho màn hình và cho ảnh lưu về.
import { so } from '../../models/do-thi/so.ts'
import type { DoThi } from '../../viewmodels/do-thi/DoThi.ts'
import { chamTron, phongChu, type MauVe } from './mauVe.ts'
import { ve2d, type VeCongCu } from './ve2d.ts'
import { ve3d } from './ve3d.ts'

type Ctx = CanvasRenderingContext2D

function congCu2d(dt: DoThi): VeCongCu | null {
  const f = dt.ham
  if (!f) return null
  const { congCu, kqTiep } = dt
  if (congCu === 'tiep') return kqTiep?.k === undefined || kqTiep.m === undefined ? null : { kieu: 'tiep', k: kqTiep.k, m: kqTiep.m }
  if (congCu === 'dt') return { kieu: 'dt', f, g: dt.hamHai?.t.ham, a: dt.can[0], b: dt.can[1], hong: !!dt.kqDienTich?.hong }
  if (congCu !== 'bang') return null
  const x = dt.coHoanhDo
  return { kieu: 'bang', diem: dt.ds['2'].flatMap(({ t: { ham, rong } }) => (ham && !rong ? x.map((v) => ({ x: v, y: ham(v) })) : [])).filter((q) => Number.isFinite(q.y)) }
}

/** Ô nhỏ ở góc hình, nhìn thẳng vào mặt cắt. */
function veMatCat(ctx: Ctx, dt: DoThi, M: MauVe, rong: number) {
  const c = Math.min(170, rong * 0.36)
  const [x, y] = [10, 10]
  const { tr, h } = dt.cat
  const a = tr === 0 ? 1 : 0
  const b = tr === 2 ? 1 : 2
  const d = c / 2 / dt.v3.R / 1.12
  const X = (s: number) => x + c / 2 + s * d
  const Y = (s: number) => y + c / 2 - s * d
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(x, y, c, c, 10)
  ctx.fillStyle = M.nen
  ctx.fill()
  ctx.strokeStyle = M.nhan
  ctx.lineWidth = 1.5
  ctx.stroke()
  ctx.clip()
  ctx.strokeStyle = M.luoi
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(x, Y(0))
  ctx.lineTo(x + c, Y(0))
  ctx.moveTo(X(0), y)
  ctx.lineTo(X(0), y + c)
  ctx.stroke()
  ctx.lineWidth = 2.6
  ctx.lineCap = 'round'
  dt.duongCat.forEach((doan, i) => {
    ctx.strokeStyle = dt.duongCat.length > 1 ? M.duong[dt.ds['3'][i].q] : M.nhan
    ctx.beginPath()
    for (const [p, q] of doan) {
      ctx.moveTo(X(p[a]), Y(p[b]))
      ctx.lineTo(X(q[a]), Y(q[b]))
    }
    ctx.stroke()
  })
  ctx.font = phongChu(13)
  ctx.fillStyle = M.truc
  ctx.textAlign = 'right'
  ctx.textBaseline = 'bottom'
  ctx.fillText('xyz'[a], x + c - 6, Y(0) - 2)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillText('xyz'[b], X(0) + 5, y + 4)
  ctx.fillText(`${'xyz'[tr]} = ${so(h)}`, x + 8, y + c - 20)
  ctx.restore()
}

/** Vẽ một khung hình. `luu`: đang vẽ vào ảnh, bỏ điểm nắm và không phải tránh các nút. Trả về false khi đồ thị phẳng trôi hẳn ra ngoài. */
export function veDoThi(ctx: Ctx, dt: DoThi, M: MauVe, luu = false): boolean {
  const { rong: W, cao: H } = dt.v2
  if (dt.che === '2') {
    const mau = M.duong[dt.hinh.q]
    return ve2d(ctx, dt.v2, M, {
      ds: dt.ds['2'].map((d) => ({ t: d.t, mau: M.duong[d.q] })),
      bong: dt.bong && !luu ? { t: dt.bong, mau } : null,
      phan: luu ? 1 : dt.phanVe, pi: dt.chiaPi, giao: dt.giao, congCu: congCu2d(dt),
      nam: luu || dt.phanVe < 1 ? [] : dt.cacNam.map((q) => ({ x: q.x, y: q.y, mau: q.loai === 'ts' ? mau : M.nhan })),
      namDang: dt.namDang, diemDo: dt.diemDo,
      tranh: luu ? [] : [[W - 64, H - 165, 64, 165], [W - 175, 0, 175, 62]],
    })
  }
  const tho = dt.veTho && !luu
  const catMo = dt.congCu === 'cat'
  ve3d(ctx, dt.v3, M, { rong: W, cao: H, ds: dt.ds['3'].map((d) => ({ t: d.t, o: tho ? d.tho : d.o, q: d.q })), chung: dt.chung, duongCat: dt.duongCat.flat(), diem: dt.diemChung, cat: catMo ? dt.cat : null })
  if (catMo) veMatCat(ctx, dt, M, W)
  return true
}

/** Ảnh của hình đang xem, ghi sẵn phương trình ở trên để dán vào giáo án là đủ nghĩa. */
export function anhDoThi(dt: DoThi, M: MauVe): HTMLCanvasElement {
  const { rong: W, cao: H } = dt.v2
  const K = 2
  const dau = 14 + 30 * dt.cacHinh.length
  const cv = document.createElement('canvas')
  cv.width = W * K
  cv.height = (H + dau) * K
  const g = cv.getContext('2d')
  if (!g) return cv
  g.setTransform(K, 0, 0, K, 0, 0)
  g.fillStyle = M.nen
  g.fillRect(0, 0, W, H + dau)
  g.textBaseline = 'middle'
  dt.cacHinh.forEach((d, i) => {
    const y = 22 + i * 30
    chamTron(g, 24, y, 11, M.duong[d.q])
    g.font = phongChu(14, 700)
    g.textAlign = 'center'
    g.fillStyle = M.nen
    g.fillText(String(i + 1), 24, y + 0.5)
    g.font = phongChu(18)
    g.textAlign = 'left'
    g.fillStyle = M.chu
    g.fillText(d.pt.viet(d.p), 44, y)
  })
  g.textAlign = 'right'
  g.font = phongChu(14)
  g.fillStyle = M.so
  g.fillText('Lăng Kính', W - 14, 22)
  g.setTransform(K, 0, 0, K, 0, dau * K)
  g.beginPath()
  g.rect(0, 0, W, H)
  g.clip()
  veDoThi(g, dt, M, true)
  return cv
}

/** Lưu ảnh vào máy. */
export function luuAnh(dt: DoThi, M: MauVe): void {
  anhDoThi(dt, M).toBlob((b) => {
    if (!b) return dt.baoNhanh('Chưa lưu được ảnh, thử lại lần nữa.')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(b)
    a.download = 'do-thi-lang-kinh.png'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 4000)
    dt.baoNhanh('Đã lưu ảnh vào máy')
  })
}
