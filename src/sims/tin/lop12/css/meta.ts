import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-css',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '13–16' },
  hinh: 'css',
  chuaDuyet: true,
  coSan: true,
  title: 'CSS: mặc áo cho trang web',
  chuDe: 'Tạo trang web',
  tomTat: 'HTML là bộ xương, CSS là quần áo. Viết một lần, mọi tiêu đề cùng đổi màu, đổi cỡ, đổi khung.',
  params: [
    { key: 'mau', label: 'color của h1', min: 0, max: 3, step: 1, default: 0, luaChon: ['red', 'green', 'blue', 'purple'] },
    { key: 'co', label: 'font-size của h1', unit: 'px', min: 12, max: 60, step: 2, default: 36, nhap: { min: 8, max: 90, digits: 0 } },
    { key: 'cach', label: 'Đặt CSS ở đâu', min: 0, max: 2, step: 1, default: 0, luaChon: ['Trong thẻ (nội tuyến)', 'Trong thẻ style', 'Tệp riêng mau.css'] },
    { key: 'r', label: 'Đỏ (R)', min: 0, max: 255, step: 5, default: 255 },
    { key: 'g', label: 'Lục (G)', min: 0, max: 255, step: 5, default: 200 },
    { key: 'b', label: 'Lam (B)', min: 0, max: 255, step: 5, default: 0 },
    { key: 'rong', label: 'width', unit: 'px', min: 80, max: 260, step: 10, default: 160, nhap: { min: 40, max: 400, digits: 0 } },
    { key: 'dem', label: 'padding', unit: 'px', min: 0, max: 50, step: 5, default: 20, nhap: { min: 0, max: 80, digits: 0 } },
    { key: 'vien', label: 'border', unit: 'px', min: 0, max: 20, step: 1, default: 6, nhap: { min: 0, max: 40, digits: 0 } },
    { key: 'le', label: 'margin', unit: 'px', min: 0, max: 50, step: 5, default: 25, nhap: { min: 0, max: 80, digits: 0 } },
  ],
  cacBuoc: [
    { ten: 'Cú pháp', hoi: 'Có hai tiêu đề h1. Phải viết mẫu mấy lần?', thamSo: ['mau', 'co'] },
    { ten: 'Đặt ở đâu', hoi: 'Website có 50 trang, muốn đổi màu hết thì đặt CSS ở đâu?', thamSo: ['cach'] },
    { ten: 'Màu', hoi: 'Đỏ và lục cùng 255, lam 0 thì ra màu gì?', thamSo: ['r', 'g', 'b'] },
    { ten: 'Khung', hoi: 'width là 160 px. Khung thật rộng bao nhiêu?', thamSo: ['rong', 'dem', 'vien', 'le'] },
  ],
  cauHoiGoiY: ['Vì sao người ta tách HTML và CSS thành hai tệp?', 'Màu xám trong hệ RGB có gì đặc biệt?'],
}
