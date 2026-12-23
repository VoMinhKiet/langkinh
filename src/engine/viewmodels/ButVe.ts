import { keoNet, netDung, netMoi, type KieuNet, type MauBut, type Net } from '../models/giang.ts'

/** Điều giao diện cần biết về cây bút. Mỗi lần đổi là một object mới. */
export interface ButUi {
  mo: boolean
  kieu: KieuNet
  mau: MauBut
  soNet: number
  /** Trang đang có hình để vẽ lên. Không có thì nút bút vẽ mờ đi. */
  coHinh: boolean
}

/** Cây bút vẽ đè lên hình của một trang bài: đang mở hay cất, đang dùng nét nào màu nào, và các nét đã vẽ. Không phụ thuộc React. */
export class ButVe {
  ui: ButUi = { mo: false, kieu: 'tuDo', mau: 'c-red', soNet: 0, coHinh: false }
  readonly cacNet: Net[] = []
  private dang: Net | null = null
  private soLop = 0
  private readonly nghe = new Set<() => void>()

  subscribe = (fn: () => void): (() => void) => {
    this.nghe.add(fn)
    return () => {
      this.nghe.delete(fn)
    }
  }
  getUi = (): ButUi => this.ui

  private dat(moi: Partial<ButUi>): void {
    this.ui = { ...this.ui, ...moi, soNet: this.cacNet.length }
    for (const fn of this.nghe) fn()
  }

  /** Lớp vẽ trên hình báo mình đã có mặt. Gọi hàm trả về khi rời đi. */
  gan(): () => void {
    this.soLop++
    this.dat({ coHinh: true })
    return () => {
      this.soLop--
      this.dang = null
      this.cacNet.length = 0
      this.dat(this.soLop > 0 ? {} : { coHinh: false, mo: false })
    }
  }

  /** Cất bút thì nét đã vẽ cũng biến mất, trả lại hình sạch. */
  moCat = (mo = !this.ui.mo): void => {
    if (mo === this.ui.mo || (mo && !this.ui.coHinh)) return
    if (!mo) {
      this.dang = null
      this.cacNet.length = 0
    }
    this.dat({ mo })
  }
  chonKieu(kieu: KieuNet): void {
    this.dat({ kieu })
  }
  chonMau(mau: MauBut): void {
    this.dat({ mau })
  }

  dangVe = (): boolean => this.dang !== null

  batDau(x: number, y: number): void {
    this.dang = netMoi(this.ui.kieu, this.ui.mau, x, y)
    this.cacNet.push(this.dang)
    this.dat({})
  }
  /** Trả về nét có đổi hay không, để lớp vẽ biết có cần vẽ lại. */
  keo(x: number, y: number, rong: number, cao: number): boolean {
    return this.dang !== null && keoNet(this.dang, x, y, rong, cao)
  }
  ketThuc(rong: number, cao: number): void {
    if (this.dang && !netDung(this.dang, rong, cao)) this.cacNet.pop()
    this.dang = null
    this.dat({})
  }
  hoanTac = (): void => {
    if (this.dang || !this.cacNet.length) return
    this.cacNet.pop()
    this.dat({})
  }
  xoaHet = (): void => {
    this.dang = null
    this.cacNet.length = 0
    this.dat({})
  }
}
