// Model: làm mịn dần, thiết kế theo mô đun, thư viện và danh sách liên kết. Thuần TS, không React/DOM.
// Nguồn: Tin học 11 (Khoa học máy tính), Kết nối tri thức, Bài 26 "Phương pháp làm mịn dần trong thiết kế chương trình" (trang 118–122), Bài 27 thực hành (123–126), Bài 28 "Thiết kế chương trình theo mô đun" (127–131), Bài 29 thực hành (132–136), Bài 30 "Thiết lập thư viện cho chương trình" (137–142), Bài 31 thực hành (143–146). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Bài toán doanh thu của cửa hàng dựa theo ví dụ của Bài 28, số liệu tự đặt. Doanh thu tính thật bằng hàm trong model.
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { min: 0, moDun: 1, thuVien: 2, lienKet: 3 }
export interface MatHang { ten: string; gia: number; so: number }
/** Giá tính bằng nghìn đồng. */
export const HANG: MatHang[] = [{ ten: 'Bút', gia: 5, so: 40 }, { ten: 'Vở', gia: 12, so: 30 }, { ten: 'Thước', gia: 8, so: 10 }]
export const doanhThu = (ds: readonly MatHang[]): { ten: string; tien: number }[] => ds.map((h) => ({ ten: h.ten, tien: h.gia * h.so }))
export const sapXep = (ds: readonly { ten: string; tien: number }[], tang: boolean): { ten: string; tien: number }[] => [...ds].sort((a, b) => (tang ? a.tien - b.tien : b.tien - a.tien))
export const MO_DUN = ['nhap', 'tinh', 'sapxep', 'in_ra']
export const TEN_MD = ['Nhập dữ liệu', 'Tính tiền', 'Sắp xếp', 'In báo cáo']
/** Mô đun phải sửa theo từng yêu cầu; −1 là không phải sửa. */
export const phaiSua = (doi: number): number => [-1, 2, 3][doi]
export const CHU = { bai: 'Sắp xếp chèn', chinh: 'Chương trình chính', sua: 'sửa', kho: 'Thư viện: sort.py', ct: ['Bảng điểm', 'Doanh thu'], head: 'head', none: 'None', ham: 'InsertionSort(A)' }
export const LAM_MIN: { ten: string; con?: string[] }[] = [
  { ten: 'Đi từ A[1] tới cuối dãy' },
  { ten: 'Chèn A[i] vào đúng chỗ', con: ['Cất A[i]\nvào value', 'Dời số lớn hơn\nsang phải', 'Đặt value vào\nchỗ trống'] },
]
const MA_CHEN = ['for i in range(1, len(A)):', '    value = A[i]', '    j = i - 1', '    while j >= 0 and A[j] > value:', '        A[j+1] = A[j]', '        j = j - 1', '    A[j+1] = value']
export interface Canh extends LoiKe {
  loai: 'min' | 'moDun' | 'thuVien' | 'lienKet'
  i: number
  /** Nội dung gói dữ liệu đang có. */
  goi?: string
  /** Các node theo thứ tự từ head: giá trị và tên riêng để hình trượt đúng. */
  node?: { k: string; v: number }[]
  /** Node mới chưa nối hoặc node sắp bỏ. */
  le?: { k: string; v: number; noi: boolean }
  dang?: number
  phu?: PhuKe
}
const viet = (ds: readonly { ten: string; tien: number }[]): string => ds.map((d) => `${d.ten}: ${d.tien}`).join('\n')
/** Dữ liệu sau từng mô đun. */
export function dayChuyen(doi: number): string[] {
  const dt = doanhThu(HANG)
  const sx = sapXep(dt, doi === 1)
  return [HANG.map((h) => `${h.ten}: ${h.so} × ${h.gia}`).join('\n'), viet(dt), viet(sx), viet(doi === 2 ? sx.slice(0, 2) : sx)]
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.min) {
    const b1 = ['Sắp xếp dãy A bằng cách chèn']
    const b2 = LAM_MIN.map((x) => x.ten)
    const b3 = [LAM_MIN[0].ten, LAM_MIN[1].ten, ...LAM_MIN[1].con!.map((x) => x.replace('\n', ' '))]
    return moKe<Canh>([
      { loai: 'min', i: 0, nhan: 'Việc to', chu: 'Bắt đầu từ yêu cầu chung: sắp xếp dãy A tăng dần. Chưa viết được lệnh nào.', phu: { buoc: { buoc: b1, dang: 1 } } },
      { loai: 'min', i: 1, nhan: 'Chia lần 1', chu: 'Tách thành hai việc: đi qua từng phần tử, và chèn nó vào đúng chỗ phía trước.', phu: { buoc: { buoc: b2, dang: 2 } } },
      { loai: 'min', i: 2, nhan: 'Chia lần 2', chu: 'Việc chèn vẫn còn to, tách tiếp thành ba việc nhỏ.', phu: { buoc: { buoc: b3, dang: 3, phu: [0, 0, 1, 1, 1] } } },
      { loai: 'min', i: 3, nhan: 'Thành lệnh', chu: 'Các việc đã đủ nhỏ, mỗi việc viết được bằng một vài lệnh Python.', phu: { ma: { dong: MA_CHEN, dang: 0 } } },
    ])
  }
  if (p.buoc === BUOC.moDun) {
    const du = dayChuyen(p.doi)
    const sua = phaiSua(p.doi)
    const ma = ['# Chương trình chính', 'ds = nhap()', 'dt = tinh(ds)', 'dt = sapxep(dt)', 'in_ra(dt)']
    return moKe<Canh>([
      { loai: 'moDun', i: 0, nhan: sua < 0 ? 'Bốn mô đun' : 'Đổi yêu cầu', chu: sua < 0 ? 'Mỗi mô đun là một hàm làm đúng một việc. Chương trình chính chỉ gọi lần lượt.' : `Chỉ phải sửa mô đun "${TEN_MD[sua]}". Ba mô đun kia giữ nguyên.`, phu: { ma: { dong: ma, dang: 0 } } },
      ...MO_DUN.map((_, k): Canh => ({
        loai: 'moDun', i: k + 1, nhan: TEN_MD[k], goi: du[k], phu: { ma: { dong: ma, dang: k + 2 } },
        chu: ['Đọc số lượng và giá (nghìn đồng) của từng mặt hàng.', 'Nhân số lượng với giá để ra doanh thu.', p.doi === 1 ? 'Xếp doanh thu từ thấp tới cao.' : 'Xếp doanh thu từ cao xuống thấp.', p.doi === 2 ? 'In ra hai mặt hàng đứng đầu.' : 'In báo cáo ra màn hình.'][k],
      })),
    ])
  }
  if (p.buoc === BUOC.thuVien) {
    const ma = (x: string) => ['import sort', x, 'sort.InsertionSort(A)', 'print(A)']
    return moKe<Canh>([
      { loai: 'thuVien', i: 0, nhan: 'Viết hai lần', chu: 'Bảng điểm và doanh thu đều cần sắp xếp. Chép mã sang từng nơi thì sửa cũng phải sửa hai nơi.' },
      { loai: 'thuVien', i: 1, nhan: 'Cất vào kho', chu: 'Đưa hàm sắp xếp vào một tệp riêng tên là sort.py. Tệp đó gọi là thư viện.', phu: { ma: { dong: ['# tệp sort.py', 'def InsertionSort(A):', ...MA_CHEN.map((d) => `    ${d}`)], dang: 0 } } },
      { loai: 'thuVien', i: 2, nhan: 'Dùng lại', chu: 'Bảng điểm chỉ cần lệnh import rồi gọi hàm.', phu: { ma: { dong: ma('A = [8, 5, 9]'), dang: 1 } } },
      { loai: 'thuVien', i: 3, nhan: 'Dùng tiếp', chu: 'Doanh thu cũng thế. Sửa thư viện một lần thì cả hai cùng tốt lên.', phu: { ma: { dong: ma('A = [200, 360, 80]'), dang: 3 } } },
    ])
  }
  const n: { k: string; v: number }[] = [{ k: 'n1', v: 5 }, { k: 'n2', v: 8 }, { k: 'n3', v: 2 }]
  const dau: Canh = { loai: 'lienKet', i: 0, nhan: 'Chuỗi node', chu: 'Mỗi node giữ một khóa và một mũi tên tới node sau. head trỏ vào node đầu tiên.', node: n }
  if (p.thao === 0) {
    const ma = ['p = Node(7)', 'p.next = L.head', 'L.head = p']
    const m = { k: 'n0', v: 7 }
    return moKe<Canh>([
      { ...dau, phu: { ma: { dong: ma, dang: 0 } } },
      { loai: 'lienKet', i: 1, nhan: 'Tạo node', chu: 'Tạo node mới chứa số 7, chưa nối vào đâu.', node: n, le: { ...m, noi: false }, phu: { ma: { dong: ma, dang: 1 } } },
      { loai: 'lienKet', i: 2, nhan: 'Nối mũi tên', chu: 'Cho mũi tên của node mới trỏ vào node đầu cũ.', node: n, le: { ...m, noi: true }, phu: { ma: { dong: ma, dang: 2 } } },
      { loai: 'lienKet', i: 3, nhan: 'Dời head', chu: 'head trỏ sang node mới. Không phải dời phần tử nào khác.', node: [m, ...n], phu: { ma: { dong: ma, dang: 3 } } },
    ])
  }
  if (p.thao === 1) {
    const ma = ['p = L.head', 'L.head = p.next']
    return moKe<Canh>([
      { ...dau, phu: { ma: { dong: ma, dang: 0 } } },
      { loai: 'lienKet', i: 1, nhan: 'Nhớ node đầu', chu: 'p trỏ vào node đầu, là node chứa số 5.', node: n, dang: 0, phu: { ma: { dong: ma, dang: 1 } } },
      { loai: 'lienKet', i: 2, nhan: 'Dời head', chu: 'head nhảy sang node kế tiếp. Node chứa số 5 không còn trong danh sách.', node: n.slice(1), le: { ...n[0], noi: true }, phu: { ma: { dong: ma, dang: 2 } } },
    ])
  }
  const ma = ['p = L.head', 'while p is not None:', '    if p.key == 8:', '        break', '    p = p.next']
  return moKe<Canh>([
    { ...dau, phu: { ma: { dong: ma, dang: 0 } } },
    { loai: 'lienKet', i: 1, nhan: 'Node đầu', chu: 'Phải bắt đầu từ head. Khóa là 5, chưa phải 8.', node: n, dang: 0, phu: { ma: { dong: ma, dang: 3 } } },
    { loai: 'lienKet', i: 2, nhan: 'Đi theo tên', chu: 'Đi theo mũi tên sang node kế tiếp.', node: n, dang: 1, phu: { ma: { dong: ma, dang: 5 } } },
    { loai: 'lienKet', i: 3, nhan: 'Tìm thấy', chu: 'Khóa là 8, dừng lại. Muốn tới node thứ mấy cũng phải đi lần lượt từ đầu.', node: n, dang: 1, phu: { ma: { dong: ma, dang: 4 } } },
  ])
}
