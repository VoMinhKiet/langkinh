import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { banCuoi, type Canh, CHU, duocLam, ngayMat, SO_NGAY, VAI, VIEC } from './model.ts'

export const san = (p: Params) => (cd: Canh): San => {
  if (cd.loai === 'quyen') {
    const ok = duocLam(p.vai, p.viec)
    return {
      vat: [
        { k: 'ng', hinh: p.vai === 3 ? 'robot' : (`ban${p.vai}` as 'ban0'), x: 0.15, y: 0.46, r: 0.22, net: ok ? 'cuoi' : 'ngac', nhan: VAI[p.vai] },
        { k: 'khoa', hinh: ok ? 'moKhoa' : 'khoa', x: 0.5, y: 0.45, r: 0.15 },
        { k: 'db', hinh: 'mayChu', x: 0.85, y: 0.45, r: 0.2, net: 'vui', nhan: CHU.csdl },
        { k: 'kq', hinh: ok ? 'dung' : 'sai', x: 0.5, y: 0.78, r: 0.08 },
      ],
      noi: [{ a: 'ng', b: 'khoa', mui: true, dam: true, mau: ok ? 'green' : 'red' }, ...(ok ? [{ a: 'khoa', b: 'db', mui: true, dam: true, mau: 'green' as const }] : [])],
      chu: [{ chu: VIEC[p.viec], x: 0.32, y: 0.2, w: 0.3, dam: true, nen: 'yellow', co: 1.2 }],
    }
  }
  if (cd.loai === 'cap') {
    return {
      vat: [
        { k: 'mod', hinh: 'ban1', x: 0.17, y: 0.45, r: 0.24, net: cd.i ? 'cuoi' : 'vui', nhan: CHU.mod },
        ...VIEC.slice(0, 4).map((v, k): Vat => ({ k: `q${k}`, hinh: 'o', x: 0.58, y: 0.18 + k * 0.21, r: 0.08, rk: 0.36, chu: cd.co![k] === 2 ? `${v} ${CHU.rieng}` : v, mau: cd.co![k] ? (cd.co![k] === 2 ? 'yellow' : 'green') : 'surface' })),
        ...VIEC.slice(0, 4).map((_, k): Vat => ({ k: `d${k}`, hinh: cd.co![k] ? 'dung' : 'sai', x: 0.85, y: 0.18 + k * 0.21, r: 0.06 })),
      ],
    }
  }
  const mat = ngayMat(p.k, p.d)
  const c = banCuoi(p.k, p.d)
  const X = (n: number) => 0.09 + ((n - 1) % 7) * 0.137
  const Y = (n: number) => 0.2 + Math.floor((n - 1) / 7) * 0.36
  return {
    vat: [{ k: 'cg', hinh: 'oCung', x: 0.36, y: 0.92, r: 0.05 } as Vat, ...Array.from({ length: SO_NGAY }, (_, i) => i + 1).flatMap((n): Vat[] => {
      const sau = cd.i >= 1 && n > p.d
      const bi = cd.i === 2 && mat.includes(n)
      const saoLuu = n % p.k === 0
      return [
        { k: `n${n}`, hinh: 'o', x: X(n), y: Y(n), r: 0.075, rk: 0.12, rong: 1.25, chu: bi ? `${n}\n${CHU.mat}` : cd.i === 2 && n <= c ? `${n}\n${CHU.con}` : String(n), mau: bi ? 'red' : cd.i === 2 && n <= c ? 'green' : 'surface', mo: sau ? 0.3 : 1, noi: cd.i >= 1 && n === p.d },
        ...(saoLuu && !sau && (cd.i === 0 || n < p.d) ? [{ k: `s${n}`, hinh: 'oCung', x: X(n), y: Y(n) + 0.155, r: 0.055, noi: cd.i === 2 && n === c } as Vat] : []),
        ...(cd.i >= 1 && n === p.d ? [{ k: 'cb', hinh: 'canhBao', x: X(n), y: Y(n) + 0.155, r: 0.065 } as Vat] : []),
      ]
    })],
    chu: [{ chu: CHU.sao, x: 0.55, y: 0.92, w: 0.4 }],
    noi: [],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, p: Params, view: View): void => veKe(ctx, s, view, san(p))
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(() => ({ vat: [] }))
