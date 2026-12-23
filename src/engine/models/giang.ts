// Model: đồ dùng khi giảng bài trên hình, gồm kiểu con trỏ và nét bút vẽ đè lên hình. Thuần TS.
// Tọa độ nét vẽ tính theo phần của khung (0 tới 1), nên bật máy chiếu hay đổi cỡ cửa sổ thì nét vẫn nằm đúng chỗ.

export type ConTro = 'thuong' | 'laser' | 'denpin'
export const CON_TRO: readonly { id: ConTro; ten: string }[] = [
  { id: 'thuong', ten: 'Thường' },
  { id: 'laser', ten: 'Laser' },
  { id: 'denpin', ten: 'Đèn pin' },
]
/** Kiểu con trỏ kế tiếp, dùng cho phím L. */
export const conTroSau = (c: ConTro): ConTro => CON_TRO[(CON_TRO.findIndex((x) => x.id === c) + 1) % CON_TRO.length].id

export type KieuNet = 'tuDo' | 'muiTen' | 'khoanh'
export const KIEU_NET: readonly { id: KieuNet; ten: string }[] = [
  { id: 'tuDo', ten: 'Bút' },
  { id: 'muiTen', ten: 'Mũi tên' },
  { id: 'khoanh', ten: 'Khoanh' },
]

/** Màu bút là tên biến CSS, để nét đổi theo giao diện. */
export type MauBut = 'c-red' | 'c-yellow' | 'c-blue' | 'c-green'
export const MAU_BUT: readonly { id: MauBut; ten: string }[] = [
  { id: 'c-red', ten: 'Đỏ' },
  { id: 'c-yellow', ten: 'Vàng' },
  { id: 'c-blue', ten: 'Xanh dương' },
  { id: 'c-green', ten: 'Xanh lá' },
]

export interface Net {
  kieu: KieuNet
  mau: MauBut
  /** x0, y0, x1, y1... Mũi tên và khoanh chỉ giữ điểm đầu và điểm cuối. */
  diem: number[]
}

/** Hai điểm gần nhau hơn ngần này pixel thì bỏ điểm sau, nét vẫn mượt mà ít phải vẽ hơn. */
const GAN = 2
/** Mũi tên, vòng khoanh ngắn hơn ngần này pixel là bấm nhầm. */
const NGAN = 10

export const netMoi = (kieu: KieuNet, mau: MauBut, x: number, y: number): Net => ({ kieu, mau, diem: [x, y] })

/** Đưa bút tới (x, y). `rong`, `cao`: cỡ khung tính bằng pixel. Trả về nét có đổi hay không. */
export function keoNet(n: Net, x: number, y: number, rong: number, cao: number): boolean {
  const d = n.diem
  if (n.kieu !== 'tuDo') {
    d[2] = x
    d[3] = y
    return true
  }
  if (Math.hypot((x - d[d.length - 2]) * rong, (y - d[d.length - 1]) * cao) < GAN) return false
  d.push(x, y)
  return true
}

/** Nét đáng giữ lại. Bút tự do chấm một điểm vẫn tính là một chấm. */
export const netDung = (n: Net, rong: number, cao: number): boolean => n.kieu === 'tuDo' || (n.diem.length === 4 && Math.hypot((n.diem[2] - n.diem[0]) * rong, (n.diem[3] - n.diem[1]) * cao) >= NGAN)

/** Màu đã đọc từ CSS: từng loại mực, và màu viền quanh nét để nét nổi trên cả hình sáng lẫn hình tối. */
export type MucBut = Record<MauBut, string> & { vien: string }

/** Một điểm của vệt laser. `tuoi`: 0 là vừa tới, 1 là sắp tắt. */
export interface DiemLaser {
  x: number
  y: number
  tuoi: number
}
