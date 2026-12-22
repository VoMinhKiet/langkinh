import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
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
function saoLuu(cd: Canh): San {
  const duoc = cuuDuoc(cd.luu, cd.co)
  const ngap = cd.co === 2
  const ox = cd.luu === 3 ? 0.87 : 0.57
  return {
    rieng(ctx, p, _s, c) {
      const [x1, y1] = p(0.04, 0.12)
      const [x2, y2] = p(0.74, 0.95)
      veKhung(ctx, x1, y1, x2 - x1, y2 - y1, 10, phaMau(ctx, c.surface, c.yellow, 0.14), c.ink, 2.4 * c.line)
      if (!ngap) return
      const [, yn] = p(0, 0.5)
      ctx.fillStyle = phaMau(ctx, c.surface, c.blue, 0.45)
      ctx.fillRect(x1 + 2, yn, x2 - x1 - 4, y2 - yn - 2)
    },
    vat: [
      { k: 'may', hinh: 'mayTinh', x: 0.28, y: 0.46, r: 0.17, net: cd.co ? 'ngac' : 'vui', mo: cd.co ? 0.65 : 1 },
      { k: 'goc', hinh: 'tep', x: 0.16, y: 0.68, r: 0.075, nhan: CHU.goc, mau: 'yellow' },
      { k: 'xGoc', hinh: 'sai', x: 0.16, y: 0.68, dx: 0.07, dy: -0.06, r: 0.045 },
      ...(cd.luu === 2 ? [{ k: 'usb', hinh: 'usb', x: ox, y: 0.42, r: 0.1 } satisfies Vat] : []),
      ...(cd.luu === 3 ? [{ k: 'may2', hinh: 'mayTroi', x: ox, y: 0.34, r: 0.15 } satisfies Vat] : []),
      ...(cd.luu ? [{ k: 'ban', hinh: 'tep', x: ox, y: 0.68, r: 0.075, nhan: CHU.ban[cd.luu], mau: 'green' } satisfies Vat, { k: 'xBan', hinh: duoc ? 'dung' : 'sai', x: ox, y: 0.68, dx: 0.07, dy: -0.06, r: 0.045 } satisfies Vat] : []),
    ],
    chu: [
      { chu: CHU.nha, x: 0.56, y: 0.2, dam: true, co: 1.1 },
      ...(cd.luu ? [] : [{ chu: CHU.ban[0], x: 0.56, y: 0.72, w: 0.3, dam: true }]),
    ],
  }
}
export const san = (cd: Canh): San => (cd.loai === 'lop' ? lop(cd) : cd.loai === 'cay' ? cay(cd) : cd.loai === 'mk' ? matKhau(cd) : saoLuu(cd))
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe
export const keo = keoKe<Canh>(san)
