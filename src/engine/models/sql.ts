// Bộ chạy SQL nhỏ cho bài học: SELECT (WHERE, INNER JOIN, ORDER BY), INSERT, UPDATE, DELETE, ghi lại từng bước xét từng dòng. Thuần TS.
// Chỉ nhận đúng phần cú pháp có trong SGK Tin học 11; câu nào ngoài phạm vi thì báo lỗi chứ không đoán.

export type GiaTriSql = number | string
export interface BangSql {
  ten: string
  cot: readonly string[]
  hang: readonly (readonly GiaTriSql[])[]
  /** Tên cột khóa chính. */
  khoa?: string
}
export type Csdl = Readonly<Record<string, BangSql>>

export interface BuocSql {
  loai: 'lay' | 'noi' | 'loc' | 'chon' | 'xep' | 'them' | 'sua' | 'xoa' | 'xong' | 'loi'
  /** Dòng của câu lệnh đang có tác dụng, đếm từ 1. */
  dong: number
  bang: BangSql
  /** Dòng dữ liệu đang xét. */
  dang?: number
  /** Kết quả xét của từng dòng: giữ, bỏ, hay chưa xét. */
  giu?: readonly (boolean | undefined)[]
  /** Các ô vừa đổi, viết "dòng,cột". */
  moi?: readonly string[]
  giai: string
}
export interface KetQuaSql {
  buoc: BuocSql[]
  /** Bảng kết quả của SELECT, hoặc bảng sau khi cập nhật. */
  bang: BangSql
  csdl: Csdl
  loi?: string
}

interface The { chu: string; loai: 'ten' | 'so' | 'xau' | 'dau'; dong: number }
class LoiSql extends Error {}

function tachThe(cau: string): The[] {
  const kq: The[] = []
  const mau = /\s*(?:('(?:[^']|'')*')|(\d+(?:\.\d+)?)|([A-Za-z_]\w*(?:\.\w+)?)|(<>|<=|>=|[=<>(),*;]))/y
  let dong = 1
  let i = 0
  while (i < cau.length && cau.slice(i).trim()) {
    mau.lastIndex = i
    const m = mau.exec(cau)
    if (!m) throw new LoiSql(`Không hiểu chỗ "${cau.slice(i, i + 12).trim()}".`)
    dong += (m[0].match(/\n/g) ?? []).length
    i = mau.lastIndex
    if (m[4] === ';') continue
    kq.push(m[1] !== undefined ? { chu: m[1].slice(1, -1).replaceAll("''", "'"), loai: 'xau', dong } : m[2] !== undefined ? { chu: m[2], loai: 'so', dong } : { chu: m[3] ?? m[4], loai: m[3] ? 'ten' : 'dau', dong })
  }
  return kq
}

interface DieuKien { cot: string; phep: string; gt: GiaTriSql; laCot: boolean }
/** Điều kiện dạng (a AND b) OR (c AND d): danh sách các nhóm AND. */
type Loc = DieuKien[][]

const soSanh = (a: GiaTriSql, phep: string, b: GiaTriSql): boolean => {
  if (phep === '=') return a === b
  if (phep === '<>') return a !== b
  const d = typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), 'vi')
  return phep === '<' ? d < 0 : phep === '>' ? d > 0 : phep === '<=' ? d <= 0 : d >= 0
}
export const vietGt = (g: GiaTriSql): string => (typeof g === 'number' ? String(g) : `'${g}'`)

class May {
  private i = 0
  private readonly the: The[]
  private readonly db: Csdl
  readonly buoc: BuocSql[] = []
  constructor(the: The[], db: Csdl) {
    this.the = the
    this.db = db
  }
  private xem(k = 0): The | undefined {
    return this.the[this.i + k]
  }
  private la(...tu: string[]): boolean {
    return tu.every((t, k) => this.xem(k)?.loai !== 'xau' && this.xem(k)?.chu.toUpperCase() === t)
  }
  /** Đọc các từ khóa bắt buộc, trả về số dòng. */
  private can(...tu: string[]): number {
    if (!this.la(...tu)) throw new LoiSql(`Chờ từ khóa ${tu.join(' ')} nhưng gặp "${this.xem()?.chu ?? 'hết câu'}".`)
    const d = this.xem()!.dong
    this.i += tu.length
    return d
  }
  private ten(): string {
    const t = this.xem()
    if (t?.loai !== 'ten') throw new LoiSql(`Chờ một cái tên nhưng gặp "${t?.chu ?? 'hết câu'}".`)
    this.i++
    return t.chu
  }
  private giaTri(): GiaTriSql {
    const t = this.xem()
    if (t?.loai !== 'so' && t?.loai !== 'xau') throw new LoiSql(`Chờ một giá trị nhưng gặp "${t?.chu ?? 'hết câu'}".`)
    this.i++
    return t.loai === 'so' ? Number(t.chu) : t.chu
  }
  private danhSach<T>(doc: () => T): T[] {
    const kq = [doc()]
    while (this.la(',')) {
      this.i++
      kq.push(doc())
    }
    return kq
  }
  private bang(ten: string): BangSql {
    const b = this.db[ten]
    if (!b) throw new LoiSql(`Không có bảng tên ${ten}.`)
    return b
  }
  /** Vị trí cột theo tên đầy đủ (bảng.cột) hoặc tên ngắn; tên ngắn mà có ở hai bảng thì báo lỗi. */
  private cot(b: BangSql, ten: string): number {
    const vt = b.cot.flatMap((c, i) => (c === ten || (!ten.includes('.') && c.split('.').pop() === ten) || (ten.includes('.') && !c.includes('.') && `${b.ten}.${c}` === ten) ? [i] : []))
    if (vt.length === 0) throw new LoiSql(`Bảng ${b.ten} không có cột ${ten}.`)
    if (vt.length > 1) throw new LoiSql(`Cột ${ten} có ở cả hai bảng, phải ghi rõ tên bảng.`)
    return vt[0]
  }
  private docLoc(): Loc {
    const kq: Loc = [[]]
    for (;;) {
      const cot = this.ten()
      const phep = this.xem()
      if (phep?.loai !== 'dau' || !['=', '<>', '<', '>', '<=', '>='].includes(phep.chu)) throw new LoiSql(`Chờ phép so sánh nhưng gặp "${phep?.chu ?? 'hết câu'}".`)
      this.i++
      const laCot = this.xem()?.loai === 'ten'
      kq[kq.length - 1].push({ cot, phep: phep.chu, gt: laCot ? this.ten() : this.giaTri(), laCot })
      if (this.la('AND')) this.i++
      else if (this.la('OR')) {
        this.i++
        kq.push([])
      } else return kq
    }
  }
  private dung(b: BangSql, h: readonly GiaTriSql[], loc: Loc): boolean {
    return loc.some((n) => n.every((d) => soSanh(h[this.cot(b, d.cot)], d.phep, d.laCot ? h[this.cot(b, String(d.gt))] : d.gt)))
  }
  /** Xét từng dòng theo WHERE, ghi một bước cho mỗi dòng. */
  private loc(b: BangSql, loc: Loc, dong: number): boolean[] {
    const giu: (boolean | undefined)[] = b.hang.map(() => undefined)
    const dk = loc.map((n) => n.map((d) => ({ i: this.cot(b, d.cot), ten: d.cot.split('.').pop()! })))
    b.hang.forEach((h, k) => {
      giu[k] = this.dung(b, h, loc)
      const thay = [...new Map(dk.flat().map((d) => [d.i, `${d.ten} = ${vietGt(h[d.i])}`])).values()].join(', ')
      this.buoc.push({ loai: 'loc', dong, bang: b, dang: k, giu: [...giu], giai: `Dòng ${k + 1} có ${thay}: ${giu[k] ? 'thỏa điều kiện, giữ lại.' : 'không thỏa, bỏ qua.'}` })
    })
    return giu as boolean[]
  }
  private het(): void {
    if (this.xem()) throw new LoiSql(`Thừa phần "${this.xem()!.chu}" ở cuối câu.`)
  }

  chon(): KetQuaSql {
    const dChon = this.can('SELECT')
    const sao = this.la('*')
    if (sao) this.i++
    const ten = sao ? [] : this.danhSach(() => this.ten())
    const dLay = this.can('FROM')
    let b = this.bang(this.ten())
    this.buoc.push({ loai: 'lay', dong: dLay, bang: b, giai: `Lấy bảng ${b.ten}, có ${b.hang.length} dòng.` })
    if (this.la('INNER')) {
      const dNoi = this.can('INNER', 'JOIN')
      const b2 = this.bang(this.ten())
      this.can('ON')
      const x = this.ten()
      this.can('=')
      const y = this.ten()
      const [c1, c2] = x.startsWith(`${b.ten}.`) ? [x, y] : [y, x]
      const [i1, i2] = [this.cot(b, c1), this.cot(b2, c2)]
      const noi: BangSql = { ten: `${b.ten} + ${b2.ten}`, cot: [...b.cot.map((c) => `${b.ten}.${c}`), ...b2.cot.map((c) => `${b2.ten}.${c}`)], hang: [] }
      const ra: GiaTriSql[][] = []
      b.hang.forEach((h, k) => {
        const kh = b2.hang.filter((g) => g[i2] === h[i1])
        for (const g of kh) ra.push([...h, ...g])
        this.buoc.push({ loai: 'noi', dong: dNoi, bang: { ...noi, hang: [...ra] }, dang: ra.length - 1, giai: kh.length ? `Dòng ${k + 1} có ${c1.split('.').pop()} = ${vietGt(h[i1])}: ghép với dòng cùng mã ở ${b2.ten}.` : `Dòng ${k + 1} không tìm được dòng cùng mã, bỏ qua.` })
      })
      b = { ...noi, hang: ra }
    }
    let hang = b.hang
    if (this.la('WHERE')) {
      const d = this.can('WHERE')
      const giu = this.loc(b, this.docLoc(), d)
      hang = b.hang.filter((_, k) => giu[k])
    }
    let xep: { i: number; ten: string; giam: boolean; dong: number } | null = null
    if (this.la('ORDER')) {
      const d = this.can('ORDER', 'BY')
      const t = this.ten()
      const giam = this.la('DESC')
      if (giam || this.la('ASC')) this.i++
      xep = { i: this.cot(b, t), ten: t.split('.').pop()!, giam, dong: d }
    }
    this.het()
    if (xep) {
      const { i, giam } = xep
      hang = [...hang].sort((u, v) => (soSanh(u[i], '=', v[i]) ? 0 : soSanh(u[i], '<', v[i]) ? -1 : 1) * (giam ? -1 : 1))
      this.buoc.push({ loai: 'xep', dong: xep.dong, bang: { ...b, hang }, giai: `Xếp các dòng theo ${xep.ten}, ${giam ? 'giảm dần (DESC).' : 'tăng dần (ASC).'}` })
    }
    const vt = sao ? b.cot.map((_, i) => i) : ten.map((t) => this.cot(b, t))
    const kq: BangSql = { ten: 'Kết quả', cot: vt.map((i) => (new Set(vt.map((j) => b.cot[j].split('.').pop())).size === vt.length ? b.cot[i].split('.').pop()! : b.cot[i])), hang: hang.map((h) => vt.map((i) => h[i])) }
    this.buoc.push({ loai: 'chon', dong: dChon, bang: kq, giai: sao ? `Lấy mọi cột. Kết quả có ${hang.length} dòng.` : `Chỉ lấy ${vt.length > 1 ? `${vt.length} cột` : 'cột'} ${ten.map((t) => t.split('.').pop()).join(', ')}. Kết quả có ${hang.length} dòng.` })
    return { buoc: this.buoc, bang: kq, csdl: this.db }
  }

  them(): KetQuaSql {
    const d = this.can('INSERT', 'INTO')
    const b = this.bang(this.ten())
    this.buoc.push({ loai: 'lay', dong: d, bang: b, giai: `Mở bảng ${b.ten}, đang có ${b.hang.length} dòng.` })
    const dGt = this.can('VALUES')
    this.can('(')
    const gt = this.danhSach(() => this.giaTri())
    this.can(')')
    this.het()
    if (gt.length !== b.cot.length) throw new LoiSql(`Bảng có ${b.cot.length} cột nhưng đưa vào ${gt.length} giá trị.`)
    const ik = b.khoa ? b.cot.indexOf(b.khoa) : -1
    const trung = b.hang.findIndex((h) => h[ik] === gt[ik])
    if (trung >= 0) {
      this.buoc.push({ loai: 'loi', dong: dGt, bang: b, dang: trung, giai: `Từ chối: khóa chính ${b.khoa} = ${vietGt(gt[ik])} đã có ở dòng ${trung + 1}.` })
      return { buoc: this.buoc, bang: b, csdl: this.db, loi: `Trùng khóa chính ${b.khoa}.` }
    }
    const moi = { ...b, hang: [...b.hang, gt] }
    this.buoc.push({ loai: 'them', dong: dGt, bang: moi, dang: b.hang.length, moi: gt.map((_, i) => `${b.hang.length},${i}`), giai: `Thêm một dòng mới vào cuối bảng ${b.ten}.` })
    return { buoc: this.buoc, bang: moi, csdl: { ...this.db, [b.ten]: moi } }
  }

  sua(): KetQuaSql {
    const d = this.can('UPDATE')
    const b = this.bang(this.ten())
    this.buoc.push({ loai: 'lay', dong: d, bang: b, giai: `Mở bảng ${b.ten}.` })
    const dDat = this.can('SET')
    const cot = this.ten()
    const i = this.cot(b, cot)
    this.can('=')
    const gt = this.giaTri()
    const giu = this.la('WHERE') ? this.loc(b, (this.i++, this.docLoc()), this.the[this.i - 1].dong) : b.hang.map(() => true)
    this.het()
    const moi = { ...b, hang: b.hang.map((h, k) => (giu[k] ? h.map((v, j) => (j === i ? gt : v)) : h)) }
    const so = giu.filter(Boolean).length
    this.buoc.push({ loai: 'sua', dong: dDat, bang: moi, moi: giu.flatMap((g, k) => (g ? [`${k},${i}`] : [])), giai: so ? `Đổi ${cot} thành ${vietGt(gt)} ở ${so} dòng được giữ.` : 'Không có dòng nào thỏa điều kiện nên không đổi gì.' })
    return { buoc: this.buoc, bang: moi, csdl: { ...this.db, [b.ten]: moi } }
  }

  xoa(): KetQuaSql {
    const d = this.can('DELETE', 'FROM')
    const b = this.bang(this.ten())
    this.buoc.push({ loai: 'lay', dong: d, bang: b, giai: `Mở bảng ${b.ten}.` })
    const giu = this.la('WHERE') ? this.loc(b, (this.i++, this.docLoc()), this.the[this.i - 1].dong) : b.hang.map(() => true)
    this.het()
    const moi = { ...b, hang: b.hang.filter((_, k) => !giu[k]) }
    this.buoc.push({ loai: 'xoa', dong: d, bang: moi, giai: `Xóa ${b.hang.length - moi.hang.length} dòng thỏa điều kiện. Còn ${moi.hang.length} dòng.` })
    return { buoc: this.buoc, bang: moi, csdl: { ...this.db, [b.ten]: moi } }
  }

  chay(): KetQuaSql {
    if (this.la('SELECT')) return this.chon()
    if (this.la('INSERT')) return this.them()
    if (this.la('UPDATE')) return this.sua()
    if (this.la('DELETE')) return this.xoa()
    throw new LoiSql(`Câu lệnh phải bắt đầu bằng SELECT, INSERT, UPDATE hoặc DELETE.`)
  }
}

/** Chạy một câu SQL trên cơ sở dữ liệu, không làm đổi dữ liệu gốc. */
export function chaySql(db: Csdl, cau: string): KetQuaSql {
  const rong: BangSql = { ten: '', cot: [], hang: [] }
  let m: May | null = null
  try {
    m = new May(tachThe(cau), db)
    return m.chay()
  } catch (e) {
    if (!(e instanceof LoiSql)) throw e
    return { buoc: [...(m?.buoc ?? []), { loai: 'loi', dong: 1, bang: rong, giai: e.message }], bang: rong, csdl: db, loi: e.message }
  }
}
