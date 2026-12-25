// Model: dịch cây cú pháp C++/Java thành các hàm chạy được, có kiểm tra kiểu như trình biên dịch thật và kể lại từng bước. Thuần TS.
import type { BT, ChuongTrinhC, HamC, KhaiBao, Kieu, Lenh, LopC } from './cay.ts'
import { CanNhap, cong, gan, gon, LoiMa, loiChay, nhan, tru, type GT, type May, type O } from './coSo.ts'
import { BanGhi, chupGT, cungKieu, Day, dinhDang, inRa, laNguyen, laSo, laThuc, T, tenKieu, trongCode, Tro, type NguC } from './kieuC.ts'
import { goiHamSan, HANG_SAN, THU_VIEN } from './thuVienC.ts'
import { tinhDan } from './tinhDan.ts'

/** Biểu thức đã dịch: có cách tính và kiểu. */
export type E = BT & { f: () => GT; t: Kieu; thuan: boolean }
/** 0 đi tiếp, 1 break, 2 continue, 3 return. */
type Sig = 0 | 1 | 2 | 3
type Chay = () => Sig
interface Bien {
  ten: string
  kieu: Kieu
  o: number
  g: boolean
  hang: boolean
  /** Hằng số viết thẳng bằng số, để khai báo kích thước mảng. */
  so?: number
}
interface HamDich {
  h: HamC
  lop?: LopC
  soO: number
  than: Chay
  goc: number
}

/** Kiểu đứng sau chứa được mọi giá trị của kiểu đứng trước. */
const THU_BAC: Record<string, number> = { bool: 0, char: 1, int: 2, long: 3, float: 4, double: 5 }
const wrapInt = (x: number): number => x | 0
const wrapLong = (x: number | bigint): number | bigint => (typeof x === 'number' ? x : gon(BigInt.asIntN(64, x)))

export class DichC {
  readonly may: May
  readonly ngu: NguC
  readonly cpp: boolean
  private readonly ma: string
  private readonly ct: ChuongTrinhC
  private readonly ham = new Map<string, HamDich[]>()
  private readonly hamLop = new Map<string, Map<string, HamDich[]>>()
  private readonly taoLop = new Map<string, HamDich[]>()
  private pv: Map<string, Bien>[] = [new Map()]
  private soO = 0
  private dangG = true
  private lop?: LopC
  private hamNay?: HamC
  private traVe: GT
  /** Trạng thái của cout: fixed, setprecision, setw... */
  readonly man = { co: false, le: 6, rong: 0, trai: false, lap: ' ', chu: false }

  constructor(ct: ChuongTrinhC, ma: string, may: May, ngu: NguC) {
    this.ct = ct
    this.ma = ma
    this.may = may
    this.ngu = ngu
    this.cpp = ngu === 'cpp'
  }

  // ---- Tiện ích ----
  ten = (t: Kieu): string => tenKieu(t, this.ngu)
  nguon = (n: BT): string => this.ma.slice(n.dau, n.cuoi).replace(/\s+/g, ' ')
  private layLop = (ten: string): LopC => this.ct.lop.get(ten)!
  readonly xem = (t: Kieu) => (v: GT) => chupGT(v, t, this.ngu, this.layLop)
  loi(dong: number, loi: string, goiY?: string): never {
    throw new LoiMa(loi, dong, { goiY })
  }
  gt(n: BT, t: Kieu, f: () => GT, thuan = false): E {
    n.f = f
    n.t = t
    n.thuan = thuan
    return n as E
  }
  /** Chép giá trị: struct và vector của C++ là bản sao, Java dùng chung một đối tượng. */
  sao(v: GT): GT {
    if (!this.cpp) return v
    if (v instanceof Day) return new Day(v.o.map((o) => this.may.hop(this.sao(o.v))), this.may.idMoi(), v.con)
    if (v instanceof BanGhi) return new BanGhi(v.ten, v.o.map((o) => this.may.hop(this.sao(o.v))), this.may.idMoi())
    return v
  }
  /** Giá trị ban đầu của một ô. `rac`: C++ để trống biến cục bộ kiểu số. */
  macDinh(t: Kieu, rac: boolean): GT {
    if (t.k === 'string') return this.cpp ? '' : null
    if (this.cpp && t.k === 'vec') return new Day([], this.may.idMoi(), t.con)
    if (this.cpp && t.k === 'bg') return this.banGhiMoi(t.ten, rac)
    if (rac) return undefined
    return laSo(t) ? 0 : t.k === 'bool' ? false : null
  }
  banGhiMoi(ten: string, rac: boolean): BanGhi {
    const l = this.layLop(ten)
    const bg = new BanGhi(ten, l.truong.map(() => this.may.hop(undefined)), this.may.idMoi())
    l.truong.forEach((f, i) => {
      bg.o[i].v = f.khoi || f.co ? this.giaTriTruong(f, l) : this.macDinh(f.kieu, rac)
    })
    return bg
  }
  private nhoTruong = new Map<KhaiBao, () => GT>()
  private giaTriTruong(f: KhaiBao, l: LopC): GT {
    let g = this.nhoTruong.get(f)
    if (!g) {
      const luu = [this.pv, this.lop] as const
      this.pv = [this.pv[0]]
      this.lop = undefined
      g = this.khoiTao(f, !this.cpp)
      ;[this.pv, this.lop] = luu
      this.nhoTruong.set(f, g)
      void l
    }
    return g()
  }
  taoDay(con: Kieu, n: number, dong: number, gt: () => GT): Day {
    if (!(n >= 0)) throw loiChay(`Kích thước mảng là ${n}, không thể âm.`, dong)
    if (n > 200_000) throw loiChay(`Mảng ${n} phần tử lớn quá, Lăng chỉ chạy được mảng tới 200.000 phần tử.`, dong)
    return new Day(Array.from({ length: n }, () => this.may.hop(gt())), this.may.idMoi(), con)
  }
  private taoNhieuChieu(t: Kieu, co: (number | null)[], dong: number, rac: boolean): GT {
    if (t.k !== 'mang' || !co.length) return this.macDinh(t, rac)
    if (co[0] === null) return null
    return this.taoDay(t.con, co[0], dong, () => (co.length > 1 ? this.taoNhieuChieu(t.con, co.slice(1), dong, rac) : this.macDinh(t.con, rac)))
  }

  // ---- Tên biến ----
  private khaiBien(ten: string, kieu: Kieu, hang: boolean, dong: number): Bien {
    const pv = this.pv[this.pv.length - 1]
    const cu = pv.get(ten)
    if (cu) this.loi(dong, `Biến ${ten} đã được khai báo rồi.`, 'Muốn đổi giá trị thì gán thẳng, không ghi lại kiểu dữ liệu.')
    if (!this.cpp && this.pv.slice(1).some((p) => p.has(ten))) this.loi(dong, `Biến ${ten} đã được khai báo ở khối bên ngoài.`, 'Java không cho đặt trùng tên với biến đang dùng.')
    const b: Bien = { ten, kieu, o: this.soO++, g: this.dangG, hang }
    pv.set(ten, b)
    return b
  }
  private tim(ten: string): Bien | undefined {
    for (let i = this.pv.length - 1; i >= 0; i--) {
      const b = this.pv[i].get(ten)
      if (b) return b
    }
    return undefined
  }
  private hopBien(b: Bien): () => O {
    const { may } = this
    const { o } = b
    return b.g ? () => may.G.o[o] : () => may.K.o[o]
  }
  private hien(b: Bien, o: O): void {
    if (!this.may.vet || b.kieu.k === 'may-quet') return
    ;(b.g ? this.may.G : this.may.K).b.push({ ten: b.ten, kieu: this.ten(b.kieu), o, xem: this.xem(b.kieu) })
  }

  // ---- Đổi kiểu ----
  /** Đưa giá trị của `e` về kiểu `den`. `ro`: người viết ghi rõ phép ép kiểu. */
  doi(e: E, den: Kieu, viec: string, ro = false): () => GT {
    const { f, t: tu } = e
    if (den.k === 'auto' || cungKieu(tu, den)) return f
    const { cpp } = this
    const saiKieu = (goiY?: string): never => this.loi(e.dong, `${viec} cần kiểu ${this.ten(den)}, nhưng ${this.nguon(e)} có kiểu ${this.ten(tu)}.`, goiY)
    if (laSo(den) || den.k === 'bool') {
      if (tu.k === 'string') saiKieu(den.k === 'bool' ? undefined : den.k === 'char' ? 'Một kí tự viết trong nháy đơn, vd \'a\'.' : `Muốn đổi chữ thành số thì dùng ${cpp ? (laThuc(den) ? 'stod(...)' : 'stoi(...)') : laThuc(den) ? 'Double.parseDouble(...)' : 'Integer.parseInt(...)'}.`)
      if (!laSo(tu) && tu.k !== 'bool') saiKieu()
      if (!cpp && (tu.k === 'bool') !== (den.k === 'bool')) saiKieu(den.k === 'bool' ? 'Điều kiện trong Java phải là phép so sánh, vd n != 0.' : undefined)
      if (den.k === 'bool') return () => Number(f()) !== 0
      if (!cpp && !ro && THU_BAC[tu.k] > THU_BAC[den.k] && !(e.k === 'so' || (e.k === 'mot' && e.a.k === 'so') ? tu.k === 'int' && den.k === 'char' : false))
        saiKieu(`Giá trị có thể bị mất bớt khi đổi từ ${this.ten(tu)} sang ${this.ten(den)}. ${den.k === 'float' && e.k === 'so' ? `Thêm chữ f: ${this.nguon(e)}f.` : `Nếu đúng ý thì ép kiểu: (${this.ten(den)}) ${e.k === 'hai' && !e.ngoac ? `(${this.nguon(e)})` : this.nguon(e)}.`}`)
      if (!ro && laThuc(den) && e.k === 'hai' && e.op === '/' && laNguyen(tu)) this.may.nhac(e.dong, `${this.nguon(e)} chia hai số nguyên nên phần thập phân bị bỏ trước khi cất vào biến ${this.ten(den)}. Muốn giữ thì viết ${laSoNguyenViet(e.b) ? this.nguon(e.a) + ' / ' + this.nguon(e.b) + '.0' : '(double) ' + this.nguon(e.a) + ' / ' + this.nguon(e.b)}.`)
      if (cpp && !ro && laThuc(tu) && laNguyen(den) && e.k === 'so') this.may.nhac(e.dong, `Biến kiểu ${this.ten(den)} chỉ giữ được phần nguyên của ${this.nguon(e)}.`)
      return doiSo(f, tu, den)
    }
    if (den.k === 'string') {
      if (tu.k === 'rong' && !cpp) return f
      if (cpp && tu.k === 'char' && ro) return () => String.fromCharCode(f())
      saiKieu(tu.k === 'char' ? 'Chuỗi chữ viết trong nháy kép.' : laSo(tu) ? `Muốn đổi số thành chữ thì dùng ${cpp ? 'to_string(...)' : 'String.valueOf(...)'}, hoặc đặt giá trị trong nháy kép.` : undefined)
    }
    if (tu.k === 'rong') {
      if (den.k === 'tro' || (!cpp && (den.k === 'bg' || den.k === 'mang' || den.k === 'vec'))) return f
      saiKieu()
    }
    if (den.k === 'tro' && tu.k === 'mang' && cungKieu(den.con, tu.con)) {
      return () => {
        const d = f() as Day
        return new Tro(d.o[0], d, 0)
      }
    }
    if (den.k === 'tro' && tu.k !== 'tro') saiKieu(laNguyen(den.con) || den.con.k === tu.k ? 'Con trỏ cất địa chỉ. Lấy địa chỉ của biến bằng dấu &.' : undefined)
    if (tu.k === 'tro' && cungKieu(tu.con, den)) saiKieu('Muốn lấy giá trị ở nơi con trỏ chỉ tới thì thêm dấu * phía trước.')
    return saiKieu()
  }
  private dieuKien(b: BT, viec: string): E & { f: () => boolean } {
    const e = this.dich(b)
    if (b.k === 'gan' && b.op === '=') {
      if (!this.cpp && e.t.k !== 'bool') this.loi(b.dong, `${this.nguon(b)} là phép gán, không phải phép so sánh.`, 'So sánh bằng viết hai dấu: ==.')
      this.may.nhac(b.dong, `Trong ${viec}, ${this.nguon(b)} là phép gán. So sánh bằng phải viết ==.`)
    }
    if (this.cpp && b.k === 'hai' && ['<', '<=', '>', '>='].includes(b.op) && b.a.k === 'hai' && !b.a.ngoac && ['<', '<=', '>', '>='].includes(b.a.op)) this.may.nhac(b.dong, `C++ không hiểu ${this.nguon(b)} như trong Toán. Tách ra thành hai phép so sánh nối bằng &&.`)
    if (e.t.k === 'bool') return e
    if (!this.cpp) this.loi(b.dong, `Điều kiện của ${viec} phải là đúng hoặc sai, nhưng ${this.nguon(b)} có kiểu ${this.ten(e.t)}.`)
    if (e.t.k === 'tro') return { ...e, t: T.bool, f: () => e.f() !== null } as E
    return { ...e, t: T.bool, f: this.doi(e, T.bool, viec) } as E
  }
  /** Hai kiểu số gặp nhau thì tính theo kiểu nào. */
  chung(a: Kieu, b: Kieu): Kieu {
    if (a.k === 'double' || b.k === 'double') return T.double
    if (a.k === 'float' || b.k === 'float') return T.float
    return a.k === 'long' || b.k === 'long' ? T.long : T.int
  }

  // ---- Biểu thức ----
  dich(n: BT): E {
    const { cpp } = this
    switch (n.k) {
      case 'so': {
        const { v } = n
        if (n.duoi === 'f') return this.gt(n, T.float, () => Math.fround(Number(v)), true)
        if (n.thuc) return this.gt(n, T.double, () => v, true)
        if (n.duoi === 'l') return this.gt(n, T.long, () => v, true)
        if (typeof v === 'bigint' || v > 2147483648) {
          if (!cpp) this.loi(n.dong, `Số ${n.chu} lớn quá sức chứa của int (tối đa 2147483647).`, `Thêm chữ L ở cuối: ${n.chu}L.`)
          return this.gt(n, T.long, () => v, true)
        }
        return this.gt(n, T.int, () => v, true)
      }
      case 'chuoi':
        return this.gt(n, T.string, () => n.v, true)
      case 'kitu': {
        const c = n.v.charCodeAt(0)
        return this.gt(n, T.char, () => c, true)
      }
      case 'dung':
        return this.gt(n, T.bool, () => n.v, true)
      case 'rong':
        return this.gt(n, T.rong, () => null, true)
      case 'ten':
        return this.dichTen(n)
      case 'mot':
        return this.dichMot(n)
      case 'hai':
        return this.dichHai(n)
      case 'tang': {
        const a = this.dich(n.a)
        const o = this.hopSua(n.a, n.op)
        if (a.t.k === 'tro') {
          const d = n.op === '++' ? 1 : -1
          return this.gt(n, a.t, () => {
            const h = o()
            const cu = h.v
            h.v = this.dichTro(cu, d, n.dong)
            return n.truoc ? h.v : cu
          })
        }
        if (!laSo(a.t)) this.loi(n.dong, `${n.op} chỉ dùng cho biến kiểu số, ${this.nguon(n.a)} có kiểu ${this.ten(a.t)}.`)
        const mot = { k: 'so', v: 1, thuc: false, chu: '1', dong: n.dong, dau: n.dau, cuoi: n.dau } as BT
        const tinh = this.phepSo(n.op === '++' ? '+' : '-', a.t, this.dich(mot).t, n.dong)
        const ve = epSo(this.chung(a.t, T.int), a.t)
        return this.gt(n, a.t, () => {
          const h = o()
          const cu = this.doc(h, n.a)
          h.v = ve(tinh(cu, 1))
          return n.truoc ? h.v : cu
        })
      }
      case 'gan':
        return this.dichGan(n)
      case 'ba': {
        const dk = this.dieuKien(n.dk, 'phép ?')
        const a = this.dich(n.a)
        const b = this.dich(n.b)
        const t = cungKieu(a.t, b.t) ? a.t : laSo(a.t) && laSo(b.t) ? this.chung(a.t, b.t) : a.t.k === 'rong' ? b.t : b.t.k === 'rong' ? a.t : this.loi(n.dong, `Hai vế của phép ? : khác kiểu nhau: ${this.ten(a.t)} và ${this.ten(b.t)}.`)
        const fa = this.doi(a, t, 'Phép ?')
        const fb = this.doi(b, t, 'Phép ?')
        return this.gt(n, t, () => (dk.f() ? fa() : fb()), dk.thuan && a.thuan && b.thuan)
      }
      case 'chiso': {
        const a = this.dich(n.a)
        if (a.t.k === 'string') {
          if (!cpp) this.loi(n.dong, 'String trong Java không dùng ngoặc vuông.', `Viết ${this.nguon(n.a)}.charAt(${this.nguon(n.i)}).`)
          const i = this.chiSo(n.i)
          return this.gt(n, T.char, () => this.kiTu(a.f(), Number(i.f()), n.dong), a.thuan && i.thuan)
        }
        const con = this.kieuCon(a.t, n)
        const o = this.hopCua(n)!
        return this.gt(n, con, () => this.doc(o(), n), a.thuan && this.dich(n.i).thuan)
      }
      case 'cham': {
        if (n.a.k === 'ten' && !this.tim(n.a.ten)) {
          const hang = HANG_SAN[`${n.a.ten}.${n.ten}`]
          if (hang && !cpp) return this.gt(n, hang.t, () => hang.v, true)
          if (!cpp && this.ct.lop.has(n.a.ten)) return this.dichTen({ ...n, k: 'ten', ten: n.ten } as BT & { k: 'ten' })
        }
        const a = this.dich(n.a)
        if (a.t.k === 'mang' && n.ten === 'length' && !cpp) return this.gt(n, T.int, () => (this.coGiaTri(a.f(), n) as Day).o.length, a.thuan)
        if (a.t.k === 'string' && n.ten === 'length') this.loi(n.dong, 'length của chuỗi là một hàm, phải có cặp ngoặc.', `Viết ${this.nguon(n.a)}.length().`)
        const o = this.hopCua(n)!
        return this.gt(n, this.truongCua(n, a.t).kieu, () => this.doc(o(), n), a.thuan)
      }
      case 'ep': {
        const a = this.dich(n.a)
        if (n.kieu.k === 'string') this.loi(n.dong, 'Không ép kiểu sang chuỗi bằng cách này được.')
        return this.gt(n, n.kieu, this.doi(a, n.kieu, 'Phép ép kiểu', true), a.thuan)
      }
      case 'moi':
        return this.dichMoi(n)
      case 'goi':
        return this.dichGoi(n)
      case 'ds':
        return this.loi(n.dong, 'Danh sách trong { } chỉ dùng được lúc khai báo.')
      default:
        return this.loi(n.dong, `Lăng chưa hỗ trợ cách viết này: ${this.nguon(n)}.`)
    }
  }
  coGiaTri(v: GT, n: BT): GT {
    if (v === null) throw loiChay(`${this.nguon(n.k === 'cham' || n.k === 'chiso' ? n.a : n)} đang là null, chưa trỏ tới đối tượng nào.`, n.dong, 'Tạo đối tượng bằng new trước khi dùng (lỗi này tên là NullPointerException).')
    return v
  }
  /** Đọc hộp; hộp chưa có gì thì báo thay vì đưa ra giá trị rác. */
  private doc(o: O, n: BT): GT {
    if (o.v === undefined) throw loiChay(`${this.nguon(n)} chưa có giá trị mà đã đem ra dùng.`, n.dong, this.cpp ? 'C++ sẽ lấy một số rác còn sót trong ô nhớ. Hãy gán giá trị ban đầu, vd = 0.' : 'Hãy gán giá trị ban đầu ngay lúc khai báo.')
    return o.v
  }
  private chiSo(i: BT): E {
    const e = this.dich(i)
    if (!laNguyen(e.t)) this.loi(i.dong, `Chỉ số phải là số nguyên, nhưng ${this.nguon(i)} có kiểu ${this.ten(e.t)}.`)
    return e
  }
  kiTu(s: string, i: number, dong: number): number {
    if (this.cpp && /[^\0-\x7f]/.test(s)) throw loiChay('Trong C++, chữ có dấu chiếm nhiều ô liền nhau nên lấy từng kí tự sẽ ra chữ vỡ.', dong, 'Khi cần tách từng kí tự, hãy dùng chữ không dấu.')
    if (i < 0 || i >= s.length) throw loiChay(`Chuỗi "${s}" có ${s.length} kí tự, đánh số từ 0 tới ${s.length - 1}, không có vị trí ${i}.`, dong)
    return s.charCodeAt(i)
  }
  private kieuCon(t: Kieu, n: BT & { k: 'chiso' }): Kieu {
    if (t.k === 'vec' && !this.cpp) this.loi(n.dong, 'ArrayList không dùng ngoặc vuông.', `Viết ${this.nguon(n.a)}.get(${this.nguon(n.i)}).`)
    if (t.k === 'mang' || t.k === 'vec' || t.k === 'tro') return t.con
    return this.loi(n.dong, `${this.nguon(n.a)} có kiểu ${this.ten(t)}, không phải mảng nên không dùng [ ] được.`)
  }
  private truongCua(n: BT & { k: 'cham' }, t: Kieu): KhaiBao & { i: number } {
    let k = t
    if (this.cpp) {
      if (t.k === 'tro' && !n.mui) this.loi(n.dong, `${this.nguon(n.a)} là con trỏ nên phải dùng dấu ->.`, `Viết ${this.nguon(n.a)}->${n.ten}.`)
      if (t.k !== 'tro' && n.mui) this.loi(n.dong, `${this.nguon(n.a)} không phải con trỏ nên dùng dấu chấm.`, `Viết ${this.nguon(n.a)}.${n.ten}.`)
      if (t.k === 'tro') k = t.con
    }
    if (k.k !== 'bg') return this.loi(n.dong, `${this.nguon(n.a)} có kiểu ${this.ten(t)}, không có ${n.ten}.`)
    const l = this.layLop(k.ten)
    const i = l.truong.findIndex((f) => f.ten === n.ten)
    if (i < 0) {
      const g = gan(n.ten, l.truong.map((f) => f.ten))
      this.loi(n.dong, `${k.ten} không có trường tên "${n.ten}".`, g ? `Có phải bạn muốn viết ${g}?` : `Các trường đang có: ${l.truong.map((f) => f.ten).join(', ')}.`)
    }
    return { ...l.truong[i], i }
  }

  private dichTen(n: BT & { k: 'ten' }): E {
    const b = this.tim(n.ten)
    if (b) {
      const o = this.hopBien(b)
      return this.gt(n, b.kieu, () => this.doc(o(), n), true)
    }
    if (this.lop && !this.hamNay?.tinh) {
      if (n.ten === 'this') {
        const { may } = this
        const k: Kieu = { k: 'bg', ten: this.lop.ten }
        return this.cpp ? this.gt(n, { k: 'tro', con: k }, () => new Tro(may.K.o[0]), true) : this.gt(n, k, () => may.K.o[0].v, true)
      }
      const i = this.lop.truong.findIndex((f) => f.ten === n.ten)
      if (i >= 0) {
        const { may } = this
        return this.gt(n, this.lop.truong[i].kieu, () => this.doc(may.K.o[0].v.o[i], n), true)
      }
    }
    const hang = this.cpp ? HANG_SAN[n.ten] : undefined
    if (hang) return this.gt(n, hang.t, () => hang.v, true)
    return this.khongBiet(n)
  }
  private khongBiet(n: BT & { k: 'ten' }): never {
    const thay = { print: this.cpp ? 'cout << ... << endl;' : 'System.out.println(...);', input: this.cpp ? 'cin >> bien;' : 'Scanner', True: 'true', False: 'false', None: this.cpp ? 'nullptr' : 'null', system: 'System', string: 'String', len: this.cpp ? '.size()' : '.length' }[n.ten]
    if (thay) this.loi(n.dong, `${this.cpp ? 'C++' : 'Java'} không có "${n.ten}".`, `Dùng ${thay}`)
    const cac = [...this.pv.flatMap((p) => [...p.keys()]), ...(this.lop?.truong.map((f) => f.ten) ?? []), ...this.ham.keys(), ...(this.cpp ? ['cout', 'cin', 'endl', 'getline', 'sqrt', 'pow', 'abs', 'max', 'min'] : ['System', 'Math'])]
    const g = gan(n.ten, cac)
    const dong = this.ma.slice(0, n.dau).lastIndexOf('\n') + 1
    throw new LoiMa(`Chưa có biến nào tên "${n.ten}".`, n.dong, g ? { goiY: `Có phải bạn muốn viết ${g}?`, sua: { dong: n.dong, cot: n.dau - dong, bo: n.ten.length, chen: g, ten: `Đổi thành ${g}` } } : { goiY: `Khai báo trước khi dùng, vd int ${n.ten} = 0;` })
  }

  /** Cái hộp mà biểu thức chỉ tới, hoặc null nếu biểu thức chỉ là một giá trị. */
  hopCua(n: BT): (() => O) | null {
    const { may } = this
    switch (n.k) {
      case 'ten': {
        const b = this.tim(n.ten)
        if (b) return this.hopBien(b)
        const i = this.lop && !this.hamNay?.tinh ? this.lop.truong.findIndex((f) => f.ten === n.ten) : -1
        if (i >= 0) return () => may.K.o[0].v.o[i]
        return null
      }
      case 'chiso': {
        const a = this.dich(n.a)
        if (a.t.k === 'string') return null
        this.kieuCon(a.t, n)
        const i = this.chiSo(n.i)
        const laTro = a.t.k === 'tro'
        return () => {
          const v = this.coGiaTri(a.f(), n)
          const j = Number(i.f())
          if (laTro) return this.toi(this.dichTro(v, j, n.dong), n)
          const o = (v as Day).o[j]
          if (!o) {
            const dai = (v as Day).o.length
            throw loiChay(dai ? `${this.nguon(n.a)} có ${dai} phần tử, đánh số từ 0 tới ${dai - 1}, không có vị trí ${j}.` : `${this.nguon(n.a)} đang rỗng, chưa có phần tử nào.`, n.dong, j === dai ? 'Phần tử cuối nằm ở vị trí (số phần tử - 1).' : undefined)
          }
          return o
        }
      }
      case 'cham': {
        const a = this.dich(n.a)
        const { i } = this.truongCua(n, a.t)
        if (a.t.k === 'tro') return () => (this.toi(a.f(), n.a).v as BanGhi).o[i]
        return () => (this.coGiaTri(a.f(), n) as BanGhi).o[i]
      }
      case 'mot': {
        if (n.op !== '*') return null
        const a = this.dich(n.a)
        if (a.t.k === 'mang') return () => (a.f() as Day).o[0]
        if (a.t.k !== 'tro') return null
        return () => this.toi(a.f(), n.a)
      }
      default:
        return null
    }
  }
  /** Đi theo con trỏ. */
  toi(v: Tro | null, n: BT): O {
    if (v === null) throw loiChay(`Con trỏ ${this.nguon(n)} đang là nullptr, chưa chỉ tới đâu cả.`, n.dong, 'Cho nó địa chỉ của một biến trước, vd p = &x;')
    if (!v.o) throw loiChay(`Con trỏ ${this.nguon(n)} đang chỉ ra ngoài mảng.`, n.dong)
    return v.o
  }
  dichTro(v: Tro | null, d: number, dong: number): Tro {
    if (v === null) throw loiChay('Không cộng trừ trên con trỏ nullptr được.', dong)
    if (!v.day) return d === 0 ? v : new Tro(undefined, undefined, v.i + d)
    return new Tro(v.day.o[v.i + d], v.day, v.i + d)
  }
  private hopSua(n: BT, viec: string): () => O {
    const goc = gocCua(n)
    if (goc) {
      const b = this.tim(goc.ten)
      if (b?.hang && (this.cpp || n.k === 'ten')) this.loi(n.dong, `${goc.ten} là hằng số nên không đổi giá trị được.`, `Nếu cần thay đổi thì bỏ chữ ${this.cpp ? 'const' : 'final'} lúc khai báo.`)
    }
    if (n.k === 'cham' && n.a.t?.k === 'bg' && this.layLop(n.a.t.ten).record) this.loi(n.dong, 'Trường của record không đổi được sau khi tạo.')
    const o = this.hopCua(n)
    if (!o) return this.loi(n.dong, `Bên trái dấu ${viec} phải là một biến, nhưng ${this.nguon(n)} là một giá trị.`, viec === '=' ? 'So sánh bằng viết là ==. Phép gán thì tên biến đứng bên trái.' : undefined)
    return o
  }

  private dichMot(n: BT & { k: 'mot' }): E {
    if (n.op === '&') {
      if (!this.cpp) this.loi(n.dong, 'Java không có phép lấy địa chỉ &.')
      const a = this.dich(n.a)
      const o = this.hopCua(n.a)
      if (!o) this.loi(n.dong, `Chỉ lấy được địa chỉ của một biến, ${this.nguon(n.a)} là một giá trị.`)
      if (n.a.k === 'chiso') {
        const day = this.dich(n.a.a)
        const i = this.dich(n.a.i)
        if (day.t.k !== 'tro') return this.gt(n, { k: 'tro', con: a.t }, () => new Tro(o!(), day.f(), Number(i.f())), a.thuan)
      }
      return this.gt(n, { k: 'tro', con: a.t }, () => new Tro(o!()), a.thuan)
    }
    const a = this.dich(n.a)
    if (n.op === '*') {
      if (a.t.k !== 'tro' && a.t.k !== 'mang') this.loi(n.dong, `Dấu * phía trước chỉ dùng cho con trỏ, ${this.nguon(n.a)} có kiểu ${this.ten(a.t)}.`)
      const o = this.hopCua(n)!
      return this.gt(n, (a.t as { con: Kieu }).con, () => this.doc(o(), n), a.thuan)
    }
    if (n.op === '!') {
      const b = this.dieuKien(n.a, 'phép !')
      return this.gt(n, T.bool, () => !b.f(), a.thuan)
    }
    if (!laSo(a.t)) this.loi(n.dong, `Dấu ${n.op} phía trước chỉ dùng cho số, ${this.nguon(n.a)} có kiểu ${this.ten(a.t)}.`)
    if (n.op === '~') return this.gt(n, a.t, () => tru(-1, a.f()), a.thuan)
    const t = a.t.k === 'char' ? T.int : a.t
    if (n.op === '+') return this.gt(n, t, a.f, a.thuan)
    return this.gt(n, t, laThuc(t) ? () => -a.f() : t.k === 'int' ? () => wrapInt(0 - a.f()) : () => wrapLong(tru(0, a.f())), a.thuan)
  }

  /** Phép tính trên hai số, theo đúng kiểu: int tràn thì vòng lại, chia nguyên thì bỏ phần dư. */
  phepSo(op: string, ta: Kieu, tb: Kieu, dong: number): (a: GT, b: GT) => GT {
    const t = this.chung(ta, tb)
    const { may, cpp } = this
    if (laThuc(t)) {
      const lam = t.k === 'float' ? Math.fround : (x: number) => x
      switch (op) {
        case '+':
          return (a, b) => lam(Number(a) + Number(b))
        case '-':
          return (a, b) => lam(Number(a) - Number(b))
        case '*':
          return (a, b) => lam(Number(a) * Number(b))
        case '/':
          return (a, b) => lam(Number(a) / Number(b))
        case '%':
          if (!cpp) return (a, b) => Number(a) % Number(b)
          return this.loi(dong, 'Phép % (chia lấy dư) trong C++ chỉ dùng cho số nguyên.')
        default:
          return this.loi(dong, `Phép ${op} chỉ dùng cho số nguyên.`)
      }
    }
    const bao0 = () => loiChay('Chia cho 0.', dong, 'Kiểm tra số chia khác 0 trước khi chia.')
    if (t.k === 'int') {
      const tran = (dung: number, that: number): number => {
        if (dung !== that) may.nhac(dong, `Kết quả đúng là ${dung}, vượt sức chứa của int (tối đa 2147483647) nên máy ghi nhầm thành ${that}. Dùng ${cpp ? 'long long' : 'long'} cho số lớn.`)
        return that
      }
      switch (op) {
        case '+':
          return (a, b) => tran(a + b, (a + b) | 0)
        case '-':
          return (a, b) => tran(a - b, (a - b) | 0)
        case '*':
          return (a, b) => {
            const that = Math.imul(a, b)
            return a * b === that ? that : tran(a * b, that)
          }
        case '/':
          return (a, b) => {
            if (b === 0) throw bao0()
            return (a / b) | 0
          }
        case '%':
          return (a, b) => {
            if (b === 0) throw bao0()
            return (a % b) | 0
          }
        case '&':
          return (a, b) => a & b
        case '|':
          return (a, b) => a | b
        case '^':
          return (a, b) => a ^ b
        case '<<':
          return (a, b) => a << b
        case '>>':
          return (a, b) => a >> b
      }
    }
    switch (op) {
      case '+':
        return (a, b) => wrapLong(cong(a, b))
      case '-':
        return (a, b) => wrapLong(tru(a, b))
      case '*':
        return (a, b) => wrapLong(nhan(a, b))
      case '/':
        return (a, b) => {
          if (Number(b) === 0) throw bao0()
          return typeof a === 'number' && typeof b === 'number' ? Math.trunc(a / b) + 0 : gon(BigInt(a) / BigInt(b))
        }
      case '%':
        return (a, b) => {
          if (Number(b) === 0) throw bao0()
          return typeof a === 'number' && typeof b === 'number' ? (a % b) + 0 : gon(BigInt(a) % BigInt(b))
        }
      case '&':
        return (a, b) => gon(BigInt(a) & BigInt(b))
      case '|':
        return (a, b) => gon(BigInt(a) | BigInt(b))
      case '^':
        return (a, b) => gon(BigInt(a) ^ BigInt(b))
      case '<<':
        return (a, b) => wrapLong(BigInt.asIntN(64, BigInt(a) << BigInt(b)))
      default:
        return (a, b) => gon(BigInt(a) >> BigInt(b))
    }
  }

  private dichHai(n: BT & { k: 'hai' }): E {
    const { op } = n
    const { cpp } = this
    if (op === '&&' || op === '||') {
      const a = this.dieuKien(n.a, `phép ${op}`)
      const b = this.dieuKien(n.b, `phép ${op}`)
      return this.gt(n, T.bool, op === '&&' ? () => a.f() && b.f() : () => a.f() || b.f(), a.thuan && b.thuan)
    }
    // cin >> a dùng làm điều kiện: còn đọc được thì đúng.
    if (cpp && op === '>>' && dauDay(n, '>>') === 'cin') {
      const doc = this.nhapCin(n)
      return this.gt(n, T.bool, () => {
        if (!this.may.conDuLieu() && !this.may.choGo()) return false
        doc()
        return true
      })
    }
    const a = this.dich(n.a)
    const b = this.dich(n.b)
    const thuan = a.thuan && b.thuan
    const { f: fa, t: ta } = a
    const { f: fb, t: tb } = b
    const sai = (goiY?: string): never => this.loi(n.dong, `Phép ${op} không dùng được giữa ${this.nguon(n.a)} (${this.ten(ta)}) và ${this.nguon(n.b)} (${this.ten(tb)}).`, goiY)
    if (ta.k === 'void' || tb.k === 'void') this.loi(n.dong, `${this.nguon(ta.k === 'void' ? n.a : n.b)} là hàm void, không trả về giá trị nào để tính tiếp.`)
    if (['==', '!=', '<', '>', '<=', '>='].includes(op)) {
      if (laSo(ta) && laSo(tb)) return this.gt(n, T.bool, soSanh(op, fa, fb), thuan)
      if (ta.k === 'string' && tb.k === 'string') {
        if (!cpp) {
          if (op === '==' || op === '!=') this.loi(n.dong, `Trong Java, ${op} giữa hai String so xem có phải cùng một đối tượng không, chứ không so nội dung chữ.`, `Viết ${op === '!=' ? '!' : ''}${this.nguon(n.a)}.equals(${this.nguon(n.b)}).`)
          sai('Dùng compareTo để so thứ tự của hai chuỗi.')
        }
        return this.gt(n, T.bool, soSanh(op, fa, fb), thuan)
      }
      if (op === '==' || op === '!=') {
        if (ta.k === 'bool' && (tb.k === 'bool' || (cpp && laSo(tb)))) return this.gt(n, T.bool, op === '==' ? () => Number(fa()) === Number(fb()) : () => Number(fa()) !== Number(fb()), thuan)
        const tro = (t: Kieu) => t.k === 'tro' || t.k === 'rong' || (!cpp && (t.k === 'bg' || t.k === 'mang' || t.k === 'vec' || t.k === 'string'))
        if (tro(ta) && tro(tb) && (ta.k === 'rong' || tb.k === 'rong' || cungKieu(ta, tb))) {
          const nhu = (x: GT, y: GT) => x === y || (x instanceof Tro && y instanceof Tro && x.o === y.o && (!!x.o || (x.day === y.day && x.i === y.i)))
          return this.gt(n, T.bool, op === '==' ? () => nhu(fa(), fb()) : () => !nhu(fa(), fb()), thuan)
        }
      }
      if (ta.k === 'tro' && tb.k === 'tro') return this.gt(n, T.bool, soSanh(op, () => fa().i, () => fb().i), thuan)
      if (cpp && ((ta.k === 'string' && tb.k === 'char') || (ta.k === 'char' && tb.k === 'string'))) sai('Một bên là chuỗi (nháy kép), một bên là kí tự (nháy đơn). Dùng cùng một loại nháy.')
      return sai()
    }
    if (op === '+' && (ta.k === 'string' || tb.k === 'string')) {
      if (cpp) {
        const chu = (e: E) => e.k === 'chuoi' || e.k === 'kitu'
        if (chu(a) && chu(b)) sai('C++ không cộng hai chuỗi viết sẵn. In nối tiếp thì dùng <<, còn muốn ghép thì cất một chuỗi vào biến string trước.')
        const doiChu = (t: Kieu, f: () => GT): (() => GT) => (t.k === 'string' ? f : t.k === 'char' ? () => String.fromCharCode(f()) : sai('Đổi số thành chữ bằng to_string(...) rồi mới cộng, hoặc in nối tiếp bằng <<.'))
        const x = doiChu(ta, fa)
        const y = doiChu(tb, fb)
        return this.gt(n, T.string, () => x() + y(), thuan)
      }
      return this.gt(n, T.string, () => this.chuJava(fa(), ta, n.dong) + this.chuJava(fb(), tb, n.dong), thuan)
    }
    // Con trỏ cộng trừ số nguyên, hoặc trừ nhau.
    if (cpp && (op === '+' || op === '-')) {
      const nhuTro = (e: E): (() => Tro) | null => (e.t.k === 'tro' ? e.f : e.t.k === 'mang' ? () => new Tro((e.f() as Day).o[0], e.f(), 0) : null)
      const pa = nhuTro(a)
      const pb = nhuTro(b)
      if (pa && laNguyen(tb)) return this.gt(n, { k: 'tro', con: (ta as { con: Kieu }).con }, () => this.dichTro(pa(), (op === '+' ? 1 : -1) * Number(fb()), n.dong), thuan)
      if (pb && laNguyen(ta) && op === '+') return this.gt(n, { k: 'tro', con: (tb as { con: Kieu }).con }, () => this.dichTro(pb(), Number(fa()), n.dong), thuan)
      if (pa && pb && op === '-') return this.gt(n, T.long, () => pa().i - pb().i, thuan)
    }
    if (!cpp && ta.k === 'bool' && tb.k === 'bool' && ['&', '|', '^'].includes(op)) return this.gt(n, T.bool, op === '&' ? () => Boolean(+fa() & +fb()) : op === '|' ? () => Boolean(+fa() | +fb()) : () => fa() !== fb(), thuan)
    const so = (t: Kieu) => laSo(t) || (cpp && t.k === 'bool')
    if (!so(ta) || !so(tb)) {
      const chua = ta.k === 'string' || tb.k === 'string'
      return sai(cpp && dauDay(n, '<<') === 'cout' ? 'Đặt phép tính trong ngoặc tròn trước khi in.' : chua ? `Đổi chuỗi thành số bằng ${cpp ? 'stoi(...)' : 'Integer.parseInt(...)'} rồi mới tính.` : undefined)
    }
    const la = (t: Kieu) => (t.k === 'bool' ? T.int : t)
    const f = this.phepSo(op, la(ta), la(tb), n.dong)
    const x = ta.k === 'bool' ? () => Number(fa()) : fa
    const y = tb.k === 'bool' ? () => Number(fb()) : fb
    return this.gt(n, this.chung(la(ta), la(tb)), () => f(x(), y()), thuan)
  }
  /** Java ghép chữ với bất cứ thứ gì. */
  chuJava(v: GT, t: Kieu, dong: number): string {
    if (t.k === 'bg' && v) {
      const l = this.layLop(t.ten)
      const h = this.hamLop.get(t.ten)?.get('toString')?.[0]
      if (h) return this.goiHam(h, [], v, dong)
      if (l.record) return `${t.ten}[${l.truong.map((f, i) => `${f.ten}=${this.chuJava(v.o[i].v, f.kieu, dong)}`).join(', ')}]`
    }
    if (t.k === 'vec' && v) return '[' + (v as Day).o.map((o) => this.chuJava(o.v, t.con, dong)).join(', ') + ']'
    return inRa(v, t, this.ngu)
  }

  private dichGan(n: BT & { k: 'gan' }): E {
    const { cpp } = this
    // s[i] = 'x' trong C++: thay một kí tự giữa chuỗi.
    if (cpp && n.a.k === 'chiso' && this.dich(n.a.a).t.k === 'string') {
      const o = this.hopSua(n.a.a, '=')
      const i = this.chiSo(n.a.i)
      const e = this.dich(n.b)
      if (n.op !== '=') this.loi(n.dong, `Lăng chưa hỗ trợ ${n.op} trên từng kí tự của chuỗi.`)
      const f = this.doi(e, T.char, 'Mỗi ô của chuỗi')
      return this.gt(n, T.char, () => {
        const h = o()
        const j = Number(i.f())
        this.kiTu(h.v, j, n.dong)
        const c = f()
        h.v = h.v.slice(0, j) + String.fromCharCode(c) + h.v.slice(j + 1)
        return c
      })
    }
    const a = this.dich(n.a)
    const o = this.hopSua(n.a, n.op)
    if (n.op === '=') {
      if (a.t.k === 'mang' && cpp) this.loi(n.dong, 'C++ không gán cả mảng một lần được.', 'Chép từng phần tử bằng vòng for, hoặc dùng vector.')
      const f = n.b.k === 'ds' ? this.tuDanhSach(n.b, a.t, null, n.dong) : this.doi(this.dich(n.b), a.t, `Biến ${this.nguon(n.a)}`)
      return this.gt(n, a.t, () => {
        const v = this.sao(f())
        o().v = v
        return v
      })
    }
    const op = n.op.slice(0, -1)
    const b = this.dich(n.b)
    if (a.t.k === 'string') {
      if (op !== '+') this.loi(n.dong, `${n.op} không dùng được cho chuỗi.`)
      if (cpp && b.t.k !== 'string' && b.t.k !== 'char') this.loi(n.dong, `Không cộng ${this.ten(b.t)} vào chuỗi được.`, 'Đổi số thành chữ bằng to_string(...).')
      return this.gt(n, a.t, () => {
        const them = this.chuJava(b.f(), b.t, n.dong)
        const h = o()
        return (h.v = this.doc(h, n.a) + them)
      })
    }
    if (a.t.k === 'tro' && laNguyen(b.t))
      return this.gt(n, a.t, () => {
        const h = o()
        return (h.v = this.dichTro(h.v, (op === '+' ? 1 : -1) * Number(b.f()), n.dong))
      })
    if (!laSo(a.t) || !laSo(b.t)) this.loi(n.dong, `${n.op} chỉ dùng cho số, ở đây là ${this.ten(a.t)} và ${this.ten(b.t)}.`)
    const f = this.phepSo(op, a.t, b.t, n.dong)
    const ve = epSo(this.chung(a.t, b.t), a.t)
    return this.gt(n, a.t, () => {
      const y = b.f()
      const h = o()
      return (h.v = ve(f(this.doc(h, n.a), y)))
    })
  }

  /** Danh sách { ... } thành giá trị của kiểu `t`. */
  private tuDanhSach(d: BT & { k: 'ds' }, t: Kieu, co: (number | null)[] | null, dong: number): () => GT {
    if (t.k === 'mang' || t.k === 'vec') {
      const con = t.con
      const conCo = co?.slice(1) ?? null
      const cac = d.ds.map((x) => (x.k === 'ds' ? this.tuDanhSach(x, con, conCo, dong) : this.doi(this.dich(x), con, 'Phần tử của mảng')))
      const n = co?.[0] ?? cac.length
      if (cac.length > n) this.loi(d.dong, `Mảng có ${n} ô nhưng được đưa ${cac.length} giá trị.`)
      return () => {
        const o = cac.map((f) => this.may.hop(this.sao(f())))
        while (o.length < n) o.push(this.may.hop(con.k === 'mang' && conCo ? this.taoNhieuChieu(con, conCo, dong, false) : this.macDinh(con, false)))
        return new Day(o, this.may.idMoi(), con)
      }
    }
    if (t.k === 'bg' && this.cpp) {
      const l = this.layLop(t.ten)
      if (l.tao.length) return this.dich({ k: 'moi', kieu: t, ds: d.ds, dong, dau: d.dau, cuoi: d.cuoi } as BT).f
      if (d.ds.length > l.truong.length) this.loi(d.dong, `${t.ten} có ${l.truong.length} trường nhưng được đưa ${d.ds.length} giá trị.`)
      const cac = d.ds.map((x, i) => (x.k === 'ds' ? this.tuDanhSach(x, l.truong[i].kieu, this.coTinh(l.truong[i]), dong) : this.doi(this.dich(x), l.truong[i].kieu, `Trường ${l.truong[i].ten}`)))
      return () => {
        const bg = this.banGhiMoi(t.ten, false)
        cac.forEach((f, i) => (bg.o[i].v = this.sao(f())))
        return bg
      }
    }
    if (d.ds.length === 1 && this.cpp) return this.doi(this.dich(d.ds[0]), t, 'Biến')
    if (!d.ds.length && this.cpp) return () => this.macDinh(t, false)
    return this.loi(d.dong, `Kiểu ${this.ten(t)} chỉ nhận một giá trị, không nhận danh sách { }.`)
  }

  private dichMoi(n: BT & { k: 'moi' }): E {
    const { may, cpp } = this
    const kt = n.kieu
    if (kt.k === 'may-quet') return this.gt(n, kt, () => 0)
    if (n.co) {
      if (cpp) {
        const con = (kt as { con: Kieu }).con
        const co = this.dich(n.co[0]!)
        return this.gt(n, { k: 'tro', con }, () => {
          const d = this.taoDay(con, Number(co.f()), n.dong, () => this.macDinh(con, true))
          if (may.vet) may.xinThem.push({ o: may.hop(d), kieu: this.ten({ k: 'mang', con }), xem: this.xem({ k: 'mang', con }), ten: 'ô xin thêm' })
          return new Tro(d.o[0], d, 0)
        })
      }
      if (n.dau_) return this.gt(n, kt, this.tuDanhSach(n.dau_ as BT & { k: 'ds' }, kt, null, n.dong))
      const co = n.co.map((c) => (c ? this.doi(this.dich(c), T.int, 'Kích thước mảng') : null))
      return this.gt(n, kt, () => this.taoNhieuChieu(kt, co.map((c) => (c ? c() : null)), n.dong, false))
    }
    if (n.dau_) return this.gt(n, kt, this.tuDanhSach(n.dau_ as BT & { k: 'ds' }, kt, null, n.dong))
    const ds = n.ds ?? []
    if (kt.k === 'vec') {
      if (!cpp) return this.gt(n, kt, () => new Day([], may.idMoi(), kt.con))
      return this.gt(n, kt, this.vectorMoi(kt, ds, n.dong))
    }
    if (kt.k === 'bg') {
      const lam = this.taoDoiTuong(kt.ten, ds, n.dong)
      if (!cpp || this.ma.slice(n.dau, n.dau + 3) !== 'new') return this.gt(n, kt, lam)
      return this.gt(n, { k: 'tro', con: kt }, () => this.xin(lam(), kt))
    }
    if (!cpp) this.loi(n.dong, `Không tạo ${this.ten(kt)} bằng new được.`)
    const f = ds.length ? this.doi(this.dich(ds[0]), kt, 'Giá trị ban đầu') : () => this.macDinh(kt, true)
    return this.gt(n, { k: 'tro', con: kt }, () => this.xin(f(), kt))
  }
  /** new của C++: xin một ô nhớ ngoài các biến. */
  private xin(v: GT, t: Kieu): Tro {
    const o = this.may.hop(v)
    if (this.may.vet) this.may.xinThem.push({ o, kieu: this.ten(t), xem: this.xem(t), ten: 'ô xin thêm' })
    return new Tro(o)
  }
  private vectorMoi(kt: Kieu & { k: 'vec' }, ds: BT[], dong: number): () => GT {
    if (!ds.length) return () => new Day([], this.may.idMoi(), kt.con)
    const a = this.dich(ds[0])
    if (ds.length === 1 && a.t.k === 'vec') return () => this.sao(a.f())
    const n = this.doi(a, T.int, 'Kích thước của vector')
    const g = ds[1] ? this.doi(this.dich(ds[1]), kt.con, 'Giá trị ban đầu') : () => this.macDinh(kt.con, false)
    return () => {
      const v = g()
      return this.taoDay(kt.con, n(), dong, () => this.sao(v))
    }
  }
  private taoDoiTuong(ten: string, ds: BT[], dong: number): () => GT {
    const l = this.layLop(ten)
    const cac = ds.map((d) => this.dich(d))
    if (!l.tao.length) {
      if (l.record) {
        if (cac.length !== l.truong.length) this.loi(dong, `${ten} cần ${l.truong.length} giá trị nhưng được đưa ${cac.length}.`)
        const fs = cac.map((c, i) => this.doi(c, l.truong[i].kieu, `Trường ${l.truong[i].ten}`))
        return () => {
          const bg = this.banGhiMoi(ten, false)
          fs.forEach((f, i) => (bg.o[i].v = f()))
          return bg
        }
      }
      if (cac.length) this.loi(dong, `${ten} chưa có hàm tạo nhận ${cac.length} giá trị.`, `Viết hàm tạo ${ten}(...) { ... }, hoặc tạo rỗng rồi gán từng trường.`)
      return () => this.banGhiMoi(ten, false)
    }
    const [h, doi] = this.chonHam(this.taoLop.get(ten)!, cac, `Hàm tạo ${ten}`, dong)
    return () => {
      const bg = this.banGhiMoi(ten, this.cpp)
      this.goiHam(h, doi.map((f) => f()), bg, dong)
      return bg
    }
  }

  // ---- Gọi hàm ----
  private chonHam(cac: HamDich[], ds: E[], ten: string, dong: number, hopTruyen?: (i: number) => () => O): [HamDich, (() => GT)[]] {
    const vua = cac.filter((h) => h.h.ts.length === ds.length)
    if (!vua.length) {
      const can = [...new Set(cac.map((h) => h.h.ts.length))].join(' hoặc ')
      this.loi(dong, `${ten} cần ${can} giá trị, nhưng được đưa ${ds.length}.`, cac[0].h.ts.length ? `Các tham số: ${cac[0].h.ts.map((t) => `${this.ten(t.kieu)} ${t.ten}`).join(', ')}.` : 'Hàm này không nhận giá trị nào, để ngoặc trống.')
    }
    const diem = (h: HamDich) => h.h.ts.reduce((d, t, i) => d + (cungKieu(t.kieu, ds[i].t) ? 0 : laSo(t.kieu) && laSo(ds[i].t) ? (THU_BAC[t.kieu.k] > THU_BAC[ds[i].t.k] ? 1 : 3) : 10), 0)
    const h = vua.reduce((a, b) => (diem(b) < diem(a) ? b : a))
    return [
      h,
      h.h.ts.map((t, i) => {
        if (!t.thamChieu) return this.doi(ds[i], t.kieu, `Tham số ${t.ten}`)
        const o = this.hopCua(ds[i])
        if (o && cungKieu(ds[i].t, t.kieu)) return o
        if (t.hang) {
          const f = this.doi(ds[i], t.kieu, `Tham số ${t.ten}`)
          return () => this.may.hop(f())
        }
        void hopTruyen
        return this.loi(ds[i].dong, `Tham số ${t.ten} có dấu & nên phải đưa vào một biến kiểu ${this.ten(t.kieu)}, không đưa ${this.nguon(ds[i])} được.`)
      }),
    ]
  }
  private goiHam(h: HamDich, vs: GT[], self: BanGhi | null, dong: number): GT {
    const { may } = this
    const k = { ten: '', o: new Array<O>(h.soO), b: [] as (typeof may.K)['b'], dong: h.h.dong }
    if (self) k.o[0] = { v: self, id: self.id }
    const { ts } = h.h
    const vet = may.vet !== null
    for (let i = 0; i < ts.length; i++) {
      const o = ts[i].thamChieu ? (vs[i] as O) : may.hop(this.sao(vs[i]))
      k.o[h.goc + i] = o
      if (vet) k.b.push({ ten: ts[i].ten, kieu: this.ten(ts[i].kieu) + (ts[i].thamChieu ? '&' : ''), o, xem: this.xem(ts[i].kieu) })
    }
    if (vet) {
      k.ten = `${h.h.ten}(${ts.map((t, i) => trongCode(ts[i].thamChieu ? vs[i].v : vs[i], t.kieu, this.ngu) ?? t.ten).join(', ')})`
      if (self) k.b.unshift({ ten: 'this', kieu: h.lop!.ten, o: k.o[0], xem: this.xem({ k: 'bg', ten: h.lop!.ten }) })
    }
    may.vaoKhung(k, dong)
    if (vet) may.ghi(h.h.dong, 'goi', ts.length ? `Vào hàm \`${k.ten}\`, tạo ${ts.length === 1 ? 'hộp' : 'các hộp'} ${ts.map((t) => `\`${t.ten}\``).join(', ')} riêng cho lần gọi này.` : `Vào hàm \`${k.ten}\`.`)
    this.traVe = undefined
    const s = h.than()
    const kq = this.traVe
    this.traVe = undefined
    if (s !== 3 && h.h.tra.k !== 'void') throw loiChay(`Hàm ${h.h.ten} phải trả về ${this.ten(h.h.tra)}, nhưng đã chạy hết mà không gặp return.`, h.h.dong, 'Kiểm tra xem mọi nhánh của if đều có return chưa.')
    if (vet && s !== 3 && h.h.ten !== 'main') may.ghi(may.K.dong, 'tra', `Hết hàm \`${k.ten}\`, các hộp của nó biến mất.`)
    may.raKhung()
    return kq
  }

  private dichGoi(n: BT & { k: 'goi' }): E {
    const { ham } = n
    const { may, cpp } = this
    if (ham.k === 'ten') {
      const trongLop = this.lop && this.hamLop.get(this.lop.ten)?.get(ham.ten)
      const cac = trongLop ?? this.ham.get(ham.ten)
      if (cac) {
        const ds = n.ds.map((d) => this.dich(d))
        const [h, doi] = this.chonHam(cac, ds, `Hàm ${ham.ten}`, n.dong)
        return this.gt(n, h.h.tra, () => {
          const vs = doi.map((f) => f())
          return this.goiHam(h, vs, trongLop ? may.K.o[0].v : null, n.dong)
        })
      }
      // Struct có hàm tạo: Diem(1, 2)
      if (cpp && this.ct.lop.has(ham.ten)) return this.gt(n, { k: 'bg', ten: ham.ten }, this.taoDoiTuong(ham.ten, n.ds, n.dong))
      const san = cpp ? goiHamSan(this, n, ham.ten) : null
      if (san) return san
      if (this.tim(ham.ten)) this.loi(n.dong, `${ham.ten} là biến, không phải hàm nên không có cặp ngoặc tròn.`)
      if (!cpp) {
        if (this.ct.lop.get('Main')?.ham.some((h) => h.ten === ham.ten)) this.loi(n.dong, `Hàm ${ham.ten} chưa có chữ static nên main không gọi thẳng được.`, `Viết static trước kiểu trả về của ${ham.ten}.`)
        const g = gan(ham.ten, this.ham.keys())
        const trong: Record<string, string> = { println: 'System.out.println(...)', print: 'System.out.print(...)', printf: 'System.out.printf(...)', sqrt: 'Math.sqrt(...)', pow: 'Math.pow(...)', abs: 'Math.abs(...)', max: 'Math.max(...)', min: 'Math.min(...)', input: 'Scanner', len: '.length' }
        this.loi(n.dong, `Không có hàm nào tên "${ham.ten}".`, trong[ham.ten] ? `Viết đầy đủ là ${trong[ham.ten]}.` : g ? `Có phải bạn muốn gọi ${g}?` : undefined)
      }
      const thay: Record<string, string> = { print: 'cout << ... << endl;', println: 'cout << ... << endl;', input: 'cin >> bien;', len: '.size()', range: 'for (int i = 0; i < n; i++)' }
      const g = gan(ham.ten, [...this.ham.keys(), ...THU_VIEN])
      this.loi(n.dong, `Không có hàm nào tên "${ham.ten}".`, thay[ham.ten] ? `C++ viết là ${thay[ham.ten]}` : g ? `Có phải bạn muốn gọi ${g}?` : 'Hàm phải được viết ở phía trên main, hoặc khai báo trước.')
    }
    if (ham.k === 'cham') {
      if (!cpp && ham.a.k === 'cham' && ham.a.a.k === 'ten' && ham.a.a.ten === 'System' && (ham.a.ten === 'out' || ham.a.ten === 'err')) return this.inJava(n, ham.ten)
      if (ham.a.k === 'ten' && !this.tim(ham.a.ten)) {
        if (!cpp && this.ct.lop.has(ham.a.ten) && this.ham.has(ham.ten)) return this.dichGoi({ ...n, ham: { ...ham, k: 'ten', ten: ham.ten } as BT })
        const san = goiHamSan(this, n, `${ham.a.ten}.${ham.ten}`)
        if (san) return san
        if (ham.a.ten === 'Sytem' || ham.a.ten === 'system') this.loi(n.dong, `"${ham.a.ten}" viết chưa đúng.`, 'Viết System, chữ S in hoa.')
      }
      if (ham.a.k === 'cham' && ham.a.a.k === 'ten' && gan(ham.a.a.ten, ['System']) && !this.tim(ham.a.a.ten)) this.loi(n.dong, `"${ham.a.a.ten}" viết chưa đúng.`, 'Viết System.out.println(...), chữ S in hoa.')
      const a = this.dich(ham.a)
      const k = cpp && a.t.k === 'tro' && ham.mui ? a.t.con : a.t
      if (k.k === 'bg') {
        const cac = this.hamLop.get(k.ten)?.get(ham.ten)
        const l = this.layLop(k.ten)
        if (!cac && l.record && !n.ds.length && l.truong.some((f) => f.ten === ham.ten)) return this.dich({ ...ham } as BT)
        if (!cac && !cpp && ham.ten === 'toString') return this.gt(n, T.string, () => this.chuJava(this.coGiaTri(a.f(), ham), k, n.dong))
        if (!cac) {
          const g = gan(ham.ten, this.hamLop.get(k.ten)?.keys() ?? [])
          this.loi(n.dong, `${k.ten} không có hàm tên "${ham.ten}".`, g ? `Có phải bạn muốn gọi ${g}?` : undefined)
        }
        const [h, doi] = this.chonHam(cac!, n.ds.map((d) => this.dich(d)), `Hàm ${ham.ten}`, n.dong)
        const lay = a.t.k === 'tro' ? () => this.toi(a.f(), ham.a).v : () => this.coGiaTri(a.f(), ham)
        return this.gt(n, h.h.tra, () => {
          const self = lay()
          return this.goiHam(h, doi.map((f) => f()), self, n.dong)
        })
      }
      const san = goiHamSan(this, n, ham.ten, a)
      if (san) return san
      this.loi(n.dong, `Kiểu ${this.ten(a.t)} không có hàm "${ham.ten}".`, a.t.k === 'mang' && ham.ten === 'length' ? 'length của mảng không có cặp ngoặc.' : a.t.k === 'mang' && cpp ? 'Mảng thường không nhớ số phần tử. Cất số phần tử vào một biến n, hoặc dùng vector.' : undefined)
    }
    return this.loi(n.dong, `${this.nguon(ham)} không phải là hàm.`)
  }

  private inJava(n: BT & { k: 'goi' }, ten: string): E {
    const { may } = this
    const ds = n.ds.map((d) => this.dich(d))
    if (ten === 'printf' || ten === 'format') {
      const f = this.dinhDangBang(ds, n.dong)
      return this.gt(n, T.void, () => may.in(f(), n.dong))
    }
    if (ten !== 'println' && ten !== 'print') this.loi(n.dong, `System.out không có hàm "${ten}".`, `Có phải bạn muốn viết ${gan(ten, ['println', 'print', 'printf']) ?? 'println'}?`)
    if (ds.length > 1) this.loi(n.dong, `${ten} chỉ nhận một giá trị.`, 'Ghép nhiều phần lại bằng dấu +, không dùng dấu phẩy.')
    if (ten === 'print' && !ds.length) this.loi(n.dong, 'print cần một giá trị để in.')
    const xuong = ten === 'println' ? '\n' : ''
    const e = ds[0]
    if (e?.t.k === 'void') this.loi(n.dong, `${this.nguon(e)} là hàm void, không trả về gì để in.`)
    return this.gt(n, T.void, e ? () => may.in(this.chuJava(e.f(), e.t, n.dong) + xuong, n.dong) : () => may.in(xuong, n.dong))
  }
  dinhDangBang(ds: E[], dong: number): () => string {
    if (ds[0]?.t.k !== 'string') this.loi(dong, 'Giá trị đầu tiên phải là chuỗi định dạng, vd "%d".')
    const con = ds.slice(1)
    return () => dinhDang(ds[0].f(), con.map((d) => ({ v: d.t.k === 'bg' || d.t.k === 'vec' ? this.chuJava(d.f(), d.t, dong) : d.f(), t: d.t.k === 'bg' || d.t.k === 'vec' ? T.string : d.t })), this.ngu, (l, g) => {
      throw loiChay(l, dong, g)
    })
  }

  // ---- cout, cin ----
  private inCout(n: BT): () => string {
    const phan: BT[] = []
    let x = n
    while (x.k === 'hai' && x.op === '<<' && !x.ngoac) {
      phan.unshift(x.b)
      x = x.a
    }
    const lam = phan.map((p) => this.inPhan(p))
    return () => {
      let s = ''
      for (const f of lam) s += f()
      return s
    }
  }
  private inPhan(p: BT): () => string {
    const { man } = this
    if (p.k === 'ten' && !this.tim(p.ten)) {
      const dat = (f: () => void) => () => {
        f()
        return ''
      }
      switch (p.ten) {
        case 'endl':
          return () => '\n'
        case 'flush':
          return () => ''
        case 'fixed':
          return dat(() => (man.co = true))
        case 'defaultfloat':
          return dat(() => (man.co = false))
        case 'left':
          return dat(() => (man.trai = true))
        case 'right':
          return dat(() => (man.trai = false))
        case 'boolalpha':
          return dat(() => (man.chu = true))
        case 'noboolalpha':
          return dat(() => (man.chu = false))
      }
    }
    if (p.k === 'goi' && p.ham.k === 'ten' && ['setprecision', 'setw', 'setfill'].includes(p.ham.ten) && p.ds.length === 1) {
      const e = this.dich(p.ds[0])
      const viec = p.ham.ten
      return () => {
        if (viec === 'setprecision') man.le = Number(e.f())
        else if (viec === 'setw') man.rong = Number(e.f())
        else man.lap = String.fromCharCode(e.f())
        return ''
      }
    }
    const e = this.dich(p)
    if (e.t.k === 'void') this.loi(p.dong, `${this.nguon(p)} là hàm void, không trả về gì để in.`, 'Gọi hàm đó riêng một dòng, không đặt trong cout.')
    if (e.t.k === 'vec' || e.t.k === 'bg') this.loi(p.dong, `cout không in thẳng cả ${e.t.k === 'vec' ? 'vector' : 'struct'} được.`, e.t.k === 'vec' ? 'Dùng vòng for để in từng phần tử.' : 'In từng trường, vd cout << a.ten.')
    if (p.k === 'hai' && !p.ngoac && ['==', '!=', '<', '>', '&&', '||'].includes(p.op)) this.loi(p.dong, 'Phép so sánh trong cout phải đặt trong ngoặc tròn.')
    return () => {
      const v = e.f()
      let s = laThuc(e.t) ? (man.co ? inCoDinh(v, man.le) : inGon(v, man.le)) : e.t.k === 'bool' && man.chu ? String(v) : e.t.k === 'mang' ? inRa(new Tro((v as Day).o[0]), { k: 'tro', con: e.t.con }, 'cpp') : inRa(v, e.t, 'cpp')
      if (man.rong) {
        s = man.trai ? s.padEnd(man.rong, man.lap) : s.padStart(man.rong, man.lap)
        man.rong = 0
      }
      return s
    }
  }
  private nhapCin(n: BT): () => string[] {
    const phan: BT[] = []
    let x = n
    while (x.k === 'hai' && x.op === '>>') {
      phan.unshift(x.b)
      x = x.a
    }
    const lam = phan.map((p) => {
      if (p.k === 'ten' && p.ten === 'endl') this.loi(p.dong, 'endl chỉ dùng với cout, không dùng với cin.')
      if (p.k === 'chuoi') this.loi(p.dong, 'cin chỉ đọc vào biến, không in chữ được.', 'Dùng cout << để in lời nhắc trước.')
      const e = this.dich(p)
      const o = this.hopSua(p, '>>')
      return () => {
        o().v = this.docGiaTri(e.t, 'cin', p.dong)
        return this.nguon(p)
      }
    })
    return () => lam.map((f) => f())
  }
  /** Đọc một giá trị theo kiểu, dùng chung cho cin, scanf và Scanner. */
  docGiaTri(t: Kieu, ai: string, dong: number): GT {
    const { may } = this
    if (t.k === 'char') return may.docKiTu().charCodeAt(0)
    if (t.k === 'mang' || t.k === 'vec' || t.k === 'bg' || t.k === 'tro') return this.loi(dong, `${ai} không đọc thẳng vào ${this.ten(t)} được.`, 'Đọc từng phần tử bằng vòng for.')
    const s = may.docTu()
    if (t.k === 'string') return s
    if (t.k === 'bool') return this.cpp ? s === '1' : s.toLowerCase() === 'true'
    const m = (laThuc(t) ? /^[+-]?(\d+\.?\d*([eE][+-]?\d+)?|\.\d+)/ : /^[+-]?\d+/).exec(s)
    if (!m || (!this.cpp && m[0].length < s.length)) throw loiChay(`${ai} đang chờ ${laThuc(t) ? 'một số' : 'một số nguyên'} nhưng nhận được "${s}".`, dong, /^[+-]?\d+,\d+$/.test(s) ? 'Trong code, phần thập phân viết bằng dấu chấm: 3.5.' : laNguyen(t) && /^\d+\.\d+$/.test(s) ? `Số có phần thập phân thì biến phải là ${this.ten(T.double)}.` : undefined)
    if (m[0].length < s.length) may.traLai(s.length - m[0].length)
    if (laThuc(t)) return t.k === 'float' ? Math.fround(Number(m[0])) : Number(m[0])
    const n = gon(BigInt(m[0].replace('+', '')))
    if (t.k === 'int' && (n > 2147483647 || n < -2147483648)) throw loiChay(`${m[0]} lớn quá sức chứa của int.`, dong, `Dùng ${this.ten(T.long)}.`)
    return n
  }

  // ---- Câu lệnh ----
  private khoi(ds: Lenh[], moPv = true): Chay {
    if (moPv) this.pv.push(new Map())
    const cac = ds.map((l) => this.lenh(l))
    if (moPv) this.pv.pop()
    const { may } = this
    const n = cac.length
    return () => {
      const k = may.K
      const cu = k.b.length
      for (let i = 0; i < n; i++) {
        const s = cac[i]()
        if (s) {
          k.b.length = Math.min(cu, k.b.length)
          return s
        }
      }
      if (moPv) k.b.length = cu
      return 0
    }
  }
  private tinh(e: BT): string[] {
    return tinhDan(e, { nguon: this.nguon, hien: (n, v) => trongCode(v, n.t!, this.ngu) })
  }
  private ke(v: GT, t: Kieu): string {
    const s = trongCode(v, t, this.ngu)
    return s === null ? (v instanceof Day ? `${v.o.length} phần tử` : t.k === 'string' ? `"${v}"` : `một ${this.ten(t)}`) : `\`${s}\``
  }

  private lenh(l: Lenh): Chay {
    const { may, cpp } = this
    const { dong } = l
    switch (l.k) {
      case 'bo-qua':
        return () => 0
      case 'khoi':
        return this.khoi(l.than)
      case 'khai': {
        const cac = l.ds.map((d) => this.khai(d))
        return () => {
          for (const f of cac) f()
          return 0
        }
      }
      case 'bt':
        return this.lenhBT(l.e, dong)
      case 'neu': {
        const dk = this.dieuKien(l.dk, 'if')
        const dung = this.khoi(l.dung)
        const sai = l.sai && this.khoi(l.sai)
        return () => {
          may.nhip(dong)
          const tinh = may.vet ? this.tinh(l.dk) : undefined
          const v = dk.f()
          if (tinh) may.ghi(dong, 'dk', `Hỏi: \`${this.nguon(l.dk)}\`? ${v ? 'Đúng, làm khối lệnh bên trong.' : sai ? (l.elif ? 'Sai, hỏi tiếp điều kiện sau.' : 'Sai, chuyển sang `else`.') : 'Sai, bỏ qua khối lệnh này.'}`, { tinh, dung: v })
          return v ? dung() : sai ? sai() : 0
        }
      }
      case 'khi': {
        const dk = this.dieuKien(l.dk, 'while')
        const than = this.khoi(l.than)
        const dongDk = l.dongDk ?? dong
        const hoi = (): boolean => {
          may.nhip(dongDk)
          const tinh = may.vet ? this.tinh(l.dk) : undefined
          const v = dk.f()
          if (tinh) may.ghi(dongDk, 'dk', `Hỏi: \`${this.nguon(l.dk)}\`? ${v ? (l.lamTruoc ? 'Đúng, quay lại làm thêm một lượt.' : 'Đúng, làm một lượt nữa.') : 'Sai, thoát khỏi vòng lặp.'}`, { tinh, dung: v })
          return v
        }
        return () => {
          if (!l.lamTruoc && !hoi()) return 0
          do {
            const s = than()
            if (s === 1) return 0
            if (s === 3) return 3
          } while (hoi())
          return 0
        }
      }
      case 'cho': {
        this.pv.push(new Map())
        const dau = l.dau ? this.lenh(l.dau) : undefined
        const dk = l.dk ? this.dieuKien(l.dk, 'for') : undefined
        const buoc = (l.buoc ?? []).map((b) => this.lenhBT(b, dong))
        const than = this.khoi(l.than)
        this.pv.pop()
        return () => {
          const k = may.K
          const cu = k.b.length
          dau?.()
          for (;;) {
            may.nhip(dong)
            if (dk) {
              const tinh = may.vet ? this.tinh(l.dk!) : undefined
              const v = dk.f()
              if (tinh) may.ghi(dong, 'dk', `Hỏi: \`${this.nguon(l.dk!)}\`? ${v ? 'Đúng, làm một lượt nữa.' : 'Sai, thoát khỏi vòng lặp.'}`, { tinh, dung: v })
              if (!v) break
            }
            const s = than()
            if (s === 1) break
            if (s === 3) return 3
            for (const b of buoc) b()
          }
          k.b.length = cu
          return 0
        }
      }
      case 'cho-moi': {
        const day = this.dich(l.trong)
        if (day.t.k !== 'mang' && day.t.k !== 'vec' && day.t.k !== 'string') this.loi(dong, `for kiểu này chỉ đi qua mảng${cpp ? ', vector hoặc chuỗi' : ' hoặc ArrayList'}, ${this.nguon(l.trong)} có kiểu ${this.ten(day.t)}.`)
        if (day.t.k === 'string' && !cpp) this.loi(dong, 'Java không đi thẳng qua từng kí tự của String được.', `Viết for (char c : ${this.nguon(l.trong)}.toCharArray()).`)
        const con: Kieu = day.t.k === 'string' ? T.char : (day.t as { con: Kieu }).con
        this.pv.push(new Map())
        const kieu = l.bien.kieu.k === 'auto' ? con : l.bien.kieu
        const b = this.khaiBien(l.bien.ten, kieu, !!l.bien.hang, dong)
        if (l.bien.thamChieu && !cungKieu(kieu, con)) this.loi(dong, `Biến ${l.bien.ten} phải cùng kiểu với phần tử (${this.ten(con)}).`)
        let nguonGT: GT
        const doi = this.doi({ ...l.trong, k: 'ten', ten: l.bien.ten, t: con, f: () => nguonGT, thuan: false } as E, kieu, `Biến ${b.ten}`)
        const than = this.khoi(l.than)
        this.pv.pop()
        return () => {
          const v = this.coGiaTri(day.f(), l.trong)
          const cac: O[] = v instanceof Day ? v.o : [...(v as string)].map((_, i) => may.hop(this.kiTu(v, i, dong)))
          const k = may.K
          const cu = k.b.length
          let luot = 0
          for (const o of cac) {
            may.nhip(dong)
            nguonGT = this.doc(o, l.trong)
            const h = l.bien.thamChieu ? o : may.hop(this.sao(doi()))
            k.o[b.o] = h
            k.b.length = cu
            this.hien(b, h)
            luot++
            if (may.vet) may.ghi(dong, 'lap', `Lượt ${luot}: \`${b.ten}\` nhận ${this.ke(h.v, kieu)}.`)
            const s = than()
            if (s === 1) break
            if (s === 3) return 3
          }
          k.b.length = cu
          if (may.vet) may.ghi(dong, 'lap', `Đã đi hết \`${this.nguon(l.trong)}\`, thoát khỏi vòng lặp.`)
          return 0
        }
      }
      case 'chon':
        return this.chon(l)
      case 'thoat':
        return () => {
          may.nhip(dong)
          if (may.vet) may.ghi(dong, 'khac', '`break`: thoát ra ngay.')
          return 1
        }
      case 'tiep':
        return () => {
          may.nhip(dong)
          if (may.vet) may.ghi(dong, 'khac', '`continue`: bỏ phần còn lại, sang lượt kế tiếp.')
          return 2
        }
      case 'tra': {
        const h = this.hamNay!
        if (!l.e) {
          if (h.tra.k !== 'void') this.loi(dong, `Hàm ${h.ten} phải trả về một giá trị kiểu ${this.ten(h.tra)}.`)
          return () => {
            may.nhip(dong)
            if (may.vet) may.ghi(dong, 'tra', '`return`: kết thúc hàm.')
            return 3
          }
        }
        if (h.tra.k === 'void') this.loi(dong, `Hàm ${h.ten} khai báo void nên không trả về giá trị.`, 'Đổi void thành kiểu của giá trị cần trả về.')
        const f = l.e.k === 'ds' ? this.tuDanhSach(l.e, h.tra, null, dong) : this.doi(this.dich(l.e), h.tra, `Hàm ${h.ten} trả về`)
        const e = l.e
        const laMain = h.ten === 'main'
        return () => {
          may.nhip(dong)
          const tinh = may.vet && e.k !== 'ds' ? this.tinh(e) : undefined
          const v = f()
          this.traVe = v
          if (may.vet) may.ghi(dong, 'tra', laMain ? 'Chương trình kết thúc êm đẹp.' : `Hàm \`${may.K.ten}\` trả về ${this.ke(v, h.tra)}.`, { tinh })
          return 3
        }
      }
      case 'xoa': {
        const e = this.dich(l.e)
        if (e.t.k !== 'tro') this.loi(dong, 'delete chỉ dùng cho con trỏ.')
        return () => {
          may.nhip(dong)
          const v = e.f() as Tro | null
          if (v) may.xinThem = may.xinThem.filter((x) => x.o !== v.o && x.o.v !== v.day)
          if (may.vet) may.ghi(dong, 'khac', `Trả lại ô nhớ mà \`${this.nguon(l.e)}\` đang chỉ tới.`)
          return 0
        }
      }
      default:
        return this.loi(dong, 'Lăng chưa hỗ trợ câu lệnh này.')
    }
  }

  private lenhBT(n: BT, dong: number): Chay {
    const { may, cpp } = this
    const vao = cpp ? dauDay(n, '<<') : undefined
    if (vao === 'cout' || vao === 'cerr') {
      if (n.k !== 'hai' || n.op !== '<<') this.loi(dong, 'Phép so sánh, phép logic hoặc ? : trong cout phải đặt trong ngoặc tròn.', 'Dấu << được làm trước các phép đó. Viết cout << (a > b) << endl;')
      const f = this.inCout(n)
      const so = phanChinh(n)
      return () => {
        may.nhip(dong)
        const tinh = may.vet && so ? this.tinh(so) : undefined
        const s = f()
        may.in(s, dong)
        if (may.vet) may.ghi(dong, 'in', keIn(s), { tinh })
        return 0
      }
    }
    if (vao === 'cin') this.loi(dong, 'cin đi với dấu >>, không phải <<.', 'Mũi tên chỉ chiều dữ liệu đi: cin >> n đưa số từ bàn phím vào n.')
    if (cpp && dauDay(n, '>>') === 'cout') this.loi(dong, 'cout đi với dấu <<, không phải >>.', 'Mũi tên chỉ chiều dữ liệu đi: cout << n đưa n ra màn hình.')
    if (cpp && dauDay(n, '>>') === 'cin') {
      const f = this.nhapCin(n)
      return () => {
        may.nhip(dong)
        const ten = f()
        if (may.vet) may.ghi(dong, 'nhap', `Đọc từ bàn phím, cất vào ${ten.map((t) => `\`${t}\``).join(', ')}.`)
        return 0
      }
    }
    if (n.k === 'hai' || n.k === 'ten' || n.k === 'so' || n.k === 'chuoi' || n.k === 'sanh') {
      this.dich(n)
      if (!cpp || n.k !== 'hai' || n.op === '==') this.loi(dong, `Dòng ${this.nguon(n)} chưa làm gì cả.`, n.k === 'hai' && n.op === '==' ? 'Dấu == là so sánh. Muốn gán thì dùng một dấu =.' : 'Có phải bạn muốn in ra, hoặc cất kết quả vào một biến?')
      may.nhac(dong, `Dòng ${this.nguon(n)} tính ra kết quả rồi bỏ đi, không in và không cất vào đâu.`)
    }
    const e = this.dich(n)
    if (n.k === 'gan' || n.k === 'tang') {
      const { a } = n
      const goc = n.k === 'gan' && n.op === '=' ? n.b : null
      const o = cpp && a.k === 'chiso' && a.a.t?.k === 'string' ? null : this.hopCua(a)
      const gop = n.k === 'gan' && !goc && o ? this.tinhGop(n, o) : undefined
      return () => {
        may.nhip(dong)
        if (!may.vet) {
          e.f()
          return 0
        }
        const tinh = goc ? this.tinh(goc) : gop?.()
        const cu = goc && goiHamTrong(goc) ? undefined : an(() => o?.().v)
        e.f()
        const moi = o?.().v
        const ten = this.nguon(a)
        may.ghi(dong, 'gan', !o ? `Thay một kí tự: \`${this.nguon(n)}\`.` : moi instanceof Tro && goc ? `\`${ten}\` ${this.keTro(goc)}.` : (moi instanceof Day || moi instanceof BanGhi) && goc && this.chungCho(goc) ? `\`${ten}\` chuyển sang chỉ tới cùng chỗ với \`${this.nguon(goc)}\`.` : cu === undefined || trongCode(cu, e.t, this.ngu) === null ? `Cất ${this.ke(moi, e.t)} vào \`${ten}\`.` : `\`${ten}\` đổi từ ${this.ke(cu, e.t)} thành ${this.ke(moi, e.t)}.`, { tinh })
        return 0
      }
    }
    const inRaMan = !cpp && n.k === 'goi' && n.ham.k === 'cham' && n.ham.a.k === 'cham' && n.ham.a.ten === 'out'
    const inC = cpp && n.k === 'goi' && n.ham.k === 'ten' && ['printf', 'puts'].includes(n.ham.ten) && !this.ham.has(n.ham.ten)
    const so = inRaMan && n.k === 'goi' && n.ds.length === 1 ? n.ds[0] : undefined
    return () => {
      may.nhip(dong)
      const dai = may.ra.length
      const tinh = may.vet && so ? this.tinh(so) : undefined
      e.f()
      if (may.vet) {
        if (inRaMan || inC) may.ghi(dong, 'in', keIn(may.ra.slice(dai)), { tinh })
        else may.ghi(dong, this.laNhap(n) ? 'nhap' : 'khac', this.laNhap(n) ? 'Đọc một dòng từ bàn phím.' : `Làm xong \`${this.nguon(n)}\`.`)
      }
      return 0
    }
  }
  private laNhap = (n: BT): boolean => n.k === 'goi' && ((n.ham.k === 'ten' && ['getline', 'scanf'].includes(n.ham.ten)) || (n.ham.k === 'cham' && n.ham.a.t?.k === 'may-quet'))
  /** Với a += b: kể thành a + b. */
  private tinhGop(n: BT & { k: 'gan' }, hop: () => O): () => string[] {
    const tinhDuoc = this.dich(n.b).thuan && laSo(n.a.t!) && laSo(n.b.t!)
    return () => this.keGop(n, hop, tinhDuoc)
  }
  private keGop(n: BT & { k: 'gan' }, hop: () => O, tinhDuoc: boolean | undefined): string[] {
    const a = trongCode(hop().v, n.a.t!, this.ngu)
    const b = this.tinh(n.b)
    if (a === null) return []
    const cuoi = b[b.length - 1]
    const op = n.op.slice(0, -1)
    const kq = [`${this.nguon(n.a)} ${op} ${n.b.k === 'hai' ? `(${b[0]})` : b[0]}`, `${a} ${op} ${/^-/.test(cuoi) || (n.b.k === 'hai' && /[ ]/.test(cuoi)) ? `(${cuoi})` : cuoi}`]
    const v = an(() => (tinhDuoc ? trongCode(epSo(this.chung(n.a.t!, n.b.t!), n.a.t!)(this.phepSo(op, n.a.t!, n.b.t!, n.dong)(hop().v, n.b.f!())), n.a.t!, this.ngu) : null))
    if (v) kq.push(v)
    return kq
  }

  private khoiTao(d: KhaiBao, khoi0: boolean): () => GT {
    let t = d.kieu
    if (d.co) {
      const hang = d.co.map((c) => (c ? this.doi(this.dich(c), T.int, 'Kích thước mảng') : null))
      if (d.khoi) {
        if (d.khoi.k !== 'ds') this.loi(d.dong, 'Mảng khởi tạo bằng danh sách trong { }.')
        const co = this.coTinh(d)
        return this.tuDanhSach(d.khoi as BT & { k: 'ds' }, t, co, d.dong)
      }
      if (hang.some((h) => !h)) this.loi(d.dong, `Mảng ${d.ten} chưa ghi số phần tử.`, `Viết số phần tử trong ngoặc, vd ${d.ten}[10].`)
      return () => this.taoNhieuChieu(t, hang.map((h) => h!()), d.dong, !khoi0)
    }
    if (d.doi) {
      if (t.k === 'vec') return this.vectorMoi(t, d.doi, d.dong)
      if (t.k === 'bg') return this.taoDoiTuong(t.ten, d.doi, d.dong)
      if (t.k === 'string' && d.doi.length === 2) return this.dich({ k: 'goi', ham: { k: 'ten', ten: 'string', dong: d.dong, dau: d.dau, cuoi: d.cuoi }, ds: d.doi, ten: new Map(), dong: d.dong, dau: d.dau, cuoi: d.cuoi } as BT).f
      if (d.doi.length !== 1) this.loi(d.dong, `Biến ${d.ten} cần đúng một giá trị ban đầu.`)
      return this.doi(this.dich(d.doi[0]), t, `Biến ${d.ten}`)
    }
    if (d.khoi) {
      if (d.khoi.k === 'ds') return this.tuDanhSach(d.khoi, t, null, d.dong)
      const e = this.dich(d.khoi)
      if (t.k === 'auto') {
        if (e.t.k === 'void') this.loi(d.dong, `${this.nguon(d.khoi)} không trả về giá trị nào.`)
        t = d.kieu = e.t
      }
      if (this.cpp && t.k === 'mang') this.loi(d.dong, 'Khai báo mảng trong C++ đặt ngoặc vuông sau tên biến.')
      return this.doi(e, t, `Biến ${d.ten}`)
    }
    if (t.k === 'auto') this.loi(d.dong, `Biến ${d.ten} khai báo ${this.cpp ? 'auto' : 'var'} thì phải gán giá trị ngay.`)
    if (t.k === 'void') this.loi(d.dong, 'Biến không thể có kiểu void.')
    if (!this.cpp && !khoi0) return () => undefined
    if (this.cpp && t.k === 'bg' && this.layLop(t.ten).tao.length) {
      if (!this.layLop(t.ten).tao.some((h) => !h.ts.length)) this.loi(d.dong, `${t.ten} cần giá trị khi tạo, vì hàm tạo của nó có tham số.`)
      return this.taoDoiTuong(t.ten, [], d.dong)
    }
    return () => this.macDinh(t, !khoi0)
  }
  private khai(d: KhaiBao): () => void {
    const { may } = this
    if (d.thamChieu) {
      if (!d.khoi) this.loi(d.dong, `Tham chiếu ${d.ten} phải gắn với một biến ngay lúc khai báo.`)
      const e = this.dich(d.khoi!)
      const o = this.hopCua(d.khoi!)
      if (!o) this.loi(d.dong, `Tham chiếu ${d.ten} phải gắn với một biến, ${this.nguon(d.khoi!)} là một giá trị.`)
      const b = this.khaiBien(d.ten, d.kieu.k === 'auto' ? e.t : d.kieu, !!d.hang, d.dong)
      return () => {
        may.nhip(d.dong)
        const h = o!()
        may.K.o[b.o] = h
        this.hien(b, h)
        if (may.vet) may.ghi(d.dong, 'gan', `\`${d.ten}\` là tên gọi thứ hai của \`${this.nguon(d.khoi!)}\`.`)
      }
    }
    const f = this.khoiTao(d, this.dangG || this.dangTinh)
    if (d.hang && !d.khoi && !d.doi && this.cpp) this.loi(d.dong, `Hằng số ${d.ten} phải được gán giá trị ngay khi khai báo.`)
    const b = this.khaiBien(d.ten, d.kieu, !!d.hang, d.dong)
    if (d.hang && d.khoi?.k === 'so') b.so = Number(d.khoi.v)
    const kh = this.dangG ? may.G : null
    return () => {
      if (!kh) may.nhip(d.dong)
      const tinh = may.vet && d.khoi && d.khoi.k !== 'ds' ? this.tinh(d.khoi) : undefined
      const v = f()
      const h = may.hop(d.khoi ? this.sao(v) : v)
      ;(kh ?? may.K).o[b.o] = h
      this.hien(b, h)
      if (may.vet && b.kieu.k !== 'may-quet') {
        const loai = d.khoi && this.laNhapSau(d.khoi) ? 'nhap' : 'gan'
        may.ghi(d.dong, loai, loai === 'nhap' ? `Đọc từ bàn phím, cất ${this.ke(h.v, b.kieu)} vào \`${d.ten}\`.` : h.v === undefined ? `Tạo hộp \`${d.ten}\` kiểu ${this.ten(b.kieu)}, chưa cất gì.` : d.hang ? `Tạo hằng số \`${d.ten}\` = ${this.ke(h.v, b.kieu)}, từ giờ không đổi được nữa.` : h.v instanceof Tro ? `Tạo con trỏ \`${d.ten}\`, ${this.keTro(d.khoi)}.` : (h.v instanceof Day || h.v instanceof BanGhi) && this.chungCho(d.khoi) ? `Tạo \`${d.ten}\` chỉ tới cùng chỗ với \`${this.nguon(d.khoi!)}\`, không chép ra bản mới.` : h.v instanceof Day || h.v instanceof BanGhi ? `Tạo \`${d.ten}\` gồm ${h.v.o.length} ô nhớ.` : `Tạo hộp \`${d.ten}\` kiểu ${this.ten(b.kieu)}, cất ${this.ke(h.v, b.kieu)} vào.`, { tinh })
      }
    }
  }
  /** Con trỏ nhận địa chỉ của ai. */
  private keTro(n?: BT): string {
    return n?.k === 'mot' && n.op === '&' ? `chỉ tới \`${this.nguon(n.a)}\`` : n?.k === 'ten' ? `chỉ tới cùng chỗ với \`${n.ten}\`` : 'cất một địa chỉ'
  }
  /** Java: gán mảng hoặc đối tượng có sẵn là chép mũi tên. */
  private chungCho = (n?: BT): boolean => !this.cpp && !!n && ['ten', 'chiso', 'cham'].includes(n.k)
  private laNhapSau(n: BT): boolean {
    if (this.laNhap(n)) return true
    return n.k === 'goi' && (n.ds.some((d) => this.laNhapSau(d)) || (n.ham.k === 'cham' && this.laNhapSau(n.ham.a)))
  }
  private dangTinh = false
  /** Kích thước mảng biết trước khi chạy: viết bằng số hoặc bằng hằng số. */
  private coTinh(d: KhaiBao): (number | null)[] | null {
    if (!d.co) return null
    return d.co.map((c) => {
      if (!c) return null
      const so = c.k === 'so' ? Number(c.v) : c.k === 'ten' ? this.tim(c.ten)?.so : undefined
      return so ?? this.loi(d.dong, `Mảng ${d.ten} có danh sách { } thì kích thước phải là một số hoặc một hằng số.`)
    })
  }

  private chon(l: Lenh & { k: 'chon' }): Chay {
    const { may } = this
    const e = this.dich(l.e)
    if (!laNguyen(e.t) && !(e.t.k === 'string' && !this.cpp)) this.loi(l.dong, `switch ${this.cpp ? 'của C++ chỉ nhận số nguyên hoặc kí tự' : 'nhận số nguyên, kí tự hoặc String'}, ${this.nguon(l.e)} có kiểu ${this.ten(e.t)}.`, 'Trường hợp này dùng if ... else if.')
    this.pv.push(new Map())
    const daCo = new Set<string>()
    const nhanh = l.nhanh.map((nh) => {
      const mau = nh.mau?.map((m) => {
        const x = this.dich(m)
        if (gocCua(m) && !(m.k === 'ten' && this.tim(m.ten)?.hang)) this.loi(nh.dong, `Sau case phải là một giá trị cố định, ${this.nguon(m)} là biến.`)
        if (m.k === 'hai') this.loi(nh.dong, 'case chỉ so bằng với một giá trị, không viết điều kiện được.', 'So sánh lớn bé thì dùng if.')
        const khoa = this.nguon(m)
        if (daCo.has(khoa)) this.loi(nh.dong, `case ${khoa} bị lặp lại hai lần.`)
        daCo.add(khoa)
        return this.doi(x, e.t, 'case')
      })
      return { mau, than: this.khoi(nh.than, !l.roi), dong: nh.dong, coLenh: nh.than.length > 0, chu: nh.mau?.map((m) => this.nguon(m)).join(', ') }
    })
    this.pv.pop()
    if (l.roi && l.nhanh.some((nh, i) => i < l.nhanh.length - 1 && nh.than.length && !ketThuc(nh.than))) {
      const nh = l.nhanh.find((x, i) => i < l.nhanh.length - 1 && x.than.length && !ketThuc(x.than))!
      may.nhac(nh.dong, 'Nhánh này không có break nên chạy xong sẽ đi tiếp vào nhánh ngay bên dưới.')
    }
    return () => {
      may.nhip(l.dong)
      const v = e.f()
      const cu = may.K.b.length
      let i = nhanh.findIndex((nh) => nh.mau?.some((m) => m() === v))
      const trung = i >= 0
      if (!trung) i = nhanh.findIndex((nh) => !nh.mau)
      if (may.vet) may.ghi(l.dong, 'dk', `\`${this.nguon(l.e)}\` đang là ${this.ke(v, e.t)}: ${trung ? `nhảy tới \`case ${nhanh[i].chu}\`.` : i >= 0 ? 'không khớp case nào, nhảy tới `default`.' : 'không khớp case nào, bỏ qua cả khối.'}`)
      if (i < 0) return 0
      let s: Sig = 0
      if (l.roi) for (; i < nhanh.length && !s; i++) s = nhanh[i].than()
      else s = nhanh[i].than()
      may.K.b.length = Math.min(cu, may.K.b.length)
      return s === 1 ? 0 : s
    }
  }

  // ---- Cả chương trình ----
  private dichHam(h: HamDich): void {
    this.pv = [this.pv[0], new Map()]
    this.dangG = false
    this.lop = h.lop
    this.hamNay = h.h
    this.soO = h.lop ? 1 : 0
    h.goc = this.soO
    for (const t of h.h.ts) this.khaiBien(t.ten, t.kieu, !!t.hang, t.dong)
    const khoiTao = (h.h.khoiTao ?? []).map(([ten, e]) => {
      const i = h.lop!.truong.findIndex((f) => f.ten === ten)
      if (i < 0) this.loi(h.h.dong, `${h.lop!.ten} không có trường tên "${ten}".`)
      return [i, this.doi(this.dich(e), h.lop!.truong[i].kieu, `Trường ${ten}`)] as const
    })
    const than = this.khoi(h.h.than ?? [], false)
    h.soO = this.soO
    const { may } = this
    h.than = khoiTao.length
      ? () => {
          for (const [i, f] of khoiTao) may.K.o[0].v.o[i].v = f()
          return than()
        }
      : than
  }
  chay(): void {
    const { may, ct, cpp } = this
    const moi = (h: HamC, lop?: LopC): HamDich => ({ h, lop, soO: 0, than: () => 0, goc: 0 })
    const them = (m: Map<string, HamDich[]>, h: HamDich) => {
      const cu = m.get(h.h.ten) ?? []
      if (cu.some((x) => x.h.ts.length === h.h.ts.length && x.h.ts.every((t, i) => cungKieu(t.kieu, h.h.ts[i].kieu)))) this.loi(h.h.dong, `Hàm ${h.h.ten} được viết hai lần.`)
      m.set(h.h.ten, [...cu, h])
    }
    for (const h of ct.ham) them(this.ham, moi(h))
    for (const l of ct.lop.values()) {
      const m = new Map<string, HamDich[]>()
      for (const h of l.ham) them(m, moi(h, l))
      this.hamLop.set(l.ten, m)
      this.taoLop.set(l.ten, l.tao.map((h) => moi(h, l)))
    }
    if (!cpp) for (const [ten] of this.ct.lop) if (['String', 'Scanner', 'Math', 'System'].includes(ten)) this.loi(1, `Đừng đặt tên lớp là ${ten}, Java đã dùng tên đó.`)
    const main = this.ham.get('main')?.[0]
    if (!main) this.loi(1, 'Chương trình chưa có hàm main.', cpp ? 'C++ bắt đầu chạy từ int main() { ... }.' : 'Java bắt đầu chạy từ public static void main(String[] args) { ... }.')
    const toanCuc = ct.toanCuc.map((d) => this.khai(d))
    for (const cac of [...this.ham.values(), ...[...this.hamLop.values()].flatMap((m) => [...m.values()]), ...this.taoLop.values()]) for (const h of cac) this.dichHam(h)
    // Biến toàn cục có sẵn trước khi main chạy, nên không kể thành bước riêng.
    const vet = may.vet
    may.K = may.G
    for (const f of toanCuc) f()
    if (vet) vet.length = 0
    may.K = { ten: '', o: [], b: [], dong: 1 }
    const k = { ten: 'main', o: new Array<O>(main!.soO), b: [], dong: main!.h.dong }
    may.vaoKhung(k, main!.h.dong)
    try {
      main!.than()
    } catch (l) {
      if (l instanceof RangeError) throw may.quaSau(may.K.dong)
      throw l
    }
  }
}

// ---- Hàm nhỏ ----
const laSoNguyenViet = (n: BT): boolean => n.k === 'so' && !n.thuc
function soSanh(op: string, a: () => GT, b: () => GT): () => boolean {
  switch (op) {
    case '==': return () => a() == b()
    case '!=': return () => a() != b()
    case '<': return () => a() < b()
    case '>': return () => a() > b()
    case '<=': return () => a() <= b()
    default: return () => a() >= b()
  }
}
/** Đổi giữa các kiểu số. */
export function epSo(tu: Kieu, den: Kieu): (v: GT) => GT {
  if (tu.k === den.k) return (v) => v
  switch (den.k) {
    case 'double':
      return Number
    case 'float':
      return (v) => Math.fround(Number(v))
    case 'char':
      return (v) => Number(BigInt.asUintN(16, BigInt(Math.trunc(Number(v)))))
    case 'int':
      return laThuc(tu) ? (v) => (Number.isNaN(v) ? 0 : Math.max(-2147483648, Math.min(2147483647, Math.trunc(v))) + 0) : (v) => (typeof v === 'number' && v === (v | 0) ? v : Number(BigInt.asIntN(32, BigInt(v))))
    case 'long':
      return laThuc(tu) ? (v) => (Number.isFinite(v) ? gon(BigInt(Math.trunc(v))) : 0) : (v) => v
    default:
      return (v) => v
  }
}
function doiSo(f: () => GT, tu: Kieu, den: Kieu): () => GT {
  if (tu.k === 'bool') return () => Number(f())
  const g = epSo(tu, den)
  return () => g(f())
}
/** cout << a << b: tên đứng đầu chuỗi phép. */
function dauDay(n: BT, op: string): string | undefined {
  let x = n
  let co = false
  while (x.k === 'hai' || x.k === 'ba') {
    if (x.k === 'hai' && x.op === op) co = true
    x = x.k === 'hai' ? x.a : x.dk
  }
  return co && x.k === 'ten' && ['cout', 'cin', 'cerr'].includes(x.ten) ? x.ten : undefined
}
/** Phần đáng kể nhất trong một lệnh cout: phép tính đầu tiên. */
function phanChinh(n: BT): BT | undefined {
  const phan: BT[] = []
  let x = n
  while (x.k === 'hai' && x.op === '<<') {
    phan.unshift(x.b)
    x = x.a
  }
  return phan.find((p) => ['hai', 'ba', 'chiso', 'cham', 'mot', 'ep'].includes(p.k) || (p.k === 'goi' && p.ham.k === 'ten' && !p.ham.ten.startsWith('set')))
}
/** Biến gốc của a[i].x là a. */
function gocCua(n: BT): (BT & { k: 'ten' }) | undefined {
  if (n.k === 'ten') return n
  if (n.k === 'chiso' || (n.k === 'cham' && !n.mui)) return gocCua(n.a)
  return undefined
}
const goiHamTrong = (n: BT): boolean => !n.thuan
const an = <X>(f: () => X): X | undefined => {
  try {
    return f()
  } catch (l) {
    if (l instanceof CanNhap) throw l
    return undefined
  }
}
export function keIn(s: string): string {
  if (!s) return 'Chưa có gì để in.'
  const gonLai = s.replace(/\n+$/, '')
  if (!gonLai) return 'Xuống dòng mới.'
  const mot = gonLai.length > 60 ? gonLai.slice(0, 57) + '...' : gonLai
  return `In ra màn hình: \`${mot.replace(/\n/g, ' / ')}\`${s.endsWith('\n') ? ', rồi xuống dòng' : ''}.`
}
function ketThuc(ds: Lenh[]): boolean {
  const c = ds[ds.length - 1]
  if (c.k === 'khoi') return c.than.length > 0 && ketThuc(c.than)
  if (c.k === 'neu') return !!c.sai && c.dung.length > 0 && c.sai.length > 0 && ketThuc(c.dung) && ketThuc(c.sai)
  return c.k === 'thoat' || c.k === 'tra' || c.k === 'tiep'
}
const inCoDinh = (v: number, le: number): string => dinhDang(`%.${le}f`, [{ v, t: T.double }], 'cpp', (l) => { throw new Error(l) })
const inGon = (v: number, n: number): string => dinhDang(`%.${n}g`, [{ v, t: T.double }], 'cpp', (l) => { throw new Error(l) })
