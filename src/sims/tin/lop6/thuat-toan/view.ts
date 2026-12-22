import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { type Canh, CHU, CO, SAN } from './model.ts'

/** Cạnh một ô và góc trên bên trái của sân, theo cạnh chuẩn S và tâm sân. */
const O = 0.19
const TAM = { x: 0.5, y: 0.52 }
const dich = (x: number, y: number) => ({ dx: (x - (SAN.cot - 1) / 2) * O, dy: (y - (SAN.hang - 1) / 2) * O })

function sanChoi(cd: Canh): San {
  const v = cd.robot
  const [mx, my] = [[0, -1], [1, 0], [0, 1], [-1, 0]][v.huong]
  const d = dich(v.x, v.y)
  return {
    rieng(ctx, p, s, c) {
      const [x0, y0] = p(TAM.x, TAM.y)
      const goc = dich(0, 0)
      for (let i = 0; i < SAN.cot; i++)
        for (let j = 0; j < SAN.hang; j++) {
          const [x, y] = [x0 + (goc.dx + (i - 0.5) * O) * s, y0 + (goc.dy + (j - 0.5) * O) * s]
          const da = cd.vet.some(([a, b]) => a === i && b === j)
          ctx.fillStyle = phaMau(ctx, c.surface, da ? c.yellow : c.green, da ? 0.5 : (i + j) % 2 ? 0.14 : 0.24)
          ctx.fillRect(x, y, O * s, O * s)
          ctx.strokeStyle = c.ink
          ctx.lineWidth = 1.4 * c.line
          ctx.strokeRect(x, y, O * s, O * s)
        }
    },
    vat: [
      ...(cd.co ? [{ k: 'co', hinh: 'co', ...TAM, ...dich(CO.x, CO.y), r: 0.065 } satisfies Vat] : []),
      ...(cd.tuong >= 0 ? Array.from({ length: SAN.hang }, (_, j): Vat => ({ k: `g${j}`, hinh: 'gach', ...TAM, ...dich(cd.tuong, j), r: O / 2 })) : []),
      { k: 'robot', hinh: 'robot', ...TAM, ...d, r: 0.08, net: cd.vui },
      { k: 'huong', hinh: 'tron', ...TAM, dx: d.dx + mx * O * 1.1, dy: d.dy + my * O * 1.1, r: 0.001 },
    ],
    // Mũi tên chỉ hướng robot đang nhìn.
    noi: [{ a: 'robot', b: 'huong', mui: true, mau: 'red' }],
  }
}
function cuaNha(cd: Canh): San {
  const mua = cd.troi === 0
  return {
    dat: 0.86,
    vat: [
      { k: 'troi', hinh: mua ? 'mua' : 'nang', x: 0.72, y: 0.36, r: 0.17 },
      { k: 'ban', hinh: 'ban1', x: cd.muc === 2 ? 0.46 : 0.26, y: 0.66, r: 0.2, net: cd.vui, mau: cd.muc && mua ? 'yellow' : undefined },
      ...(cd.muc ? [{ k: 'do', hinh: 'o', x: cd.muc === 2 ? 0.46 : 0.26, dy: -0.27, y: 0.66, r: 0.055, rong: 2.4, chu: mua ? CHU.mua : CHU.mu, mau: mua ? 'yellow' : 'red' } satisfies Vat] : []),
    ],
  }
}
export const san = (cd: Canh): San => (cd.loai === 'mua' ? cuaNha(cd) : sanChoi(cd))
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe
export const keo = keoKe<Canh>(san)
