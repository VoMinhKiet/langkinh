// Sân chơi tự do cuối bài: người học tự lắp, tự vẽ, tự viết bằng những món đã gặp trong bài. Thuần TS.
// Không có gì hỏng được: mọi thao tác đều hoàn tác được, luôn có nút làm lại từ đầu.
import type { TenIcon } from './icon.ts'
import type { TenPhong } from './phongNen.ts'
import type { AnySimDefinition, DiemVe, LoiKe, View } from './types.ts'

/** Một món trong hộp đồ. */
export interface MonDo {
  ten: string
  /** Icon trên nút; cổng logic thì ghi kí hiệu của cổng bằng chữ. */
  hinh: TenIcon | { chu: string }
}
/** Chỗ đi tới được bằng phím mũi tên, có tên để đọc lên. */
export interface DiemPhim {
  x: number
  y: number
  nhan: string
}
export interface KhungSan {
  width: number
  height: number
}
/** Sân chơi trên hình. Trạng thái `S` là dữ liệu thường (sao chép được), các hàm sửa thẳng `s`. */
export interface SanHinh<S> {
  ten: string
  /** Một câu gợi mở, không phải bài tập. */
  loiMoi: string
  nen?: TenPhong
  /** Các mẫu để bắt đầu; mẫu 0 mở sẵn. */
  mau: readonly string[]
  khoiTao(mau: number): S
  hopDo: readonly MonDo[]
  /** Món đang cầm lúc mới mở. */
  cam?: number
  /** Bấm xuống, kéo, thả ở điểm `d` khi đang cầm món `mon`. `xuong` trả về false: chỗ đó không làm gì; 'xong': bấm là xong, không kéo tiếp. */
  xuong(s: S, d: DiemVe, mon: number): boolean | 'xong'
  di?(s: S, d: DiemVe, mon: number): void
  tha?(s: S, d: DiemVe, mon: number): void
  /** Các chỗ bấm được, cho bàn phím. */
  diem(s: S, k: KhungSan): DiemPhim[]
  /** Tiến thời gian; trả về true nếu còn chuyển động. Không có thì sân chỉ vẽ lại khi có thao tác. */
  buoc?(s: S, dt: number): boolean
  /** Nút chạy của sân (vd "Cho robot chạy"). */
  chay?: { ten: string; lam(s: S): void }
  loiKe(s: S): LoiKe
  draw(ctx: CanvasRenderingContext2D, s: S, view: View): void
}
/** Phần luật của sân (không có hàm vẽ), đặt ở `san.ts` của bài để kiểm thử riêng. */
export type LuatSan<S> = Omit<SanHinh<S>, 'draw'>
export type SanHinhBatKy = SanHinh<unknown>
export const taoSan = <S>(san: SanHinh<S>): SanHinhBatKy => san as unknown as SanHinhBatKy

/** Sân chơi bằng chữ: tự viết chương trình, trang web, câu truy vấn. Kết quả là một bài mô phỏng dựng từ chữ đang viết. */
export interface SanChu {
  ten: string
  loiMoi: string
  /** Tên ngôn ngữ, hiện trên khung soạn. */
  ngonNgu: string
  mau: readonly { ten: string; chu: string }[]
  dung(chu: string): AnySimDefinition
}

export type SanCuaBai = { kieu: 'hinh'; nap(): Promise<SanHinhBatKy> } | { kieu: 'chu'; nap(): Promise<SanChu> }
