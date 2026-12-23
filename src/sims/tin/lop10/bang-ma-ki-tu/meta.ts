import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin10-bang-ma-ki-tu',
  mon: 'tin',
  lop: 10,
  sgk: { bai: '1, 3' },
  hinh: 'bang-ma-ki-tu',
  chuaDuyet: true,
  title: 'Từ con chữ tới byte',
  chuDe: 'Máy tính và xã hội tri thức',
  tomTat: 'Chữ A trong máy là 01000001. Chữ ệ thì cần tới 3 byte. Bấm vào bảng mã để xem từng kí tự.',
  params: [
    { key: 'nghia', label: 'Ngữ cảnh', min: 0, max: 2, step: 1, default: 0, luaChon: ['Trên nhiệt kế', 'Trên hộp giày', 'Trên cổng nhà'] },
    { key: 'dl', label: 'Dung lượng', min: 1, max: 1023, step: 1, default: 2, nhap: { min: 1, max: 1023, digits: 0 } },
    { key: 'dv', label: 'Đơn vị', min: 0, max: 3, step: 1, default: 2, luaChon: ['KB', 'MB', 'GB', 'TB'] },
    { key: 'ma', label: 'Mã của kí tự', min: 32, max: 126, step: 1, default: 65 },
    { key: 'tu', label: 'Từ cần lưu', min: 0, max: 3, step: 1, default: 2, luaChon: ['Hoa', 'Bé Na', 'Việt', 'đẹp'] },
  ],
  cacBuoc: [
    { ten: 'Dữ liệu', hoi: 'Cùng là số 39, vì sao mỗi chỗ một nghĩa?', thamSo: ['nghia'] },
    { ten: 'Đơn vị', hoi: '1 GB bằng bao nhiêu MB: 1000 hay 1024?', thamSo: ['dl', 'dv'] },
    { ten: 'Bảng ASCII', hoi: 'Bấm vào một ô của bảng. Chữ a và chữ A có cùng mã không?', thamSo: ['ma'] },
    { ten: 'Unicode', hoi: 'Từ "Việt" có 4 chữ cái. Lưu bằng UTF-8 hết mấy byte?', thamSo: ['tu'] },
  ],
  cauHoiGoiY: ['Vì sao bảng mã ASCII không đủ cho tiếng Việt?', 'Tệp mở ra toàn kí tự lạ, có thể do đâu?'],
}
