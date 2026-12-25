// Model: ba ngôn ngữ, sáu chặng và mười tám bài của Góc lập trình. Thuần dữ liệu, nạp cùng trang; nội dung từng bài nạp sau.
import type { Ba, BaiHoc } from './khoaHoc.ts'
import type { Ngu } from './may/coSo.ts'

export const TEN_CONG_CU = 'Góc lập trình'
export const KHAU_HIEU = 'Hiểu máy nghĩ, làm chủ AI'
export const LOI_KHAU_HIEU = 'AI đã có mặt trong việc học, việc làm và cả chiếc điện thoại của bạn. Bên trong nó cũng chỉ là những bước tính nối nhau, giống các bài ở đây. Tự tay viết từng bước là cách luyện để bạn ra lệnh cho AI, chứ không đi theo nó.'

export interface NgonNgu {
  id: Ngu
  ten: string
  /** Một câu để chọn cho dễ. */
  hop: string
  dung: string
  /** Một dòng code đầu tiên. */
  chao: string
}
export const NGON_NGU: readonly NgonNgu[] = [
  { id: 'py', ten: 'Python', hop: 'Ngắn gọn, dễ đọc nhất. Hợp để bắt đầu.', dung: 'Hay dùng để làm AI và xử lý dữ liệu', chao: 'print("Xin chào")' },
  { id: 'cpp', ten: 'C++', hop: 'Chạy nhanh, sát với máy. Hợp để thi học sinh giỏi Tin.', dung: 'Hay dùng để làm game và thi lập trình', chao: 'cout << "Xin chao";' },
  { id: 'java', ten: 'Java', hop: 'Chặt chẽ, rõ ràng. Hợp để làm phần mềm lớn.', dung: 'Hay dùng để làm ứng dụng Android', chao: 'System.out.println("Xin chào");' },
]
export const layNgonNgu = (id: string | undefined): NgonNgu | undefined => NGON_NGU.find((n) => n.id === id)

export interface MucBai {
  id: string
  ten: Ba<string>
  mot: Ba<string>
}
export interface Chang {
  ten: string
  mau: 'lam' | 'luc' | 'cam' | 'tim' | 'hong' | 'do'
  bai: readonly MucBai[]
}
export const CHANG: readonly Chang[] = [
  {
    ten: 'Nói chuyện với máy',
    mau: 'lam',
    bai: [
      { id: 'nhap-xuat', ten: 'Nhập và xuất', mot: 'Máy hỏi, bạn gõ, máy trả lời' },
      { id: 'kieu-du-lieu', ten: 'Biến và kiểu dữ liệu', mot: 'Mỗi loại giá trị một loại hộp' },
      { id: 'hang-bieu-thuc', ten: 'Hằng số và biểu thức', mot: 'Số nào giữ nguyên, số nào tính ra' },
    ],
  },
  {
    ten: 'Tính toán',
    mau: 'luc',
    bai: [
      { id: 'phep-tinh', ten: 'Các phép tính cơ bản', mot: 'Cộng, trừ, nhân, chia và lấy phần dư' },
      { id: 'phep-gan', ten: 'Toán tử gán', mot: 'Lấy giá trị cũ, tính rồi cất lại' },
      { id: 'logic', ten: 'So sánh và logic', mot: 'Mọi câu hỏi đều ra đúng hoặc sai' },
      { id: 'chu-vi-dien-tich', ten: 'Tính chu vi, diện tích', mot: 'Ghép mọi thứ thành bài toán đầu tiên' },
    ],
  },
  {
    ten: 'Ra quyết định',
    mau: 'cam',
    bai: [
      { id: 'if-else', ten: 'if ... else', mot: 'Đúng thì làm việc này, sai thì làm việc kia' },
      { id: 'switch-case', ten: { py: 'match ... case', cpp: 'switch ... case', java: 'switch ... case' }, mot: 'Chọn một trong nhiều ngăn' },
    ],
  },
  {
    ten: 'Lặp lại',
    mau: 'tim',
    bai: [
      { id: 'while', ten: 'Vòng lặp while', mot: 'Còn đúng thì còn làm' },
      { id: 'for', ten: 'Vòng lặp for', mot: 'Làm đủ số lần đã biết trước' },
      { id: 'for-long', ten: 'for lồng nhau', mot: 'Hàng rồi tới cột' },
    ],
  },
  {
    ten: 'Chia nhỏ công việc',
    mau: 'hong',
    bai: [
      { id: 'ham', ten: 'Hàm', mot: 'Viết một lần, gọi nhiều lần' },
      { id: 'de-quy', ten: 'Đệ quy', mot: 'Hàm tự gọi chính nó' },
    ],
  },
  {
    ten: 'Cất nhiều dữ liệu',
    mau: 'do',
    bai: [
      { id: 'mang', ten: { py: 'Danh sách (mảng)', cpp: 'Mảng', java: 'Mảng' }, mot: 'Một tên, nhiều ngăn đánh số' },
      { id: 'mang-hai-chieu', ten: 'Mảng hai chiều', mot: 'Bảng có hàng và cột' },
      { id: 'con-tro', ten: { py: 'Con trỏ và tham chiếu', cpp: 'Con trỏ', java: 'Con trỏ và tham chiếu' }, mot: 'Cất địa chỉ thay vì cất giá trị' },
      { id: 'struct', ten: { py: 'struct (class)', cpp: 'struct', java: 'struct (class)' }, mot: 'Gói nhiều thông tin thành một thẻ' },
    ],
  },
]
export const CAC_BAI: readonly MucBai[] = CHANG.flatMap((c) => c.bai)
export const SO_BAI = CAC_BAI.length
export const changCua = (id: string): Chang | undefined => CHANG.find((c) => c.bai.some((b) => b.id === id))

const NAP = import.meta.glob<{ BAI: BaiHoc }>('./bai/*.ts')
/** Nội dung một bài, chỉ tải khi mở bài đó. */
export async function napBai(id: string): Promise<BaiHoc | null> {
  const f = NAP[`./bai/${id}.ts`]
  return f ? (await f()).BAI : null
}
