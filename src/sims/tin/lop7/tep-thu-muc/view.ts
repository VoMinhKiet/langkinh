import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { HinhVat, San, Vat } from '../../../../engine/views/veSan.ts'
import { veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, capCua, CHU, cuuDuoc, DIEU_KIEN, duyetCay, LOP_MAY, tenCuoi } from './model.ts'

function lop(cd: Canh): San {
  const hinh: HinhVat[] = ['ban0', 'thietKe', 'robot', 'oCung']
  const x = [0.12, 0.37, 0.63, 0.88]
  return {
    vat: [
      ...hinh.map((h, i): Vat => ({ k: `l${i}`, hinh: h, x: x[i], y: 0.52, r: i ? 0.13 : 0.16, nhan: LOP_MAY[i], noi: i === cd.o, net: i === cd.o ? 'cuoi' : 'vui' })),
      { k: 'tep', hinh: 'o', x: x[cd.o], y: 0.2, r: 0.062, rong: 3, chu: CHU.luu, mau: 'yellow' },
    ],
    noi: [0, 1, 2].map((i) => ({ a: `l${i}`, b: `l${i + 1}`, dam: true, mau: 'accent' as const })),
  }
}
function cay(cd: Canh): San {
  const ds = duyetCay(cd.cay)
  const cao = Math.min(0.15, 0.94 / ds.length)
  const y0 = 0.5 - (ds.length * cao) / 2
  return {
    vat: ds.map((d, i): Vat => ({ k: tenCuoi(d) === 'Anh' ? 'D:\\New Folder' : d.endsWith('tho.docx') ? 'tho' : d, hinh: d === 'D:' ? 'oCung' : cd.cay[d] === 'tm' ? 'thuMuc' : 'tep', x: 0.24 + capCua(d) * 0.12, y: y0 + (i + 0.5) * cao, r: cao * 0.4, noi: d === cd.noi, tu: d.endsWith('Anh\\meo.jpg') ? 'D:\\meo.jpg' : undefined })),
    chu: ds.map((d, i) => ({ chu: tenCuoi(d), x: 0.24 + capCua(d) * 0.12 + 0.075, y: y0 + (i + 0.5) * cao, trai: true, co: 1.15, dam: d === cd.noi, w: 0.5 })),
    rieng(ctx, p, _s, c) {
      // Nét nối mục con với thư mục cha.
      ctx.strokeStyle = c.muted
      ctx.lineWidth = 2 * c.line
      ds.forEach((d, i) => {
        if (d === 'D:') return
        const cap = capCua(d)
        let j = i - 1
        while (capCua(ds[j]) >= cap) j--
        const [x1, y1] = p(0.24 + (cap - 1) * 0.12, y0 + (j + 0.5) * cao)
        const [x2, y2] = p(0.24 + cap * 0.12, y0 + (i + 0.5) * cao)
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x1, y2)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      })
    },
  }
}
function matKhau(cd: Canh): San {
  const du = cd.o === 6
  return {
    vat: [
      { k: 'khoa', hinh: du ? 'khoa' : 'moKhoa', x: 0.5, y: 0.34, r: 0.2, mau: du ? 'green' : cd.o >= 4 ? 'yellow' : 'red' },
      ...DIEU_KIEN.map((_, i): Vat => ({ k: `t${i}`, hinh: 'o', x: 0.5, dx: (i - 2.5) * 0.13, y: 0.9, r: 0.03, rong: 1.9, mau: i < cd.o ? (du ? 'green' : 'yellow') : 'surface' })),
    ],
    chu: [{ chu: cd.mk, x: 0.5, y: 0.72, co: 1.9, dam: true, ma: true, nen: 'surface' }],
  }
}
/** Chỗ cất bản sao theo lựa chọn: cùng máy, USB trong nhà, trên mây. */
const NOI_CAT = [0, 0.37, 0.58, 0.86]
/** Vật kể chuyện vừa xảy ra: xóa nhầm, hỏng ổ cứng, mưa ngập. */
const CHUYEN: readonly HinhVat[] = ['thungRac', 'oCung', 'mua']
/** Ngôi nhà cắt dọc: mái, tường, bàn có ba ngăn kéo; ngập thì nước dâng quá mặt bàn. */
function veNha(ctx: CanvasRenderingContext2D, p: (x: number, y: number) => readonly [number, number], c: Palette, ngap: boolean): void {
  const [x1, yMai] = p(0.03, 0.25)
  const [x2, day] = p(0.71, 0.97)
  const [xGiua, dinh] = p(0.37, 0.02)
  veKhung(ctx, x1 + 8, yMai, x2 - x1 - 16, day - yMai, 4, phaMau(ctx, c.surface, c.yellow, 0.2), c.ink, 2.4 * c.line)
  ctx.beginPath()
  ctx.moveTo(x1 - 4, yMai)
  ctx.lineTo(xGiua, dinh)
  ctx.lineTo(x2 + 4, yMai)
  ctx.closePath()
  ctx.fillStyle = phaMau(ctx, c.surface, c.red, 0.5)
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.lineJoin = 'round'
  ctx.stroke()
  // Bàn có ba ngăn, mỗi ngăn là một chỗ có thể cất tệp.
  const [bx1, by] = p(0.07, 0.6)
  const [bx2] = p(0.675, 0.6)
  const go = phaMau(ctx, phaMau(ctx, c.yellow, c.red, 0.3), c.surface, 0.45)
  veKhung(ctx, bx1, by, bx2 - bx1, day - by - 2, 4, go, c.ink, 2 * c.line)
  for (const x of [0.17, NOI_CAT[1], NOI_CAT[2]]) {
    const [ox1, oy1] = p(x - 0.09, 0.645)
    const [ox2, oy2] = p(x + 0.09, 0.94)
    veKhung(ctx, ox1, oy1, ox2 - ox1, oy2 - oy1, 6, phaMau(ctx, c.surface, go, 0.35), c.ink, 1.6 * c.line)
  }
  if (!ngap) return
  const [, yn] = p(0, 0.5)
  ctx.beginPath()
  ctx.moveTo(x1 + 10, day - 2)
  const n = 12
  for (let i = 0; i <= n; i++) ctx.lineTo(x1 + 10 + ((x2 - x1 - 20) * i) / n, yn + (i % 2 ? -4 : 4))
  ctx.lineTo(x2 - 10, day - 2)
  ctx.closePath()
  ctx.globalAlpha = 0.5
  ctx.fillStyle = c.blue
  ctx.fill()
  ctx.globalAlpha = 1
}
function saoLuu(cd: Canh): San {
  const duoc = cuuDuoc(cd.luu, cd.co)
  const ox = NOI_CAT[cd.luu]
  return {
    rieng: (ctx, p, _s, c) => veNha(ctx, p, c, cd.co === 2),
    vat: [
      { k: 'may', hinh: 'mayTinh', x: 0.24, y: 0.45, r: 0.14, net: cd.co ? 'ngac' : 'vui', mo: cd.co ? 0.65 : 1 },
      { k: 'chuyen', hinh: CHUYEN[cd.co], x: 0.41, y: 0.41, r: 0.085 },
      { k: 'goc', hinh: 'tep', x: 0.17, y: 0.715, r: 0.062, nhan: CHU.goc, mau: 'yellow' },
      { k: 'xGoc', hinh: 'sai', x: 0.17, y: 0.715, dx: 0.06, dy: -0.045, r: 0.042 },
      // Hai chỗ cất chưa dùng vẫn hiện mờ để so sánh.
      { k: 'usb', hinh: 'usb', x: NOI_CAT[2], y: 0.485, r: 0.095, mo: cd.luu === 2 ? 1 : 0.35 },
      { k: 'may2', hinh: 'mayTroi', x: NOI_CAT[3], y: 0.4, r: 0.15, mo: cd.luu === 3 ? 1 : 0.35 },
      ...(cd.luu ? [{ k: 'ban', hinh: 'tep', x: ox, y: 0.715, r: 0.062, nhan: CHU.ban[cd.luu], mau: 'green' } satisfies Vat, { k: 'xBan', hinh: duoc ? 'dung' : 'sai', x: ox, y: 0.715, dx: 0.06, dy: -0.045, r: 0.042 } satisfies Vat] : []),
    ],
    chu: [
      { chu: CHU.nha, x: 0.37, y: 0.175, dam: true, w: 0.3 },
      ...(cd.luu ? [] : [{ chu: CHU.ban[0], x: NOI_CAT[3], y: 0.74, w: 0.25, dam: true, nen: 'surface' as const }]),
    ],
  }
}
export const san = (cd: Canh): San => (cd.loai === 'lop' ? lop(cd) : cd.loai === 'cay' ? cay(cd) : cd.loai === 'mk' ? matKhau(cd) : saoLuu(cd))
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe
export const keo = keoKe<Canh>(san)
