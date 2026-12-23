// Vẽ nháp các nhịp sắp tới lúc trình duyệt rảnh. Đầu mỗi nhịp có thể có vài chục chuỗi chữ mới hiện ra cùng lúc, và lần đầu gặp một chuỗi
// trình duyệt phải xếp chữ (1 tới 5 ms mỗi chuỗi trên máy yếu), dồn lại thành một khung hình khựng. Ở đây các chuỗi ấy được gom trước
// trên một canvas ẩn rồi xếp dần từng chuỗi, nên tới lúc hiện thật thì đã sẵn. Không đụng tới hình đang hiện.
import type { View } from '../models/types.ts'
import { ganLuoiPhong } from './phongCanvas.ts'

type Ctx = CanvasRenderingContext2D
export type VeMotNhip = (ctx: Ctx, view: View) => void

/** Đổi bước hay đổi tham số xong thì chờ một lúc: đang kéo thanh trượt mà vẽ nháp liên tục thì phí. */
const CHO_MS = 250
/** Phần thời gian rảnh phải còn (ms) thì mới làm tiếp trong lượt này. */
const CON_LAI = 6

export class VeNhap {
  private giay: Ctx | null = null
  private readonly chu: [string, string][] = []
  private readonly daGap = new Set<string>()
  private nhip: Iterator<VeMotNhip> | null = null
  private henGio = 0
  private henRanh = 0

  /** Bỏ việc cũ, bắt đầu với danh sách nhịp mới. `view` được đọc lại ở mỗi lượt nên luôn đúng cỡ khung và bộ màu hiện tại. */
  batDau(view: View, nhip: () => Iterable<VeMotNhip>): void {
    this.dung()
    if (typeof requestIdleCallback === 'undefined') return // Safari cũ: chỉ mất phần làm trước
    this.henGio = window.setTimeout(() => {
      this.nhip = nhip()[Symbol.iterator]()
      this.hen(view)
    }, CHO_MS)
  }

  dung(): void {
    window.clearTimeout(this.henGio)
    if (this.henRanh) cancelIdleCallback(this.henRanh)
    this.henRanh = 0
    this.nhip = null
    this.chu.length = 0
  }

  private hen(view: View): void {
    this.henRanh = requestIdleCallback((han) => {
      this.henRanh = 0
      const giay = (this.giay ??= this.taoGiay())
      if (!giay) return
      do {
        const v = this.chu.pop()
        if (v) {
          giay.font = v[0]
          CanvasRenderingContext2D.prototype.fillText.call(giay, v[1], 0, 0)
        } else {
          const k = this.nhip?.next()
          if (!k || k.done) return
          giay.save()
          k.value(giay, { ...view, nhap: true })
          giay.restore()
          break // một lần vẽ nháp đã bằng một khung hình, nhường lượt
        }
      } while (han.timeRemaining() > CON_LAI)
      this.hen(view)
    })
  }

  /** Canvas ẩn 1×1: các nét khác vẽ ra ngoài mép nên gần như không tốn gì, còn chữ thì chỉ ghi lại phông và nội dung. */
  private taoGiay(): Ctx | null {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const g = canvas.getContext('2d')
    if (!g) return null
    ganLuoiPhong(g)
    const ghi = (chu: string) => {
      const phong = g.font
      const khoa = phong + chu
      if (this.daGap.has(khoa)) return
      if (this.daGap.size > 5000) this.daGap.clear()
      this.daGap.add(khoa)
      this.chu.push([phong, chu])
    }
    g.fillText = ghi
    g.strokeText = ghi
    return g
  }
}
