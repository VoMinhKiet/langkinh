// Ảnh vẽ sẵn cho những vật đứng yên trong một hình có thứ khác đang chuyển động (vd 24 tòa nhà đứng yên khi tòa thứ 25 mọc lên).
import type { View } from '../models/types.ts'
import { ganLuoiPhong } from '../viewmodels/phongCanvas.ts'

type Ctx = CanvasRenderingContext2D
export interface OVe {
  x: number
  y: number
  w: number
  h: number
}

/**
 * Tạo một kho ảnh nhỏ. Vật được chép thành ảnh khi hai lần vẽ liền nhau dùng cùng `khoa`, nên vật đang chuyển động (khóa đổi liên tục) luôn vẽ thẳng.
 * Mỗi khung hình chỉ chép vài ảnh để không dồn việc vào một khung. `khoa` phải gồm mọi thứ làm hình vật đổi: chỗ đứng, góc nhìn, trạng thái
 * (bộ màu và cỡ khung đã có sẵn trong khóa). `ve` chỉ được vẽ trong ô `o`.
 */
export function taoAnhNho(toiDa: number, moiKhung = 4): (ctx: Ctx, view: View, khoa: string, o: OVe, ve: (g: Ctx) => void) => void {
  const kho = new Map<string, HTMLCanvasElement>()
  const thay = new Set<string>()
  let khung: unknown = null
  let conChep = moiKhung
  return (ctx, view, khoa, o, ve) => {
    if (typeof document === 'undefined') return ve(ctx)
    const { dpr, palette: c } = view
    const k = [khoa, view.width, view.height, dpr, c.ink, c.surface, c.accent].join('|')
    // Neo ô vào đúng điểm ảnh của màn hình để ảnh chép không bị nhòe.
    const [x, y] = [Math.floor(o.x * dpr) / dpr, Math.floor(o.y * dpr) / dpr]
    let anh = kho.get(k)
    if (anh) {
      kho.delete(k) // đưa về cuối: ảnh lâu không dùng nằm đầu và bị bỏ trước
      kho.set(k, anh)
    } else {
      const luc = document.timeline?.currentTime
      if (luc !== khung) [khung, conChep] = [luc, moiKhung]
      if (!thay.has(k) || conChep <= 0) {
        if (thay.size > toiDa * 4) thay.clear()
        thay.add(k)
        return ve(ctx)
      }
      conChep--
      thay.delete(k)
      // Dùng lại canvas cũ nhất khi kho đầy, đỡ tạo rác.
      if (kho.size >= toiDa) {
        const cu = kho.keys().next().value!
        anh = kho.get(cu)!
        kho.delete(cu)
      } else anh = document.createElement('canvas')
      anh.width = Math.max(1, Math.ceil((o.x + o.w - x) * dpr))
      anh.height = Math.max(1, Math.ceil((o.y + o.h - y) * dpr))
      const g = anh.getContext('2d')
      if (!g) return ve(ctx)
      ganLuoiPhong(g) // cùng cỡ chữ với lúc vẽ thẳng
      g.setTransform(dpr, 0, 0, dpr, -x * dpr, -y * dpr)
      ve(g)
      kho.set(k, anh)
    }
    ctx.drawImage(anh, x, y, anh.width / dpr, anh.height / dpr)
  }
}
