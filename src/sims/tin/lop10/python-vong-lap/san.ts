import { sanPython } from '../../../../engine/viewmodels/sanPython.ts'
import { veSanPython } from '../../../../engine/views/veSanChu.ts'

export const san = sanPython('Sửa thử một con số rồi bấm Chạy. Viết sai cũng không sao, máy chỉ báo lỗi ở dòng nào thôi.', [
  { ten: 'Đếm ngược', chu: 'n = 5\nwhile n > 0:\n    print(n, "...")\n    n = n - 1\nprint("Phóng!")' },
  { ten: 'Bậc thang sao', chu: 'for i in range(1, 6):\n    print("*" * i)' },
  { ten: 'Bảng cửu chương', chu: 'a = 7\nfor b in range(1, 11):\n    print(a, "x", b, "=", a * b)' },
  { ten: 'Viết từ đầu', chu: 'print("Xin chào")' },
], veSanPython)
