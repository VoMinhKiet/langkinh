import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-python-vong-lap',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '20, 21' },
  hinh: 'python-vong-lap',
  chuaDuyet: true,
  coSan: true,
  title: 'Python: vòng lặp for và while',
  chuDe: 'Lập trình Python',
  tomTat: 'Robot nhảy từng ô theo range, cộng dồn từng số, và dừng lại đúng lúc điều kiện không còn đúng.',
  params: [
    { key: 'dau', label: 'Số đầu', min: 0, max: 12, step: 1, default: 2 },
    { key: 'cuoi', label: 'Số cuối', min: 0, max: 12, step: 1, default: 7 },
    { key: 'n', label: 'Số n', min: 1, max: 12, step: 1, default: 10 },
    { key: 'gh', label: 'Giới hạn', min: 2, max: 60, step: 1, default: 30 },
  ],
  cacBuoc: [
    { ten: 'range', hoi: 'range(2, 7) có chứa số 7 không? Số đầu lớn hơn số cuối thì sao?', thamSo: ['dau', 'cuoi'] },
    { ten: 'Cộng dồn', hoi: 'Biến S thay đổi ở những vòng lặp nào?', thamSo: ['n'] },
    { ten: 'while', hoi: 'Có biết trước vòng lặp chạy mấy lần không?', thamSo: ['gh'] },
    { ten: 'Ước số', hoi: 'Số nào chỉ có đúng hai ước?', thamSo: ['n'] },
  ],
  cauHoiGoiY: ['Khi nào dùng for, khi nào dùng while?', 'Quên dòng k = k + 1 thì vòng while chạy tới bao giờ?'],
}
