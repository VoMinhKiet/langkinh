import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-quan-li-du-an',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '1–5', dinhHuong: 'ungdung', chuyenDe: 1 },
  hinh: 'quan-li-du-an',
  chuaDuyet: true,
  title: 'Quản lí dự án: việc nào không được trễ?',
  chuDe: 'Chuyên đề: phần mềm quản lí dự án',
  tomTat: 'Hội trại của lớp có sáu việc nối đuôi nhau. Xếp chúng lên lịch, rồi tìm xem trễ việc nào thì cả lớp trễ theo.',
  params: [
    { key: 'viec', label: 'Việc bị trễ', min: 0, max: 5, step: 1, default: 2, luaChon: ['Xin phép', 'Lên kế hoạch', 'Mua đồ', 'Tập văn nghệ', 'Dựng trại', 'Khai mạc'] },
    { key: 'tre', label: 'Trễ mấy ngày', unit: 'ngày', min: 0, max: 4, step: 1, default: 1 },
  ],
  cacBuoc: [
    { ten: 'Biểu đồ Gantt', hoi: 'Hai việc nào làm cùng lúc được?', thamSo: [] },
    { ten: 'Đường găng', hoi: 'Việc nào trễ một ngày mà hội trại vẫn đúng hẹn?', thamSo: [] },
    { ten: 'Lỡ có việc trễ', hoi: 'Trễ một ngày lúc mua đồ có sao không? Còn hai ngày?', thamSo: ['viec', 'tre'] },
  ],
  cauHoiGoiY: ['Vì sao phần mềm phải biết việc nào làm trước, việc nào làm sau?', 'Muốn hội trại sớm hơn một ngày thì nên rút ngắn việc nào?'],
}
