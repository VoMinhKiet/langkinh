import type { SanHinhBatKy } from '../models/sanChoi.ts'
import type { DiemVe } from '../models/types.ts'

const NHO_TOI_DA = 60

/**
 * Giữ trạng thái một sân chơi: món đang cầm, các bước để hoàn tác, vòng lặp khung hình chỉ chạy khi sân còn chuyển động.
 * Không phụ thuộc React; view đăng ký nhận thông báo qua subscribe.
 */
export class SanRunner {
  readonly san: SanHinhBatKy
  s: unknown
  mon: number
  mau = 0
  /** Chỗ con trỏ bàn phím đang đứng, −1 là chưa dùng bàn phím. */
  tro = -1
  dangKeo = false
  /** Đang ở trong lượt vẽ của trình duyệt, xem useCanvasRenderer. */
  trongKhung = false
  private truoc: unknown[] = []
  private readonly nghe = new Set<() => void>()
  private raf = 0
  private last = 0

  constructor(san: SanHinhBatKy) {
    this.san = san
    this.mon = san.cam ?? 0
    this.s = san.khoiTao(0)
  }
  subscribe = (fn: () => void): (() => void) => {
    this.nghe.add(fn)
    return () => {
      this.nghe.delete(fn)
    }
  }
  /** Những gì phần nút và lời kể cần, gói thành một chuỗi: chuỗi không đổi thì React không phải làm gì. */
  giaoDien = (): string => {
    const k = this.san.loiKe(this.s)
    return [this.mon, this.mau, this.coTheLui(), k.nhan, k.chu].join('\n')
  }
  coTheLui = (): boolean => this.truoc.length > 0

  cam(mon: number): void {
    this.mon = mon
    this.bao()
  }
  xuong(d: DiemVe): boolean {
    const cu = structuredClone(this.s)
    const kq = this.san.xuong(this.s, d, this.mon)
    if (!kq) return false
    this.nho(cu)
    this.dangKeo = kq !== 'xong'
    this.sauDoi()
    return true
  }
  di(d: DiemVe): void {
    if (!this.dangKeo) return
    this.san.di?.(this.s, d, this.mon)
    this.sauDoi()
  }
  tha(d: DiemVe): void {
    if (!this.dangKeo) return
    this.dangKeo = false
    this.san.tha?.(this.s, d, this.mon)
    this.sauDoi()
  }
  chay(): void {
    this.nho(structuredClone(this.s))
    this.san.chay?.lam(this.s)
    this.sauDoi()
  }
  lui(): void {
    const cu = this.truoc.pop()
    if (cu === undefined) return
    this.s = cu
    this.sauDoi()
  }
  /** Mở mẫu `mau`, hoặc làm lại mẫu đang mở. Cũng hoàn tác được. */
  moMau(mau = this.mau): void {
    this.nho(this.s)
    this.mau = mau
    this.s = this.san.khoiTao(mau)
    this.sauDoi()
  }
  /** Mũi tên: nhảy tới chỗ gần nhất theo hướng (dx, dy). Trả về tên chỗ mới để đọc lên. */
  diChuyen(dx: number, dy: number, khung: { width: number; height: number }): string {
    const ds = this.san.diem(this.s, khung)
    if (ds.length === 0) return ''
    const o = ds[this.tro]
    if (!o) this.tro = 0
    else {
      let [tot, diem] = [this.tro, Infinity]
      ds.forEach((p, i) => {
        const [a, b] = [p.x - o.x, p.y - o.y]
        const doc = a * dx + b * dy
        if (i === this.tro || doc <= 1) return
        const gia = doc + Math.abs(a * dy - b * dx) * 2.2
        if (gia < diem) [tot, diem] = [i, gia]
      })
      this.tro = tot
    }
    this.bao()
    return ds[this.tro].nhan
  }
  diemTro(khung: { width: number; height: number }): DiemVe | null {
    const p = this.tro >= 0 ? this.san.diem(this.s, khung)[this.tro] : undefined
    return p ? { x: p.x, y: p.y, ...khung } : null
  }
  dung(): void {
    if (this.raf) cancelAnimationFrame(this.raf)
    this.raf = 0
  }
  /** Mở lại sân (hoặc trang vừa hiện ra): còn chuyển động dở thì chạy tiếp. */
  sauDoi(): void {
    this.bao()
    if (!this.raf && this.san.buoc && typeof requestAnimationFrame === 'function') {
      this.last = 0
      this.raf = requestAnimationFrame(this.khung)
    }
  }
  private nho(s: unknown): void {
    this.truoc.push(s)
    if (this.truoc.length > NHO_TOI_DA) this.truoc.shift()
  }
  private khung = (now: number): void => {
    this.raf = 0
    const dt = this.last ? Math.min(0.05, (now - this.last) / 1000) : 1 / 60
    this.last = now
    const con = this.san.buoc!(this.s, dt)
    this.trongKhung = true
    this.bao()
    this.trongKhung = false
    if (con) this.raf = requestAnimationFrame(this.khung)
  }
  private bao(): void {
    for (const fn of this.nghe) fn()
  }
}
