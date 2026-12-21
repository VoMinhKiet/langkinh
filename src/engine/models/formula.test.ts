import { describe, expect, it } from 'vitest'
import { marked } from 'marked'
import { chenCongThuc, veCongThuc } from './formula.ts'

describe('veCongThuc', () => {
  it('căn bậc hai có dấu căn và vạch ngang phủ toàn bộ biểu thức bên trong', () => {
    const h = veCongThuc('sqrt(2h/g)')
    expect(h).toContain('class="ct-can"')
    expect(h).toContain('ct-can-dau')
    expect(h).toMatch(/<span class="ct-can-noi">.*<i>h<\/i>.*<i>g<\/i>.*<\/span>/)
  })
  it('căn lồng nhau và căn bậc n', () => {
    expect(veCongThuc('sqrt(1 + sqrt(x))').match(/ct-can-noi/g)).toHaveLength(2)
    expect(veCongThuc('root(3, x)')).toContain('<sup class="ct-bac">')
  })
  it('phân số: tử và mẫu tách bằng dấu phẩy ở mức ngoài cùng', () => {
    const h = veCongThuc('frac(a + b, 2c)')
    expect(h).toContain('<span class="ct-tu">')
    expect(h).toContain('<span class="ct-mau">')
    expect(h.indexOf('ct-tu')).toBeLessThan(h.indexOf('ct-mau'))
  })
  it('chỉ số dưới, lũy thừa, cả hai, nhóm trong ngoặc, số mũ âm', () => {
    expect(veCongThuc('h_0')).toContain('<sub>0</sub>')
    expect(veCongThuc('t^2')).toContain('<sup>2</sup>')
    expect(veCongThuc('x_1^2')).toMatch(/<sub>.*<\/sub><sup>.*<\/sup>/)
    expect(veCongThuc('x^(n+1)')).toMatch(/<sup><i>n<\/i>.*<span class="ct-op">\+<\/span>.*1.*<\/sup>/)
    expect(veCongThuc('10^-3')).toContain('<sup>−3</sup>')
  })
  it('chữ cái là biến nghiêng, tên hàm in thẳng, chữ trong ngoặc kép giữ nguyên', () => {
    expect(veCongThuc('gt')).toBe('<span class="ct" role="math" aria-label="gt"><i>g</i><i>t</i></span>')
    expect(veCongThuc('sin x')).toContain('<span class="ct-ham">sin</span>')
    expect(veCongThuc('v = 3 "m/s"')).toContain('<span class="ct-chu">m/s</span>')
  })
  it('toán tử: - thành −, * thành ·, <= thành ≤; dấu trừ đầu biểu thức là một ngôi', () => {
    const h = veCongThuc('-g*t <= 0')
    expect(h).toContain('<span class="ct-mot-ngoi">−</span>')
    expect(h).toContain('<span class="ct-op">·</span>')
    expect(h).toContain('<span class="ct-op">≤</span>')
    expect(veCongThuc('a - b')).toContain('<span class="ct-op">−</span>')
  })
  it('số thập phân dùng dấu phẩy hoặc chấm vẫn là một số', () => {
    expect(veCongThuc('9,8')).toContain('<span class="ct-so">9,8</span>')
    expect(veCongThuc('2.5')).toContain('<span class="ct-so">2.5</span>')
  })
  it('chữ Hy Lạp và chữ Việt đứng riêng một biến', () => {
    expect(veCongThuc('Δt')).toContain('<i>Δ</i><i>t</i>')
  })
  it('thiếu ngoặc đóng không gây lỗi hay lặp vô hạn', () => {
    expect(() => veCongThuc('sqrt(2h')).not.toThrow()
    expect(() => veCongThuc('frac(a')).not.toThrow()
    expect(() => veCongThuc('((x')).not.toThrow()
    expect(() => veCongThuc(')')).not.toThrow()
    expect(() => veCongThuc('"chưa đóng')).not.toThrow()
    expect(() => veCongThuc('x^')).not.toThrow()
  })
  it('thoát ký tự HTML, không chèn được thẻ', () => {
    const h = veCongThuc('a<b & "<script>"')
    expect(h).not.toContain('<script>')
    expect(h).toContain('&lt;script&gt;')
  })
  it('khối thì có lớp ct-khoi và nhãn đọc cho trình đọc màn hình', () => {
    const h = veCongThuc('t = sqrt(2h_0/g)', true)
    expect(h).toContain('class="ct ct-khoi"')
    expect(h).toContain('aria-label="t = căn bậc hai của (2h chỉ số 0/g)"')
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
    expect(chenCongThuc('$$\nx = frac(1,\n2)\n$$')).toContain('ct-ps')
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
    expect(h.match(/ct-can-noi/g)).toHaveLength(3)
    expect(h).toContain('<sup>12</sup>')
    expect(h).toContain('<sup>−12</sup>')
    expect(h).toContain('<i>đ</i>')
  })
  it('$$ trong mục danh sách vẫn nằm trong <li>', () => {
    expect(html('1. Công thức: $$x^2$$')).toMatch(/<li>Công thức: <span class="ct ct-khoi"/)
  })
  it('dấu phẩy thập phân và dấu phẩy ngăn đối số', () => {
    expect(veCongThuc('frac(2 * 10, 9,8)')).toContain('<span class="ct-so">9,8</span>')
    expect(veCongThuc('frac(1, 2)')).toMatch(/ct-tu.*1.*ct-mau.*2/)
  })
})
