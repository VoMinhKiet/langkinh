// Tách content.md của một bài thành các khối theo tiêu đề cố định. Thuần TS, không React/DOM.
// Quy ước: `## Ghi nhớ` (ba ý chính), `## Lý thuyết`, `## Hướng dẫn`, `## Câu hỏi gợi mở`, `## Tự kiểm tra`.

export type KhoiKey = 'ghi-nho' | 'ly-thuyet' | 'huong-dan' | 'cau-hoi' | 'tu-kiem-tra'

export interface Khoi {
  key: KhoiKey
  /** Tiêu đề hiển thị (đúng như quy ước). */
  title: string
  /** Markdown của khối, không gồm dòng tiêu đề. */
  markdown: string
}

const TIEU_DE: Record<KhoiKey, string> = {
  'ghi-nho': 'Ghi nhớ',
  'ly-thuyet': 'Lý thuyết',
  'huong-dan': 'Hướng dẫn',
  'cau-hoi': 'Câu hỏi gợi mở',
  'tu-kiem-tra': 'Tự kiểm tra',
}

const THU_TU: KhoiKey[] = ['ghi-nho', 'ly-thuyet', 'huong-dan', 'cau-hoi', 'tu-kiem-tra']

/** Chuẩn hóa tiêu đề để so khớp: bỏ khoảng trắng thừa và phân biệt hoa thường nhẹ (không bỏ dấu, tiêu đề phải đúng chính tả). */
function chuanHoa(s: string): string {
  return s.trim().replace(/\s+/g, ' ').toLowerCase()
}

const TRA_KEY = new Map<string, KhoiKey>(THU_TU.map((k) => [chuanHoa(TIEU_DE[k]), k]))

export interface NoiDungBai {
  /** Các khối tìm thấy, theo đúng thứ tự quy ước (không theo thứ tự trong file). Khối trống bị bỏ. */
  khoi: Khoi[]
  /** Phần ngoài các khối (đầu file trước tiêu đề đầu tiên, hoặc mục `##` lạ), giữ nguyên để không mất nội dung. */
  conLai: string
}

/**
 * Tách theo dòng bắt đầu bằng `## ` (tiêu đề cấp 2). Dòng `##` nằm trong khối code ``` không tính.
 * Tiêu đề cấp 2 không thuộc các tên chuẩn được gộp vào `conLai` (để người viết thấy ngay mình đặt sai tên).
 */
export function tachNoiDung(markdown: string): NoiDungBai {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const theoKhoi = new Map<KhoiKey, string[]>()
  const conLai: string[] = []
  let hienTai: string[] = conLai
  let trongCode = false

  for (const line of lines) {
    if (/^\s*```/.test(line)) trongCode = !trongCode
    const m = !trongCode ? /^##\s+(.+?)\s*#*\s*$/.exec(line) : null
    if (m && !line.startsWith('###')) {
      const key = TRA_KEY.get(chuanHoa(m[1]))
      if (key) {
        // Nếu trùng tiêu đề hai lần thì nối tiếp vào khối đã có.
        hienTai = theoKhoi.get(key) ?? []
        theoKhoi.set(key, hienTai)
      } else {
        hienTai = conLai
        hienTai.push(line)
      }
      continue
    }
    hienTai.push(line)
  }

  const khoi: Khoi[] = []
  for (const key of THU_TU) {
    const text = theoKhoi.get(key)?.join('\n').trim()
    if (text) khoi.push({ key, title: TIEU_DE[key], markdown: text })
  }
  return { khoi, conLai: conLai.join('\n').trim() }
}
