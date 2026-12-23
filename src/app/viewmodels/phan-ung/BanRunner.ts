import type { Buoc, Canh } from '../../models/phan-ung/canh.ts'

/** Thời lượng từng đoạn, tính bằng giây: cho chất vào, mỗi phản ứng, và lúc nghỉ giữa hai phản ứng. */
const THEM = 1.7, PHAN_UNG = 4.4, NGHI = 0.35
export type Pha = 'cho' | 'dang-chay' | 'xong'

const itChuyenDong = () => document.documentElement.classList.contains('no-fx') || matchMedia('(prefers-reduced-motion: reduce)').matches

/** Khoảng cách giữa hai khung hình khi chỉ có ngọn lửa động đậy (ms), để máy yếu không phải vẽ hết tốc độ. */
const NHIP_LUA = 40

/** Chạy hoạt cảnh của một lần trộn. Xong thì dừng vòng lặp; riêng lúc bật Đun nóng thì đèn cồn vẫn cháy nên vẽ tiếp ở nhịp chậm. */
export class BanRunner {
  canh: Canh | null = null
  pha: Pha = 'cho'
  /** Bước đang diễn, tiến độ cho chất vào và tiến độ phản ứng (0 tới 1), đồng hồ cho bọt khí và ngọn lửa. */
  i = 0
  them = 0
  p = 0
  t = 0
  trongKhung = false
  private nghe = new Set<() => void>()
  private raf = 0
  private luc = 0
  private bat = 0
  private coLua = false
  private readonly khiDoi: () => void

  /** `khiDoi` được gọi khi chất đã vào hết, khi sang bước khác và khi xong, để giao diện cập nhật chữ. */
  constructor(khiDoi: () => void) {
    this.khiDoi = khiDoi
  }

  subscribe = (fn: () => void): (() => void) => {
    this.nghe.add(fn)
    return () => this.nghe.delete(fn)
  }
  private bao() {
    for (const f of this.nghe) f()
  }

  /** Đặt cảnh mới, chưa trộn. */
  dat(canh: Canh | null) {
    this.dung()
    this.canh = canh
    this.pha = 'cho'
    this.i = this.them = this.p = this.t = 0
    this.bao()
  }
  /** Đốt hoặc tắt đèn cồn. */
  datLua(co: boolean) {
    this.coLua = co
    if (this.pha !== 'dang-chay') this.choLua()
    this.bao()
  }
  /** Bắt đầu trộn. */
  tron() {
    if (!this.canh) return
    this.i = this.them = this.p = this.t = this.bat = 0
    this.chay()
  }
  /** Nối thêm một phản ứng (cho thêm một chất tới dư) rồi diễn tiếp. */
  noi(buoc: Buoc) {
    if (!this.canh) return
    this.canh = { ...this.canh, buoc: [...this.canh.buoc, buoc] }
    this.i = this.canh.buoc.length - 1
    this.p = 0
    this.them = 1
    this.bat = THEM + this.i * (PHAN_UNG + NGHI)
    this.chay()
  }
  dung() {
    cancelAnimationFrame(this.raf)
    this.raf = 0
  }

  private chay() {
    this.dung()
    if (itChuyenDong()) return this.xong()
    this.pha = 'dang-chay'
    this.khiDoi()
    this.luc = performance.now()
    this.raf = requestAnimationFrame(this.nhip)
  }
  /** Giữ ngọn lửa cháy khi không có phản ứng nào đang diễn. Người dùng tắt chuyển động thì lửa đứng yên. */
  private choLua() {
    this.dung()
    if (!this.coLua || itChuyenDong()) return
    this.luc = performance.now()
    this.raf = requestAnimationFrame(this.nhipLua)
  }
  private nhipLua = (gio: number) => {
    const dt = gio - this.luc
    if (dt >= NHIP_LUA) {
      this.luc = gio
      this.t += Math.min(0.1, dt / 1000)
      this.trongKhung = true
      this.bao()
      this.trongKhung = false
    }
    this.raf = requestAnimationFrame(this.nhipLua)
  }
  private xong() {
    this.i = this.canh!.buoc.length - 1
    this.them = this.p = 1
    this.pha = 'xong'
    this.khiDoi()
    this.bao()
    this.choLua()
  }
  private nhip = (gio: number) => {
    // Rời tab rồi quay lại thì đi tiếp chỗ cũ, không nhảy vọt.
    const dt = Math.min(0.05, Math.max(0, (gio - this.luc) / 1000))
    this.luc = gio
    this.t += dt
    this.bat += dt
    const n = this.canh!.buoc.length, cu = this.i
    const sau = this.bat - THEM
    if (this.bat >= THEM + n * (PHAN_UNG + NGHI)) return this.xong()
    const vuaVao = this.them < 1 && this.bat >= THEM
    this.them = Math.min(1, this.bat / THEM)
    this.i = Math.max(0, Math.min(n - 1, Math.floor(sau / (PHAN_UNG + NGHI))))
    this.p = sau <= 0 ? 0 : Math.min(1, (sau - this.i * (PHAN_UNG + NGHI)) / PHAN_UNG)
    if (this.i !== cu || vuaVao) this.khiDoi()
    this.trongKhung = true
    this.bao()
    this.trongKhung = false
    this.raf = requestAnimationFrame(this.nhip)
  }
}
