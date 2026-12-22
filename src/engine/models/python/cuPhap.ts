// Đọc chương trình Python thành cây lệnh. Thuần TS. Chỉ nhận phần cú pháp dạy trong SGK Tin học 10–12;
// gặp thứ khác thì báo lỗi rõ ràng (không im lặng chạy sai).
import { LoiPython, NONE, lgic, nguyen, thuc, xau, type GiaTri } from './giaTri.ts'

export type LoaiChu = 'tu-khoa' | 'so' | 'chuoi' | 'ghi-chu' | 'ham' | 'ten' | 'dau'
interface Tu {
  k: 'ten' | 'khoa' | 'so' | 'chuoi' | 'fchuoi' | 'dau' | 'xuong' | 'thut' | 'lui' | 'het'
  chu: string
  gt?: GiaTri
  dong: number
  bat: number
  ket: number
}

export const TU_KHOA = ['False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield'] as const
const LA_KHOA = new Set<string>(TU_KHOA)
export const HAM_CO_SAN = ['print', 'input', 'int', 'float', 'str', 'bool', 'len', 'range', 'type', 'abs', 'max', 'min', 'sum', 'round', 'sorted', 'list', 'ord', 'chr', 'pow', 'bin', 'enumerate'] as const
const LA_HAM = new Set<string>(HAM_CO_SAN)
const DAU = ['**=', '//=', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '**', '//', '+', '-', '*', '/', '%', '<', '>', '=', '(', ')', '[', ']', '{', '}', ',', ':', '.', ';', '@', '&', '|', '^', '~']

const cuPhap = (thongBao: string, giai: string, dong: number, ten = 'SyntaxError') => new LoiPython(ten, thongBao, giai, dong)
const chuaHoTro = (gi: string, dong: number) => new LoiPython('ChuaHoTro', gi, `Bộ chạy trong bài chưa hỗ trợ ${gi}.`, dong)

const CHU_DAU = /[\p{L}_]/u
const CHU_TIEP = /[\p{L}\p{N}_]/u

/** Một mẩu chữ có loại, để hình tô màu chương trình. */
export interface MauChu {
  chu: string
  loai: LoaiChu
}

/** Tách một dòng thành các mẩu để tô màu. Không báo lỗi: dòng viết sai vẫn tô được. */
export function toMau(dong: string): MauChu[] {
  const kq: MauChu[] = []
  const them = (chu: string, loai: LoaiChu) => {
    const cuoi = kq[kq.length - 1]
    if (cuoi && cuoi.loai === loai) cuoi.chu += chu
    else kq.push({ chu, loai })
  }
  let i = 0
  while (i < dong.length) {
    const c = dong[i]
    if (c === '#') {
      them(dong.slice(i), 'ghi-chu')
      break
    }
    if (c === '"' || c === "'") {
      let j = i + 1
      while (j < dong.length && dong[j] !== c) j += dong[j] === '\\' ? 2 : 1
      them(dong.slice(i, j + 1), 'chuoi')
      i = j + 1
    } else if (/\d/.test(c)) {
      const m = /^\d+(\.\d*)?/.exec(dong.slice(i))![0]
      them(m, 'so')
      i += m.length
    } else if (CHU_DAU.test(c)) {
      let j = i
      while (j < dong.length && CHU_TIEP.test(dong[j])) j++
      const ten = dong.slice(i, j)
      them(ten, LA_KHOA.has(ten) ? 'tu-khoa' : LA_HAM.has(ten) ? 'ham' : 'ten')
      i = j
    } else {
      them(c, 'dau')
      i++
    }
  }
  return kq
}

function tachTu(ma: string): Tu[] {
  const kq: Tu[] = []
  const lui = [0]
  let i = 0
  let dong = 1
  let ngoac: { c: string; dong: number }[] = []
  let dauDong = true
  const day = (k: Tu['k'], chu: string, bat: number, ket: number, gt?: GiaTri) => kq.push({ k, chu, gt, dong, bat, ket })
  while (i < ma.length) {
    if (dauDong && ngoac.length === 0) {
      let cot = 0
      const bat = i
      while (ma[i] === ' ' || ma[i] === '\t') {
        cot += ma[i] === '\t' ? 8 - (cot % 8) : 1
        i++
      }
      if (i >= ma.length) break
      if (ma[i] === '\n' || ma[i] === '#') {
        while (i < ma.length && ma[i] !== '\n') i++
        i++
        dong++
        continue
      }
      dauDong = false
      const tren = lui[lui.length - 1]
      if (cot > tren) {
        lui.push(cot)
        day('thut', '', bat, i)
      } else if (cot < tren) {
        while (lui[lui.length - 1] > cot) {
          lui.pop()
          day('lui', '', bat, i)
        }
        if (lui[lui.length - 1] !== cot) throw cuPhap('unindent does not match any outer indentation level', 'Lệnh lùi vào không thẳng hàng với khối lệnh nào ở trên.', dong, 'IndentationError')
      }
    }
    const c = ma[i]
    if (c === '\n') {
      if (ngoac.length === 0) {
        day('xuong', '', i, i + 1)
        dauDong = true
      }
      i++
      dong++
    } else if (c === ' ' || c === '\t' || c === '\r') i++
    else if (c === '#') while (i < ma.length && ma[i] !== '\n') i++
    else if (c === '"' || c === "'" || ((c === 'f' || c === 'F') && (ma[i + 1] === '"' || ma[i + 1] === "'"))) {
      const bat = i
      const f = c !== '"' && c !== "'"
      if (f) i++
      const nhay = ma[i]
      if (ma.startsWith(nhay.repeat(3), i)) throw chuaHoTro('xâu ba dấu nháy', dong)
      i++
      let s = ''
      while (ma[i] !== nhay) {
        if (i >= ma.length || ma[i] === '\n') throw cuPhap('unterminated string literal', 'Xâu kí tự thiếu dấu nháy đóng.', dong)
        if (ma[i] === '\\') {
          const e = ma[i + 1]
          const doi: Record<string, string> = { n: '\n', t: '\t', '\\': '\\', "'": "'", '"': '"' }
          s += doi[e] ?? '\\' + e
          i += 2
        } else {
          const kt = String.fromCodePoint(ma.codePointAt(i)!)
          s += kt
          i += kt.length
        }
      }
      i++
      day(f ? 'fchuoi' : 'chuoi', s, bat, i, xau(s))
    } else if (/\d/.test(c) || (c === '.' && /\d/.test(ma[i + 1] ?? ''))) {
      const m = /^(\d+\.\d*|\.\d+|\d+)([eE][+-]?\d+)?/.exec(ma.slice(i, i + 400))![0]
      const sau = ma[i + m.length] ?? ''
      if (CHU_DAU.test(sau)) throw cuPhap('invalid decimal literal', 'Tên biến không được bắt đầu bằng chữ số.', dong)
      if (/^\d+$/.test(m)) {
        if (m.length > 1 && m[0] === '0' && !/^0+$/.test(m)) throw cuPhap('leading zeros in decimal integer literals are not permitted', 'Số nguyên không được viết số 0 ở đầu.', dong)
        day('so', m, i, i + m.length, nguyen(BigInt(m)))
      } else day('so', m, i, i + m.length, thuc(Number(m)))
      i += m.length
    } else if (CHU_DAU.test(c)) {
      let j = i
      while (j < ma.length && CHU_TIEP.test(ma[j])) j++
      const ten = ma.slice(i, j)
      day(LA_KHOA.has(ten) ? 'khoa' : 'ten', ten, i, j)
      i = j
    } else {
      const d = DAU.find((x) => ma.startsWith(x, i))
      if (!d) throw cuPhap(`invalid character '${c}'`, `Kí tự ${c} không dùng được trong chương trình Python.`, dong)
      if (d === '(' || d === '[' || d === '{') ngoac.push({ c: d, dong })
      if (d === ')' || d === ']' || d === '}') {
        const mo = ngoac[ngoac.length - 1]
        if (!mo) throw cuPhap(`unmatched '${d}'`, `Dấu ${d} không có dấu mở tương ứng.`, dong)
        if ('([{'.indexOf(mo.c) !== ')]}'.indexOf(d)) throw cuPhap(`closing parenthesis '${d}' does not match opening parenthesis '${mo.c}'`, `Mở bằng ${mo.c} mà lại đóng bằng ${d}.`, dong)
        ngoac = ngoac.slice(0, -1)
      }
      day('dau', d, i, i + d.length)
      i += d.length
    }
  }
  if (ngoac.length > 0) throw cuPhap(`'${ngoac[ngoac.length - 1].c}' was never closed`, `Dấu ${ngoac[ngoac.length - 1].c} mở ra mà không đóng lại.`, ngoac[ngoac.length - 1].dong)
  if (kq.length > 0 && kq[kq.length - 1].k !== 'xuong') day('xuong', '', i, i)
  while (lui.length > 1) {
    lui.pop()
    day('lui', '', i, i)
  }
  day('het', '', i, i)
  return kq
}

interface Goc {
  dong: number
  bat: number
  ket: number
}
export type BieuThuc = Goc &
  (
    | { k: 'hang'; gt: GiaTri }
    | { k: 'ten'; ten: string }
    | { k: 'ds'; v: BieuThuc[] }
    | { k: 'bo'; v: BieuThuc[] }
    | { k: 'mot'; op: '-' | '+' | 'not'; a: BieuThuc }
    | { k: 'hai'; op: string; a: BieuThuc; b: BieuThuc }
    | { k: 'so-sanh'; dau: string[]; v: BieuThuc[] }
    | { k: 'logic'; op: 'and' | 'or'; a: BieuThuc; b: BieuThuc }
    | { k: 'neu'; dk: BieuThuc; a: BieuThuc; b: BieuThuc }
    | { k: 'chi-so'; a: BieuThuc; i: BieuThuc }
    | { k: 'cat'; a: BieuThuc; tu: BieuThuc | null; den: BieuThuc | null; buoc: BieuThuc | null }
    | { k: 'thuoc-tinh'; a: BieuThuc; ten: string }
    | { k: 'goi'; ham: BieuThuc; doi: BieuThuc[]; khoa: { ten: string; gt: BieuThuc }[] }
    | { k: 'fchuoi'; phan: (string | { bt: BieuThuc; dang: string })[] }
    | { k: 'sinh'; gt: BieuThuc; cho: { dich: BieuThuc; lap: BieuThuc; neu: BieuThuc[] }[] }
  )

export type Lenh = Goc &
  (
    | { k: 'bt'; bt: BieuThuc }
    | { k: 'gan'; dich: BieuThuc[]; gt: BieuThuc }
    | { k: 'gan-cong'; dich: BieuThuc; op: string; gt: BieuThuc }
    | { k: 'neu'; nhanh: { dk: BieuThuc; than: Lenh[]; dong: number }[]; khac: Lenh[] | null; dongKhac: number }
    | { k: 'for'; dich: BieuThuc; lap: BieuThuc; than: Lenh[]; khac: Lenh[] | null }
    | { k: 'while'; dk: BieuThuc; than: Lenh[]; khac: Lenh[] | null }
    | { k: 'break' | 'continue' | 'pass' }
    | { k: 'def'; ten: string; ts: { ten: string; macDinh: BieuThuc | null }[]; than: Lenh[]; cucBo: Set<string>; toanCuc: Set<string> }
    | { k: 'return'; gt: BieuThuc | null }
    | { k: 'global'; ten: string[] }
    | { k: 'del'; dich: BieuThuc[] }
    | { k: 'import'; module: string; ten: { ten: string; la: string }[] | null; la: string }
  )

class BoDoc {
  private readonly tu: Tu[]
  private readonly ma: string
  private i = 0
  private trongHam = 0
  private trongLap = 0
  constructor(ma: string) {
    this.ma = ma
    this.tu = tachTu(ma)
  }
  private get t(): Tu {
    return this.tu[this.i]
  }
  private loai(): Tu['k'] {
    return this.t.k
  }
  private la(chu: string): boolean {
    return (this.t.k === 'dau' || this.t.k === 'khoa') && this.t.chu === chu
  }
  private an(chu: string): boolean {
    if (!this.la(chu)) return false
    this.i++
    return true
  }
  private loi(thongBao = 'invalid syntax', giai = 'Python không hiểu được chỗ này. Xem lại cách viết lệnh.'): LoiPython {
    return cuPhap(thongBao, giai, this.t.dong)
  }
  private can(chu: string, thongBao?: string, giai?: string): Tu {
    const t = this.t
    if (!this.an(chu)) throw this.loi(thongBao ?? `expected '${chu}'`, giai ?? `Ở đây thiếu dấu ${chu}`)
    return t
  }
  private tenBien(): string {
    const t = this.t
    if (t.k !== 'ten') throw this.loi('invalid syntax', t.k === 'khoa' ? `${t.chu} là từ khóa, không dùng làm tên được.` : 'Ở đây cần một cái tên.')
    this.i++
    return t.chu
  }

  chuongTrinh(): Lenh[] {
    const kq: Lenh[] = []
    while (this.t.k !== 'het') {
      if (this.t.k === 'thut') throw cuPhap('unexpected indent', 'Lệnh này bị lùi vào mà không thuộc khối nào.', this.t.dong, 'IndentationError')
      kq.push(...this.lenh())
    }
    return kq
  }

  private khoi(cua: string, dongCua: number): Lenh[] {
    this.can(':', "expected ':'", `Cuối dòng ${cua} thiếu dấu hai chấm.`)
    if (this.loai() !== 'xuong') return this.dongLenhDon()
    this.i++
    if (this.loai() !== 'thut') throw cuPhap(`expected an indented block after ${cua === 'def' ? 'function definition' : `'${cua}' statement`} on line ${dongCua}`, `Các lệnh trong khối ${cua} phải lùi vào.`, this.loai() === 'het' ? dongCua : this.t.dong, 'IndentationError')
    this.i++
    const kq: Lenh[] = []
    while (this.t.k !== 'lui' && this.t.k !== 'het') {
      if (this.t.k === 'thut') throw cuPhap('unexpected indent', 'Lệnh này lùi vào nhiều hơn các lệnh cùng khối.', this.t.dong, 'IndentationError')
      kq.push(...this.lenh())
    }
    if (this.t.k === 'lui') this.i++
    return kq
  }

  private lenh(): Lenh[] {
    const t = this.t
    const goc = { dong: t.dong, bat: t.bat, ket: t.ket }
    if (t.k === 'khoa') {
      switch (t.chu) {
        case 'if': {
          this.i++
          const nhanh = [{ dk: this.bieuThuc(), dong: t.dong, than: [] as Lenh[] }]
          goc.ket = nhanh[0].dk.ket
          nhanh[0].than = this.khoi('if', t.dong)
          let khac: Lenh[] | null = null
          let dongKhac = 0
          while (this.la('elif')) {
            const d = this.t.dong
            this.i++
            const dk = this.bieuThuc()
            nhanh.push({ dk, dong: d, than: this.khoi('elif', d) })
          }
          if (this.la('else')) {
            dongKhac = this.t.dong
            this.i++
            khac = this.khoi('else', dongKhac)
          }
          return [{ ...goc, k: 'neu', nhanh, khac, dongKhac }]
        }
        case 'while': {
          this.i++
          const dk = this.bieuThuc()
          this.trongLap++
          const than = this.khoi('while', t.dong)
          this.trongLap--
          return [{ ...goc, k: 'while', dk, than, khac: this.khacCuaLap() }]
        }
        case 'for': {
          this.i++
          const dich = this.dichFor()
          this.can('in', 'invalid syntax', 'Lệnh for thiếu chữ in.')
          const lap = this.dsBieuThuc()
          this.trongLap++
          const than = this.khoi('for', t.dong)
          this.trongLap--
          return [{ ...goc, k: 'for', dich, lap, than, khac: this.khacCuaLap() }]
        }
        case 'def': {
          this.i++
          const ten = this.tenBien()
          this.can('(')
          const ts: { ten: string; macDinh: BieuThuc | null }[] = []
          while (!this.la(')')) {
            const p = this.tenBien()
            if (ts.some((x) => x.ten === p)) throw this.loi(`duplicate argument '${p}' in function definition`, `Tham số ${p} bị viết hai lần.`)
            const macDinh = this.an('=') ? this.bieuThuc() : null
            if (!macDinh && ts.some((x) => x.macDinh)) throw this.loi('parameter without a default follows parameter with a default', 'Tham số có giá trị mặc định phải đứng sau cùng.')
            ts.push({ ten: p, macDinh })
            if (!this.an(',')) break
          }
          this.can(')')
          const lapCu = this.trongLap
          this.trongLap = 0
          this.trongHam++
          const than = this.khoi('def', t.dong)
          this.trongHam--
          this.trongLap = lapCu
          const toanCuc = new Set<string>()
          const cucBo = new Set(ts.map((x) => x.ten))
          timBienGan(than, cucBo, toanCuc)
          for (const g of toanCuc) cucBo.delete(g)
          return [{ ...goc, k: 'def', ten, ts, than, cucBo, toanCuc }]
        }
        case 'else':
        case 'elif':
          throw this.loi('invalid syntax', `${t.chu} phải đi sau một khối if và thẳng hàng với if.`)
        case 'try':
        case 'class':
        case 'with':
        case 'lambda':
        case 'async':
        case 'raise':
        case 'assert':
        case 'nonlocal':
        case 'yield':
          throw chuaHoTro(`lệnh ${t.chu}`, t.dong)
      }
    }
    return this.dongLenhDon()
  }

  private khacCuaLap(): Lenh[] | null {
    if (!this.la('else')) return null
    const d = this.t.dong
    this.i++
    return this.khoi('else', d)
  }

  private dichFor(): BieuThuc {
    const dau = this.hauTo()
    if (!this.la(',')) return dau
    const v = [dau]
    while (this.an(',')) if (!this.la('in')) v.push(this.hauTo())
    return { k: 'bo', v, dong: dau.dong, bat: dau.bat, ket: v[v.length - 1].ket }
  }

  /** Một dòng gồm một hay nhiều lệnh đơn, cách nhau bằng dấu chấm phẩy. */
  private dongLenhDon(): Lenh[] {
    const kq = [this.lenhDon()]
    while (this.an(';')) if (this.t.k !== 'xuong') kq.push(this.lenhDon())
    if (this.t.k !== 'xuong') {
      const truoc = kq[kq.length - 1]
      if (this.la('=')) throw this.loi('invalid syntax', 'Dấu = chỉ dùng để gán. So sánh bằng nhau phải viết ==.')
      if (this.la(':') || this.t.k === 'khoa') throw this.loi()
      // Thiếu dấu phẩy, thiếu phép toán, hoặc gõ nhầm từ khóa (vd "whlie x < 3").
      throw this.loi('invalid syntax', truoc.k === 'bt' ? 'Hai thứ đứng cạnh nhau mà không có phép toán hay dấu phẩy nào nối chúng.' : undefined)
    }
    this.i++
    return kq
  }

  private lenhDon(): Lenh {
    const t = this.t
    const goc = { dong: t.dong, bat: t.bat, ket: t.ket }
    if (t.k === 'khoa') {
      switch (t.chu) {
        case 'break':
        case 'continue':
          if (this.trongLap === 0) throw this.loi(t.chu === 'break' ? "'break' outside loop" : "'continue' not properly in loop", `${t.chu} chỉ dùng được bên trong vòng lặp.`)
          this.i++
          return { ...goc, k: t.chu }
        case 'pass':
          this.i++
          return { ...goc, k: 'pass' }
        case 'return': {
          if (this.trongHam === 0) throw this.loi("'return' outside function", 'return chỉ dùng được bên trong hàm.')
          this.i++
          const gt = this.t.k === 'xuong' || this.la(';') ? null : this.dsBieuThuc()
          return { ...goc, ket: gt?.ket ?? goc.ket, k: 'return', gt }
        }
        case 'global': {
          this.i++
          const ten = [this.tenBien()]
          while (this.an(',')) ten.push(this.tenBien())
          return { ...goc, k: 'global', ten }
        }
        case 'del': {
          this.i++
          const dich = [this.hauTo()]
          while (this.an(',')) dich.push(this.hauTo())
          for (const d of dich) if (d.k !== 'ten' && d.k !== 'chi-so') throw chuaHoTro('kiểu xóa này', t.dong)
          return { ...goc, k: 'del', dich }
        }
        case 'import': {
          this.i++
          const module = this.tenBien()
          const la = this.an('as') ? this.tenBien() : module
          return { ...goc, k: 'import', module, ten: null, la }
        }
        case 'from': {
          this.i++
          const module = this.tenBien()
          this.can('import')
          if (this.an('*')) return { ...goc, k: 'import', module, ten: [], la: '*' }
          const ten: { ten: string; la: string }[] = []
          do {
            const n = this.tenBien()
            ten.push({ ten: n, la: this.an('as') ? this.tenBien() : n })
          } while (this.an(','))
          return { ...goc, k: 'import', module, ten, la: '' }
        }
      }
    }
    const dau = this.dsBieuThuc()
    if (this.t.k === 'dau' && /^(\+|-|\*|\/|%|\*\*|\/\/)=$/.test(this.t.chu)) {
      const op = this.t.chu.slice(0, -1)
      if (dau.k !== 'ten' && dau.k !== 'chi-so') throw this.loi(`'${dau.k === 'bo' ? 'tuple' : 'expression'}' is an illegal expression for augmented assignment`, 'Bên trái phải là một biến.')
      this.i++
      const gt = this.dsBieuThuc()
      return { ...goc, ket: gt.ket, k: 'gan-cong', dich: dau, op, gt }
    }
    if (!this.la('=')) return { ...goc, ket: dau.ket, k: 'bt', bt: dau }
    const dich = [dau]
    let gt = dau
    while (this.an('=')) {
      kiemDich(dich[dich.length - 1], this.ma)
      gt = this.dsBieuThuc()
      dich.push(gt)
    }
    dich.pop()
    return { ...goc, ket: gt.ket, k: 'gan', dich, gt }
  }

  /** Một biểu thức, hoặc nhiều biểu thức cách nhau bằng dấu phẩy (thành bộ giá trị). */
  private dsBieuThuc(): BieuThuc {
    const dau = this.bieuThuc()
    if (!this.la(',')) return dau
    const v = [dau]
    while (this.an(',')) {
      if (this.t.k === 'xuong' || this.la('=') || this.la(')')) break
      v.push(this.bieuThuc())
    }
    return { k: 'bo', v, dong: dau.dong, bat: dau.bat, ket: v[v.length - 1].ket }
  }

  bieuThuc(): BieuThuc {
    const a = this.hoac()
    if (!this.an('if')) return a
    const dk = this.hoac()
    this.can('else', "expected 'else' after 'if' expression", 'Biểu thức if này thiếu phần else.')
    const b = this.bieuThuc()
    return { k: 'neu', dk, a, b, dong: a.dong, bat: a.bat, ket: b.ket }
  }
  private hoac(): BieuThuc {
    let a = this.va()
    while (this.an('or')) {
      const b = this.va()
      a = { k: 'logic', op: 'or', a, b, dong: a.dong, bat: a.bat, ket: b.ket }
    }
    return a
  }
  private va(): BieuThuc {
    let a = this.khong()
    while (this.an('and')) {
      const b = this.khong()
      a = { k: 'logic', op: 'and', a, b, dong: a.dong, bat: a.bat, ket: b.ket }
    }
    return a
  }
  private khong(): BieuThuc {
    const t = this.t
    if (this.an('not')) {
      const a = this.khong()
      return { k: 'mot', op: 'not', a, dong: t.dong, bat: t.bat, ket: a.ket }
    }
    return this.soSanh()
  }
  private soSanh(): BieuThuc {
    const a = this.tong()
    const dau: string[] = []
    const v = [a]
    for (;;) {
      if (this.t.k === 'dau' && ['<', '>', '<=', '>=', '==', '!='].includes(this.t.chu)) {
        dau.push(this.t.chu)
        this.i++
      } else if (this.la('in')) {
        dau.push('in')
        this.i++
      } else if (this.la('not') && this.tu[this.i + 1].chu === 'in') {
        dau.push('not in')
        this.i += 2
      } else if (this.la('is')) throw chuaHoTro('phép is', this.t.dong)
      else break
      v.push(this.tong())
    }
    return dau.length === 0 ? a : { k: 'so-sanh', dau, v, dong: a.dong, bat: a.bat, ket: v[v.length - 1].ket }
  }
  private haiNgoi(dau: readonly string[], con: () => BieuThuc): BieuThuc {
    let a = con()
    while (this.t.k === 'dau' && dau.includes(this.t.chu)) {
      const op = this.t.chu
      this.i++
      const b = con()
      a = { k: 'hai', op, a, b, dong: a.dong, bat: a.bat, ket: b.ket }
    }
    return a
  }
  private tong(): BieuThuc {
    return this.haiNgoi(['+', '-'], () => this.tich())
  }
  private tich(): BieuThuc {
    return this.haiNgoi(['*', '/', '//', '%'], () => this.dauTru())
  }
  private dauTru(): BieuThuc {
    const t = this.t
    if (this.la('-') || this.la('+')) {
      this.i++
      const a = this.dauTru()
      return { k: 'mot', op: t.chu as '-' | '+', a, dong: t.dong, bat: t.bat, ket: a.ket }
    }
    const a = this.hauTo()
    if (!this.an('**')) return a
    const b = this.dauTru() // lũy thừa tính từ phải sang trái
    return { k: 'hai', op: '**', a, b, dong: a.dong, bat: a.bat, ket: b.ket }
  }
  private hauTo(): BieuThuc {
    let a = this.nguyenTo()
    for (;;) {
      if (this.an('(')) {
        const doi: BieuThuc[] = []
        const khoa: { ten: string; gt: BieuThuc }[] = []
        while (!this.la(')')) {
          if (this.t.k === 'ten' && this.tu[this.i + 1].k === 'dau' && this.tu[this.i + 1].chu === '=') {
            const ten = this.tenBien()
            this.i++
            khoa.push({ ten, gt: this.bieuThuc() })
          } else {
            if (khoa.length > 0) throw this.loi('positional argument follows keyword argument', 'Đối số có tên phải viết sau cùng.')
            doi.push(this.bieuThuc())
            if (this.la('for')) throw chuaHoTro('biểu thức sinh trong lời gọi hàm', this.t.dong)
          }
          if (!this.an(',')) break
        }
        const cuoi = this.can(')', "invalid syntax. Perhaps you forgot a comma?", 'Trong ngoặc tròn có thể đang thiếu dấu phẩy.')
        a = { k: 'goi', ham: a, doi, khoa, dong: a.dong, bat: a.bat, ket: cuoi.ket }
      } else if (this.an('[')) {
        const phan: (BieuThuc | null)[] = [null, null, null]
        let n = 0
        let coHaiCham = false
        while (!this.la(']')) {
          if (this.an(':')) {
            coHaiCham = true
            if (++n > 2) throw this.loi()
          } else phan[n] = this.dsBieuThuc()
        }
        const cuoi = this.can(']')
        const goc = { dong: a.dong, bat: a.bat, ket: cuoi.ket }
        if (coHaiCham) a = { ...goc, k: 'cat', a, tu: phan[0], den: phan[1], buoc: phan[2] }
        else if (phan[0]) a = { ...goc, k: 'chi-so', a, i: phan[0] }
        else throw this.loi('invalid syntax', 'Trong ngoặc vuông phải có chỉ số.')
      } else if (this.an('.')) {
        const t = this.t
        a = { k: 'thuoc-tinh', a, ten: this.tenBien(), dong: a.dong, bat: a.bat, ket: t.ket }
      } else return a
    }
  }
  private nguyenTo(): BieuThuc {
    const t = this.t
    const goc = { dong: t.dong, bat: t.bat, ket: t.ket }
    if (t.k === 'so') {
      this.i++
      return { ...goc, k: 'hang', gt: t.gt! }
    }
    if (t.k === 'chuoi') {
      let s = t.chu
      this.i++
      while (this.t.k === 'chuoi') {
        s += this.t.chu // hai xâu viết liền nhau thì Python tự nối
        goc.ket = this.t.ket
        this.i++
      }
      return { ...goc, k: 'hang', gt: xau(s) }
    }
    if (t.k === 'fchuoi') {
      this.i++
      return { ...goc, k: 'fchuoi', phan: tachFChuoi(t.chu, t.dong, t.bat) }
    }
    if (t.k === 'ten') {
      this.i++
      return { ...goc, k: 'ten', ten: t.chu }
    }
    if (t.k === 'khoa' && (t.chu === 'True' || t.chu === 'False' || t.chu === 'None')) {
      this.i++
      return { ...goc, k: 'hang', gt: t.chu === 'None' ? NONE : lgic(t.chu === 'True') }
    }
    if (this.an('(')) {
      if (this.la(')')) return { ...goc, ket: this.can(')').ket, k: 'bo', v: [] }
      const a = this.dsBieuThuc()
      if (this.la('for')) throw chuaHoTro('biểu thức sinh', t.dong)
      const cuoi = this.can(')', "invalid syntax. Perhaps you forgot a comma?", 'Trong ngoặc tròn có thể đang thiếu dấu phẩy.')
      return { ...a, bat: t.bat, ket: cuoi.ket }
    }
    if (this.an('[')) {
      const v: BieuThuc[] = []
      while (!this.la(']')) {
        v.push(this.bieuThuc())
        if (v.length === 1 && this.la('for')) {
          const cho: { dich: BieuThuc; lap: BieuThuc; neu: BieuThuc[] }[] = []
          while (this.an('for')) {
            const dich = this.dichFor()
            this.can('in')
            const lap = this.hoac()
            const neu: BieuThuc[] = []
            while (this.an('if')) neu.push(this.hoac())
            cho.push({ dich, lap, neu })
          }
          return { ...goc, ket: this.can(']').ket, k: 'sinh', gt: v[0], cho }
        }
        if (!this.an(',')) break
      }
      const cuoi = this.can(']', "invalid syntax. Perhaps you forgot a comma?", 'Trong ngoặc vuông có thể đang thiếu dấu phẩy.')
      return { ...goc, ket: cuoi.ket, k: 'ds', v }
    }
    if (this.la('{')) throw chuaHoTro('kiểu từ điển và tập hợp', t.dong)
    if (this.la('lambda')) throw chuaHoTro('lambda', t.dong)
    if (t.k === 'xuong' || t.k === 'het') throw this.loi('invalid syntax', 'Dòng lệnh này còn viết dở.')
    throw this.loi()
  }
}

function kiemDich(d: BieuThuc, ma: string): void {
  if (d.k === 'ten' || d.k === 'chi-so') return
  if (d.k === 'bo' || d.k === 'ds') {
    for (const x of d.v) kiemDich(x, ma)
    return
  }
  if (d.k === 'cat' || d.k === 'thuoc-tinh') throw chuaHoTro('phép gán này', d.dong)
  const la = d.k === 'hang' ? 'literal' : d.k === 'goi' ? 'function call' : 'expression'
  throw cuPhap(`cannot assign to ${la} here. Maybe you meant '==' instead of '='?`, `Bên trái dấu = phải là tên biến, không phải ${ma.slice(d.bat, d.ket)}.`, d.dong)
}

/** Tách f"...{biểu thức:.2f}..." thành các phần. */
function tachFChuoi(s: string, dong: number, bat: number): (string | { bt: BieuThuc; dang: string })[] {
  const kq: (string | { bt: BieuThuc; dang: string })[] = []
  let chu = ''
  let i = 0
  while (i < s.length) {
    if (s[i] === '{' && s[i + 1] === '{') {
      chu += '{'
      i += 2
    } else if (s[i] === '}' && s[i + 1] === '}') {
      chu += '}'
      i += 2
    } else if (s[i] === '{') {
      const j = s.indexOf('}', i)
      if (j < 0) throw cuPhap("f-string: expecting '}'", 'Trong xâu f thiếu dấu ngoặc nhọn đóng.', dong)
      const trong = s.slice(i + 1, j)
      const m = /:([^:\]]*)$/.exec(trong)
      if (chu) kq.push(chu)
      chu = ''
      const ma = m ? trong.slice(0, m.index) : trong
      if (!ma.trim()) throw cuPhap("f-string: valid expression required before '}'", 'Trong ngoặc nhọn phải có một biểu thức.', dong)
      const bt = new BoDoc(ma).bieuThuc()
      dichViTri(bt, bat, dong)
      kq.push({ bt, dang: m?.[1] ?? '' })
      i = j + 1
    } else chu += s[i++]
  }
  if (chu) kq.push(chu)
  return kq
}
/** Biểu thức trong xâu f được đọc riêng nên vị trí không khớp chương trình; gộp về cả xâu f. */
function dichViTri(bt: BieuThuc, bat: number, dong: number): void {
  bt.dong = dong
  bt.bat = bt.ket = bat
}

/** Các biến được gán trong thân hàm (biến địa phương) và các biến khai báo global. */
function timBienGan(than: readonly Lenh[], cucBo: Set<string>, toanCuc: Set<string>): void {
  const dich = (d: BieuThuc): void => {
    if (d.k === 'ten') cucBo.add(d.ten)
    else if (d.k === 'bo' || d.k === 'ds') d.v.forEach(dich)
  }
  for (const l of than) {
    if (l.k === 'gan') l.dich.forEach(dich)
    else if (l.k === 'gan-cong') dich(l.dich)
    else if (l.k === 'del') l.dich.forEach(dich)
    else if (l.k === 'def') cucBo.add(l.ten)
    else if (l.k === 'global') l.ten.forEach((t) => toanCuc.add(t))
    else if (l.k === 'import') (l.ten ?? [{ la: l.la }]).forEach((t) => cucBo.add(t.la))
    else if (l.k === 'neu') {
      for (const n of l.nhanh) timBienGan(n.than, cucBo, toanCuc)
      if (l.khac) timBienGan(l.khac, cucBo, toanCuc)
    } else if (l.k === 'for' || l.k === 'while') {
      if (l.k === 'for') dich(l.dich)
      timBienGan(l.than, cucBo, toanCuc)
      if (l.khac) timBienGan(l.khac, cucBo, toanCuc)
    }
  }
}

export const docChuongTrinh = (ma: string): Lenh[] => new BoDoc(ma.replace(/\r\n?/g, '\n')).chuongTrinh()
