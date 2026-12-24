// Model: bảng phím tắt hiện cho người dùng, và trạng thái mở hay đóng của bảng. Thuần TS, không React.

export interface PhimTat {
  /** Mỗi phần tử là một phím; nhiều phím nghĩa là bấm cùng lúc. */
  phim: readonly string[]
  viec: string
}
export const NHOM_PHIM: readonly { ten: string; cac: readonly PhimTat[] }[] = [
  {
    ten: 'Điều khiển mô phỏng',
    cac: [
      { phim: ['Space'], viec: 'Chạy hoặc tạm dừng' },
      { phim: ['→'], viec: 'Tiến một bước' },
      { phim: ['←'], viec: 'Lùi một bước' },
      { phim: ['R'], viec: 'Đặt lại từ đầu' },
    ],
  },
  {
    ten: 'Khi giảng bài',
    cac: [
      { phim: ['B'], viec: 'Lấy bút vẽ lên hình, bấm lần nữa để cất' },
      { phim: ['Ctrl', 'Z'], viec: 'Hoàn tác nét vừa vẽ' },
      { phim: ['L'], viec: 'Đổi con trỏ: thường, laser, đèn pin' },
      { phim: ['P'], viec: 'Bật hoặc tắt chế độ máy chiếu' },
      { phim: ['PageDown'], viec: 'Sang bài sau trong Bộ bài của tôi (bút trình chiếu cũng được)' },
      { phim: ['PageUp'], viec: 'Về bài trước trong Bộ bài của tôi' },
    ],
  },
  {
    ten: 'Trong sân sáng tạo trên hình',
    cac: [
      { phim: ['Mũi tên'], viec: 'Đi giữa các chỗ trên hình' },
      { phim: ['Enter'], viec: 'Đặt hoặc bấm vào chỗ đang chọn' },
      { phim: ['Ctrl', 'Z'], viec: 'Hoàn tác' },
    ],
  },
  {
    ten: 'Ở mọi trang',
    cac: [
      { phim: ['?'], viec: 'Mở hoặc đóng bảng này' },
      { phim: ['Esc'], viec: 'Đóng bảng đang mở, cất bút vẽ' },
    ],
  },
]

let mo = false
const nghe = new Set<() => void>()
const dat = (v: boolean) => {
  mo = v
  for (const fn of nghe) fn()
}
export const bangPhimStore = {
  subscribe(fn: () => void): () => void {
    nghe.add(fn)
    return () => {
      nghe.delete(fn)
    }
  },
  getSnapshot: (): boolean => mo,
  doi: (): void => dat(!mo),
  dong: (): void => dat(false),
}
