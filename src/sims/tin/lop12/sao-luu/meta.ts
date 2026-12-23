import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin12-sao-luu',
  mon: 'tin',
  lop: 12,
  sgk: { bai: '8, 9', dinhHuong: 'ungdung', chuyenDe: 2 },
  hinh: 'sao-luu',
  chuaDuyet: true,
  title: 'Sao lưu: khi ổ cứng hỏng thì mất mấy ngày',
  chuDe: 'Chuyên đề: phần mềm bảo trì máy tính',
  tomTat: 'Chọn ngày ổ cứng hỏng để thấy mất bao nhiêu ngày làm việc. So bản đầy đủ với bản gia tăng, rồi tìm chỗ cất mà cháy nhà vẫn còn.',
  params: [
    { key: 'chuKi', label: 'Sao lưu mỗi', unit: 'ngày', min: 1, max: 7, step: 1, default: 7 },
    { key: 'hong', label: 'Ổ cứng hỏng vào ngày', min: 2, max: 14, step: 1, default: 13 },
    { key: 'kieu', label: 'Kiểu sao lưu', min: 0, max: 1, step: 1, default: 0, luaChon: ['Đầy đủ', 'Gia tăng'] },
    { key: 'suCo', label: 'Sự cố', min: 0, max: 2, step: 1, default: 0, luaChon: ['Hỏng ổ cứng', 'Mã độc khóa tệp', 'Cháy nhà'] },
  ],
  cacBuoc: [
    { ten: 'Mất mấy ngày', hoi: 'Ổ cứng hỏng giữa hai lần sao lưu thì mất những gì?', thamSo: ['chuKi', 'hong'] },
    { ten: 'Đầy đủ hay gia tăng', hoi: 'Ngày nào cũng chép lại tất cả thì tốn bao nhiêu chỗ?', thamSo: ['kieu'] },
    { ten: 'Cất ở đâu', hoi: 'Bản sao để ngay cạnh máy có an toàn không?', thamSo: ['suCo'] },
  ],
  cauHoiGoiY: ['Việc quan trọng tới mức không được mất quá một ngày thì sao lưu thế nào?', 'Làm sao biết bản sao mở ra được trước khi cần tới nó?'],
}
