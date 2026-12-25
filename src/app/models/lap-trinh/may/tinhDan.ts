// Model: diễn lại cách máy tính một biểu thức, mỗi lần rút gọn một lớp: a + b * 2, 3 + 4 * 2, 3 + 8, 11. Thuần TS.
import type { BT } from './cay.ts'
import type { GT } from './coSo.ts'

interface Nut {
  n: BT
  con: Nut[]
  xong?: string
  viet: (ds: string[]) => string
  /** Lấy được giá trị để thay vào không. Tên mảng, tên hàm thì giữ nguyên chữ. */
  rut: boolean
  /** Phép nối logic và ?:, có thể xong khi mới biết vế đầu. */
  som?: boolean
}

export interface CachHien {
  /** Phần code gốc của biểu thức. */
  nguon: (n: BT) => string
  /** Viết giá trị như trong code; null là thứ không viết gọn được (mảng, bản ghi...). */
  hien: (n: BT, v: GT) => string | null
}

const LOGIC = new Set(['&&', '||', 'and', 'or'])
const boNgoacAm = (s: string) => (/^-[\d.]/.test(s) ? `(${s})` : s)

function dung(n: BT, c: CachHien): Nut {
  const con = (...ds: BT[]) => ds.map((x) => dung(x, c))
  const la = (): Nut => ({ n, con: [], xong: c.nguon(n), viet: () => c.nguon(n), rut: false })
  switch (n.k) {
    case 'so':
    case 'chuoi':
    case 'kitu':
    case 'dung':
    case 'rong':
      return la()
    case 'ten':
      return { n, con: [], viet: () => n.ten, rut: true }
    case 'hai':
      return { n, con: con(n.a, n.b), viet: ([a, b]) => `${a} ${n.op} ${boNgoacAm(b)}`, rut: true, som: LOGIC.has(n.op) }
    case 'sanh':
      return { n, con: con(...n.ds), viet: (ds) => ds.map((d, i) => (i ? `${n.ops[i - 1]} ${boNgoacAm(d)}` : d)).join(' '), rut: true }
    case 'mot':
      if (n.op === '&' || n.op === '*') return { n, con: [], viet: () => c.nguon(n), rut: n.op === '*' }
      return { n, con: con(n.a), viet: ([a]) => (n.op === 'not' ? `not ${a}` : n.op + boNgoacAm(a)), rut: true }
    case 'ba':
      return { n, con: con(n.dk, n.a, n.b), viet: ([d, a, b]) => (c.nguon(n).includes('?') ? `${d} ? ${a} : ${b}` : `${a} if ${d} else ${b}`), rut: true, som: true }
    case 'chiso':
      return { n, con: con(n.i), viet: ([i]) => `${c.nguon(n.a)}[${i}]`, rut: true }
    case 'ep': {
      const goc = c.nguon(n)
      const kieu = /^\(\s*[\w ]+\s*\)/.exec(goc)?.[0]
      const truoc = kieu ? kieu + ' ' : /^[^(]*/.exec(goc)![0] + '('
      return { n, con: con(n.a), viet: ([a]) => truoc + (kieu ? boNgoacAm(a) : a + ')'), rut: true }
    }
    case 'goi':
      return { n, con: con(...n.ds), viet: (ds) => `${c.nguon(n.ham)}(${ds.join(', ')})`, rut: true }
    default:
      return { n, con: [], viet: () => c.nguon(n), rut: true }
  }
}

const doc = (x: Nut): string => {
  if (x.xong !== undefined) return x.xong
  const s = x.viet(x.con.map(doc))
  return x.n.ngoac ? `(${s})` : s
}

/** Các dòng rút gọn dần, dòng đầu là code gốc. Biểu thức có gọi hàm tự viết hay thay đổi biến thì chỉ thay tên biến bằng giá trị. */
export function tinhDan(goc: BT, c: CachHien): string[] {
  const kq = [c.nguon(goc)]
  if (['so', 'chuoi', 'kitu', 'dung', 'rong', 'f', 'moi', 'gan', 'tang'].includes(goc.k)) return kq
  const cay = dung(goc, c)
  const them = () => {
    const s = doc(cay)
    if (s !== kq[kq.length - 1]) kq.push(s)
  }
  const giaTri = (x: Nut): string => {
    if (!x.rut || !x.n.f || !x.n.thuan) return doc(x)
    return c.hien(x.n, x.n.f()) ?? doc(x)
  }
  const thayTen = (x: Nut): void => {
    if (x.n.k === 'ten') x.xong = giaTri(x)
    x.con.forEach(thayTen)
  }
  try {
    thayTen(cay)
    them()
    for (let vong = 0; vong < 8 && cay.xong === undefined; vong++) {
      const sanSang: Nut[] = []
      const tim = (x: Nut): void => {
        if (x.xong !== undefined) return
        if (x.con.every((k) => k.xong !== undefined) || (x.som && x.con[0].xong !== undefined && ketSom(x))) sanSang.push(x)
        else (x.som ? x.con.slice(0, x.con[0].xong === undefined ? 1 : undefined) : x.con).forEach(tim)
      }
      tim(cay)
      if (!sanSang.length || sanSang.some((x) => !x.n.thuan)) break
      for (const x of sanSang) x.xong = giaTri(x)
      them()
    }
  } catch {
    // Biểu thức gây lỗi (vd chia cho 0): dừng ở chỗ còn viết được, lỗi thật sẽ báo khi câu lệnh chạy.
  }
  return kq.some((d) => d.length > 110) ? [kq[0]] : kq
}

/** Vế đầu đã đủ để kết luận: false && ..., true || ... */
function ketSom(x: Nut): boolean {
  if (x.n.k === 'ba') return true
  if (x.n.k !== 'hai' || !x.n.a.f) return false
  const a = !!x.n.a.f()
  return x.n.op === '&&' || x.n.op === 'and' ? !a : a
}
