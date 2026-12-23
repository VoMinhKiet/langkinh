import { THAM_SO_THE } from '../../../../engine/models/phanLoai.ts'
import type { SimMeta } from '../../../../engine/models/types.ts'

export const meta: SimMeta = {
  id: 'tin7-tep-thu-muc',
  mon: 'tin',
  lop: 7,
  sgk: { bai: '2, 3' },
  hinh: 'tep-thu-muc',
  chuaDuyet: true,
  title: 'Phần mềm, tệp và thư mục',
  chuDe: 'Máy tính và cộng đồng',
  tomTat: 'Hệ điều hành làm người quản gia: cất tệp vào đúng chỗ, giữ cây thư mục gọn gàng và bảo vệ dữ liệu.',
  params: [
    { key: 'mk', label: 'Mật khẩu', min: 0, max: 5, step: 1, default: 0, luaChon: ['123456', 'matkhau', 'lananh2012', 'LanAnh2012', 'Mua_he7', 'Ca3Con!Boi'] },
    { key: 'luu', label: 'Bản sao để ở đâu', min: 0, max: 3, step: 1, default: 0, luaChon: ['Không sao lưu', 'Thư mục khác trên cùng máy', 'USB cất ở nhà', 'Đám mây trên Internet'] },
    { key: 'co', label: 'Chuyện xảy ra', min: 0, max: 2, step: 1, default: 0, luaChon: ['Lỡ tay xóa tệp', 'Ổ cứng của máy bị hỏng', 'Nhà bị ngập nước'] },
    ...THAM_SO_THE,
  ],
  cacBuoc: [
    { ten: 'Hệ điều hành', hoi: 'Phần mềm vẽ có tự ghi vào ổ cứng không, hay phải nhờ ai?', thamSo: [] },
    { ten: 'Loại tệp', hoi: 'Nhìn phần sau dấu chấm cuối cùng để đoán loại tệp.', thamSo: [] },
    { ten: 'Thư mục', hoi: 'Sao chép và di chuyển khác nhau ở điểm nào?', thamSo: [] },
    { ten: 'Mật khẩu', hoi: 'Mật khẩu nào đạt đủ cả năm điều?', thamSo: ['mk'] },
    { ten: 'Sao lưu', hoi: 'Cách sao lưu nào cứu được tệp trong cả ba tình huống?', thamSo: ['luu', 'co'] },
  ],
  cauHoiGoiY: ['Đổi tên tệp "tho.docx" thành "tho.jpg" thì bài thơ có thành ảnh không?', 'Vì sao nên có ít nhất một bản sao đặt ở nơi khác?'],
}
