import type { AtRule, Declaration, Plugin, Rule } from 'postcss'

// Thêm giá trị dự phòng cho ba thứ CSS mới mà app dùng nhiều, lúc build. Viết CSS cứ viết như thường, trình duyệt mới không bị ảnh hưởng.
//  - color-mix(): cần Chrome 111, Safari 16.2. Giá trị có var() mà trình duyệt không hiểu thì bị bỏ trống chứ không lùi về dòng trước,
//    nên phải đặt màu thay thế trong @supports not (...) ngay sau luật gốc.
//  - @container: cần Chrome 105, Safari 16. Chép thành @media cùng mốc, chỉ trình duyệt chưa có @container mới đọc.
//  - svh: cần Chrome 108, Safari 15.4. Chèn thêm một dòng vh phía trước.

const KHONG_PHA = 'not (color: color-mix(in srgb, red, red))'
const KHONG_KHUNG = 'not (container-type: inline-size)'

/** Cắt ở dấu phẩy ngoài cùng, không cắt trong ngoặc. */
function catPhay(s: string): string[] {
  const ra = ['']
  let sau = 0
  for (const c of s) {
    if (c === '(') sau++
    if (c === ')') sau--
    if (c === ',' && sau === 0) ra.push('')
    else ra[ra.length - 1] += c
  }
  return ra.map((p) => p.trim())
}

/** Thay mỗi color-mix(in srgb, A p%, B) bằng màu chiếm phần nhiều hơn. Pha loãng với nền trong suốt mà là nền thì bỏ nền, là viền hay nét thì giữ màu. */
export function boPha(prop: string, value: string): string {
  let ra = value
  for (;;) {
    const dau = ra.indexOf('color-mix(')
    if (dau < 0) return ra
    let cuoi = dau + 'color-mix('.length
    for (let sau = 1; sau > 0 && cuoi < ra.length; cuoi++) sau += ra[cuoi] === '(' ? 1 : ra[cuoi] === ')' ? -1 : 0
    const [, a, b] = catPhay(ra.slice(dau + 'color-mix('.length, cuoi - 1))
    const [, mau, phan] = /^(.*?)\s+([\d.]+)%$/.exec(a) ?? ['', a, '50']
    const giuMau = +phan >= 50 || (b === 'transparent' && !/^(background|--)/.test(prop))
    ra = ra.slice(0, dau) + (giuMau ? mau : b) + ra.slice(cuoi)
  }
}

export const cssMayCu: Plugin = {
  postcssPlugin: 'css-may-cu',
  OnceExit(goc, { AtRule: Khoi, Declaration: Dong }) {
    // Làm trước phần màu, để luật chép ra cũng có màu dự phòng.
    const khung: AtRule[] = []
    goc.walkAtRules('container', (k) => void khung.push(k))
    for (const k of khung) {
      const boc = new Khoi({ name: 'supports', params: KHONG_KHUNG, nodes: [] })
      boc.append(k.clone({ name: 'media' }))
      k.after(boc)
    }
    const luat = new Set<Rule>()
    goc.walkDecls((d: Declaration) => {
      if (/\dsvh\b/.test(d.value) && d.parent?.type === 'rule') {
        const truoc = d.prev()
        if (!(truoc?.type === 'decl' && truoc.prop === d.prop)) d.cloneBefore({ value: d.value.replace(/(\d)svh\b/g, '$1vh') })
      }
      if (d.value.includes('color-mix(') && d.parent?.type === 'rule') luat.add(d.parent as Rule)
    })
    for (const r of luat) {
      const duPhong = r.clone({ nodes: [] })
      r.each((d) => {
        if (d.type === 'decl' && d.value.includes('color-mix(')) duPhong.append(new Dong({ prop: d.prop, value: boPha(d.prop, d.value), important: d.important }))
      })
      const boc = new Khoi({ name: 'supports', params: KHONG_PHA, nodes: [] })
      boc.append(duPhong)
      r.after(boc)
    }
  },
}
