// Viết công thức toán/lý bằng cú pháp ngắn trong content.md, đổi thành MathML để trình duyệt tự dàn trang. Thuần TS, không React/DOM.
//
// Vì sao MathML: Chrome và Edge (từ bản 109), Firefox và Safari đều vẽ MathML có sẵn, theo luật dàn trang kiểu TeX
// (vạch phân số nằm đúng trục toán học, chỉ số trên/dưới đúng vị trí, dấu căn tự giãn theo biểu thức, ngoặc tự giãn),
// nên không cần thư viện hay font tải thêm và chạy được khi mất mạng.
//
// Cú pháp (đặt công thức giữa $...$ trong dòng, hoặc $$...$$ để đứng riêng một dòng):
//   căn bậc hai   sqrt(2h/g)        căn bậc n     root(3, x)
//   phân số       frac(a + b, 2c)   (dấu phẩy ngăn tử và mẫu; viết "frac(1, 2)" có dấu cách, vì "1,2" dính liền được hiểu là số thập phân)
//   chỉ số        h_0   x_(max)   V_"HCl"   lũy thừa  t^2   x^(n+1)   10^-3     dấu phẩy trên  v'   v'^2
//   chữ thẳng     "m/s"  (trong ngoặc kép: không nghiêng, dùng cho đơn vị và chữ)
//   toán tử       + - * = < > <= >= != ~= ->   (tự đổi thành + − · = < > ≤ ≥ ≠ ≈ →)
// Chữ cái đơn là biến (in nghiêng); sin, cos, tan, cot, log, ln, lg, exp, max, min, lim in thẳng. Chữ Hy Lạp gõ thẳng (Δ, π, ω).

const HAM = new Set(['sin', 'cos', 'tan', 'cot', 'log', 'ln', 'lg', 'exp', 'max', 'min', 'lim'])

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
// Ngoài 4 ký tự HTML, các ký tự markdown (\ _ * | ` [ ] ~ #) cũng đổi thành thực thể số để marked không hiểu nhầm (in nghiêng, thoát ký tự, tách cột bảng...).
const esc = (s: string) => s.replace(/[&<>"\\_*|`[\]~#]/g, (c) => ESC[c] ?? `&#${c.charCodeAt(0)};`)

const CHU = /\p{L}/u
const SO = /[0-9]/

const TOAN_TU_HAI_KY_TU: Record<string, string> = { '<=': '≤', '>=': '≥', '!=': '≠', '~=': '≈', '->': '→' }
const TOAN_TU_MOT_KY_TU = new Set(['+', '-', '=', '*', '×', '·', '<', '>', '≈', '≤', '≥', '≠', '→'])

const mo = (s: string) => `<mo>${esc(s)}</mo>`
/** Gói một dãy phần tử thành một nhóm; rỗng thì vẫn trả nhóm rỗng để không vỡ cấu trúc (mfrac, msqrt cần đủ con). */
const mrow = (inner: string) => `<mrow>${inner}</mrow>`

class Parser {
  private i = 0
  private readonly s: string
  constructor(s: string) {
    this.s = s
  }

  parse(): string {
    return this.seq(false)
  }

  /** Đọc một dãy phần tử tới khi gặp `)` hoặc (nếu `dungOPhay`) dấu `,` ở mức ngoài cùng. */
  private seq(dungOPhay: boolean): string {
    let out = ''
    let truocLaToanHang = false // để phân biệt dấu trừ/cộng một ngôi (−gt) với hai ngôi (a − b)
    while (this.i < this.s.length) {
      const c = this.s[this.i]
      if (c === ')') break
      if (c === ',' && dungOPhay) break
      if (c === ' ' || c === '\t' || c === '\n') {
        this.i++
        continue
      }
      const hai = this.s.slice(this.i, this.i + 2)
      if (hai in TOAN_TU_HAI_KY_TU) {
        this.i += 2
        out += mo(TOAN_TU_HAI_KY_TU[hai])
        truocLaToanHang = false
        continue
      }
      if (TOAN_TU_MOT_KY_TU.has(c)) {
        this.i++
        const ky = c === '-' ? '−' : c === '*' ? '·' : c
        const motNgoi = (c === '-' || c === '+') && !truocLaToanHang
        out += motNgoi ? `<mo form="prefix">${ky}</mo>` : mo(ky)
        truocLaToanHang = false
        continue
      }
      if (c === ',') {
        this.i++
        out += mo(',')
        truocLaToanHang = false
        continue
      }
      out += this.atomVaChiSo()
      truocLaToanHang = true
    }
    return out
  }

  /** Một phần tử cùng dấu phẩy trên và các chỉ số dưới/trên theo sau nó. */
  private atomVaChiSo(): string {
    const goc = this.atom()
    let duoi = ''
    let tren = ''
    let phay = ''
    while (this.s[this.i] === "'") {
      this.i++
      phay += '′'
    }
    const dauPhay = phay ? `<mo lspace="0" rspace="0">${phay}</mo>` : ''
    for (;;) {
      const c = this.s[this.i]
      if (c === '_' && !duoi) {
        this.i++
        duoi = this.doiSo()
      } else if (c === '^' && !tren) {
        this.i++
        tren = this.doiSo()
      } else break
    }
    // Dấu phẩy trên và số mũ cùng nằm ở vị trí chỉ số trên (v′², như TeX).
    const phanTren = dauPhay + tren
    if (duoi && phanTren) return `<msubsup>${mrow(goc)}${mrow(duoi)}${mrow(phanTren)}</msubsup>`
    if (duoi) return `<msub>${mrow(goc)}${mrow(duoi)}</msub>`
    if (phanTren) return `<msup>${mrow(goc)}${mrow(phanTren)}</msup>`
    return goc
  }

  /** Đối số của chỉ số: nhóm trong ngoặc, chữ trong ngoặc kép, hoặc (dấu âm tuỳ chọn) một dãy số / một chữ cái. */
  private doiSo(): string {
    if (this.s[this.i] === '"') return this.atom()
    if (this.s[this.i] === '(') {
      this.i++
      const trong = this.seq(false)
      if (this.s[this.i] === ')') this.i++
      return trong
    }
    let dau = ''
    if (this.s[this.i] === '-' || this.s[this.i] === '+') {
      dau = mo(this.s[this.i] === '-' ? '−' : '+')
      this.i++
    }
    const batDau = this.i
    if (SO.test(this.s[this.i] ?? '')) {
      while (SO.test(this.s[this.i] ?? '') || ((this.s[this.i] === '.' || this.s[this.i] === ',') && SO.test(this.s[this.i + 1] ?? ''))) this.i++
      return `${dau}<mn>${esc(this.s.slice(batDau, this.i))}</mn>`
    }
    if (CHU.test(this.s[this.i] ?? '')) {
      const ch = [...this.s.slice(this.i)][0]
      this.i += ch.length
      return `${dau}<mi>${esc(ch)}</mi>`
    }
    return dau
  }

  private atom(): string {
    const c = this.s[this.i]

    if (c === '(') {
      this.i++
      const trong = this.seq(false)
      if (this.s[this.i] === ')') this.i++
      return `<mrow>${mo('(')}${trong}${mo(')')}</mrow>`
    }

    if (c === '"') {
      const het = this.s.indexOf('"', this.i + 1)
      const text = this.s.slice(this.i + 1, het < 0 ? undefined : het)
      this.i = het < 0 ? this.s.length : het + 1
      return `<mtext class="ct-chu">${esc(text)}</mtext>`
    }

    if (SO.test(c)) {
      const batDau = this.i
      while (SO.test(this.s[this.i] ?? '') || ((this.s[this.i] === '.' || this.s[this.i] === ',') && SO.test(this.s[this.i + 1] ?? ''))) this.i++
      return `<mn>${esc(this.s.slice(batDau, this.i))}</mn>`
    }

    if (CHU.test(c)) {
      let j = this.i
      while (j < this.s.length && /[A-Za-z]/.test(this.s[j])) j++
      const tu = this.s.slice(this.i, j)
      if (this.s[j] === '(' && (tu === 'sqrt' || tu === 'frac' || tu === 'root')) {
        this.i = j + 1
        return this.cauTruc(tu)
      }
      if (HAM.has(tu)) {
        this.i = j
        return `<mi>${tu}</mi>` // nhiều chữ cái: MathML tự in thẳng
      }
      // Mỗi chữ cái là một biến riêng (gt = g·t); chữ Unicode (Hy Lạp, tiếng Việt) cũng vậy.
      const ch = [...this.s.slice(this.i)][0]
      this.i += ch.length
      return `<mi>${esc(ch)}</mi>`
    }

    this.i++
    if (c === '|') return '<mo stretchy="false" lspace="0" rspace="0">&#124;</mo>' // giá trị tuyệt đối: sát biểu thức, không như toán tử hai ngôi
    if (c === '–' || c === '—') return `<mtext>${c}</mtext>` // gạch ngang trong chữ (y–t), không phải dấu trừ
    return mo(c)
  }

  /** Đọc phần trong ngoặc của sqrt(...), frac(a, b), root(n, x); con trỏ đang ở sau dấu `(`. */
  private cauTruc(ten: 'sqrt' | 'frac' | 'root'): string {
    const a = this.seq(ten !== 'sqrt')
    let b = ''
    if (ten !== 'sqrt' && this.s[this.i] === ',') {
      this.i++
      b = this.seq(false)
    }
    if (this.s[this.i] === ')') this.i++
    if (ten === 'sqrt') return `<msqrt>${mrow(a)}</msqrt>`
    if (ten === 'frac') return `<mfrac>${mrow(a)}${mrow(b)}</mfrac>`
    return `<mroot>${mrow(b)}${mrow(a)}</mroot>` // mroot: gốc trước, bậc sau
  }
}

/** Đọc thành chữ cho trình đọc màn hình. */
function docThanhChu(src: string): string {
  return src
    .replace(/sqrt\(/g, 'căn bậc hai của (')
    .replace(/root\(\s*([^,)]*),/g, 'căn bậc $1 của (')
    .replace(/frac\(/g, 'phân số (')
    .replace(/\^2\b/g, ' bình phương')
    .replace(/\^3\b/g, ' lập phương')
    .replace(/\^\(?-?/g, ' mũ ')
    .replace(/_/g, ' chỉ số ')
    .replace(/\*/g, ' nhân ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Chuyển một công thức (cú pháp ở đầu file) thành HTML chứa MathML.
 * `khoi` = true: công thức đứng riêng một dòng, chữ to, căn giữa (bọc span display:block để dùng được cả trong mục danh sách).
 */
export function veCongThuc(src: string, khoi = false): string {
  const inner = new Parser(src.trim()).parse()
  const nhan = esc(docThanhChu(src))
  const math = `<math${khoi ? ' display="block"' : ''} aria-label="${nhan}">${inner}</math>`
  return khoi ? `<span class="ct ct-khoi">${math}</span>` : `<span class="ct">${math}</span>`
}

/**
 * Thay mọi $$...$$ (khối) và $...$ (trong dòng) trong markdown bằng HTML công thức, trước khi đưa cho marked.
 * Bỏ qua khối code ``` và code trong dòng `...`. Muốn viết ký tự $ thật thì gõ \$.
 */
export function chenCongThuc(markdown: string): string {
  const out: string[] = []
  let trongCode = false
  let dem: string[] = []

  const xuLy = (doan: string): string =>
    doan
      .split(/(`[^`\n]*`)/)
      .map((p, i) => (i % 2 === 1 ? p : xuLyNgoaiCode(p)))
      .join('')

  const xuLyNgoaiCode = (text: string): string =>
    text
      .replace(/\$\$([\s\S]+?)\$\$/g, (_m, c: string) => veCongThuc(c.replace(/\n/g, ' '), true))
      // Ký tự đứng trước $ được bắt lại rồi trả về chỗ cũ, vì Safari trước 16.4 không đọc được (?<!...).
      .replace(/(^|[^\\$])\$(?![\s$])([^$\n]*?[^$\s\\])\$(?!\$)/g, (_m, truoc: string, c: string) => truoc + veCongThuc(c))
      .replace(/\\\$/g, '$')

  const xa = () => {
    if (dem.length) out.push(xuLy(dem.join('\n')))
    dem = []
  }

  for (const line of markdown.replace(/\r\n/g, '\n').split('\n')) {
    if (/^\s*```/.test(line)) {
      if (!trongCode) xa()
      out.push(line)
      trongCode = !trongCode
    } else if (trongCode) out.push(line)
    else dem.push(line)
  }
  xa()
  return out.join('\n')
}
