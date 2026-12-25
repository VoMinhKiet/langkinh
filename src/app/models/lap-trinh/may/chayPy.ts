// Model: dịch cây cú pháp Python thành các hàm chạy được, và kể lại từng bước. Thuần TS.
import type { BT, HamPy, Lenh } from './cay.ts'
import { keIn } from './chayC.ts'
import { cong, gan, gon, LoiMa, loiChay, nhan, tru, type GT, type May, type O } from './coSo.ts'
import { Bo, chupPy, dangPy, DoiTuong, HamGT, HamSan, Khoang, laInt, laSoPy, List, Lop, MoDun, reprPy, strPy, Tap, tenKieuPy, Thuc, trongCodePy, TuDien, veSo, type GoiStr, type KhungPy } from './kieuPy.ts'
import { phuongThuc, TEN_CO_SAN, thuVienPy } from './thuVienPy.ts'
import { tinhDan } from './tinhDan.ts'

type E = BT & { f: () => GT; thuan: boolean }
type Sig = 0 | 1 | 2 | 3
type Chay = () => Sig

interface PhamVi {
  o: Map<string, number>
  cha?: PhamVi
  toanCuc: Set<string>
  /** Tên tạm trong cách viết gộp [x for x in ...] và lambda. */
  tam: Map<string, number>[]
  so: number
  g: boolean
}

export class DichPy {
  readonly may: May
  private readonly ma: string
  private readonly cay: Lenh[]
  private pv: PhamVi
  private readonly pvG: PhamVi
  private readonly coSan: Record<string, GT>
  private traVe: GT
  private trongHam = false
  private trongLap = 0

  constructor(cay: Lenh[], ma: string, may: May) {
    this.cay = cay
    this.ma = ma
    this.may = may
    this.pvG = this.pv = { o: new Map(), toanCuc: new Set(), tam: [], so: 0, g: true }
    this.coSan = thuVienPy(this)
  }

  nguon = (n: BT): string => (n.chuRieng ?? this.ma.slice(n.dau, n.cuoi)).replace(/\s+/g, ' ')
  private loi(dong: number, loi: string, goiY?: string): never {
    throw new LoiMa(loi, dong, { goiY })
  }
  private gt(n: BT, f: () => GT, thuan = false): E {
    n.f = f
    n.thuan = thuan
    return n as E
  }
  goiStr: GoiStr = (v, ten) => {
    const h = v.lop.tim(ten) ?? (ten === '__str__' ? v.lop.tim('__repr__') : undefined)
    if (!(h instanceof HamGT)) return null
    const s = this.goi(h, [v], new Map(), this.may.K.dong)
    if (typeof s !== 'string') throw loiChay(`${ten} phải trả về một chuỗi.`, h.h.dong)
    return s
  }
  str = (v: GT): string => strPy(v, this.goiStr)
  repr = (v: GT): string => reprPy(v, this.goiStr)
  list = (vs: GT[]): List => new List(vs.map((v) => this.may.hop(v)), this.may.idMoi())
  bo = (vs: GT[]): Bo => new Bo(vs.map((v) => this.may.hop(v)), this.may.idMoi())

  // ---- Tên ----
  private oCho(ten: string): number {
    const { pv } = this
    let i = pv.o.get(ten)
    if (i === undefined) pv.o.set(ten, (i = pv.so++))
    return i
  }
  /** Tìm biến: [số tầng phải đi ra, vị trí], hoặc null. Tầng -1 là toàn chương trình. */
  private tim(ten: string): [number, number] | null {
    for (let i = this.pv.tam.length - 1; i >= 0; i--) {
      const s = this.pv.tam[i].get(ten)
      if (s !== undefined) return [0, s]
    }
    if (this.pv.toanCuc.has(ten)) {
      const i = this.pvG.o.get(ten)
      return i === undefined ? null : [-1, i]
    }
    let tang = 0
    for (let p: PhamVi | undefined = this.pv; p; p = p.cha, tang++) {
      const i = p.o.get(ten)
      if (i !== undefined) return [p.g ? -1 : tang, i]
    }
    return null
  }
  private khung(tang: number): () => KhungPy {
    const { may } = this
    if (tang < 0) return () => may.G
    if (tang === 0) return () => may.K
    return () => {
      let k = may.K as KhungPy
      for (let i = 0; i < tang; i++) k = k.cha!
      return k
    }
  }
  /** Cất vào một tên biến; lần đầu thì tạo hộp mới. */
  private catTen(ten: string): (v: GT) => O {
    const c = this.tim(ten)
    let tang: number
    let i: number
    if (this.pv.tam.length && this.pv.tam.some((m) => m.has(ten))) [tang, i] = c!
    else if (this.pv.g || this.pv.toanCuc.has(ten)) {
      tang = -1
      if (!this.pvG.o.has(ten)) this.pvG.o.set(ten, this.pvG.so++)
      i = this.pvG.o.get(ten)!
    } else {
      tang = 0
      i = this.oCho(ten)
    }
    const kh = this.khung(tang)
    const { may } = this
    return (v) => {
      const k = kh()
      let h = k.o[i]
      if (h && h.v !== undefined) h.v = v
      else {
        h = k.o[i] = may.hop(v)
        if (may.vet && !(v instanceof HamGT || v instanceof Lop || v instanceof MoDun || v instanceof HamSan)) k.b.push({ ten, get kieu() { return tenKieuPy(h.v) }, o: h, xem: chupPy })
      }
      return h
    }
  }
  private dichTen(n: BT & { k: 'ten' }): E {
    const c = this.tim(n.ten)
    if (!c) {
      if (n.ten in this.coSan) {
        const v = this.coSan[n.ten]
        return this.gt(n, () => v, true)
      }
      return this.gt(n, () => this.khongBiet(n))
    }
    const kh = this.khung(c[0])
    const i = c[1]
    const san = this.coSan[n.ten]
    const trongHam = !this.pv.g
    return this.gt(n, () => {
      const h = kh().o[i]
      if (!h || h.v === undefined) {
        if (c[0] < 0 && san !== undefined) return san
        if (c[0] === 0 && trongHam && this.pvG.o.has(n.ten)) throw loiChay(`${n.ten} được gán trong hàm nên là biến riêng của hàm, và lúc này chưa có giá trị.`, n.dong, `Đưa ${n.ten} vào hàm bằng tham số, hoặc ghi global ${n.ten} ở đầu hàm.`)
        this.khongBiet(n)
      }
      return h.v
    }, true)
  }
  private khongBiet(n: BT & { k: 'ten' }): never {
    const thay: Record<string, string> = { true: 'True', false: 'False', null: 'None', nullptr: 'None', cout: 'print(...)', printf: 'print(...)', println: 'print(...)', Print: 'print', length: 'len(...)', string: 'str', Input: 'input' }
    const cac = [...this.pvG.o.keys(), ...this.pv.o.keys(), ...TEN_CO_SAN]
    const g = thay[n.ten] ?? gan(n.ten, cac)
    const coSau = this.pvG.o.has(n.ten)
    const cot = n.dau - (this.ma.slice(0, n.dau).lastIndexOf('\n') + 1)
    throw new LoiMa(coSau ? `${n.ten} chưa có giá trị ở thời điểm này.` : `Chưa có biến nào tên "${n.ten}".`, n.dong, {
      loai: 'chay',
      goiY: coSau ? 'Python chạy từ trên xuống. Gán giá trị cho biến ở dòng phía trên rồi mới dùng.' : g ? `Có phải bạn muốn viết ${g}?` : 'Muốn dùng chữ thì đặt trong nháy, vd "Lan". Muốn dùng biến thì gán giá trị trước.',
      ...(g && !coSau && !g.includes('.') && !n.chuRieng ? { sua: { dong: n.dong, cot, bo: n.ten.length, chen: g, ten: `Đổi thành ${g}` } } : {}),
    })
  }

  // ---- Biểu thức ----
  dich(n: BT): E {
    const { may } = this
    switch (n.k) {
      case 'so': {
        const v = n.thuc ? new Thuc(Number(n.v)) : n.v
        return this.gt(n, () => v, true)
      }
      case 'chuoi':
        return this.gt(n, () => n.v, true)
      case 'dung':
        return this.gt(n, () => n.v, true)
      case 'rong':
        return this.gt(n, () => null, true)
      case 'ten':
        return this.dichTen(n)
      case 'f': {
        const phan = n.phan.map((p): (() => string) => {
          if (typeof p === 'string') return () => p
          const e = this.dich(p.e)
          const dang = p.dang?.k === 'chuoi' ? p.dang.v : ''
          // Độ rộng tính bằng biến: {x:{n}}
          const trong = /^(.*)\{(\w+)\}(.*)$/.exec(dang)
          if (trong) {
            const r = this.dich({ k: 'ten', ten: trong[2], dong: n.dong, dau: 0, cuoi: 0, chuRieng: trong[2] } as BT)
            return () => dangPy(e.f(), trong[1] + this.str(r.f()) + trong[3], this.goiStr, n.dong)
          }
          return () => dangPy(e.f(), dang, this.goiStr, n.dong)
        })
        return this.gt(n, () => phan.map((f) => f()).join(''), n.phan.every((p) => typeof p === 'string' || p.e.thuan))
      }
      case 'mot': {
        const a = this.dich(n.a)
        const { op } = n
        if (op === 'not') return this.gt(n, () => !this.dung(a.f()), a.thuan)
        return this.gt(n, () => {
          const v = a.f()
          if (!laSoPy(v)) throw loiChay(`Dấu ${op} phía trước chỉ dùng cho số, ${this.nguon(n.a)} đang là ${tenKieuPy(v)}.`, n.dong)
          if (v instanceof Thuc) return op === '-' ? new Thuc(-v.v) : v
          const so = typeof v === 'boolean' ? Number(v) : v
          return op === '-' ? tru(0, so) : op === '~' ? tru(-1, so) : so
        }, a.thuan)
      }
      case 'hai': {
        const a = this.dich(n.a)
        const b = this.dich(n.b)
        const thuan = a.thuan && b.thuan
        if (n.op === 'and') return this.gt(n, () => { const x = a.f(); return this.dung(x) ? b.f() : x }, thuan)
        if (n.op === 'or') return this.gt(n, () => { const x = a.f(); return this.dung(x) ? x : b.f() }, thuan)
        const f = this.phep(n.op, n)
        return this.gt(n, () => f(a.f(), b.f()), thuan)
      }
      case 'sanh': {
        const ds = n.ds.map((d) => this.dich(d))
        const fs = n.ops.map((op, i) => this.phep(op, { ...n, k: 'hai', op, a: n.ds[i], b: n.ds[i + 1] } as BT & { k: 'hai' }))
        return this.gt(n, () => {
          let truoc = ds[0].f()
          for (let i = 0; i < fs.length; i++) {
            const sau = ds[i + 1].f()
            if (!fs[i](truoc, sau)) return false
            truoc = sau
          }
          return true
        }, ds.every((d) => d.thuan))
      }
      case 'ba': {
        const dk = this.dich(n.dk)
        const a = this.dich(n.a)
        const b = this.dich(n.b)
        return this.gt(n, () => (this.dung(dk.f()) ? a.f() : b.f()), dk.thuan && a.thuan && b.thuan)
      }
      case 'chiso': {
        const a = this.dich(n.a)
        const i = this.dich(n.i)
        return this.gt(n, () => {
          const v = a.f()
          const j = i.f()
          if (v instanceof TuDien) {
            const e = v.m.get(this.khoa(j, n.dong))
            if (!e) throw loiChay(`Từ điển không có khóa ${this.repr(j)}.`, n.dong, 'Python gọi lỗi này là KeyError.')
            return e.o.v
          }
          if (typeof v === 'string') return v[this.viTri(j, v.length, n)]
          if (v instanceof Khoang) return v.tu + this.viTri(j, v.dai, n) * v.buoc
          if (v instanceof List || v instanceof Bo) return v.o[this.viTri(j, v.o.length, n)].v
          throw loiChay(`${this.nguon(n.a)} là ${tenKieuPy(v)}, không dùng [ ] được.`, n.dong)
        }, a.thuan && i.thuan)
      }
      case 'cat': {
        const a = this.dich(n.a)
        const cac = [n.tu, n.den, n.buoc].map((x) => x && this.dich(x))
        return this.gt(n, () => {
          const v = a.f()
          const [tu, den, buoc] = cac.map((x) => {
            const g = x?.f()
            if (g !== undefined && g !== null && !laInt(g)) throw loiChay('Vị trí cắt phải là số nguyên.', n.dong)
            return g === null || g === undefined ? undefined : Number(g)
          })
          if (typeof v !== 'string' && !(v instanceof List) && !(v instanceof Bo)) throw loiChay(`${this.nguon(n.a)} là ${tenKieuPy(v)}, không cắt được.`, n.dong)
          const cs = catLat(typeof v === 'string' ? v.length : v.o.length, tu, den, buoc ?? 1)
          if (typeof v === 'string') return cs.map((i) => v[i]).join('')
          return v instanceof List ? this.list(cs.map((i) => v.o[i].v)) : this.bo(cs.map((i) => v.o[i].v))
        }, a.thuan && cac.every((c) => !c || c.thuan))
      }
      case 'cham': {
        const a = this.dich(n.a)
        return this.gt(n, () => this.thuocTinh(a.f(), n), a.thuan)
      }
      case 'ds': {
        const ds = n.ds.map((d) => this.dich(d))
        return this.gt(n, () => this.list(ds.map((d) => d.f())), ds.every((d) => d.thuan))
      }
      case 'bo': {
        const ds = n.ds.map((d) => this.dich(d))
        return this.gt(n, () => this.bo(ds.map((d) => d.f())), ds.every((d) => d.thuan))
      }
      case 'tap': {
        const ds = n.ds.map((d) => this.dich(d))
        return this.gt(n, () => {
          const t = new Tap(may.idMoi())
          for (const d of ds) {
            const v = d.f()
            t.m.set(this.khoa(v, n.dong), v)
          }
          return t
        })
      }
      case 'tudien': {
        const cap = n.cap.map(([k, v]) => [this.dich(k), this.dich(v)])
        return this.gt(n, () => {
          const t = new TuDien(may.idMoi())
          for (const [k, v] of cap) {
            const x = k.f()
            t.m.set(this.khoa(x, n.dong), { k: x, o: may.hop(v.f()) })
          }
          return t
        })
      }
      case 'gop':
        return this.dichGop(n)
      case 'lambda': {
        const h: HamPy = { ten: 'lambda', ts: n.ts.map((ten) => ({ ten })), than: [{ k: 'tra', e: n.e, dong: n.dong }], dong: n.dong }
        const lam = this.dichHam(h)
        return this.gt(n, lam)
      }
      case 'goi':
        return this.dichGoi(n)
      default:
        return this.loi(n.dong, `Lăng chưa hỗ trợ cách viết này: ${this.nguon(n)}.`)
    }
  }
  dung(v: GT): boolean {
    if (typeof v === 'boolean') return v
    if (v instanceof Thuc) return v.v !== 0
    if (v instanceof List || v instanceof Bo) return v.o.length > 0
    if (v instanceof TuDien || v instanceof Tap) return v.m.size > 0
    if (v instanceof Khoang) return v.dai > 0
    return v !== null && v !== 0 && v !== ''
  }
  khoa(v: GT, dong: number): string {
    if (v instanceof List || v instanceof TuDien || v instanceof Tap) throw loiChay(`${tenKieuPy(v)} thay đổi được nên không dùng làm khóa được.`, dong)
    if (v instanceof Bo) return '(' + v.o.map((o) => this.khoa(o.v, dong)).join() + ')'
    if (typeof v === 'string') return 's' + v
    if (laSoPy(v)) return 'n' + String(v instanceof Thuc ? v.v : typeof v === 'boolean' ? Number(v) : v)
    return v === null ? 'none' : 'o' + v.id
  }
  private viTri(j: GT, dai: number, n: BT & { k: 'chiso' }): number {
    if (!laInt(j) && typeof j !== 'boolean') throw loiChay(`Chỉ số phải là số nguyên, ${this.nguon(n.i)} đang là ${tenKieuPy(j)}.`, n.dong, typeof j === 'string' ? undefined : 'Phép / luôn cho số thực. Muốn chia nguyên thì dùng //.')
    const so = Number(j)
    const i = so < 0 ? so + dai : so
    if (i < 0 || i >= dai) throw loiChay(dai ? `${this.nguon(n.a)} có ${dai} phần tử, đánh số từ 0 tới ${dai - 1}, không có vị trí ${so}.` : `${this.nguon(n.a)} đang rỗng, chưa có phần tử nào.`, n.dong, so === dai ? 'Phần tử cuối nằm ở vị trí len(...) - 1.' : 'Python gọi lỗi này là IndexError.')
    return i
  }
  bang(a: GT, b: GT): boolean {
    if (laSoPy(a) && laSoPy(b)) return a instanceof Thuc || b instanceof Thuc ? veSo(a) === veSo(b) : BigInt(a) === BigInt(b)
    if ((a instanceof List && b instanceof List) || (a instanceof Bo && b instanceof Bo)) return a.o.length === b.o.length && a.o.every((o, i) => this.bang(o.v, b.o[i].v))
    if (a instanceof TuDien && b instanceof TuDien) return a.m.size === b.m.size && [...a.m].every(([k, e]) => b.m.has(k) && this.bang(e.o.v, b.m.get(k)!.o.v))
    if (a instanceof Tap && b instanceof Tap) return a.m.size === b.m.size && [...a.m.keys()].every((k) => b.m.has(k))
    if (a instanceof DoiTuong && b instanceof DoiTuong && a !== b) {
      const h = a.lop.tim('__eq__')
      if (h instanceof HamGT) return this.dung(this.goi(h, [a, b], new Map(), this.may.K.dong))
      if (a.lop.truong && a.lop === b.lop) return a.lop.truong.every((t) => this.bang(a.m.get(t.ten)?.v, b.m.get(t.ten)?.v))
    }
    return a === b
  }
  /** So nhỏ hơn, dùng cho <, sort, max, min. */
  nho(a: GT, b: GT, dong: number): boolean {
    if (laSoPy(a) && laSoPy(b)) return a instanceof Thuc || b instanceof Thuc ? veSo(a) < veSo(b) : a < b
    if (typeof a === 'string' && typeof b === 'string') return a < b
    if ((a instanceof List && b instanceof List) || (a instanceof Bo && b instanceof Bo)) {
      for (let i = 0; i < Math.min(a.o.length, b.o.length); i++) if (!this.bang(a.o[i].v, b.o[i].v)) return this.nho(a.o[i].v, b.o[i].v, dong)
      return a.o.length < b.o.length
    }
    const chuVaSo = (typeof a === 'string' && laSoPy(b)) || (typeof b === 'string' && laSoPy(a))
    throw loiChay(`Không so lớn bé giữa ${tenKieuPy(a)} và ${tenKieuPy(b)} được.`, dong, chuVaSo ? 'input() luôn trả về chuỗi. Muốn so với số thì đổi trước: int(input()).' : undefined)
  }
  phep(op: string, n: BT & { k: 'hai' }): (a: GT, b: GT) => GT {
    const { dong } = n
    switch (op) {
      case '==':
        return (a, b) => this.bang(a, b)
      case '!=':
        return (a, b) => !this.bang(a, b)
      case '<':
        return (a, b) => this.nho(a, b, dong)
      case '>':
        return (a, b) => this.nho(b, a, dong)
      case '<=':
        return (a, b) => (laSoPy(a) && laSoPy(b) ? this.nho(a, b, dong) || this.bang(a, b) : !this.nho(b, a, dong))
      case '>=':
        return (a, b) => (laSoPy(a) && laSoPy(b) ? this.nho(b, a, dong) || this.bang(a, b) : !this.nho(a, b, dong))
      case 'is':
        return (a, b) => a === b
      case 'is not':
        return (a, b) => a !== b
      case 'in':
        return (a, b) => this.chua(b, a, dong)
      case 'not in':
        return (a, b) => !this.chua(b, a, dong)
    }
    const la = (v: GT) => (typeof v === 'boolean' ? Number(v) : v)
    return (a0, b0) => {
      if (typeof a0 === 'number' && typeof b0 === 'number') {
        const s = op === '+' ? a0 + b0 : op === '-' ? a0 - b0 : NaN
        if (Number.isSafeInteger(s)) return s
      }
      const a = la(a0)
      const b = la(b0)
      if (laSoPy(a) && laSoPy(b)) return this.phepSo(op, a, b, dong)
      if (op === '+') {
        if (typeof a === 'string' && typeof b === 'string') return a + b
        if (a instanceof List && b instanceof List) return this.list([...a.o, ...b.o].map((o) => o.v))
        if (a instanceof Bo && b instanceof Bo) return this.bo([...a.o, ...b.o].map((o) => o.v))
        if (typeof a === 'string' || typeof b === 'string') {
          const so = typeof a === 'string' ? n.b : n.a
          const kia = typeof a === 'string' ? b : a
          const chu = so === n.a ? n.b : n.a
          throw loiChay(`Không cộng chuỗi với ${tenKieuPy(kia)} được.`, dong, !laSoPy(kia) ? undefined : chu.k === 'chuoi' || chu.k === 'f' ? `Đổi số thành chuỗi: str(${this.nguon(so)}).` : `${this.nguon(chu)} đang là chuỗi. Muốn cộng số thì viết int(${this.nguon(chu)}), muốn ghép chữ thì viết str(${this.nguon(so)}).`)
        }
      }
      if (op === '*') {
        const [x, so] = laInt(b) ? [a, Number(b)] : [b, Number(a)]
        if (laInt(b) || laInt(a)) {
          const k = Math.max(0, so)
          if (typeof x === 'string') {
            if (x.length * k > 100_000) throw loiChay('Chuỗi lặp ra dài quá.', dong)
            return x.repeat(k)
          }
          if (x instanceof List) {
            if (x.o.length * k > 200_000) throw loiChay('Danh sách dài quá, Lăng chỉ chạy được tới 200.000 phần tử.', dong)
            return this.list(Array.from({ length: k }, () => x.o.map((o) => o.v)).flat())
          }
        }
      }
      if (op === '%' && typeof a === 'string') throw loiChay('Lăng chưa hỗ trợ định dạng chuỗi bằng %.', dong, 'Dùng chuỗi f, vd f"{x:.2f}".')
      throw loiChay(`Phép ${op} không dùng được giữa ${tenKieuPy(a)} và ${tenKieuPy(b)}.`, dong, typeof a === 'string' || typeof b === 'string' ? 'input() trả về chuỗi. Đổi thành số bằng int(...) hoặc float(...) trước khi tính.' : a === null || b === null ? 'None nghĩa là không có giá trị. Có thể một hàm đã quên return.' : undefined)
    }
  }
  private phepSo(op: string, a: GT, b: GT, dong: number): GT {
    const bao0 = (): never => {
      throw loiChay('Chia cho 0.', dong, 'Kiểm tra số chia khác 0 trước khi chia.')
    }
    if (a instanceof Thuc || b instanceof Thuc || op === '/') {
      const x = veSo(a)
      const y = veSo(b)
      switch (op) {
        case '+':
          return new Thuc(x + y)
        case '-':
          return new Thuc(x - y)
        case '*':
          return new Thuc(x * y)
        case '/':
          return y === 0 ? bao0() : new Thuc(x / y)
        case '//':
          return y === 0 ? bao0() : new Thuc(Math.floor(x / y))
        case '%': {
          if (y === 0) bao0()
          const d = x % y
          return new Thuc(d !== 0 && d < 0 !== y < 0 ? d + y : d)
        }
        case '**':
          return new Thuc(x ** y)
      }
      throw loiChay(`Phép ${op} chỉ dùng cho số nguyên.`, dong)
    }
    switch (op) {
      case '+':
        return cong(a, b)
      case '-':
        return tru(a, b)
      case '*':
        return nhan(a, b)
      case '//':
      case '%': {
        if (Number(b) === 0) bao0()
        if (typeof a === 'number' && typeof b === 'number') {
          const q = Math.floor(a / b)
          if (Number.isSafeInteger(q * b)) return op === '//' ? q + 0 : a - q * b
        }
        const x = BigInt(a)
        const y = BigInt(b)
        let q = x / y
        if (x % y !== 0n && x < 0n !== y < 0n) q -= 1n
        return op === '//' ? gon(q) : gon(x - q * y)
      }
      case '**': {
        if (Number(b) < 0) return new Thuc(Number(a) ** Number(b))
        if (Number(b) > 5000 && Math.abs(Number(a)) > 1) throw loiChay('Số mũ lớn quá.', dong)
        return gon(BigInt(a) ** BigInt(b))
      }
      case '&':
        return gon(BigInt(a) & BigInt(b))
      case '|':
        return gon(BigInt(a) | BigInt(b))
      case '^':
        return gon(BigInt(a) ^ BigInt(b))
      case '<<':
        return gon(BigInt(a) << BigInt(b))
      default:
        return gon(BigInt(a) >> BigInt(b))
    }
  }
  chua(ds: GT, v: GT, dong: number): boolean {
    if (typeof ds === 'string') {
      if (typeof v !== 'string') throw loiChay(`Chỉ tìm được chuỗi trong chuỗi, không tìm ${tenKieuPy(v)}.`, dong)
      return ds.includes(v)
    }
    if (ds instanceof TuDien || ds instanceof Tap) return ds.m.has(this.khoa(v, dong))
    for (const x of this.duyet(ds, dong)) if (this.bang(x, v)) return true
    return false
  }
  /** Đi lần lượt qua từng phần tử. */
  *duyet(v: GT, dong: number): Generator<GT> {
    if (v instanceof List || v instanceof Bo) for (let i = 0; i < v.o.length; i++) yield v.o[i].v
    else if (typeof v === 'string') yield* v
    else if (v instanceof Khoang) for (let i = 0, n = v.dai; i < n; i++) yield v.tu + i * v.buoc
    else if (v instanceof TuDien) for (const e of [...v.m.values()]) yield e.k
    else if (v instanceof Tap) yield* [...v.m.values()]
    else throw loiChay(`Không đi lần lượt qua ${tenKieuPy(v)} được.`, dong, laInt(v) ? 'Muốn lặp n lần thì viết range(n).' : undefined)
  }
  private thuocTinh(v: GT, n: BT & { k: 'cham' }): GT {
    if (v instanceof DoiTuong) {
      const o = v.m.get(n.ten)
      if (o) return o.v
      const h = v.lop.tim(n.ten)
      if (h instanceof HamGT) return new HamSan(n.ten, (ds, kw, dong) => this.goi(h, [v, ...ds], kw, dong))
      if (h !== undefined) return h
      const g = gan(n.ten, [...v.m.keys(), ...v.lop.m.keys()])
      throw loiChay(`${v.lop.ten} không có "${n.ten}".`, n.dong, g ? `Có phải bạn muốn viết ${g}?` : undefined)
    }
    if (v instanceof Lop) {
      const h = v.tim(n.ten)
      if (h !== undefined) return h
      throw loiChay(`Lớp ${v.ten} không có "${n.ten}".`, n.dong)
    }
    if (v instanceof MoDun) {
      if (n.ten in v.m) return v.m[n.ten]
      const g = gan(n.ten, Object.keys(v.m))
      throw loiChay(`Thư viện ${v.ten} không có "${n.ten}"${g ? '' : ' hoặc Lăng chưa hỗ trợ'}.`, n.dong, g ? `Có phải bạn muốn viết ${g}?` : undefined)
    }
    const f = phuongThuc(this, v, n.ten, n.dong)
    if (f) return f
    if (n.ten === 'length' || n.ten === 'size') throw loiChay(`${tenKieuPy(v)} không có .${n.ten}.`, n.dong, `Viết len(${this.nguon(n.a)}).`)
    if (n.ten === 'push' || n.ten === 'push_back' || n.ten === 'add') throw loiChay(`${tenKieuPy(v)} không có hàm ${n.ten}.`, n.dong, 'Thêm vào cuối danh sách bằng append(...).')
    throw loiChay(`${tenKieuPy(v)} không có "${n.ten}".`, n.dong)
  }

  private dichGop(n: BT & { k: 'gop' }): E {
    const { may } = this
    const tam = new Map<string, number>()
    this.pv.tam.push(tam)
    const vong = n.vong.map((v, i) => {
      // Nguồn của vòng đầu tính ở bên ngoài, chưa thấy tên tạm.
      if (!i) this.pv.tam.pop()
      const trong = this.dich(v.trong)
      if (!i) this.pv.tam.push(tam)
      const them = (d: BT): void => {
        if (d.k === 'ten') tam.set(d.ten, this.pv.so++)
        else if (d.k === 'bo') d.ds.forEach(them)
      }
      them(v.dich)
      return { trong, dich: this.catTam(v.dich, tam), dk: v.dk.map((d) => this.dich(d)) }
    })
    const e = this.dich(n.e)
    const g = n.gt && this.dich(n.gt)
    this.pv.tam.pop()
    return this.gt(n, () => {
      const kq: GT[] = []
      const td = new TuDien(may.idMoi())
      const chay = (i: number): void => {
        if (i === vong.length) {
          const v = e.f()
          if (g) td.m.set(this.khoa(v, n.dong), { k: v, o: may.hop(g.f()) })
          else kq.push(v)
          return
        }
        const v = vong[i]
        for (const x of this.duyet(v.trong.f(), n.dong)) {
          may.nhip(n.dong)
          v.dich(x)
          if (v.dk.every((d) => this.dung(d.f()))) chay(i + 1)
        }
      }
      chay(0)
      if (g) return td
      if (n.loai === 'tap') {
        const t = new Tap(may.idMoi())
        for (const v of kq) t.m.set(this.khoa(v, n.dong), v)
        return t
      }
      return this.list(kq)
    })
  }
  private catTam(d: BT, tam: Map<string, number>): (v: GT) => void {
    const { may } = this
    if (d.k === 'ten') {
      const i = tam.get(d.ten)!
      return (v) => {
        may.K.o[i] = { v, id: 0 }
      }
    }
    if (d.k !== 'bo') return this.loi(d.dong, 'Sau for phải là tên biến.')
    const cac = d.ds.map((x) => this.catTam(x, tam))
    return (v) => {
      const vs = this.tach(v, cac.length, d.dong)
      cac.forEach((f, i) => f(vs[i]))
    }
  }
  tach(v: GT, n: number, dong: number): GT[] {
    const vs = [...this.duyet(v, dong)]
    if (vs.length !== n) throw loiChay(`Bên trái có ${n} biến nhưng bên phải có ${vs.length} giá trị.`, dong, 'Số biến và số giá trị phải bằng nhau.')
    return vs
  }

  // ---- Gọi hàm ----
  private dichGoi(n: BT & { k: 'goi' }): E {
    const ham = this.dich(n.ham)
    const ds = n.ds.map((d) => this.dich(d))
    const kw = [...n.ten].map(([k, v]) => [k, this.dich(v)] as const)
    const bung = new Set(n.bung)
    const thuan = n.ham.k === 'ten' && !this.tim(n.ham.ten) && THUAN.has(n.ham.ten) && ds.every((d) => d.thuan) && !kw.length && !bung.size
    const thuanPT = n.ham.k === 'cham' && ham.thuan && THUAN_PT.has(n.ham.ten) && ds.every((d) => d.thuan)
    return this.gt(n, () => {
      const h = ham.f()
      const vs: GT[] = []
      ds.forEach((d, i) => {
        if (bung.has(n.ds[i])) vs.push(...this.duyet(d.f(), n.dong))
        else vs.push(d.f())
      })
      return this.goi(h, vs, kw.length ? new Map(kw.map(([k, v]) => [k, v.f()])) : RONG, n.dong, n.ham)
    }, thuan || thuanPT)
  }
  goi(h: GT, ds: GT[], kw: Map<string, GT>, dong: number, nHam?: BT): GT {
    if (h instanceof HamSan) return h.goi(ds, kw, dong)
    if (h instanceof HamGT) return this.goiHam(h, ds, kw, dong)
    if (h instanceof Lop) {
      const dt = new DoiTuong(h, this.may.idMoi())
      const tao = h.tim('__init__')
      if (tao instanceof HamGT) this.goiHam(tao, [dt, ...ds], kw, dong)
      else if (h.truong) {
        if (ds.length > h.truong.length) throw loiChay(`${h.ten} có ${h.truong.length} trường nhưng được đưa ${ds.length} giá trị.`, dong)
        h.truong.forEach((t, i) => {
          const v = i < ds.length ? ds[i] : kw.has(t.ten) ? kw.get(t.ten) : t.md?.()
          if (v === undefined) throw loiChay(`${h.ten} còn thiếu giá trị cho trường ${t.ten}.`, dong)
          dt.m.set(t.ten, this.may.hop(v))
        })
      } else if (ds.length) throw loiChay(`${h.ten} chưa có __init__ nên không nhận giá trị nào khi tạo.`, dong)
      return dt
    }
    throw loiChay(`${nHam ? this.nguon(nHam) : 'Giá trị này'} là ${tenKieuPy(h)}, không gọi như hàm được.`, dong, laSoPy(h) ? 'Phép nhân phải viết rõ dấu *.' : typeof h === 'string' || h instanceof List ? 'Có thể một biến đang trùng tên với hàm có sẵn, hoặc cần dùng [ ] thay cho ( ).' : undefined)
  }
  private goiHam(h: HamGT, ds: GT[], kw: Map<string, GT>, dong: number): GT {
    const { may } = this
    const { ts } = h.h
    const laPT = ts[0]?.ten === 'self' && ds[0] instanceof DoiTuong ? 1 : 0
    const ke = () => (ts.length - laPT ? `Các tham số: ${ts.slice(laPT).map((t) => t.ten).join(', ')}.` : 'Hàm này không nhận giá trị nào, để ngoặc trống.')
    if (ds.length > ts.length) throw loiChay(`Hàm ${h.ten} cần ${ts.length - laPT} giá trị, nhưng được đưa ${ds.length - laPT}.`, dong, ke())
    const vs = ts.map((t, i) => {
      if (i < ds.length) {
        if (kw.has(t.ten)) throw loiChay(`Tham số ${t.ten} được đưa vào hai lần.`, dong)
        return ds[i]
      }
      const v = kw.has(t.ten) ? kw.get(t.ten) : h.md[i]
      if (v === undefined) throw loiChay(`Gọi hàm ${h.ten} còn thiếu giá trị cho ${t.ten}.`, dong, ke())
      return v
    })
    for (const k of kw.keys()) if (!ts.some((t) => t.ten === k)) throw loiChay(`Hàm ${h.ten} không có tham số tên ${k}.`, dong, ke())
    const vet = may.vet !== null && h.ten !== 'lambda'
    const k: KhungPy = { ten: '', o: new Array<O>(h.soO), b: [], dong: h.h.dong, cha: h.cha }
    for (let i = 0; i < ts.length; i++) {
      const o = (k.o[i] = may.hop(vs[i]))
      if (vet) k.b.push({ ten: ts[i].ten, get kieu() { return tenKieuPy(o.v) }, o, xem: chupPy })
    }
    if (vet) k.ten = `${h.ten}(${ts.slice(laPT).map((t, i) => trongCodePy(vs[i + laPT]) ?? t.ten).join(', ')})`
    may.vaoKhung(k, dong)
    const con = ts.slice(laPT)
    if (vet) may.ghi(h.h.dong, 'goi', con.length ? `Vào hàm \`${k.ten}\`, tạo ${con.length === 1 ? 'hộp' : 'các hộp'} ${con.map((t) => `\`${t.ten}\``).join(', ')} riêng cho lần gọi này.` : `Vào hàm \`${k.ten}\`.`)
    this.traVe = null
    const s = h.than()
    const kq = s === 3 ? this.traVe : null
    this.traVe = null
    if (vet && s !== 3) may.ghi(may.K.dong, 'tra', `Hết hàm \`${k.ten}\`, các hộp của nó biến mất.`)
    may.raKhung()
    return kq
  }

  // ---- Câu lệnh ----
  private khoi(ds: Lenh[]): Chay {
    const cac = ds.map((l) => this.lenh(l))
    const n = cac.length
    if (n === 1) return cac[0]
    return () => {
      for (let i = 0; i < n; i++) {
        const s = cac[i]()
        if (s) return s
      }
      return 0
    }
  }
  private tinh(e: BT): string[] {
    return tinhDan(e, { nguon: this.nguon, hien: (_n, v) => trongCodePy(v) })
  }
  private ke(v: GT): string {
    const s = trongCodePy(v)
    return s !== null ? `\`${s}\`` : typeof v === 'string' ? `\`"${v.slice(0, 40)}..."\`` : v instanceof List ? `danh sách ${v.o.length} phần tử` : v instanceof DoiTuong ? `một ${v.lop.ten}` : `một ${tenKieuPy(v)}`
  }
  /** Nơi cất giá trị: tên biến, a[i], a.x, hoặc (a, b). */
  private noiCat(d: BT): (v: GT) => void {
    const { may } = this
    switch (d.k) {
      case 'ten':
        return this.catTen(d.ten)
      case 'bo':
      case 'ds': {
        const cac = d.ds.map((x) => this.noiCat(x))
        return (v) => {
          const vs = this.tach(v, cac.length, d.dong)
          cac.forEach((f, i) => f(vs[i]))
        }
      }
      case 'chiso': {
        const a = this.dich(d.a)
        const i = this.dich(d.i)
        return (v) => {
          const x = a.f()
          const j = i.f()
          if (x instanceof TuDien) {
            const k = this.khoa(j, d.dong)
            const e = x.m.get(k)
            if (e) e.o.v = v
            else x.m.set(k, { k: j, o: may.hop(v) })
          } else if (x instanceof List) {
            const so = Number(j)
            if (laInt(j) && so === x.o.length) throw loiChay(`${this.nguon(d.a)} có ${x.o.length} phần tử, chưa có vị trí ${so} để cất vào.`, d.dong, 'Muốn thêm phần tử mới thì dùng append(...).')
            x.o[this.viTri(j, x.o.length, d)].v = v
          } else throw loiChay(x instanceof Bo || typeof x === 'string' ? `${this.nguon(d.a)} là ${tenKieuPy(x)}, tạo xong thì không sửa từng phần tử được.` : `${this.nguon(d.a)} là ${tenKieuPy(x)}, không dùng [ ] được.`, d.dong)
        }
      }
      case 'cham': {
        const a = this.dich(d.a)
        return (v) => {
          const x = a.f()
          if (x instanceof Lop) x.m.set(d.ten, v)
          else if (x instanceof DoiTuong) {
            const o = x.m.get(d.ten)
            if (o) o.v = v
            else x.m.set(d.ten, may.hop(v))
          } else throw loiChay(`Không gắn thêm ${d.ten} vào ${tenKieuPy(x)} được.`, d.dong)
        }
      }
      case 'goi':
        return this.loi(d.dong, `Không gán giá trị cho lời gọi hàm ${this.nguon(d)} được.`, 'Tên biến đứng bên trái dấu =.')
      default:
        return this.loi(d.dong, `Bên trái dấu = phải là tên biến, không phải ${this.nguon(d)}.`, d.k === 'hai' && ['==', '<', '>'].includes(d.op) ? undefined : 'Tên biến đứng bên trái, giá trị đứng bên phải.')
    }
  }
  private coNhap = (n: BT): boolean => n.k === 'goi' && ((n.ham.k === 'ten' && n.ham.ten === 'input') || n.ds.some((d) => this.coNhap(d)) || (n.ham.k === 'cham' && this.coNhap(n.ham.a)))

  private lenh(l: Lenh): Chay {
    const { may } = this
    const { dong } = l
    switch (l.k) {
      case 'bo-qua':
        return () => {
          may.nhip(dong)
          return 0
        }
      case 'bt':
        return this.lenhBT(l.e, dong)
      case 'khai-py':
        if (!l.md) return () => 0
        return this.lenh({ k: 'gan-py', dich: [l.bien], e: l.md, dong })
      case 'gan-py': {
        const e = this.dich(l.e)
        const cat = l.dich.map((d) => this.noiCat(d))
        const mot = l.dich.length === 1 ? l.dich[0] : undefined
        const doc = mot && mot.k !== 'bo' && mot.k !== 'ds' ? this.dich(mot) : undefined
        const nhap = this.coNhap(l.e)
        const moi = mot?.k === 'ten' ? mot.ten : ''
        return () => {
          may.nhip(dong)
          if (!may.vet) {
            const v = e.f()
            for (const c of cat) c(v)
            return 0
          }
          const tinh = this.tinh(l.e)
          let cu: GT
          try {
            cu = doc?.f()
          } catch {
            cu = undefined
          }
          const v = e.f()
          for (const c of cat) c(v)
          const ten = l.dich.map((d) => `\`${this.nguon(d)}\``).join(', ')
          const chu =
            nhap ? `Đọc từ bàn phím, cất ${this.ke(v)} vào ${ten}.`
            : mot && (mot.k === 'bo' || mot.k === 'ds') && v instanceof Bo ? `Cất cùng lúc: ${mot.ds.map((d, i) => `\`${this.nguon(d)}\` nhận ${this.ke(v.o[i].v)}`).join(', ')}.`
            : mot?.k === 'ten' && (v instanceof List || v instanceof DoiTuong) && (l.e.k === 'ten' || l.e.k === 'chiso' || l.e.k === 'cham') ? `${ten} chỉ tới cùng chỗ với \`${this.nguon(l.e)}\`, không chép ra bản mới.`
            : cu !== undefined && trongCodePy(cu) !== null && !(cu instanceof List) ? `${ten} đổi từ ${this.ke(cu)} thành ${this.ke(v)}.`
            : moi && cu === undefined ? `Tạo biến ${ten}, cất ${this.ke(v)} vào.`
            : `Cất ${this.ke(v)} vào ${ten}.`
          may.ghi(dong, nhap ? 'nhap' : 'gan', chu, { tinh })
          return 0
        }
      }
      case 'gan-kep': {
        if (l.a.k === 'bo') this.loi(dong, `${l.op} chỉ dùng cho một biến.`)
        const a = this.dich(l.a)
        const b = this.dich(l.b)
        const op = l.op.slice(0, -1)
        const f = this.phep(op, { k: 'hai', op, a: l.a, b: l.b, dong, dau: l.a.dau, cuoi: l.b.cuoi } as BT & { k: 'hai' })
        const cat = this.noiCat(l.a)
        return () => {
          may.nhip(dong)
          const cu = a.f()
          const tinhB = may.vet ? this.tinh(l.b) : undefined
          const y = b.f()
          // Danh sách += thì nối ngay vào danh sách cũ.
          let v: GT
          if (cu instanceof List && op === '+') {
            for (const x of this.duyet(y, dong)) cu.o.push(may.hop(x))
            v = cu
          } else v = f(cu, y)
          cat(v)
          if (tinhB) {
            const [x, z, kq] = [trongCodePy(cu), trongCodePy(y), trongCodePy(v)]
            const ngoac = l.b.k === 'hai' ? (s: string) => `(${s})` : (s: string) => s
            may.ghi(dong, 'gan', kq && x ? `\`${this.nguon(l.a)}\` đổi từ \`${x}\` thành \`${kq}\`.` : `Cập nhật \`${this.nguon(l.a)}\`.`, { tinh: x && z && kq ? [`${this.nguon(l.a)} ${op} ${ngoac(tinhB[0])}`, `${x} ${op} ${/^-/.test(z) ? `(${z})` : z}`, kq] : undefined })
          }
          return 0
        }
      }
      case 'neu': {
        const dk = this.dich(l.dk)
        const dung = this.khoi(l.dung)
        const sai = l.sai && this.khoi(l.sai)
        return () => {
          may.nhip(dong)
          const tinh = may.vet ? this.tinh(l.dk) : undefined
          const v = this.dung(dk.f())
          if (tinh) may.ghi(dong, 'dk', `Hỏi: \`${this.nguon(l.dk)}\`? ${v ? 'Đúng, làm khối lệnh thụt vào bên dưới.' : sai ? (l.elif ? 'Sai, hỏi tiếp điều kiện sau.' : 'Sai, chuyển sang `else`.') : 'Sai, bỏ qua khối lệnh này.'}`, { tinh, dung: v })
          return v ? dung() : sai ? sai() : 0
        }
      }
      case 'khi': {
        const dk = this.dich(l.dk)
        this.trongLap++
        const than = this.khoi(l.than)
        this.trongLap--
        const khac = l.khac && this.khoi(l.khac)
        return () => {
          for (;;) {
            may.nhip(dong)
            const tinh = may.vet ? this.tinh(l.dk) : undefined
            const v = this.dung(dk.f())
            if (tinh) may.ghi(dong, 'dk', `Hỏi: \`${this.nguon(l.dk)}\`? ${v ? 'Đúng, làm một lượt nữa.' : 'Sai, thoát khỏi vòng lặp.'}`, { tinh, dung: v })
            if (!v) return khac ? khac() : 0
            const s = than()
            if (s === 1) return 0
            if (s === 3) return 3
          }
        }
      }
      case 'cho-py': {
        const trong = this.dich(l.trong)
        const cat = this.noiCat(l.dich)
        this.trongLap++
        const than = this.khoi(l.than)
        this.trongLap--
        const khac = l.khac && this.khoi(l.khac)
        const cac = l.dich.k === 'bo' ? l.dich.ds.map(this.nguon) : [this.nguon(l.dich)]
        return () => {
          may.nhip(dong)
          let luot = 0
          for (const v of this.duyet(trong.f(), dong)) {
            may.nhip(dong)
            cat(v)
            luot++
            if (may.vet) may.ghi(dong, 'lap', `Lượt ${luot}: ${cac.length > 1 && v instanceof Bo ? cac.map((t, i) => `\`${t}\` nhận ${this.ke(v.o[i].v)}`).join(', ') : `\`${cac.join(', ')}\` nhận ${this.ke(v)}`}.`)
            const s = than()
            if (s === 1) return 0
            if (s === 3) return 3
          }
          if (may.vet) may.ghi(dong, 'lap', luot ? `Đã đi hết \`${this.nguon(l.trong)}\`, thoát khỏi vòng lặp.` : `\`${this.nguon(l.trong)}\` rỗng nên không lặp lần nào.`)
          return khac ? khac() : 0
        }
      }
      case 'chon': {
        const e = this.dich(l.e)
        const nhanh = l.nhanh.map((n) => ({ mau: n.mau?.map((m) => this.dich(m)), dk: n.dk && this.dich(n.dk), than: this.khoi(n.than), chu: n.mau?.map((m) => this.nguon(m)).join(' | ') }))
        return () => {
          may.nhip(dong)
          const v = e.f()
          const i = nhanh.findIndex((n) => (!n.mau || n.mau.some((m) => { const g = m.f(); return typeof g === 'boolean' || g === null ? g === v : this.bang(g, v) })) && (!n.dk || this.dung(n.dk.f())))
          if (may.vet) may.ghi(dong, 'dk', `\`${this.nguon(l.e)}\` đang là ${this.ke(v)}: ${i < 0 ? 'không khớp case nào, bỏ qua cả khối.' : nhanh[i].chu === undefined ? 'không khớp case nào ở trên, nhảy tới `case _`.' : `nhảy tới \`case ${nhanh[i].chu}\`.`}`)
          return i < 0 ? 0 : nhanh[i].than()
        }
      }
      case 'thoat':
      case 'tiep': {
        if (!this.trongLap) this.loi(dong, `${l.k === 'thoat' ? 'break' : 'continue'} chỉ dùng bên trong vòng lặp.`)
        const s: Sig = l.k === 'thoat' ? 1 : 2
        return () => {
          may.nhip(dong)
          if (may.vet) may.ghi(dong, 'khac', s === 1 ? '`break`: thoát khỏi vòng lặp ngay.' : '`continue`: bỏ phần còn lại, sang lượt kế tiếp.')
          return s
        }
      }
      case 'tra': {
        if (!this.trongHam) this.loi(dong, 'return chỉ dùng bên trong hàm.', 'Có thể dòng này chưa thụt vào trong def.')
        const e = l.e && this.dich(l.e)
        return () => {
          may.nhip(dong)
          const tinh = may.vet && l.e ? this.tinh(l.e) : undefined
          const v = e ? e.f() : null
          this.traVe = v
          if (may.vet && may.K.ten) may.ghi(dong, 'tra', e ? `Hàm \`${may.K.ten}\` trả về ${this.ke(v)}.` : '`return`: kết thúc hàm.', { tinh })
          return 3
        }
      }
      case 'ham': {
        const lam = this.dichHam(l.ham)
        const cat = this.catTen(l.ham.ten)
        return () => {
          may.nhip(dong)
          cat(lam())
          if (may.vet) may.ghi(dong, 'khac', `Ghi nhớ cách làm của hàm \`${l.ham.ten}\`. Chưa chạy, khi nào gọi mới chạy.`)
          return 0
        }
      }
      case 'lop': {
        const cha = l.cha ? this.dich({ k: 'ten', ten: l.cha, dong, dau: 0, cuoi: 0, chuRieng: l.cha } as BT) : undefined
        const pt = l.than.filter((x): x is Lenh & { k: 'ham' } => x.k === 'ham').map((x) => [x.ham.ten, this.dichHam(x.ham)] as const)
        const thuoc = l.than.filter((x) => x.k === 'gan-py' || x.k === 'khai-py').flatMap((x) => (x.k === 'khai-py' ? [{ ten: this.nguon(x.bien), md: x.md && this.dich(x.md) }] : x.k === 'gan-py' ? x.dich.map((d) => ({ ten: this.nguon(d), md: this.dich(x.e) })) : []))
        const cat = this.catTen(l.ten)
        return () => {
          may.nhip(dong)
          const c = cha?.f()
          const lop = new Lop(l.ten, c instanceof Lop ? c : undefined)
          for (const [ten, f] of pt) lop.m.set(ten, f())
          if (l.duLieu) lop.truong = [...(lop.cha?.truong ?? []), ...thuoc.map((t) => ({ ten: t.ten, md: t.md?.f }))]
          else for (const t of thuoc) if (t.md) lop.m.set(t.ten, t.md.f())
          cat(lop)
          if (may.vet) may.ghi(dong, 'khac', `Ghi nhớ khuôn \`${l.ten}\`. Chưa có đối tượng nào được tạo.`)
          return 0
        }
      }
      case 'nhap-khau': {
        const mo = this.coSan['mo:' + l.mo] as MoDun | undefined
        if (!mo) return this.loi(dong, `Lăng chưa có thư viện ${l.mo}.`, 'Các thư viện dùng được: math, random.')
        if (!l.ten) {
          const cat = this.catTen(l.bi ?? l.mo)
          return () => (cat(mo), 0)
        }
        const ds = l.ten[0] === '*' ? Object.keys(mo.m) : l.ten
        const cat = ds.map((t) => {
          if (!(t in mo.m) && t !== 'dataclass') this.loi(dong, `Thư viện ${l.mo} không có "${t}" hoặc Lăng chưa hỗ trợ.`)
          return this.catTen(t)
        })
        return () => {
          ds.forEach((t, i) => cat[i](mo.m[t] ?? null))
          return 0
        }
      }
      case 'toan-cuc':
        return () => 0
      case 'xoa-py': {
        const ds = l.ds.map((d) => {
          if (d.k !== 'chiso') this.loi(dong, 'Lăng chỉ hỗ trợ del với một phần tử, vd del a[0].')
          return d as BT & { k: 'chiso' }
        })
        const cac = ds.map((d) => [this.dich(d.a), this.dich(d.i), d] as const)
        return () => {
          may.nhip(dong)
          for (const [a, i, d] of cac) {
            const v = a.f()
            if (v instanceof List) v.o.splice(this.viTri(i.f(), v.o.length, d), 1)
            else if (v instanceof TuDien) v.m.delete(this.khoa(i.f(), dong))
          }
          if (may.vet) may.ghi(dong, 'gan', `Xóa ${ds.map((d) => `\`${this.nguon(d)}\``).join(', ')}.`)
          return 0
        }
      }
      default:
        return this.loi(dong, 'Lăng chưa hỗ trợ câu lệnh này.')
    }
  }
  private lenhBT(n: BT, dong: number): Chay {
    const { may } = this
    const e = this.dich(n)
    if (n.k === 'ten' && n.ten === 'print') this.loi(dong, 'Sau print phải có ngoặc tròn.', 'Viết print(...).')
    if (n.k === 'hai' && n.op === '==') may.nhac(dong, `${this.nguon(n)} là phép so sánh, kết quả bị bỏ đi. Muốn gán thì dùng một dấu =.`)
    else if (n.k !== 'goi' && n.k !== 'chuoi' && n.k !== 'gop') may.nhac(dong, `Dòng ${this.nguon(n)} tính ra kết quả rồi bỏ đi, không in và không cất vào đâu.`)
    const laIn = n.k === 'goi' && n.ham.k === 'ten' && n.ham.ten === 'print' && !this.tim('print')
    const so = laIn && n.k === 'goi' ? n.ds.find((d) => ['hai', 'chiso', 'cham', 'ba', 'sanh', 'mot'].includes(d.k) || (d.k === 'goi' && d.thuan)) : undefined
    return () => {
      may.nhip(dong)
      if (!may.vet) {
        e.f()
        return 0
      }
      const dai = may.ra.length
      const tinh = so ? this.tinh(so) : undefined
      e.f()
      if (laIn) may.ghi(dong, 'in', keIn(may.ra.slice(dai)), { tinh })
      else if (n.k !== 'chuoi') may.ghi(dong, this.coNhap(n) ? 'nhap' : 'khac', `Làm xong \`${this.nguon(n)}\`.`)
      return 0
    }
  }

  /** Dịch thân hàm. Trả về cách tạo ra giá trị hàm (mỗi lần chạy tới def thì tạo một lần). */
  private dichHam(h: HamPy): () => HamGT {
    const { may } = this
    const md = h.ts.map((t) => t.md && this.dich(t.md))
    const luu = [this.pv, this.trongHam, this.trongLap] as const
    const pv: PhamVi = { o: new Map(), cha: this.pv, toanCuc: new Set(), tam: [], so: 0, g: false }
    this.pv = pv
    this.trongHam = true
    this.trongLap = 0
    for (const t of h.ts) {
      if (pv.o.has(t.ten)) this.loi(h.dong, `Tham số ${t.ten} bị lặp lại.`)
      this.oCho(t.ten)
    }
    const gop = new Set<string>()
    timGan(h.than, gop, pv.toanCuc)
    for (const t of pv.toanCuc) if (!this.pvG.o.has(t)) this.pvG.o.set(t, this.pvG.so++)
    for (const t of gop) if (!pv.toanCuc.has(t)) this.oCho(t)
    const laCon = !luu[0].g
    let than: Chay | undefined
    let soO = 0
    const dichThan = () => {
      const cu = [this.pv, this.trongHam, this.trongLap] as const
      this.pv = pv
      this.trongHam = true
      this.trongLap = 0
      than = this.khoi(h.than)
      soO = pv.so
      ;[this.pv, this.trongHam, this.trongLap] = cu
    }
    dichThan()
    ;[this.pv, this.trongHam, this.trongLap] = luu
    return () => {
      const g = new HamGT(h, laCon ? (may.K as KhungPy) : undefined)
      g.md = md.map((m) => m?.f())
      g.soO = soO
      g.than = than!
      return g
    }
  }

  chay(): void {
    const { may } = this
    // Biết trước mọi tên ở ngoài cùng, để hàm viết phía trên dùng được biến gán phía dưới.
    const ten = new Set<string>()
    timGan(this.cay, ten, new Set())
    for (const t of ten) this.oCho(t)
    const than = this.khoi(this.cay)
    may.K = may.G
    may.G.ten = 'Chương trình'
    try {
      than()
    } catch (l) {
      if (l instanceof RangeError) throw may.quaSau(may.K.dong)
      throw l
    }
  }
}

const RONG = new Map<string, GT>()
const THUAN = new Set(['len', 'abs', 'max', 'min', 'sum', 'round', 'int', 'float', 'str', 'bool', 'type', 'ord', 'chr', 'range', 'sorted'])
const THUAN_PT = new Set(['upper', 'lower', 'strip', 'count', 'index', 'find', 'sqrt', 'floor', 'ceil', 'replace', 'split', 'join', 'title', 'isdigit', 'startswith', 'endswith', 'pow'])

function catLat(n: number, tu: number | undefined, den: number | undefined, buoc: number): number[] {
  if (buoc === 0) return []
  const kep = (x: number, md: number) => (Number.isNaN(x) ? md : x < 0 ? Math.max(x + n, buoc > 0 ? 0 : -1) : Math.min(x, buoc > 0 ? n : n - 1))
  const a = kep(tu ?? NaN, buoc > 0 ? 0 : n - 1)
  const b = kep(den ?? NaN, buoc > 0 ? n : -1)
  const kq: number[] = []
  for (let i = a; buoc > 0 ? i < b : i > b; i += buoc) kq.push(i)
  return kq
}

/** Mọi tên được gán trong một khối (không đi vào hàm bên trong). */
function timGan(ds: Lenh[], kq: Set<string>, toanCuc: Set<string>): void {
  const them = (d: BT): void => {
    if (d.k === 'ten') kq.add(d.ten)
    else if (d.k === 'bo' || d.k === 'ds') d.ds.forEach(them)
  }
  for (const l of ds) {
    switch (l.k) {
      case 'gan-py':
        l.dich.forEach(them)
        break
      case 'khai-py':
        if (l.md) them(l.bien)
        break
      case 'gan-kep':
        them(l.a)
        break
      case 'cho-py':
        them(l.dich)
        timGan(l.than, kq, toanCuc)
        if (l.khac) timGan(l.khac, kq, toanCuc)
        break
      case 'neu':
        timGan(l.dung, kq, toanCuc)
        if (l.sai) timGan(l.sai, kq, toanCuc)
        break
      case 'khi':
        timGan(l.than, kq, toanCuc)
        if (l.khac) timGan(l.khac, kq, toanCuc)
        break
      case 'chon':
        l.nhanh.forEach((n) => timGan(n.than, kq, toanCuc))
        break
      case 'ham':
        kq.add(l.ham.ten)
        break
      case 'lop':
        kq.add(l.ten)
        break
      case 'nhap-khau':
        if (!l.ten) kq.add(l.bi ?? l.mo)
        else l.ten.filter((t) => t !== '*').forEach((t) => kq.add(t))
        break
      case 'toan-cuc':
        l.ten.forEach((t) => toanCuc.add(t))
        break
    }
  }
}
