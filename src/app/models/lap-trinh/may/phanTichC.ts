// Model: đọc code C++ và Java (phần dạy ở phổ thông) thành cây cú pháp. Báo lỗi bằng tiếng Việt, kèm cách sửa khi đoán được. Thuần TS.
import type { BT, ChuongTrinhC, HamC, KhaiBao, Kieu, Lenh, LopC, NhanhChon } from './cay.ts'
import { gan, LoiMa } from './coSo.ts'
import { tachTu, type Tu } from './tachTu.ts'

const KIEU_CPP: Record<string, Kieu['k']> = { int: 'int', short: 'int', long: 'long', float: 'float', double: 'double', char: 'char', bool: 'bool', string: 'string', void: 'void', auto: 'auto', size_t: 'long', int64_t: 'long' }
const KIEU_JAVA: Record<string, Kieu['k']> = { int: 'int', short: 'int', byte: 'int', long: 'long', float: 'float', double: 'double', char: 'char', boolean: 'bool', String: 'string', void: 'void', var: 'auto', Integer: 'int', Long: 'long', Double: 'double', Float: 'float', Character: 'char', Boolean: 'bool', Scanner: 'may-quet' }
const NHAM_KIEU: Record<'cpp' | 'java', Record<string, string>> = {
  cpp: { String: 'string', Int: 'int', integer: 'int', Integer: 'int', boolean: 'bool', Bool: 'bool', Double: 'double', Float: 'float', Char: 'char', str: 'string', var: 'auto', let: 'auto' },
  java: { string: 'String', Int: 'int', integer: 'int', bool: 'boolean', Bool: 'boolean', str: 'String', auto: 'var', let: 'var', Char: 'char' },
}
const BO_TRI = new Set(['public', 'private', 'protected', 'static', 'final', 'abstract', 'const', 'constexpr', 'inline', 'unsigned', 'signed'])
/** Bậc ưu tiên của phép hai ngôi, số lớn làm trước. */
const BAC: Record<string, number> = { '||': 1, '&&': 2, '|': 3, '^': 4, '&': 5, '==': 6, '!=': 6, '<': 7, '>': 7, '<=': 7, '>=': 7, '<<': 8, '>>': 8, '+': 9, '-': 9, '*': 10, '/': 10, '%': 10 }
const GAN = new Set(['=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>='])

export function phanTichC(ma: string, ngu: 'cpp' | 'java'): ChuongTrinhC {
  const tu = tachTu(ma, ngu)
  const cpp = ngu === 'cpp'
  const kieuGoc = cpp ? KIEU_CPP : KIEU_JAVA
  const biet = new Map<string, Kieu>()
  let p = 0

  // Đọc trước tên các struct, class để nhận ra kiểu dù khai báo ở dưới.
  tu.forEach((t, i) => {
    if (t.k === 'ten' && (t.v === 'struct' || t.v === 'class' || t.v === 'record') && tu[i + 1]?.k === 'ten') biet.set(tu[i + 1].v, { k: 'bg', ten: tu[i + 1].v })
  })

  const nay = (): Tu => tu[p]
  const la = (v: string, o = 0): boolean => (tu[p + o]?.k === 'dau' || tu[p + o]?.k === 'ten') && tu[p + o].v === v
  const an = (v: string): boolean => (la(v) ? (p++, true) : false)
  const truoc = (): Tu => tu[Math.max(0, p - 1)]
  const nhin = (t: Tu): string => (t.k === 'het' ? 'hết code' : t.k === 'chuoi' ? `"${t.v}"` : t.k === 'kitu' ? `'${t.v}'` : t.v)
  const themVao = (chu: string) => {
    const t = truoc()
    return { dong: t.dong, cot: t.cot + (t.cuoi - t.dau), chen: chu, ten: `Thêm ${chu} vào dòng ${t.dong}` }
  }
  const can = (v: string, viec?: string): Tu => {
    if (la(v)) return tu[p++]
    const t = truoc()
    if (v === ';') throw new LoiMa(`Thiếu dấu ; ở cuối dòng ${t.dong}.`, t.dong, { goiY: `Trong ${cpp ? 'C++' : 'Java'}, mỗi câu lệnh kết thúc bằng dấu chấm phẩy.`, sua: themVao(';') })
    throw new LoiMa(viec ?? `Cần dấu ${v} sau "${nhin(t)}", nhưng lại gặp "${nhin(nay())}".`, t.dong, v.length === 1 ? { sua: themVao(v) } : {})
  }
  const canTen = (viec: string): Tu => {
    const t = nay()
    if (t.k !== 'ten') throw new LoiMa(`Cần ${viec}, nhưng lại gặp "${nhin(t)}".`, t.dong)
    p++
    return t
  }

  // ---- Kiểu ----
  /** Từ thứ `o` có mở đầu một kiểu không. */
  const laKieu = (o = 0): boolean => {
    const t = tu[p + o]
    if (t?.k !== 'ten') return false
    if (cpp && t.v === 'std' && la('::', o + 1)) return laKieu(o + 2)
    return t.v in kieuGoc || biet.has(t.v) || t.v === 'unsigned' || t.v === (cpp ? 'vector' : 'ArrayList') || (!cpp && t.v === 'List') || (cpp && t.v === 'struct')
  }
  /** Đứng ở một khai báo: kiểu rồi tới tên. */
  const laKhaiBao = (): boolean => {
    let o = 0
    while (tu[p + o]?.k === 'ten' && BO_TRI.has(tu[p + o].v) && tu[p + o].v !== 'unsigned') o++
    if (!laKieu(o)) {
      if (o) return true
      // "Kiểu lạ" rồi tới tên: vẫn coi là khai báo để báo lỗi đúng chỗ.
      return tu[p]?.k === 'ten' && tu[p + 1]?.k === 'ten' && !['return', 'case', 'new', 'else', 'delete', 'goto', 'throw'].includes(tu[p].v) && (la('=', 2) || la(';', 2) || la(',', 2) || la('(', 2) || la('[', 2))
    }
    if (tu[p + o].v === 'struct') return true
    // diem.x = 1; hoặc HocSinh(...) không phải khai báo.
    let q = o + 1
    if (cpp && tu[p + o].v === 'std') q += 2
    if (tu[p + o].v === 'long' || tu[p + o].v === 'unsigned') while (tu[p + q]?.k === 'ten' && ['long', 'int', 'double'].includes(tu[p + q].v)) q++
    if (la('<', q)) {
      let sau = 0
      do {
        if (la('<', q)) sau++
        else if (la('>', q)) sau--
        else if (la('>>', q)) sau -= 2
        q++
      } while (sau > 0 && p + q < tu.length)
    }
    while (la('*', q) || la('&', q) || (la('[', q) && la(']', q + 1))) q += la('[', q) ? 2 : 1
    return tu[p + q]?.k === 'ten'
  }

  function docKieu(): Kieu & { hang?: boolean } {
    let hang = false
    while (nay().k === 'ten' && BO_TRI.has(nay().v)) {
      if (nay().v === 'unsigned') {
        p++
        if (!laKieu()) return { k: 'long' }
        continue
      }
      if (['final', 'const', 'constexpr'].includes(nay().v)) hang = true
      p++
    }
    if (cpp && la('std') && la('::', 1)) p += 2
    if (cpp) an('struct')
    const t = nay()
    if (t.k !== 'ten') throw new LoiMa(`Cần tên kiểu dữ liệu, nhưng lại gặp "${nhin(t)}".`, t.dong)
    p++
    let kq: Kieu
    if (t.v === (cpp ? 'vector' : 'ArrayList') || (!cpp && t.v === 'List')) {
      if (!cpp && la('<') && la('>', 1)) {
        p += 2
        kq = { k: 'vec', con: { k: 'auto' } }
      } else {
        can('<', `${t.v} cần ghi kiểu của phần tử, vd ${cpp ? 'vector<int>' : 'ArrayList<Integer>'}.`)
        const con = docKieu()
        if (!cpp && ['int', 'double', 'char', 'boolean', 'long', 'float'].includes(truoc().v)) throw new LoiMa(`${t.v}<${truoc().v}> không được, vì ArrayList chỉ chứa kiểu đối tượng.`, t.dong, { goiY: `Dùng ${({ int: 'Integer', double: 'Double', char: 'Character', boolean: 'Boolean', long: 'Long', float: 'Float' } as Record<string, string>)[truoc().v]}.` })
        // >> ở cuối vector<vector<int>> bị đọc thành một dấu.
        if (la('>>')) tu[p] = { ...nay(), v: '>', dau: nay().dau + 1, cot: nay().cot + 1 }
        else can('>')
        kq = { k: 'vec', con }
      }
    } else if (t.v in kieuGoc) {
      let k = kieuGoc[t.v]
      if (cpp && t.v === 'long') {
        an('long')
        if (an('double')) k = 'double'
        else an('int')
      } else if (cpp && t.v === 'short') an('int')
      kq = { k } as Kieu
    } else if (biet.has(t.v)) kq = biet.get(t.v)!
    else {
      const dung = NHAM_KIEU[ngu][t.v] ?? gan(t.v, [...Object.keys(kieuGoc), ...biet.keys()])
      throw new LoiMa(`${cpp ? 'C++' : 'Java'} không có kiểu dữ liệu tên "${t.v}".`, t.dong, dung ? { goiY: `Có phải bạn muốn viết ${dung}?`, sua: { dong: t.dong, cot: t.cot, bo: t.v.length, chen: dung, ten: `Đổi thành ${dung}` } } : {})
    }
    if (cpp && an('const')) hang = true
    for (;;) {
      if (cpp && la('*')) {
        p++
        kq = { k: 'tro', con: kq }
        an('const')
      } else if (!cpp && la('[') && la(']', 1)) {
        p += 2
        kq = { k: 'mang', con: kq }
      } else break
    }
    return hang ? { ...kq, hang } : kq
  }

  // ---- Biểu thức ----
  const moi = <T extends object>(t: Tu, x: T): BT => ({ dong: t.dong, dau: t.dau, cuoi: truoc().cuoi, ...x }) as unknown as BT

  function bieuThuc(): BT {
    const t = nay()
    const a = baNgoi()
    const n = nay()
    if (n.k === 'dau' && GAN.has(n.v)) {
      p++
      const b = la('{') ? danhSach() : bieuThuc()
      return moi(t, { k: 'gan', op: n.v, a, b })
    }
    return a
  }
  function baNgoi(): BT {
    const t = nay()
    const dk = haiNgoi(1)
    if (!an('?')) return dk
    const a = bieuThuc()
    can(':', 'Phép ? cần thêm dấu : và giá trị khi điều kiện sai.')
    const b = bieuThuc()
    return moi(t, { k: 'ba', dk, a, b })
  }
  function haiNgoi(bac: number): BT {
    const t = nay()
    let a = motNgoi()
    for (;;) {
      const n = nay()
      const b = n.k === 'dau' ? BAC[n.v] : undefined
      if (!b || b < bac) {
        if (n.k === 'ten' && ['and', 'or'].includes(n.v)) throw new LoiMa(`${cpp ? 'C++' : 'Java'} viết "${n.v}" bằng dấu ${n.v === 'and' ? '&&' : '||'}.`, n.dong, { sua: { dong: n.dong, cot: n.cot, bo: n.v.length, chen: n.v === 'and' ? '&&' : '||', ten: `Đổi thành ${n.v === 'and' ? '&&' : '||'}` } })
        return a
      }
      p++
      const ve = haiNgoi(b + 1)
      a = moi(t, { k: 'hai', op: n.v, a, b: ve })
    }
  }
  function motNgoi(): BT {
    const t = nay()
    if (t.k === 'dau') {
      if (['-', '+', '!', '~', '*', '&'].includes(t.v)) {
        p++
        const a = motNgoi()
        return moi(t, { k: 'mot', op: t.v, a })
      }
      if (t.v === '++' || t.v === '--') {
        p++
        const a = motNgoi()
        return moi(t, { k: 'tang', op: t.v, truoc: true, a })
      }
      // Ép kiểu: (double) a
      if (t.v === '(' && laKieu(1)) {
        let o = 2
        while (tu[p + o]?.k === 'ten' && laKieu(o)) o++
        while (la('*', o)) o++
        if (la(')', o)) {
          p++
          const kieu = docKieu()
          can(')')
          const a = motNgoi()
          return moi(t, { k: 'ep', kieu, a })
        }
      }
    }
    if (t.k === 'ten' && t.v === 'not') throw new LoiMa(`${cpp ? 'C++' : 'Java'} viết "not" bằng dấu !.`, t.dong)
    if (t.k === 'ten' && t.v === 'new') {
      p++
      const kt = nay()
      const goc = docKieuTruoc()
      if (la('[')) {
        const co: (BT | null)[] = []
        while (an('[')) {
          co.push(la(']') ? null : bieuThuc())
          can(']')
        }
        let kieu: Kieu = goc
        for (let i = 0; i < co.length; i++) kieu = { k: 'mang', con: kieu }
        const dau_ = la('{') ? danhSach() : undefined
        if (!cpp && !dau_ && co[0] === null) throw new LoiMa('Mảng mới cần ghi số phần tử, vd new int[5].', kt.dong)
        return hauTo(moi(t, { k: 'moi', kieu, co, dau_ }), t)
      }
      const ds = an('(') ? doiSo() : undefined
      if (!ds && !cpp) throw new LoiMa('Tạo đối tượng mới cần cặp ngoặc tròn, vd new HocSinh().', kt.dong, { sua: themVao('()') })
      return hauTo(moi(t, { k: 'moi', kieu: goc, ds: ds ?? [] }), t)
    }
    return hauTo(goc(), t)
  }
  /** Kiểu ngay sau new: không ăn cặp [ ]. */
  function docKieuTruoc(): Kieu {
    const t = nay()
    const dau = p
    if (t.k === 'ten' && t.v in kieuGoc && la('[', 1)) {
      p++
      return { k: kieuGoc[t.v] } as Kieu
    }
    if (t.k === 'ten' && biet.has(t.v) && la('[', 1)) {
      p++
      return biet.get(t.v)!
    }
    p = dau
    return docKieu()
  }
  function doiSo(): BT[] {
    const ds: BT[] = []
    if (an(')')) return ds
    do {
      ds.push(la('{') ? danhSach() : bieuThuc())
    } while (an(','))
    can(')', `Thiếu dấu ) để đóng danh sách trong ngoặc, trước "${nhin(nay())}".`)
    return ds
  }
  function danhSach(): BT {
    const t = can('{')
    const ds: BT[] = []
    while (!la('}')) {
      ds.push(la('{') ? danhSach() : bieuThuc())
      if (!an(',')) break
    }
    can('}')
    return moi(t, { k: 'ds', ds })
  }
  function hauTo(a: BT, t: Tu): BT {
    for (;;) {
      if (an('(')) {
        const ds = doiSo()
        a = moi(t, { k: 'goi', ham: a, ds, ten: new Map() })
      } else if (an('[')) {
        const i = bieuThuc()
        can(']')
        a = moi(t, { k: 'chiso', a, i })
      } else if (la('.') || (cpp && la('->'))) {
        const mui = tu[p++].v === '->'
        const ten = canTen('tên trường hoặc tên hàm sau dấu chấm')
        a = moi(t, { k: 'cham', a, ten: ten.v, mui })
      } else if (la('++') || la('--')) {
        const op = tu[p++].v
        a = moi(t, { k: 'tang', op, truoc: false, a })
      } else return a
    }
  }
  function goc(): BT {
    const t = nay()
    p++
    switch (t.k) {
      case 'so':
        return moi(t, { k: 'so', v: t.so!, thuc: !!t.thuc, chu: t.v, duoi: t.duoi })
      case 'chuoi': {
        let v = t.v
        // C++ nối các chuỗi đứng cạnh nhau.
        while (cpp && nay().k === 'chuoi') v += tu[p++].v
        return moi(t, { k: 'chuoi', v })
      }
      case 'kitu':
        return moi(t, { k: 'kitu', v: t.v })
      case 'ten': {
        if (t.v === 'true' || t.v === 'false') return moi(t, { k: 'dung', v: t.v === 'true' })
        if (t.v === (cpp ? 'nullptr' : 'null') || (cpp && t.v === 'NULL')) return moi(t, { k: 'rong' })
        if (t.v === 'True' || t.v === 'False') throw new LoiMa(`${cpp ? 'C++' : 'Java'} viết thường: ${t.v.toLowerCase()}.`, t.dong, { sua: { dong: t.dong, cot: t.cot, bo: t.v.length, chen: t.v.toLowerCase(), ten: `Đổi thành ${t.v.toLowerCase()}` } })
        if (cpp && t.v === 'std' && la('::')) {
          p++
          return goc()
        }
        if (cpp && t.v === 'ios' && la('::')) {
          p++
          const m = canTen('tên')
          return moi(t, { k: 'ten', ten: 'ios::' + m.v })
        }
        if (cpp && (t.v === 'static_cast' || t.v === 'numeric_limits')) {
          can('<')
          const kieu = docKieu()
          can('>')
          can('(')
          const a = bieuThuc()
          can(')')
          return moi(t, { k: 'ep', kieu, a })
        }
        if (cpp && t.v === 'sizeof') {
          can('(')
          if (laKieu()) {
            const kieu = docKieu()
            can(')')
            return moi(t, { k: 'goi', ham: moi(t, { k: 'ten', ten: 'sizeof' }), ds: [], ten: new Map(), kieu })
          }
          const a = bieuThuc()
          can(')')
          return moi(t, { k: 'goi', ham: moi(t, { k: 'ten', ten: 'sizeof' }), ds: [a], ten: new Map() })
        }
        // double(a), int(x): ép kiểu viết như gọi hàm.
        if (cpp && t.v in kieuGoc && la('(')) {
          p++
          const ds = doiSo()
          if (t.v === 'string') return moi(t, { k: 'goi', ham: moi(t, { k: 'ten', ten: 'string' }), ds, ten: new Map() })
          if (ds.length !== 1) throw new LoiMa(`${t.v}(...) cần đúng một giá trị trong ngoặc.`, t.dong)
          return moi(t, { k: 'ep', kieu: { k: kieuGoc[t.v] }, a: ds[0] })
        }
        if (cpp && t.v === 'vector' && la('<')) {
          p--
          const kieu = docKieu()
          can('(')
          return moi(t, { k: 'moi', kieu, ds: doiSo() })
        }
        if (cpp && (t.v === 'greater' || t.v === 'less') && la('<')) {
          p++
          if (!la('>')) docKieu()
          can('>')
          can('(')
          can(')')
          return moi(t, { k: 'ten', ten: t.v })
        }
        if (cpp && biet.has(t.v) && la('{')) {
          const d = danhSach()
          return moi(t, { k: 'moi', kieu: biet.get(t.v), dau_: d })
        }
        if (['if', 'else', 'for', 'while', 'switch', 'return', 'break', 'case'].includes(t.v)) throw new LoiMa(`"${t.v}" không đặt ở giữa biểu thức được.`, t.dong, { goiY: 'Có thể dòng phía trên còn viết dở.' })
        return moi(t, { k: 'ten', ten: t.v })
      }
      case 'dau':
        if (t.v === '(') {
          const e = bieuThuc()
          can(')')
          return { ...e, ngoac: true, dau: t.dau, cuoi: truoc().cuoi }
        }
        if (t.v === '{' && !cpp) throw new LoiMa('Danh sách { } chỉ dùng được ngay lúc khai báo mảng.', t.dong, { goiY: 'Chỗ khác thì viết new int[]{1, 2, 3}.' })
        break
    }
    p--
    const tr = truoc()
    if (tr.k === 'dau' && !['(', '{', ';', '}'].includes(tr.v)) throw new LoiMa(`Sau "${tr.v}" còn thiếu một giá trị.`, tr.dong, t.v === '=' ? { goiY: 'So sánh bằng viết là ==.' } : {})
    throw new LoiMa(`Không hiểu "${nhin(t)}" ở đây.`, t.dong)
  }

  // ---- Khai báo và câu lệnh ----
  function bienSau(kieu: Kieu & { hang?: boolean }, trongFor = false): KhaiBao[] {
    const ds: KhaiBao[] = []
    do {
      let k: Kieu = kieu
      let thamChieu = false
      if (ds.length && cpp) {
        // int *a, *b: dấu * đi theo từng tên.
        if (k.k === 'tro') k = k.con
        while (an('*')) k = { k: 'tro', con: k }
      }
      if (cpp && an('&')) thamChieu = true
      const t = canTen('tên biến')
      ktTen(t)
      if (trongFor && ds.length && !['=', ',', ';', '['].some((x) => la(x))) loiFor(tu[p - 2])
      const co: (BT | null)[] = []
      while (an('[')) {
        co.push(la(']') ? null : bieuThuc())
        can(']')
      }
      for (let i = 0; i < co.length; i++) k = { k: 'mang', con: k }
      const kb: KhaiBao = { ten: t.v, kieu: k, thamChieu, hang: kieu.hang, dong: t.dong, dau: t.dau, cuoi: t.cuoi }
      if (cpp && co.length) kb.co = co
      if (an('=')) kb.khoi = la('{') ? danhSach() : bieuThuc()
      else if (cpp && la('{')) kb.khoi = danhSach()
      else if (cpp && an('(')) kb.doi = doiSo()
      kb.cuoi = truoc().cuoi
      ds.push(kb)
    } while (an(','))
    return ds
  }
  function loiFor(t: Tu): never {
    throw new LoiMa('Ba phần trong ngoặc của for ngăn nhau bằng dấu ; chứ không phải dấu phẩy.', t.dong, { goiY: 'for (int i = 0; i < n; i++)', sua: { dong: t.dong, cot: t.cot, bo: 1, chen: ';', ten: 'Đổi , thành ;' } })
  }
  function ktTen(t: Tu): void {
    if (['if', 'else', 'for', 'while', 'do', 'switch', 'case', 'return', 'break', 'continue', 'class', 'struct', 'new', 'this', 'true', 'false', ...(cpp ? ['cin', 'cout'] : ['null'])].includes(t.v) || t.v in kieuGoc) throw new LoiMa(`"${t.v}" là từ riêng của ${cpp ? 'C++' : 'Java'} nên không đặt làm tên được.`, t.dong)
  }
  const khoi = (): Lenh[] => {
    if (!la('{')) {
      if (la(';')) {
        p++
        return []
      }
      return [lenh()]
    }
    p++
    const ds: Lenh[] = []
    while (!la('}')) {
      if (nay().k === 'het') throw new LoiMa('Thiếu dấu } để đóng khối lệnh.', truoc().dong)
      ds.push(lenh())
    }
    p++
    return ds
  }
  const dieuKien = (ten: string): BT => {
    if (!la('(')) throw new LoiMa(`Sau ${ten} phải có điều kiện đặt trong ngoặc tròn.`, truoc().dong, { goiY: `Viết ${ten} (điều kiện).` })
    p++
    const e = bieuThuc()
    can(')', `Thiếu dấu ) sau điều kiện của ${ten}.`)
    if (la(';') && ten !== 'do') throw new LoiMa(`Thừa dấu ; ngay sau ${ten} (...).`, nay().dong, { goiY: `Dấu ; ở đây làm ${ten} kết thúc luôn, khối lệnh bên dưới không còn thuộc về nó.`, sua: { dong: nay().dong, cot: nay().cot, bo: 1, chen: '', ten: 'Bỏ dấu ; thừa' } })
    return e
  }

  function lenh(): Lenh {
    const t = nay()
    const dong = t.dong
    if (an(';')) return { k: 'bo-qua', dong }
    if (la('{')) return { k: 'khoi', than: khoi(), dong }
    if (t.k === 'ten') {
      switch (t.v) {
        case 'if': {
          p++
          const dk = dieuKien('if')
          const dung = khoi()
          let sai: Lenh[] | undefined
          let elif = false
          if (la('elif')) throw new LoiMa(`${cpp ? 'C++' : 'Java'} viết "elif" thành else if.`, nay().dong, { sua: { dong: nay().dong, cot: nay().cot, bo: 4, chen: 'else if', ten: 'Đổi thành else if' } })
          if (an('else')) {
            elif = la('if')
            if (la('(')) throw new LoiMa('else không có điều kiện.', nay().dong, { goiY: 'Muốn kiểm tra thêm điều kiện thì viết else if (...).' })
            sai = khoi()
          }
          return { k: 'neu', dk, dung, sai, elif, dong }
        }
        case 'else':
          throw new LoiMa('Có else mà không có if đi trước nó.', dong, { goiY: 'Khối của if nhiều hơn một câu lệnh thì phải bọc trong { }.' })
        case 'while': {
          p++
          const dk = dieuKien('while')
          return { k: 'khi', dk, than: khoi(), dong }
        }
        case 'do': {
          p++
          const than = khoi()
          const dongDk = nay().dong
          if (!an('while')) throw new LoiMa('Sau khối của do phải có while (điều kiện);', truoc().dong)
          const dk = dieuKien('do')
          can(';')
          return { k: 'khi', dk, than, lamTruoc: true, dongDk, dong }
        }
        case 'for': {
          p++
          if (!an('(')) throw new LoiMa('Sau for phải có dấu ngoặc tròn (.', dong)
          let dau: Lenh | undefined
          if (!an(';')) {
            const tDau = nay()
            if (laKhaiBao()) {
              const kieu = docKieu()
              const thamChieu = cpp && la('&')
              if (nay().k === 'ten' || thamChieu) {
                const nho = p
                if (thamChieu) p++
                const ten = nay()
                if (ten.k === 'ten' && la(':', 1)) {
                  p += 2
                  const trong = bieuThuc()
                  can(')')
                  return { k: 'cho-moi', bien: { ten: ten.v, kieu, thamChieu, dong, dau: ten.dau, cuoi: ten.cuoi }, trong, than: khoi(), dong }
                }
                p = nho
              }
              dau = { k: 'khai', ds: bienSau(kieu, true), dong: tDau.dong }
            } else dau = { k: 'bt', e: bieuThuc(), dong: tDau.dong }
            if (la(',')) loiFor(nay())
            can(';')
          }
          const dk = la(';') ? undefined : bieuThuc()
          if (la(',')) loiFor(nay())
          can(';')
          const buoc: BT[] = []
          if (!la(')'))
            do buoc.push(bieuThuc())
            while (an(','))
          can(')', 'Thiếu dấu ) để đóng phần đầu của for.')
          if (la(';')) throw new LoiMa('Thừa dấu ; ngay sau for (...).', nay().dong, { goiY: 'Dấu ; ở đây làm vòng lặp chạy không, khối lệnh bên dưới chỉ chạy một lần.', sua: { dong: nay().dong, cot: nay().cot, bo: 1, chen: '', ten: 'Bỏ dấu ; thừa' } })
          return { k: 'cho', dau, dk, buoc, than: khoi(), dong }
        }
        case 'switch':
          return chon()
        case 'break':
          p++
          can(';')
          return { k: 'thoat', dong }
        case 'continue':
          p++
          can(';')
          return { k: 'tiep', dong }
        case 'return': {
          p++
          const e = la(';') ? undefined : la('{') ? danhSach() : bieuThuc()
          can(';')
          return { k: 'tra', e, dong }
        }
        case 'delete': {
          p++
          if (an('[')) can(']')
          const e = bieuThuc()
          can(';')
          return { k: 'xoa', e, dong }
        }
        case 'using':
          while (!la(';') && nay().k !== 'het') p++
          can(';')
          return { k: 'bo-qua', dong }
        case 'print':
          if (la('(', 1)) throw new LoiMa('print là cách in của Python.', dong, { goiY: cpp ? 'Trong C++ viết cout << ... << endl;' : 'Trong Java viết System.out.println(...);' })
      }
      if (laKhaiBao()) {
        const kieu = docKieu()
        const ds = bienSau(kieu)
        if (la('(') || (la('{') && !cpp)) throw new LoiMa('Không khai báo hàm bên trong một hàm khác được.', nay().dong)
        can(';')
        return { k: 'khai', ds, dong }
      }
    }
    const e = bieuThuc()
    can(';')
    return { k: 'bt', e, dong }
  }

  function chon(): Lenh {
    const dong = tu[p++].dong
    const e = dieuKien('switch')
    can('{', 'Sau switch (...) phải có dấu {.')
    const nhanh: NhanhChon[] = []
    let roi = true
    while (!an('}')) {
      const t = nay()
      let mau: BT[] | null = null
      if (an('default')) {
        /* nhánh còn lại */
      } else if (an('case')) {
        mau = []
        do mau.push(baNgoi())
        while (an(','))
      } else throw new LoiMa(`Trong switch chỉ có case và default, nhưng lại gặp "${nhin(t)}".`, t.dong)
      if (!cpp && an('->')) {
        roi = false
        nhanh.push({ mau, than: la('{') ? khoi() : [lenh()], dong: t.dong })
        continue
      }
      can(':', `Sau ${mau ? 'case và giá trị' : 'default'} phải có dấu hai chấm.`)
      const than: Lenh[] = []
      while (!la('case') && !la('default') && !la('}')) than.push(lenh())
      nhanh.push({ mau, than, dong: t.dong })
    }
    return { k: 'chon', e, nhanh, roi, dong }
  }

  // ---- Mức ngoài cùng ----
  const ct: ChuongTrinhC = { lop: new Map(), ham: [], toanCuc: [] }

  function thamSo(): KhaiBao[] {
    const ts: KhaiBao[] = []
    if (an(')')) return ts
    if (cpp && la('void') && la(')', 1)) {
      p += 2
      return ts
    }
    do {
      const dong = nay().dong
      if (!laKhaiBao() && nay().k === 'ten') throw new LoiMa(`Tham số "${nay().v}" chưa ghi kiểu dữ liệu.`, dong, { goiY: `Viết kiểu trước tên, vd int ${nay().v}.` })
      const kieu = docKieu()
      const thamChieu = cpp && an('&')
      const t = canTen('tên tham số')
      ktTen(t)
      let k: Kieu = kieu
      let soNgoac = 0
      while (an('[')) {
        if (!la(']')) bieuThuc()
        can(']')
        soNgoac++
      }
      for (let i = 0; i < soNgoac; i++) k = { k: 'mang', con: k }
      ts.push({ ten: t.v, kieu: k, thamChieu, hang: kieu.hang, dong, dau: t.dau, cuoi: t.cuoi })
    } while (an(','))
    can(')', 'Thiếu dấu ) để đóng danh sách tham số.')
    return ts
  }

  function lop(record: boolean): void {
    const dong = truoc().dong
    const ten = canTen('tên').v
    const l: LopC = { ten, truong: [], ham: [], tao: [], dong, record }
    if (record) {
      can('(')
      l.truong = thamSo()
    }
    ct.lop.set(ten, l)
    can('{', `Sau tên ${ten} phải có dấu {.`)
    while (!an('}')) {
      if (nay().k === 'het') throw new LoiMa(`Thiếu dấu } để đóng ${ten}.`, truoc().dong)
      if (an(';')) continue
      if (cpp && (la('public') || la('private') || la('protected')) && la(':', 1)) {
        p += 2
        continue
      }
      if (la('@')) {
        p += 2
        continue
      }
      let tinh = false
      let o = 0
      while (tu[p + o]?.k === 'ten' && BO_TRI.has(tu[p + o].v)) if (tu[p + o++].v === 'static') tinh = true
      if (la('class', o) || la('record', o) || la('struct', o)) {
        p += o + 1
        lop(tu[p - 1].v === 'record')
        an(';')
        continue
      }
      // Hàm tạo: tên trùng tên lớp rồi tới ngoặc.
      if (la(ten, o) && la('(', o + 1)) {
        p += o + 2
        const ts = thamSo()
        const khoiTao: [string, BT][] = []
        if (cpp && an(':'))
          do {
            const f = canTen('tên trường').v
            const dong2 = la('{')
            can(dong2 ? '{' : '(')
            khoiTao.push([f, bieuThuc()])
            can(dong2 ? '}' : ')')
          } while (an(','))
        l.tao.push({ ten, tra: { k: 'void' }, ts, than: khoi(), dong, tinh: false, khoiTao })
        continue
      }
      const dau = nay()
      const kieu = docKieu()
      if (nay().k === 'ten' && la('(', 1)) {
        const t = canTen('tên hàm')
        p++
        const ts = thamSo()
        an('const')
        if (la('throws')) while (!la('{')) p++
        const h: HamC = { ten: t.v, tra: kieu, ts, than: khoi(), dong: t.dong, tinh }
        // Hàm static của Java dùng như hàm thường, gọi ở đâu cũng được.
        if (tinh) ct.ham.push(h)
        else {
          if (!cpp && t.v === 'main') throw new LoiMa('Hàm main phải có chữ static: public static void main(String[] args).', dau.dong)
          l.ham.push(h)
        }
        continue
      }
      const ds = bienSau(kieu)
      can(';')
      if (tinh) ct.toanCuc.push(...ds)
      else l.truong.push(...ds)
    }
  }

  while (nay().k !== 'het') {
    const t = nay()
    if (t.k === 'dau' && t.v[0] === '#') {
      p++
      tienXuLy(t)
      continue
    }
    if (an(';')) continue
    if (la('using') || la('import') || la('package') || la('typedef')) {
      const lenhDau = tu[p++].v
      if (lenhDau === 'using' && la('=', 1)) {
        const ten = tu[p].v
        p += 2
        biet.set(ten, docKieu())
      } else if (lenhDau === 'typedef') {
        const k = docKieu()
        biet.set(canTen('tên kiểu mới').v, k)
      } else while (!la(';') && nay().k !== 'het' && nay().dong === t.dong) p++
      can(';')
      continue
    }
    let o = 0
    while (tu[p + o]?.k === 'ten' && BO_TRI.has(tu[p + o].v)) o++
    if (la('class', o) || la('record', o) || (la('struct', o) && la('{', o + 2))) {
      p += o + 1
      const record = tu[p - 1].v === 'record'
      lop(record)
      if (cpp) {
        if (la(';')) p++
        else throw new LoiMa(`Thiếu dấu ; sau dấu } của ${[...ct.lop.keys()].pop()}.`, truoc().dong, { goiY: 'Trong C++, khai báo struct kết thúc bằng };', sua: themVao(';') })
      }
      continue
    }
    if (!laKhaiBao()) throw new LoiMa(`"${nhin(t)}" đang nằm ngoài mọi hàm.`, t.dong, { goiY: cpp ? 'Câu lệnh phải nằm trong int main() { ... }.' : 'Câu lệnh phải nằm trong hàm main.' })
    const kieu = docKieu()
    if (nay().k === 'ten' && la('(', 1) && (laKieu(2) || la(')', 2) || la('const', 2) || (tu[p + 2]?.k === 'ten' && tu[p + 3]?.k === 'ten'))) {
      const ten = canTen('tên hàm')
      p++
      const ts = thamSo()
      if (cpp && an(';')) continue // khai báo trước, thân hàm ở dưới
      if (!la('{')) throw new LoiMa(`Hàm ${ten.v} cần phần thân đặt trong { }.`, ten.dong)
      ct.ham.push({ ten: ten.v, tra: kieu, ts, than: khoi(), dong: ten.dong, tinh: true })
      continue
    }
    ct.toanCuc.push(...bienSau(kieu))
    can(';')
  }
  return ct

  /** #define TEN giá_trị: thay tên bằng giá trị ở phần code phía sau. */
  function tienXuLy(t: Tu): void {
    if (!cpp) throw new LoiMa('Java không có dòng bắt đầu bằng #.', t.dong)
    const inc = /^#\s*include\s*(.*)$/.exec(t.v)
    if (inc) {
      if (!/^[<"][\w./+]+[>"]\s*(\/\/.*)?$/.test(inc[1].trim())) throw new LoiMa('Dòng #include viết chưa đúng.', t.dong, { goiY: 'Viết tên thư viện trong dấu < >, vd #include <iostream>.' })
      return
    }
    const def = /^#\s*define\s+([A-Za-z_]\w*)\s+(.+?)\s*(\/\/.*)?$/.exec(t.v)
    if (!def) return
    const thay = tachTu(def[2], 'cpp').filter((x) => x.k !== 'het')
    for (let i = p; i < tu.length; i++)
      if (tu[i].k === 'ten' && tu[i].v === def[1]) {
        const cu = tu[i]
        tu.splice(i, 1, ...thay.map((x) => ({ ...x, dong: cu.dong, cot: cu.cot, dau: cu.dau, cuoi: cu.cuoi })))
        i += thay.length - 1
      }
  }
}
