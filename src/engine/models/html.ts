// Bộ đọc HTML và CSS cỡ nhỏ cho các bài làm trang web. Thuần TS, không DOM.
// Đủ dùng cho chương trình Tin học 12: thẻ đơn, thẻ đôi, thuộc tính, bộ chọn, trọng số, kế thừa.
// ĐƠN GIẢN HÓA: thẻ quên đóng thì tự đóng ở cuối; chỉ hiểu các thuộc tính CSS có trong bảng `apDung`.
export interface NutHtml {
  the: string
  tt: Record<string, string>
  con: (NutHtml | string)[]
  cha: NutHtml | null
  /** Dòng mã (từ 1) chứa thẻ bắt đầu. */
  dong: number
}
const THE_DON = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'source'])
const nut = (the: string, cha: NutHtml | null, dong: number): NutHtml => ({ the, tt: {}, con: [], cha, dong })
const KI_TU: Record<string, string> = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&nbsp;': '\u00a0', '&copy;': '©' }

export function docHtml(ma: string): NutHtml {
  const goc = nut('#goc', null, 0)
  let nay = goc
  let dong = 1
  const manh = /<!--[\s\S]*?-->|<!doctype[^>]*>|<\/?[a-z][a-z0-9]*(?:\s+[a-z-]+(?:\s*=\s*(?:"[^"]*"|[^\s>"]+))?)*\s*\/?>|[^<]+|</gi
  for (const [m] of ma.matchAll(manh)) {
    if (/^<!/.test(m)) {
      // Chú thích và khai báo loại tệp không hiện trên trang.
    } else if (/^<\//.test(m)) {
      const ten = m.slice(2, -1).trim().toLowerCase()
      let k: NutHtml | null = nay
      while (k && k.the !== ten) k = k.cha
      if (k?.cha) nay = k.cha
    } else if (/^<[a-z]/i.test(m)) {
      const ten = /^<([a-z0-9]+)/i.exec(m)![1].toLowerCase()
      // Mục mới, hàng mới, ô mới tự đóng thẻ cùng loại còn mở.
      if ((ten === 'li' || ten === 'td' || ten === 'th' || ten === 'tr' || ten === 'p') && nay.the === ten) nay = nay.cha!
      const moi = nut(ten, nay, dong)
      for (const [, a, b, c] of m.slice(1 + ten.length).matchAll(/([a-z-]+)(?:\s*=\s*(?:"([^"]*)"|([^\s>"]+)))?/gi)) moi.tt[a.toLowerCase()] = b ?? c ?? ''
      nay.con.push(moi)
      if (!THE_DON.has(ten)) nay = moi
    } else {
      nay.con.push(m.replace(/&[a-z]+;/g, (x) => KI_TU[x] ?? x))
    }
    dong += m.split('\n').length - 1
  }
  return goc
}
export const conNut = (n: NutHtml): NutHtml[] => n.con.filter((x): x is NutHtml => typeof x !== 'string')
export const moiNut = (n: NutHtml): NutHtml[] => [n, ...conNut(n).flatMap(moiNut)]
export const tim = (n: NutHtml, the: string): NutHtml | null => moiNut(n).find((x) => x.the === the) ?? null
export const chuCua = (n: NutHtml): string => n.con.map((x) => (typeof x === 'string' ? x : chuCua(x))).join('').replace(/\s+/g, ' ').trim()
/** Nội dung các thẻ style gộp lại. */
export const cssTrong = (n: NutHtml): string => moiNut(n).filter((x) => x.the === 'style').map((x) => x.con.join('')).join('\n')

export interface KhaiBao { ten: string; gt: string; manh: boolean }
export interface QuyTac { chon: string; khai: KhaiBao[]; dong: number; thu: number }
export const docKhai = (s: string): KhaiBao[] =>
  s.split(';').map((x) => x.trim()).filter(Boolean).flatMap((x) => {
    const i = x.indexOf(':')
    if (i < 0) return []
    const gt = x.slice(i + 1).trim()
    return [{ ten: x.slice(0, i).trim().toLowerCase(), gt: gt.replace(/\s*!important$/i, ''), manh: /!important$/i.test(gt) }]
  })
/** Đọc các mẫu định dạng; bộ chọn viết cách nhau bằng dấu phẩy được tách riêng. */
export function docCss(ma: string): QuyTac[] {
  const sach = ma.replace(/\/\*[\s\S]*?\*\//g, (x) => x.replace(/[^\n]/g, ' '))
  const kq: QuyTac[] = []
  for (const m of sach.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const dau = sach.slice(0, m.index + (/^\s*/.exec(m[1])![0].length))
    const khai = docKhai(m[2])
    for (const chon of m[1].split(',')) kq.push({ chon: chon.trim().replace(/\s+/g, ' '), khai, dong: dau.split('\n').length, thu: kq.length })
  }
  return kq
}
const DON = /#[\w-]+|\.[\w-]+|\[[^\]]+\]|::?[a-z-]+|\*|[a-z][a-z0-9]*/gi
/** Trọng số theo SGK: id 100, lớp / thuộc tính / lớp giả 10, phần tử và phần tử giả 1, * là 0. */
export const trongSo = (chon: string): number => (chon.match(DON) ?? []).reduce((a, x) => a + (x[0] === '#' ? 100 : x === '*' ? 0 : /^(\.|\[|:(?!:))/.test(x) ? 10 : 1), 0)
function khopDon(n: NutHtml, chon: string, re: NutHtml | null): boolean {
  if (n.the[0] === '#') return false
  return (chon.match(DON) ?? []).every((x) => {
    if (x === '*') return true
    if (x[0] === '#') return n.tt.id === x.slice(1)
    if (x[0] === '.') return (n.tt.class ?? '').split(/\s+/).includes(x.slice(1))
    if (x[0] === '[') {
      const [a, b] = x.slice(1, -1).split('=')
      return a in n.tt && (b === undefined || n.tt[a] === b.replace(/"/g, ''))
    }
    if (x === ':hover') {
      for (let k = re; k; k = k.cha) if (k === n) return true
      return false
    }
    if (x === ':first-child') return !!n.cha && conNut(n.cha)[0] === n
    if (x[0] === ':') return false
    return n.the === x.toLowerCase()
  })
}
/** Bộ chọn có trúng phần tử không. Hiểu các tổ hợp: E F, E > F, E + F, E ~ F. `re` là phần tử đang được chỉ chuột. */
export function khop(n: NutHtml, chon: string, re: NutHtml | null = null): boolean {
  const manh = chon.replace(/\s*([>+~])\s*/g, ' $1 ').trim().split(/\s+/)
  const di = (k: NutHtml, i: number): boolean => {
    if (!khopDon(k, manh[i], re)) return false
    if (i === 0) return true
    const dau = manh[i - 1]
    if (dau === '>') return !!k.cha && di(k.cha, i - 2)
    if (dau === '+' || dau === '~') {
      const anhEm = k.cha ? conNut(k.cha) : []
      const v = anhEm.indexOf(k)
      return (dau === '+' ? anhEm.slice(Math.max(0, v - 1), v) : anhEm.slice(0, v)).some((x) => di(x, i - 2))
    }
    for (let c = k.cha; c; c = c.cha) if (di(c, i - 1)) return true
    return false
  }
  return di(n, manh.length - 1)
}
export interface UngVien { chon: string; gt: string; manh: boolean; so: number; thu: number; dong: number }
/** Mọi khai báo của một thuộc tính trúng phần tử, xếp từ yếu tới mạnh. style viết trong thẻ được tính 1000. */
export function ungVien(n: NutHtml, css: readonly QuyTac[], ten: string, re: NutHtml | null = null): UngVien[] {
  const kq: UngVien[] = []
  for (const q of css) if (khop(n, q.chon, re)) for (const k of q.khai) if (k.ten === ten) kq.push({ chon: q.chon, gt: k.gt, manh: k.manh, so: trongSo(q.chon), thu: q.thu, dong: q.dong })
  for (const k of docKhai(n.tt.style ?? '')) if (k.ten === ten) kq.push({ chon: 'style', gt: k.gt, manh: k.manh, so: 1000, thu: Infinity, dong: n.dong })
  return kq.sort((a, b) => Number(a.manh) - Number(b.manh) || a.so - b.so || a.thu - b.thu)
}

export interface Kieu {
  mau?: string
  nen?: string
  /** Cỡ chữ, px với cỡ chuẩn 16. */
  co: number
  dam: boolean
  nghieng: boolean
  gach: boolean
  phong?: string
  can: 'left' | 'center' | 'right' | 'justify'
  thut: number
  cach: number
  hien: 'block' | 'inline' | 'none' | 'other'
  vien?: { day: number; kieu: string; mau?: string }
  /** trên, phải, dưới, trái. */
  dem: [number, number, number, number]
  le: [number, number, number, number]
  leGiua: boolean
  rong?: string
  cao?: string
  dau: string
  mauLienKet?: boolean
}
const KHOI = new Set(['#goc', 'html', 'body', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'ul', 'ol', 'li', 'table', 'form', 'hr', 'fieldset', 'legend', 'header', 'nav', 'main', 'footer', 'section', 'dl', 'dt', 'dd', 'caption', 'tr'])
const AN = new Set(['head', 'title', 'style', 'script', 'meta', 'link'])
const CO_H: Record<string, number> = { h1: 2, h2: 1.5, h3: 1.17, h4: 1, h5: 0.83, h6: 0.67 }
const CO_CHU: Record<string, number> = { small: 13, medium: 16, large: 18, 'x-large': 24, 'xx-large': 32 }
/** Đổi số đo CSS ra px. */
export function px(gt: string, co: number, rong = 0): number {
  const m = /^(-?[\d.]+)\s*(px|em|%|mm|cm|pt)?$/i.exec(gt.trim())
  if (!m) return CO_CHU[gt] ?? 0
  const so = Number(m[1])
  return so * ({ px: 1, em: co, '%': rong / 100, mm: 96 / 25.4, cm: 96 / 2.54, pt: 96 / 72 }[(m[2] ?? 'px').toLowerCase()] ?? 1)
}
const bonPhia = (gt: string, co: number): [number, number, number, number] => {
  const s = gt.split(/\s+/).map((x) => px(x, co))
  return [s[0], s[1] ?? s[0], s[2] ?? s[0], s[3] ?? s[1] ?? s[0]]
}
const KE_THUA = ['mau', 'co', 'dam', 'nghieng', 'gach', 'phong', 'can', 'thut', 'cach', 'dau', 'mauLienKet'] as const
export const KIEU_GOC: Kieu = { co: 16, dam: false, nghieng: false, gach: false, can: 'left', thut: 0, cach: 1.3, hien: 'block', dem: [0, 0, 0, 0], le: [0, 0, 0, 0], leGiua: false, dau: 'disc' }
function apDung(k: Kieu, cha: Kieu, ten: string, gt: string): void {
  if (ten === 'color') [k.mau, k.mauLienKet] = [gt, false]
  else if (ten === 'background-color' || ten === 'background') k.nen = gt
  else if (ten === 'font-size') k.co = px(gt, cha.co, cha.co)
  else if (ten === 'font-weight') k.dam = gt === 'bold' || Number(gt) >= 600
  else if (ten === 'font-style') k.nghieng = gt === 'italic' || gt === 'oblique'
  else if (ten === 'font-family') k.phong = gt.replace(/"/g, "'")
  else if (ten === 'text-decoration') k.gach = gt === 'underline'
  else if (ten === 'text-align') k.can = gt as Kieu['can']
  else if (ten === 'text-indent') k.thut = px(gt, k.co)
  else if (ten === 'line-height') k.cach = /^[\d.]+$/.test(gt) ? Number(gt) : px(gt, k.co, k.co) / k.co
  else if (ten === 'display') k.hien = gt as Kieu['hien']
  else if (ten === 'border') {
    const p = gt.split(/\s+/)
    k.vien = gt === 'none' ? undefined : { day: px(p[0], k.co), kieu: p[1] ?? 'solid', mau: p.slice(2).join(' ') || undefined }
  } else if (ten === 'padding') k.dem = bonPhia(gt, k.co)
  else if (ten === 'margin') [k.le, k.leGiua] = [bonPhia(gt.replace(/auto/g, '0'), k.co), /auto/.test(gt)]
  else if (ten === 'width') k.rong = gt
  else if (ten === 'height') k.cao = gt
  else if (ten === 'list-style-type') k.dau = gt
}
function macDinh(n: NutHtml, k: Kieu): void {
  const t = n.the
  k.hien = AN.has(t) ? 'none' : KHOI.has(t) ? 'block' : t === 'td' || t === 'th' ? 'other' : 'inline'
  if (CO_H[t]) {
    k.co = CO_H[t] * 16
    k.dam = true
    k.le = [k.co * 0.35, 0, k.co * 0.35, 0]
  } else if (t === 'p') k.le = [k.co * 0.6, 0, k.co * 0.6, 0]
  else if (t === 'b' || t === 'strong' || t === 'th') k.dam = true
  else if (t === 'i' || t === 'em') k.nghieng = true
  else if (t === 'u') k.gach = true
  else if (t === 'mark') k.nen = 'yellow'
  else if (t === 'small' || t === 'sub' || t === 'sup') k.co *= 0.8
  else if (t === 'a' && 'href' in n.tt) [k.gach, k.mauLienKet, k.mau] = [true, true, undefined]
  else if (t === 'body') k.le = [8, 8, 8, 8]
  else if (t === 'ul' || t === 'ol') {
    k.dem = [0, 0, 0, 30]
    k.le = [k.co * 0.4, 0, k.co * 0.4, 0]
    k.dau = t === 'ul' ? 'disc' : (n.tt.type ?? '1')
  } else if (t === 'dd') k.le = [0, 0, 0, 30]
  else if (t === 'fieldset') [k.vien, k.dem, k.le] = [{ day: 2, kieu: 'solid' }, [6, 10, 10, 10], [6, 0, 6, 0]]
  else if (t === 'hr') k.le = [8, 0, 8, 0]
  if (t === 'th') k.can = 'center'
  if (t === 'td') k.can = 'left'
  if (t === 'caption') k.can = 'center'
}
/** Kiểu cuối cùng của mọi phần tử sau khi áp dụng mặc định, kế thừa rồi các mẫu theo thứ tự ưu tiên. */
export function tinhKieu(goc: NutHtml, css: readonly QuyTac[], re: NutHtml | null = null): Map<NutHtml, Kieu> {
  const kq = new Map<NutHtml, Kieu>()
  const di = (n: NutHtml, cha: Kieu): void => {
    const k: Kieu = { ...KIEU_GOC }
    for (const t of KE_THUA) (k as unknown as Record<string, unknown>)[t] = cha[t]
    macDinh(n, k)
    const trung = css.filter((q) => khop(n, q.chon, re)).flatMap((q) => q.khai.map((kh) => ({ kh, so: trongSo(q.chon), thu: q.thu })))
    trung.push(...docKhai(n.tt.style ?? '').map((kh) => ({ kh, so: 1000, thu: Infinity })))
    trung.sort((a, b) => Number(a.kh.manh) - Number(b.kh.manh) || a.so - b.so || (a.thu === b.thu ? 0 : a.thu - b.thu))
    // Cỡ chữ tính trước vì các số đo em dựa vào nó.
    for (const { kh } of trung) if (kh.ten === 'font-size') apDung(k, cha, kh.ten, kh.gt)
    for (const { kh } of trung) if (kh.ten !== 'font-size') apDung(k, cha, kh.ten, kh.gt)
    kq.set(n, k)
    conNut(n).forEach((c) => di(c, k))
  }
  di(goc, KIEU_GOC)
  return kq
}
/** Số thứ tự của mục thứ i (từ 0) trong danh sách ol. */
export function soMuc(kieu: string, so: number): string {
  if (kieu === 'A' || kieu === 'a') {
    let s = ''
    for (let v = so; v > 0; v = Math.floor((v - 1) / 26)) s = String.fromCharCode(97 + ((v - 1) % 26)) + s
    return (kieu === 'A' ? s.toUpperCase() : s) || '0'
  }
  if (kieu === 'I' || kieu === 'i') {
    let [s, v] = ['', so]
    for (const [k, g] of [['m', 1000], ['cm', 900], ['d', 500], ['cd', 400], ['c', 100], ['xc', 90], ['l', 50], ['xl', 40], ['x', 10], ['ix', 9], ['v', 5], ['iv', 4], ['i', 1]] as const) while (v >= g) [s, v] = [s + k, v - g]
    return (kieu === 'I' ? s.toUpperCase() : s) || '0'
  }
  return String(so)
}
/** Xếp ô của bảng vào lưới, tính cả rowspan và colspan. */
export function luoiBang(bang: NutHtml): { o: { n: NutHtml; h: number; c: number; hs: number; cs: number }[]; hang: number; cot: number } {
  const chiem = new Set<string>()
  const o: { n: NutHtml; h: number; c: number; hs: number; cs: number }[] = []
  const hang = moiNut(bang).filter((x) => x.the === 'tr')
  let cot = 0
  hang.forEach((tr, h) => {
    let c = 0
    for (const n of conNut(tr).filter((x) => x.the === 'td' || x.the === 'th')) {
      while (chiem.has(`${h},${c}`)) c++
      const [hs, cs] = [Math.max(1, Number(n.tt.rowspan) || 1), Math.max(1, Number(n.tt.colspan) || 1)]
      for (let a = 0; a < hs; a++) for (let b = 0; b < cs; b++) chiem.add(`${h + a},${c + b}`)
      o.push({ n, h, c, hs, cs })
      c += cs
      cot = Math.max(cot, c)
    }
  })
  return { o, hang: hang.length, cot }
}
