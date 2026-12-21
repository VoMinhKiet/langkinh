import { describe, expect, it } from 'vitest'
import { marked } from 'marked'
import { chenCongThuc, veCongThuc } from './formula.ts'

describe('veCongThuc (xuất MathML)', () => {
  it('căn bậc hai là <msqrt> bao trọn biểu thức bên trong', () => {
    const h = veCongThuc('sqrt(2h/g)')
    expect(h).toMatch(/<msqrt><mrow>.*<mi>h<\/mi>.*<mi>g<\/mi>.*<\/mrow><\/msqrt>/)
  })
  it('căn lồng nhau và căn bậc n (gốc trước, bậc sau)', () => {
    expect(veCongThuc('sqrt(1 + sqrt(x))').match(/<msqrt>/g)).toHaveLength(2)
    expect(veCongThuc('root(3, x)')).toContain('<mroot><mrow><mi>x</mi></mrow><mrow><mn>3</mn></mrow></mroot>')
  })
  it('phân số: tử và mẫu tách bằng dấu phẩy ở mức ngoài cùng', () => {
    const h = veCongThuc('frac(a + b, 2c)')
    expect(h).toMatch(/<mfrac><mrow><mi>a<\/mi><mo>\+<\/mo><mi>b<\/mi><\/mrow><mrow><mn>2<\/mn><mi>c<\/mi><\/mrow><\/mfrac>/)
  })
  it('chỉ số dưới, lũy thừa, cả hai, nhóm trong ngoặc, số mũ âm', () => {
    expect(veCongThuc('h_0')).toContain('<msub><mrow><mi>h</mi></mrow><mrow><mn>0</mn></mrow></msub>')
    expect(veCongThuc('t^2')).toContain('<msup><mrow><mi>t</mi></mrow><mrow><mn>2</mn></mrow></msup>')
    expect(veCongThuc('x_1^2')).toContain('<msubsup>')
    expect(veCongThuc('x^(n+1)')).toMatch(/<msup>.*<mi>n<\/mi><mo>\+<\/mo><mn>1<\/mn>.*<\/msup>/)
    expect(veCongThuc('10^-3')).toContain('<mo>−</mo><mn>3</mn>')
  })
  it("dấu phẩy trên v' và v'^2 nằm cùng vị trí chỉ số trên (như TeX)", () => {
    expect(veCongThuc("v'")).toMatch(/<msup><mrow><mi>v<\/mi><\/mrow><mrow><mo [^>]*>′<\/mo><\/mrow><\/msup>/)
    expect(veCongThuc("v'^2")).toMatch(/<msup><mrow><mi>v<\/mi><\/mrow><mrow><mo [^>]*>′<\/mo><mn>2<\/mn><\/mrow><\/msup>/)
  })
  it('chữ cái là <mi>, tên hàm một <mi> nhiều chữ, chữ trong ngoặc kép là <mtext>', () => {
    expect(veCongThuc('gt')).toContain('<mi>g</mi><mi>t</mi>')
    expect(veCongThuc('sin x')).toContain('<mi>sin</mi><mi>x</mi>')
    expect(veCongThuc('v = 3 "m/s"')).toContain('<mtext class="ct-chu">m/s</mtext>')
  })
  it('toán tử: - thành −, * thành ·, <= thành ≤, < và > là toán tử có thoát', () => {
    const h = veCongThuc('-g*t <= 0 < 1')
    expect(h).toContain('<mo form="prefix">−</mo>') // dấu trừ đầu biểu thức là một ngôi
    expect(veCongThuc('a - b')).toContain('<mo>−</mo>')
    expect(h).toContain('<mo>·</mo>')
    expect(h).toContain('<mo>≤</mo>')
    expect(h).toContain('<mo>&lt;</mo>')
  })
  it('|v| sát biểu thức, gạch ngang y–t là chữ chứ không phải dấu trừ', () => {
    expect(veCongThuc('|v|')).toContain('lspace="0"')
    expect(veCongThuc('y–t')).toContain('<mtext>–</mtext>')
  })
  it('số thập phân dùng dấu phẩy hoặc chấm vẫn là một số', () => {
    expect(veCongThuc('9,8')).toContain('<mn>9,8</mn>')
    expect(veCongThuc('2.5')).toContain('<mn>2.5</mn>')
  })
  it('chữ Hy Lạp và chữ Việt đứng riêng một biến', () => {
    expect(veCongThuc('Δt')).toContain('<mi>Δ</mi><mi>t</mi>')
  })
  it('thiếu ngoặc đóng không gây lỗi hay lặp vô hạn', () => {
    for (const s of ['sqrt(2h', 'frac(a', '((x', ')', '"chưa đóng', 'x^', 'root(', "'"]) expect(() => veCongThuc(s)).not.toThrow()
  })
  it('thoát ký tự HTML, không chèn được thẻ', () => {
    const h = veCongThuc('a<b & "<script>"')
    expect(h).not.toContain('<script>')
    expect(h).toContain('&lt;script&gt;')
  })
  it('khối thì có display="block" và nhãn đọc cho trình đọc màn hình', () => {
    const h = veCongThuc('t = sqrt(2h_0/g)', true)
    expect(h).toContain('class="ct ct-khoi"')
    expect(h).toContain('<math display="block"')
    expect(h).toContain('aria-label="t = căn bậc hai của (2h chỉ số 0/g)"')
  })
  it('mọi thẻ MathML đều mở và đóng cân bằng', () => {
    const h = veCongThuc("t = sqrt(frac(2 h_0, g)) + root(3, x^2)_a - v'^2 \"m/s\"")
    for (const t of ['math', 'mrow', 'msqrt', 'mfrac', 'msub', 'msup', 'msubsup', 'mroot', 'mi', 'mn', 'mo', 'mtext']) {
      const mo = (h.match(new RegExp('<' + t + '[ >]', 'g')) ?? []).length
      const dong = (h.match(new RegExp('</' + t + '>', 'g')) ?? []).length
      expect(mo, t).toBe(dong)
    }
  })
})

describe('chenCongThuc', () => {
  it('$...$ trong dòng và $$...$$ khối được thay, chữ còn lại giữ nguyên', () => {
    const r = chenCongThuc('Ta có $v = g t$ nên:\n\n$$t = sqrt(2h/g)$$\n\nXong.')
    expect(r).toContain('Ta có <span class="ct"')
    expect(r).toContain('<span class="ct ct-khoi"')
    expect(r).toContain('Xong.')
    expect(r).not.toContain('$')
  })
  it('không đụng vào code ``` và code `...`', () => {
    const r = chenCongThuc('`$x$`\n\n```\n$$y$$\n```\n\n$z$')
    expect(r).toContain('`$x$`')
    expect(r).toContain('$$y$$')
    expect(r).toContain('<span class="ct"')
  })
  it('\\$ là đô la thật; $ lẻ không ghép nhầm', () => {
    expect(chenCongThuc('giá \\$5')).toBe('giá $5')
    expect(chenCongThuc('có 5 $ và 6 $ nữa')).toBe('có 5 $ và 6 $ nữa')
  })
  it('công thức khối nhiều dòng', () => {
    expect(chenCongThuc('$$\nx = frac(1,\n2)\n$$')).toContain('<mfrac>')
  })
})

describe('qua marked thật', () => {
  const html = (md: string) => marked.parse(chenCongThuc(md), { async: false })
  it('dấu _ * \\ | trong công thức không bị marked ăn thành in nghiêng/thoát ký tự/cột bảng', () => {
    expect(html('$a_b_c$')).not.toContain('<em>')
    expect(html('$a\\b$')).toContain('&#92;')
    expect(html('$"x*y*z"$')).not.toContain('<em>')
    expect(html('| a | b |\n|--|--|\n| $x_1$ | $|v|$ |')).toContain('<td><span class="ct"')
  })
  it('< & > trong công thức được thoát, không tạo thẻ', () => {
    const h = html('$a<b & c>d$')
    expect(h).toContain('&lt;')
    expect(h).toContain('&amp;')
    expect(h).not.toContain('<b')
  })
  it('lồng sqrt/frac nhiều tầng, số mũ nhiều chữ số, chữ Việt có dấu', () => {
    const h = html('$sqrt(frac(sqrt(a), frac(1, sqrt(b))))$ $x^12$ $10^-12$ $đường đi s$')
    expect(h.match(/<msqrt>/g)).toHaveLength(3)
    expect(h).toContain('<mn>12</mn>')
    expect(h).toContain('<mo>−</mo><mn>12</mn>')
    expect(h).toContain('<mi>đ</mi>')
  })
  it('$$ trong mục danh sách vẫn nằm trong <li>', () => {
    expect(html('1. Công thức: $$x^2$$')).toMatch(/<li>Công thức: <span class="ct ct-khoi"/)
  })
  it('dấu phẩy thập phân và dấu phẩy ngăn đối số', () => {
    expect(veCongThuc('frac(2 * 10, 9,8)')).toContain('<mn>9,8</mn>')
    expect(veCongThuc('frac(1, 2)')).toMatch(/<mfrac><mrow><mn>1<\/mn><\/mrow><mrow><mn>2<\/mn><\/mrow><\/mfrac>/)
  })
})
