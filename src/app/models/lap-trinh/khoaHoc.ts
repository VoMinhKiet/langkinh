// Model: khuôn của một bài học lập trình, và cách ghép đoạn code ngắn trong bài thành chương trình đầy đủ. Thuần TS.
import type { Ngu } from './may/coSo.ts'

/** Dùng chung cho cả ba ngôn ngữ, hoặc mỗi ngôn ngữ một bản. */
export type Ba<T> = T | { py: T; cpp: T; java: T }
export const ba = <T>(py: T, cpp: T, java: T): Ba<T> => ({ py, cpp, java })
export function lay<T>(x: Ba<T>, ngu: Ngu): T {
  return x !== null && typeof x === 'object' && 'py' in (x as object) && 'cpp' in (x as object) ? (x as { py: T; cpp: T; java: T })[ngu] : (x as T)
}
/** Chuỗi giữ nguyên dấu \ như trong code. */
export const R = String.raw

/** Dòng tạo Scanner mà bài Java nào có nhập cũng cần. */
export const SC = 'Scanner sc = new Scanner(System.in);\n'
/** Khung cho sẵn ở câu tự viết. */
export const KHUNG_NHAP: Ba<string> = ba('', '', SC)
/** Nối nhiều đoạn code, mỗi đoạn một dòng mới. */
export function noi(...d: readonly Ba<string>[]): Ba<string> {
  const n = (g: Ngu) => d.map((x) => lay(x, g).replace(/\n$/, '')).join('\n')
  return ba(n('py'), n('cpp'), n('java'))
}
/** Đọc các số nguyên, mỗi số một dòng. */
export const docSo = (...ten: readonly string[]): Ba<string> =>
  ba(ten.map((t) => `${t} = int(input())`).join('\n'), `int ${ten.join(', ')};\ncin >> ${ten.join(' >> ')};`, SC + ten.map((t) => `int ${t} = sc.nextInt();`).join('\n'))
/** In các giá trị, cách nhau một dấu cách. */
export const inRa = (...x: readonly string[]): Ba<string> => ba(`print(${x.join(', ')})`, `cout << ${x.join(' << " " << ')} << endl;`, `System.out.println(${x.join(' + " " + ')});`)

export interface TheHoc {
  ten: Ba<string>
  /** Câu giải thích, phần nằm giữa hai dấu ` là code. */
  chu: Ba<string>
  code?: Ba<string>
  /** Dữ liệu nhập khi chạy đoạn code mẫu. */
  vao?: string
}

/** Một nút chỉnh trong ví dụ đời thường. Giá trị được đưa vào chương trình như dữ liệu gõ từ bàn phím. */
export type NutChinh =
  | { k: 'so'; ten: string; md: number; tu: number; den: number; buoc?: number; donVi?: string }
  | { k: 'chon'; ten: string; md: string; cac: readonly (readonly [string, string])[] }
  | { k: 'chu'; ten: string; md: string; toiDa: number }

export type TenCanh =
  | 'quay-nuoc' | 'the-hoc-sinh' | 'hoa-don' | 'chia-keo' | 'heo-dat' | 'rap-phim' | 'manh-vuon' | 'tuoi-cay' | 'may-ban-nuoc'
  | 'sac-pin' | 'xau-hat' | 'ghe-rap' | 'may-ep' | 'bup-be' | 'doan-tau' | 'tranh-diem' | 'phong-tro' | 'the-nhan-vat'

export interface ViDuThat {
  ten: string
  boiCanh: string
  canh: TenCanh
  code: Ba<string>
  nut: readonly NutChinh[]
  /** Điều đáng thử, để người học tự khám phá. */
  thu: string
}

interface ChungTap {
  de: Ba<string>
  /** Giải thích hiện sau khi làm. */
  giai: Ba<string>
  goiY?: Ba<string>
  vao?: string
}
export type BaiTap = ChungTap &
  (
    /** Chọn một: đáp án đúng đứng đầu, lúc hiện ra mới xáo. */
    | { k: 'chon'; code?: Ba<string>; chon: Ba<readonly string[]> }
    /** Đoán kết quả: đáp án đúng do bộ chạy tính ra, ở đây chỉ ghi các đáp án sai. */
    | { k: 'doan'; code: Ba<string>; khac: Ba<readonly string[]> }
    /** Điền vào chỗ trống ghi bằng __ . `them`: các mảnh thừa. */
    | { k: 'dien'; code: Ba<string>; o: Ba<readonly string[]>; them: Ba<readonly string[]> }
    /** Xếp lại các dòng cho đúng. `thua`: dòng không dùng tới. */
    | { k: 'xep'; code: Ba<string>; thua?: Ba<readonly string[]> }
    /** Tìm dòng sai (đếm từ 1). `sua`: dòng viết đúng. */
    | { k: 'loi'; code: Ba<string>; dong: Ba<number>; sua: Ba<string> }
    /** Tự viết. `mau` là lời giải; chấm bằng cách so kết quả với lời giải trên từng bộ `thu`. */
    | { k: 'viet'; khung?: Ba<string>; mau: Ba<string>; thu: Ba<readonly string[]> }
  )

export interface BaiHoc {
  id: string
  /** Mẫu cú pháp nhớ nhanh, và một câu tóm. */
  nho: { code: Ba<string>; chu: Ba<string> }
  /** Thứ này nằm ở đâu trong AI. */
  trongAI: string
  hoc: readonly TheHoc[]
  moPhong: readonly { ten: string; code: Ba<string>; vao?: string }[]
  that: ViDuThat
  tap: readonly BaiTap[]
}

// ---- Ghép code ----
/** Khối lặp hoặc rẽ nhánh: đầu khối riêng từng ngôn ngữ, thân dùng chung kiểu. */
export const khoi = (py: string, c: string, than: Ba<string>): Ba<string> => ba(`${py}:\n${thut(lay(than, 'py'), 4)}`, `${c} {\n${thut(lay(than, 'cpp'), 4)}\n}`, `${c} {\n${thut(lay(than, 'java'), 4)}\n}`)
/** Câu lệnh giống nhau ở C++ và Java, Python viết riêng. */
export const lenh = (py: string, c: string): Ba<string> => ba(py, c, c)

/** Vạch ngăn giữa phần hàm (trên) và phần chính (dưới). */
export const CAT = '---'
export const tra = (x: string): Ba<string> => lenh(`return ${x}`, `return ${x};`)
/** Khai báo hàm có các tham số nguyên. */
export function ham(ten: string, thamSo: readonly string[], than: Ba<string>, kieu = 'int'): Ba<string> {
  const c = `${kieu} ${ten}(${thamSo.map((t) => `int ${t}`).join(', ')})`
  const k = khoi(`def ${ten}(${thamSo.join(', ')})`, c, than)
  return ba(lay(k, 'py'), lay(k, 'cpp'), `static ${lay(k, 'java')}`)
}

const THU_VIEN_CPP: readonly (readonly [RegExp, string])[] = [
  [/\bstring\b|\bgetline\b|\bto_string\b|\bstoi\b/, '<string>'],
  [/\bvector\b/, '<vector>'],
  [/\b(sqrt|pow|round|floor|ceil|abs|M_PI)\b/, '<cmath>'],
  [/\b(fixed|setprecision|setw|setfill)\b/, '<iomanip>'],
  [/\b(sort|swap|reverse|max_element|min_element|max|min)\s*\(/, '<algorithm>'],
]
const THU_VIEN_JAVA: readonly (readonly [RegExp, string])[] = [
  [/\bArrayList\b/, 'java.util.ArrayList'],
  [/\bArrays\b/, 'java.util.Arrays'],
  [/\bCollections\b/, 'java.util.Collections'],
  [/\bScanner\b/, 'java.util.Scanner'],
]
const coMain = (s: string): boolean => /\bmain\s*\(/.test(s)
const thut = (s: string, n: number): string => s.replace(/^(?=.)/gm, ' '.repeat(n))

/** Đoạn code trong bài viết theo hai phần ngăn bằng dòng ---: hàm và struct ở trên, phần chính ở dưới. Ghép lại thành code để hiện. */
export function gonLai(doan: string, ngu: Ngu): string {
  const s = doan.replace(/^\n/, '').trimEnd()
  const cat = s.split(/\n---\n/)
  if (cat.length < 2) return s
  const [tren, duoi] = cat
  if (ngu === 'py') return `${tren}\n\n${duoi}`
  return `${tren}\n\n${ngu === 'cpp' ? 'int main() {' : 'public static void main(String[] args) {'}\n${thut(duoi, 4)}\n}`
}

/** Cắt code tại các ô trống ghi bằng __ . Tên __init__ của Python không phải ô trống. */
export const catTrong = (code: string): string[] => code.replace(/__init__/g, '\ue000').split('__').map((k) => k.replace(/\ue000/g, '__init__'))

export interface MaDayDu {
  ma: string
  /** Dòng 1 của code đang hiện ứng với dòng 1 + lech của chương trình đầy đủ. */
  lech: number
}
/** Bọc code đang hiện vào khung chương trình (#include, main, class Main). Code đã có sẵn khung thì giữ nguyên. */
export function bocKhung(gon: string, ngu: Ngu): MaDayDu {
  if (ngu === 'py') return { ma: gon, lech: 0 }
  if (ngu === 'cpp') {
    if (/^\s*#\s*include/m.test(gon)) return { ma: gon, lech: 0 }
    const dau = ['#include <iostream>', ...THU_VIEN_CPP.filter(([r]) => r.test(gon)).map(([, t]) => `#include ${t}`), 'using namespace std;', '']
    if (coMain(gon)) return { ma: [...dau, gon, ''].join('\n'), lech: dau.length }
    return { ma: [...dau, 'int main() {', gon, 'return 0;', '}'].join('\n'), lech: dau.length + 1 }
  }
  if (/\bclass\s+Main\b/.test(gon)) return { ma: gon, lech: 0 }
  const dau = [...THU_VIEN_JAVA.filter(([r]) => r.test(gon)).map(([, t]) => `import ${t};`), '', 'public class Main {']
  if (coMain(gon)) return { ma: [...dau, gon, '}'].join('\n'), lech: dau.length }
  return { ma: [...dau, 'public static void main(String[] args) {', gon, '}', '}'].join('\n'), lech: dau.length + 1 }
}
/** Chương trình đầy đủ, thụt lề đẹp, để đọc hoặc chép ra ngoài. */
export function maDep(gon: string, ngu: Ngu): string {
  if (ngu === 'py') return gon
  const { ma, lech } = bocKhung(gon, ngu)
  if (!lech) return gon
  const d = ma.split('\n')
  const dau = d.slice(0, lech)
  const coM = coMain(gon)
  if (ngu === 'cpp') return coM ? [...dau, gon].join('\n') : [...dau, thut(gon, 4), '    return 0;', '}'].join('\n')
  while (dau[0] === '') dau.shift()
  return coM ? [...dau, thut(gon, 4), '}'].join('\n') : [...dau.slice(0, -1), '    ' + dau[dau.length - 1], thut(gon, 8), '    }', '}'].join('\n')
}
/** Bản ngắn cho điện thoại: giấu phần khung, lúc chạy máy tự bọc lại. */
export const KHUNG_GON: Record<Ngu, string> = {
  py: 'ten = input("Bạn tên gì? ")\nprint("Chào", ten)\n',
  cpp: 'string ten;\ncout << "Ban ten gi? ";\ngetline(cin, ten);\ncout << "Chao " << ten;\n',
  java: 'Scanner sc = new Scanner(System.in);\nSystem.out.print("Tên? ");\nString ten = sc.nextLine();\nSystem.out.print("Chào " + ten);\n',
}
/** Nói rõ phần khung đang được giấu, để người học biết chương trình thật dài hơn. */
export const LOI_KHUNG = 'Code trong các bài được bỏ bớt phần khung cho dễ nhìn. Khi viết trên máy khác, đặt code vào giữa khung này. Ở mục Viết tự do có nút chép sẵn cả khung.'
/** Code mẫu để bắt đầu một chương trình mới. */
export const KHUNG_MOI: Record<Ngu, string> = {
  py: 'ten = input("Bạn tên gì? ")\nprint("Chào", ten)\n',
  cpp: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string ten;\n    cout << "Ban ten gi? ";\n    getline(cin, ten);\n    cout << "Chao " << ten << endl;\n    return 0;\n}\n',
  java: 'import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print("Bạn tên gì? ");\n        String ten = sc.nextLine();\n        System.out.println("Chào " + ten);\n    }\n}\n',
}
