import { sanPython } from '../../../../engine/viewmodels/sanPython.ts'
import { veSanPython } from '../../../../engine/views/veSanChu.ts'

export const san = sanPython('Tự đặt tên cho một hàm rồi gọi nó. Nhìn xem lúc gọi hàm thì ngăn nhớ mới hiện ra ở đâu.', [
  { ten: 'Hàm chào', chu: 'def chao(ten):\n    print("Chào", ten)\n\nchao("An")\nchao("Bình")' },
  { ten: 'Số lớn hơn', chu: 'def lon_hon(a, b):\n    if a > b:\n        return a\n    return b\n\nx = lon_hon(3, 8)\nprint(x)\nprint(lon_hon(x, 5))' },
  { ten: 'Kiểm tra số nguyên tố', chu: 'def nguyen_to(n):\n    if n < 2:\n        return False\n    for k in range(2, n):\n        if n % k == 0:\n            return False\n    return True\n\nfor n in range(2, 8):\n    if nguyen_to(n):\n        print(n)' },
  { ten: 'Viết từ đầu', chu: 'def gap_doi(x):\n    return 2 * x\n\nprint(gap_doi(4))' },
], veSanPython)
