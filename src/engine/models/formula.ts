// Vẽ công thức toán/lý bằng HTML + CSS, không dùng thư viện. Thuần TS, không React/DOM.
//
// Cú pháp trong content.md (đặt công thức giữa $...$ trong dòng, hoặc $$...$$ để đứng riêng một dòng):
//   căn bậc hai   sqrt(2h/g)        căn bậc n     root(3, x)
//   phân số       frac(a + b, 2c)   (dùng dấu phẩy ngăn tử và mẫu; viết "frac(1, 2)" có dấu cách, vì "1,2" dính liền được hiểu là số thập phân)
//   chỉ số        h_0   x_(max)     lũy thừa  t^2   x^(n+1)   10^-3
//   chữ thường    "m/s"  (trong ngoặc kép: giữ nguyên, không nghiêng)
//   toán tử       + - * = <= >= != ~= ->   (tự đổi thành + − · = ≤ ≥ ≠ ≈ →)
// Chữ cái đơn là biến (in nghiêng); sin, cos, tan, cot, log, ln, lg, exp, max, min in thẳng. Chữ Hy Lạp gõ thẳng (Δ, π, ω).

const HAM = new Set(['sin', 'cos', 'tan', 'cot', 'log', 'ln', 'lg', 'exp', 'max', 'min', 'lim'])

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
// Ngoài 4 ký tự HTML, các ký tự markdown (\ _ * | ` [ ] ~ #) cũng đổi thành thực thể số để marked không hiểu nhầm (in nghiêng, thoát ký tự, tách cột bảng...).
const esc = (s: string) => s.replace(/[&<>"\\_*|`[\]~#]/g, (c) => ESC[c] ?? `&#${c.charCodeAt(0)};`)

const CHU = /\p{L}/u
const SO = /[0-9]/

/** Dấu căn: SVG kéo giãn theo chiều cao biểu thức bên trong (chân nét ngoài cùng nối liền với vạch ngang ở đỉnh). */
const DAU_CAN =
  '<svg class="ct-can-dau" viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 12 L2.6 10 L5.2 18.5 L10 0"/></svg>'

const TOAN_TU_HAI_KY_TU: Record<string, string> = { '<=': '≤', '>=': '≥', '!=': '≠', '~=': '≈', '->': '→' }

class Parser {
  private i = 0
  private readonly s: string
  constructor(s: string) {
    this.s = s
  }

  parse(): string {
    const html = this.seq(false)
    return html
  }

  /** Đọc một dãy phần tử tới khi gặp `)` hoặc (nếu `dungOPhay`) dấu `,` ở mức ngoài cùng. */
  private seq(dungOPhay: boolean): string {
    let out = ''
    let truocLaSo = false // phần tử trước là "toán hạng" (để phân biệt dấu trừ một ngôi và hai ngôi)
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
        out += `<span class="ct-op">${TOAN_TU_HAI_KY_TU[hai]}</span>`
        truocLaSo = false
        continue
      }
      if (c === '+' || c === '-' || c === '=' || c === '*' || c === '×' || c === '·' || c === '<' || c === '>' || c === '≈' || c === '≤' || c === '≥' || c === '≠' || c === '→') {
        this.i++
        const kyHieu = c === '-' ? '−' : c === '*' ? '·' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c
        const motNgoi = (c === '-' || c === '+') && !truocLaSo
        out += `<span class="${motNgoi ? 'ct-mot-ngoi' : 'ct-op'}">${kyHieu}</span>`
        truocLaSo = false
        continue
      }
      if (c === ',') {
        this.i++
        out += '<span class="ct-phay">,</span> '
        truocLaSo = false
        continue
      }
      out += this.atomVaChiSo()
      truocLaSo = true
    }
    return out
  }

  /** Một phần tử cùng các chỉ số dưới/trên theo sau nó. */
  private atomVaChiSo(): string {
    const goc = this.atom()
    let duoi = ''
    let tren = ''
    let phay = ''
    while (this.s[this.i] === "'") {
      this.i++
      phay += '′'
    }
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
    return goc + (phay ? `<sup class="ct-phay-tren">${phay}</sup>` : '') + (duoi ? `<sub>${duoi}</sub>` : '') + (tren ? `<sup>${tren}</sup>` : '')
  }

  /** Đối số của chỉ số: nhóm trong ngoặc, hoặc (dấu âm tuỳ chọn) một dãy số / một chữ cái. */
  private doiSo(): string {
    if (this.s[this.i] === '(') {
      this.i++
      const html = this.seq(false)
      if (this.s[this.i] === ')') this.i++
      return html
    }
    let dau = ''
    if (this.s[this.i] === '-' || this.s[this.i] === '+') {
      dau = this.s[this.i] === '-' ? '−' : '+'
      this.i++
    }
    const batDau = this.i
    if (SO.test(this.s[this.i] ?? '')) {
      while (SO.test(this.s[this.i] ?? '') || ((this.s[this.i] === '.' || this.s[this.i] === ',') && SO.test(this.s[this.i + 1] ?? ''))) this.i++
      return dau + esc(this.s.slice(batDau, this.i))
    }
    if (CHU.test(this.s[this.i] ?? '')) {
      this.i++
      return `${dau}<i>${esc(this.s[batDau])}</i>`
    }
    return dau
  }

  private atom(): string {
    const c = this.s[this.i]

    if (c === '(') {
      this.i++
      const trong = this.seq(false)
      if (this.s[this.i] === ')') this.i++
      return `<span class="ct-ngoac">(</span>${trong}<span class="ct-ngoac">)</span>`
    }

    if (c === '"') {
      const het = this.s.indexOf('"', this.i + 1)
      const text = this.s.slice(this.i + 1, het < 0 ? undefined : het)
      this.i = het < 0 ? this.s.length : het + 1
      return `<span class="ct-chu">${esc(text)}</span>`
    }

    if (SO.test(c)) {
      const batDau = this.i
      while (SO.test(this.s[this.i] ?? '') || ((this.s[this.i] === '.' || this.s[this.i] === ',') && SO.test(this.s[this.i + 1] ?? ''))) this.i++
      return `<span class="ct-so">${esc(this.s.slice(batDau, this.i))}</span>`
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
        return `<span class="ct-ham">${tu}</span>`
      }
      // Mỗi chữ cái là một biến riêng (gt = g·t); chữ Unicode (Hy Lạp, tiếng Việt) cũng vậy.
      const ch = [...this.s.slice(this.i)][0]
      this.i += ch.length
      return `<i>${esc(ch)}</i>`
    }

    this.i++
    return `<span class="ct-ky-hieu">${esc(c)}</span>`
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
    if (ten === 'sqrt') return `<span class="ct-can">${DAU_CAN}<span class="ct-can-noi">${a}</span></span>`
    if (ten === 'frac') return `<span class="ct-ps"><span class="ct-tu">${a}</span><span class="ct-mau">${b}</span></span>`
    return `<span class="ct-can"><sup class="ct-bac">${a}</sup>${DAU_CAN}<span class="ct-can-noi">${b}</span></span>`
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

/** Chuyển một công thức (cú pháp ở đầu file) thành HTML. `khoi` = true: công thức đứng riêng một dòng, chữ to (thẻ span display:block để dùng được cả trong mục danh sách). */
export function veCongThuc(src: string, khoi = false): string {
  const html = new Parser(src.trim()).parse()
  const nhan = esc(docThanhChu(src))
  return khoi
    ? `<span class="ct ct-khoi" role="math" aria-label="${nhan}">${html}</span>`
    : `<span class="ct" role="math" aria-label="${nhan}">${html}</span>`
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
      .replace(/(?<![\\$])\$(?![\s$])([^$\n]+?)(?<![\s\\])\$(?!\$)/g, (_m, c: string) => veCongThuc(c))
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
