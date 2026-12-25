// Model: các hàm có sẵn của C++ và Java dùng trong chương trình phổ thông: toán, chuỗi, vector, ArrayList, Scanner. Thuần TS.
import type { BT, Kieu } from './cay.ts'
import type { DichC, E } from './chayC.ts'
import { loiChay, type GT, type O } from './coSo.ts'
import { Day, inRa, laNguyen, laSo, laThuc, T, Tro } from './kieuC.ts'

export const HANG_SAN: Record<string, { t: Kieu; v: GT }> = {
  M_PI: { t: T.double, v: Math.PI },
  INT_MAX: { t: T.int, v: 2147483647 },
  INT_MIN: { t: T.int, v: -2147483648 },
  LLONG_MAX: { t: T.long, v: 9223372036854775807n },
  'Math.PI': { t: T.double, v: Math.PI },
  'Math.E': { t: T.double, v: Math.E },
  'Integer.MAX_VALUE': { t: T.int, v: 2147483647 },
  'Integer.MIN_VALUE': { t: T.int, v: -2147483648 },
  'Long.MAX_VALUE': { t: T.long, v: 9223372036854775807n },
  'Double.MAX_VALUE': { t: T.double, v: Number.MAX_VALUE },
  'System.in': { t: T.rong, v: null },
}
export const THU_VIEN = ['sqrt', 'pow', 'abs', 'round', 'floor', 'ceil', 'max', 'min', 'swap', 'sort', 'getline', 'to_string', 'stoi', 'stod', 'printf', 'scanf', 'reverse', 'toupper', 'tolower']

const TOAN: Record<string, (x: number) => number> = { sqrt: Math.sqrt, floor: Math.floor, ceil: Math.ceil, sin: Math.sin, cos: Math.cos, tan: Math.tan, log: Math.log, log10: Math.log10, log2: Math.log2, exp: Math.exp, cbrt: Math.cbrt, fabs: Math.abs, trunc: Math.trunc, atan: Math.atan, asin: Math.asin, acos: Math.acos }
const utf8 = (s: string): number => {
  let n = 0
  for (const c of s) {
    const m = c.codePointAt(0)!
    n += m < 128 ? 1 : m < 2048 ? 2 : m < 65536 ? 3 : 4
  }
  return n
}

/** Dịch lời gọi hàm có sẵn. `a` là đối tượng đứng trước dấu chấm. Trả null nếu không có hàm đó. */
export function goiHamSan(d: DichC, n: BT & { k: 'goi' }, ten: string, a?: E): E | null {
  const { may, cpp } = d
  const { dong } = n
  const ds = (): E[] => n.ds.map((x) => d.dich(x))
  const can = (cac: E[], so: number | number[]): void => {
    const c = Array.isArray(so) ? so : [so]
    if (!c.includes(cac.length)) d.loi(dong, `${ten} cần ${c.join(' hoặc ')} giá trị, nhưng được đưa ${cac.length}.`)
  }
  const so = (e: E, t: Kieu = T.double) => d.doi(e, t, `Hàm ${ten}`)
  const thuan = (cac: E[]) => cac.every((e) => e.thuan) && (!a || a.thuan)

  if (a) {
    if (a.t.k === 'string') return chuoi(a)
    if (a.t.k === 'vec') return day(a, a.t.con)
    if (a.t.k === 'may-quet') return mayQuet()
    if (!cpp && a.t.k === 'mang' && ten === 'clone') {
      const { con } = a.t
      return d.gt(n, a.t, () => new Day(d.coGiaTri(a.f(), n.ham).o.map((o: O) => may.hop(o.v)), may.idMoi(), con))
    }
    return null
  }

  // ---- Toán ----
  const toan = cpp ? ten : ten.startsWith('Math.') ? ten.slice(5) : ''
  if (toan) {
    if (toan in TOAN && (cpp || !['fabs', 'trunc', 'log2'].includes(toan))) {
      const c = ds()
      can(c, 1)
      const f = so(c[0])
      return d.gt(n, T.double, () => TOAN[toan](f()), thuan(c))
    }
    if (toan === 'pow') {
      const c = ds()
      can(c, 2)
      const x = so(c[0])
      const y = so(c[1])
      return d.gt(n, T.double, () => x() ** y(), thuan(c))
    }
    if (toan === 'abs') {
      const c = ds()
      can(c, 1)
      if (!laSo(c[0].t)) d.loi(dong, `${ten} chỉ dùng cho số.`)
      return d.gt(n, c[0].t, () => {
        const v = c[0].f()
        return v < 0 ? -v : v
      }, thuan(c))
    }
    if (toan === 'round') {
      const c = ds()
      can(c, 1)
      const f = so(c[0])
      if (cpp) return d.gt(n, T.double, () => (f() < 0 ? -Math.round(-f()) : Math.round(f())), thuan(c))
      return d.gt(n, c[0].t.k === 'float' ? T.int : T.long, () => Math.round(f()) + 0, thuan(c))
    }
    if (toan === 'max' || toan === 'min') {
      const c = ds()
      can(c, 2)
      if (cpp && c[0].t.k === 'string' && c[1].t.k === 'string') return d.gt(n, T.string, () => (toan === 'max' ? (c[0].f() < c[1].f() ? c[1].f() : c[0].f()) : c[1].f() < c[0].f() ? c[1].f() : c[0].f()), thuan(c))
      if (!laSo(c[0].t) || !laSo(c[1].t)) d.loi(dong, `${ten} so sánh hai số.`)
      const t = c[0].t.k === c[1].t.k ? c[0].t : d.chung(c[0].t, c[1].t)
      if (cpp && c[0].t.k !== c[1].t.k) d.loi(dong, `${ten} trong C++ cần hai giá trị cùng kiểu, ở đây là ${d.ten(c[0].t)} và ${d.ten(c[1].t)}.`)
      const x = so(c[0], t)
      const y = so(c[1], t)
      return d.gt(n, t, toan === 'max' ? () => { const p = x(), q = y(); return p < q ? q : p } : () => { const p = x(), q = y(); return q < p ? q : p }, thuan(c))
    }
    if (toan === 'random' && !cpp) return d.gt(n, T.double, () => may.ngau())
  }
  return cpp ? cppRieng() : javaRieng()

  function cppRieng(): E | null {
    switch (ten) {
      case 'getline': {
        const c = n.ds
        if (c.length < 2 || c[0].k !== 'ten' || c[0].ten !== 'cin') d.loi(dong, 'getline viết là getline(cin, bien).')
        const e = d.dich(c[1])
        if (e.t.k !== 'string') d.loi(dong, `getline chỉ đọc vào biến string, ${d.nguon(c[1])} có kiểu ${d.ten(e.t)}.`)
        const o = d.hopCua(c[1])!
        return d.gt(n, T.bool, () => {
          o().v = may.docDong()
          return true
        })
      }
      case 'to_string': {
        const c = ds()
        can(c, 1)
        if (!laSo(c[0].t) && c[0].t.k !== 'bool') d.loi(dong, 'to_string đổi số thành chuỗi, giá trị đưa vào phải là số.')
        return d.gt(n, T.string, laThuc(c[0].t) ? () => d.dinhDangBang([{ t: T.string, f: () => '%f' } as E, c[0]], dong)() : () => String(Number.isInteger(c[0].f()) || typeof c[0].f() === 'bigint' ? c[0].f() : Number(c[0].f())), thuan(c))
      }
      case 'stoi':
      case 'stoll':
      case 'stol':
      case 'stod':
      case 'stof': {
        const c = ds()
        can(c, 1)
        const f = d.doi(c[0], T.string, `Hàm ${ten}`)
        const nguyen = ten === 'stoi' || ten.startsWith('stol')
        return d.gt(n, ten === 'stoi' ? T.int : nguyen ? T.long : T.double, () => {
          const m = (nguyen ? /^\s*[+-]?\d+/ : /^\s*[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/).exec(f())
          if (!m) throw loiChay(`"${f()}" không đổi thành số được.`, dong)
          return Number(m[0])
        }, thuan(c))
      }
      case 'string': {
        const c = ds()
        if (!c.length) return d.gt(n, T.string, () => '', true)
        if (c.length === 1) return d.gt(n, T.string, d.doi(c[0], T.string, 'string(...)'), thuan(c))
        const so1 = so(c[0], T.int)
        const kt = d.doi(c[1], T.char, 'string(n, kí tự)')
        return d.gt(n, T.string, () => String.fromCharCode(kt()).repeat(Math.max(0, so1())), thuan(c))
      }
      case 'swap': {
        const c = ds()
        can(c, 2)
        const x = d.hopCua(n.ds[0])
        const y = d.hopCua(n.ds[1])
        if (!x || !y) return d.loi(dong, 'swap đổi chỗ hai biến, không đổi chỗ hai giá trị được.')
        if (c[0].t.k !== c[1].t.k) d.loi(dong, `swap cần hai biến cùng kiểu, ở đây là ${d.ten(c[0].t)} và ${d.ten(c[1].t)}.`)
        return d.gt(n, T.void, () => {
          const p = x()
          const q = y()
          const v = p.v
          p.v = q.v
          q.v = v
        })
      }
      case 'sort':
      case 'reverse':
      case 'max_element':
      case 'min_element':
      case 'accumulate': {
        const c = n.ds.slice(0, 2).map((x) => d.dich(x))
        if (c.length < 2 || c.some((e) => e.t.k !== 'tro' && e.t.k !== 'mang')) d.loi(dong, `${ten} cần điểm đầu và điểm cuối, vd ${ten}(a, a + n) hoặc ${ten}(v.begin(), v.end()).`)
        const con = (c[0].t as { con: Kieu }).con
        const dau = d.doi(c[0], { k: 'tro', con }, ten) as () => Tro
        const cuoi = d.doi(c[1], { k: 'tro', con }, ten) as () => Tro
        const doan = (): [O[], Tro] => {
          const p = dau()
          const q = cuoi()
          if (!p.day || p.day !== q.day) throw loiChay(`${ten} cần hai vị trí trong cùng một mảng.`, dong)
          if (q.i > p.day.o.length) throw loiChay(`${ten} chạy quá cuối mảng: mảng có ${p.day.o.length} phần tử.`, dong)
          return [p.day.o.slice(p.i, q.i), p]
        }
        if (ten === 'accumulate') {
          const g = d.dich(n.ds[2] ?? d.loi(dong, 'accumulate cần thêm giá trị bắt đầu, vd 0.'))
          return d.gt(n, g.t, () => {
            let s = g.f()
            const cong = d.phepSo('+', g.t, con, dong)
            for (const o of doan()[0]) s = cong(s, o.v)
            return s
          })
        }
        if (ten === 'max_element' || ten === 'min_element')
          return d.gt(n, { k: 'tro', con }, () => {
            const [o, p] = doan()
            let j = 0
            o.forEach((x, i) => {
              if (ten === 'max_element' ? x.v > o[j].v : x.v < o[j].v) j = i
            })
            return new Tro(o[j], p.day, p.i + j)
          })
        const giam = n.ds[2]?.k === 'ten' && n.ds[2].ten === 'greater'
        if (n.ds[2] && !giam && !(n.ds[2].k === 'ten' && n.ds[2].ten === 'less')) d.loi(dong, 'Lăng chỉ hỗ trợ sort tăng dần và sort với greater<int>().')
        return d.gt(n, T.void, () => {
          const [o] = doan()
          const v = o.map((x) => x.v)
          if (ten === 'reverse') v.reverse()
          else v.sort((x, y) => (x < y ? -1 : x > y ? 1 : 0) * (giam ? -1 : 1))
          o.forEach((x, i) => (x.v = v[i]))
        })
      }
      case 'printf': {
        const f = d.dinhDangBang(ds(), dong)
        return d.gt(n, T.int, () => {
          const s = f()
          may.in(s, dong)
          return s.length
        })
      }
      case 'puts': {
        const c = ds()
        return d.gt(n, T.int, () => (may.in(c[0].f() + '\n', dong), 1))
      }
      case 'scanf': {
        const c = ds().slice(1)
        const mau = n.ds[0]?.k === 'chuoi' ? n.ds[0].v : d.loi(dong, 'scanf cần chuỗi định dạng, vd scanf("%d", &n).')
        const loai = mau.match(/%l{0,2}[a-z]/g) ?? []
        c.forEach((e) => {
          if (e.t.k !== 'tro') d.loi(dong, `scanf cần địa chỉ của biến, thiếu dấu & trước ${d.nguon(e)}.`, `Viết &${d.nguon(e)}.`)
        })
        if (loai.length !== c.length) d.loi(dong, `Chuỗi định dạng có ${loai.length} chỗ nhưng được đưa ${c.length} biến.`)
        return d.gt(n, T.int, () => {
          for (const e of c) d.toi(e.f(), e).v = d.docGiaTri((e.t as { con: Kieu }).con, 'scanf', dong)
          return c.length
        })
      }
      case 'toupper':
      case 'tolower': {
        const c = ds()
        can(c, 1)
        return d.gt(n, T.int, () => {
          const s = String.fromCharCode(c[0].f())
          return (ten === 'toupper' ? s.toUpperCase() : s.toLowerCase()).charCodeAt(0)
        }, thuan(c))
      }
      case 'isdigit':
      case 'isalpha': {
        const c = ds()
        can(c, 1)
        return d.gt(n, T.bool, () => (ten === 'isdigit' ? /\d/ : /[a-z]/i).test(String.fromCharCode(c[0].f())), thuan(c))
      }
      case 'sizeof': {
        const co = (t: Kieu): number => ({ int: 4, float: 4, char: 1, bool: 1, long: 8, double: 8, tro: 8, string: 32 } as Record<string, number>)[t.k] ?? (t.k === 'bg' ? 0 : 24)
        if (n.kieu) {
          const k = co(n.kieu)
          return d.gt(n, T.long, () => k, true)
        }
        const [e] = ds()
        const do_ = (v: GT, t: Kieu): number => (v instanceof Day && t.k === 'mang' ? v.o.reduce((s, o) => s + do_(o.v, t.con), 0) : co(t))
        return d.gt(n, T.long, () => (e.t.k === 'mang' ? do_(e.f(), e.t) : co(e.t)), true)
      }
      case 'srand':
        return d.gt(n, T.void, () => undefined)
      case 'time':
        return d.gt(n, T.long, () => 1798156800)
      case 'rand':
        return d.gt(n, T.int, () => Math.floor(may.ngau() * 32768))
      case 'ios::sync_with_stdio':
      case 'cin.tie':
      case 'cout.tie':
        return d.gt(n, T.void, () => undefined)
      case 'cin.ignore':
        return d.gt(n, T.void, () => may.boQua(n.ds.length > 0))
      case 'cin.get':
        return d.gt(n, T.int, () => (may.boQua(false), 10))
    }
    return null
  }

  function javaRieng(): E | null {
    switch (ten) {
      case 'Integer.parseInt':
      case 'Integer.valueOf':
      case 'Long.parseLong':
      case 'Double.parseDouble':
      case 'Double.valueOf': {
        const c = ds()
        can(c, 1)
        const f = d.doi(c[0], T.string, ten)
        const thuc = ten.startsWith('Double')
        return d.gt(n, thuc ? T.double : ten.startsWith('Long') ? T.long : T.int, () => {
          const s = f()
          if (!(thuc ? /^\s*[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?\s*$/ : /^[+-]?\d+$/).test(s)) throw loiChay(`"${s}" không đổi thành số được.`, dong, 'Java gọi lỗi này là NumberFormatException.')
          return Number(s)
        }, thuan(c))
      }
      case 'String.valueOf':
      case 'Integer.toString':
      case 'Double.toString':
      case 'Character.toString': {
        const c = ds()
        can(c, 1)
        return d.gt(n, T.string, () => d.chuJava(c[0].f(), c[0].t, dong), thuan(c))
      }
      case 'String.format': {
        const c = ds()
        return d.gt(n, T.string, d.dinhDangBang(c, dong), thuan(c))
      }
      case 'String.join': {
        const c = ds()
        const nguonDay = c[1]
        if (c.length !== 2 || (nguonDay.t.k !== 'mang' && nguonDay.t.k !== 'vec')) d.loi(dong, 'String.join cần dấu ngăn cách và một mảng chuỗi.')
        return d.gt(n, T.string, () => (nguonDay.f() as Day).o.map((o) => o.v).join(c[0].f()), thuan(c))
      }
      case 'Character.isDigit':
      case 'Character.isLetter':
      case 'Character.toUpperCase':
      case 'Character.toLowerCase':
      case 'Character.getNumericValue': {
        const c = ds()
        can(c, 1)
        const s = () => String.fromCharCode(c[0].f())
        if (ten.endsWith('Case')) return d.gt(n, T.char, () => (ten.includes('Upper') ? s().toUpperCase() : s().toLowerCase()).charCodeAt(0), thuan(c))
        if (ten.endsWith('Value')) return d.gt(n, T.int, () => (/\d/.test(s()) ? Number(s()) : -1), thuan(c))
        return d.gt(n, T.bool, () => (ten.endsWith('Digit') ? /\p{N}/u : /\p{L}/u).test(s()), thuan(c))
      }
      case 'Math.floorDiv':
      case 'Math.floorMod': {
        const c = ds()
        can(c, 2)
        return d.gt(n, T.int, () => {
          const [x, y] = [c[0].f(), c[1].f()]
          if (y === 0) throw loiChay('Chia cho 0.', dong)
          return ten.endsWith('Div') ? Math.floor(x / y) : ((x % y) + y) % y
        }, thuan(c))
      }
      case 'Arrays.toString':
      case 'Arrays.deepToString': {
        const c = ds()
        can(c, 1)
        if (c[0].t.k !== 'mang') d.loi(dong, `${ten} dùng cho mảng.`)
        const viet = (v: GT, t: Kieu): string => (v === null ? 'null' : t.k === 'mang' ? '[' + (v as Day).o.map((o) => (t.con.k === 'mang' && ten.includes('deep') ? viet(o.v, t.con) : d.chuJava(o.v, t.con, dong))).join(', ') + ']' : inRa(v, t, 'java'))
        return d.gt(n, T.string, () => viet(c[0].f(), c[0].t), thuan(c))
      }
      case 'Arrays.sort':
      case 'Arrays.fill':
      case 'Collections.sort':
      case 'Collections.reverse': {
        const c = ds()
        can(c, ten === 'Arrays.fill' ? 2 : 1)
        if (c[0].t.k !== 'mang' && c[0].t.k !== 'vec') d.loi(dong, `${ten} dùng cho ${ten.startsWith('Arrays') ? 'mảng' : 'ArrayList'}.`)
        const con = (c[0].t as { con: Kieu }).con
        const g = c[1] && d.doi(c[1], con, ten)
        return d.gt(n, T.void, () => {
          const { o } = d.coGiaTri(c[0].f(), n.ds[0]) as Day
          const v = o.map((x) => (g ? g() : x.v))
          if (ten.endsWith('sort')) v.sort((x, y) => (x < y ? -1 : x > y ? 1 : 0))
          if (ten.endsWith('reverse')) v.reverse()
          o.forEach((x, i) => (x.v = v[i]))
        })
      }
      case 'Collections.max':
      case 'Collections.min': {
        const c = ds()
        const con = c[0].t.k === 'vec' ? c[0].t.con : d.loi(dong, `${ten} dùng cho ArrayList.`)
        return d.gt(n, con, () => (c[0].f() as Day).o.map((o) => o.v).reduce((x, y) => ((ten.endsWith('max') ? y > x : y < x) ? y : x)), thuan(c))
      }
      case 'System.exit':
        return d.loi(dong, 'Lăng chưa hỗ trợ System.exit. Dùng return để kết thúc.')
    }
    return null
  }

  function chuoi(a: E): E | null {
    const c = ds()
    const s = (): string => d.coGiaTri(a.f(), a)
    const chu = (e: E): (() => string) => (e.t.k === 'char' ? () => String.fromCharCode(e.f()) : d.doi(e, T.string, `Hàm ${ten}`))
    const khoang = (tu: number, den: number, dai: number): void => {
      if (tu < 0 || den > dai || tu > den) throw loiChay(`${ten}: vị trí nằm ngoài chuỗi có ${dai} kí tự.`, dong)
    }
    const gt = (t: Kieu, f: () => GT) => d.gt(n, t, f, thuan(c))
    if (cpp) {
      switch (ten) {
        case 'size':
        case 'length':
          return gt(T.long, () => utf8(s()))
        case 'empty':
          return gt(T.bool, () => !s())
        case 'at':
          can(c, 1)
          return gt(T.char, () => d.kiTu(s(), Number(c[0].f()), dong))
        case 'substr': {
          can(c, [1, 2])
          return gt(T.string, () => {
            const x = s()
            const i = Number(c[0].f())
            khoang(i, x.length, x.length)
            return c[1] ? x.substr(i, Number(c[1].f())) : x.slice(i)
          })
        }
        case 'find': {
          can(c, 1)
          const f = chu(c[0])
          return gt(T.long, () => {
            const i = s().indexOf(f())
            return i < 0 ? 18446744073709551615n : i
          })
        }
        case 'push_back':
        case 'append':
        case 'pop_back':
        case 'clear': {
          const o = d.hopCua((n.ham as BT & { k: 'cham' }).a)
          if (!o) return null
          const f = c[0] && chu(c[0])
          return d.gt(n, T.void, () => {
            const h = o()
            h.v = ten === 'clear' ? '' : ten === 'pop_back' ? h.v.slice(0, -1) : h.v + f()
          })
        }
        case 'back':
          return gt(T.char, () => d.kiTu(s(), s().length - 1, dong))
        case 'front':
          return gt(T.char, () => d.kiTu(s(), 0, dong))
        case 'begin':
        case 'end':
          return d.loi(dong, 'Lăng chưa hỗ trợ begin, end trên string.')
      }
      return null
    }
    switch (ten) {
      case 'length':
        return gt(T.int, () => s().length)
      case 'charAt':
        can(c, 1)
        return gt(T.char, () => d.kiTu(s(), c[0].f(), dong))
      case 'equals':
      case 'equalsIgnoreCase':
      case 'contains':
      case 'startsWith':
      case 'endsWith': {
        can(c, 1)
        const f = c[0].t.k === 'rong' ? c[0].f : d.doi(c[0], T.string, `Hàm ${ten}`)
        return gt(T.bool, () => {
          const x = s()
          const y = f()
          if (y === null) return false
          return ten === 'equals' ? x === y : ten === 'contains' ? x.includes(y) : ten === 'startsWith' ? x.startsWith(y) : ten === 'endsWith' ? x.endsWith(y) : x.toLowerCase() === y.toLowerCase()
        })
      }
      case 'compareTo': {
        can(c, 1)
        const f = d.doi(c[0], T.string, 'compareTo')
        return gt(T.int, () => {
          const x = s()
          const y = f()
          for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x.charCodeAt(i) - y.charCodeAt(i)
          return x.length - y.length
        })
      }
      case 'substring':
        can(c, [1, 2])
        return gt(T.string, () => {
          const x = s()
          const i = c[0].f()
          const j = c[1] ? c[1].f() : x.length
          khoang(i, j, x.length)
          return x.slice(i, j)
        })
      case 'indexOf': {
        can(c, 1)
        const f = chu(c[0])
        return gt(T.int, () => s().indexOf(f()))
      }
      case 'toUpperCase':
        return gt(T.string, () => s().toUpperCase())
      case 'toLowerCase':
        return gt(T.string, () => s().toLowerCase())
      case 'trim':
      case 'strip':
        return gt(T.string, () => s().trim())
      case 'isEmpty':
      case 'isBlank':
        return gt(T.bool, () => (ten === 'isBlank' ? !s().trim() : !s()))
      case 'replace': {
        can(c, 2)
        const x = chu(c[0])
        const y = chu(c[1])
        return gt(T.string, () => s().split(x()).join(y()))
      }
      case 'repeat':
        can(c, 1)
        return gt(T.string, () => s().repeat(Math.max(0, c[0].f())))
      case 'toCharArray':
        return d.gt(n, { k: 'mang', con: T.char }, () => new Day([...Array(s().length).keys()].map((i) => may.hop(s().charCodeAt(i))), may.idMoi(), T.char))
      case 'split': {
        can(c, 1)
        const f = d.doi(c[0], T.string, 'split')
        return d.gt(n, { k: 'mang', con: T.string }, () => {
          const m = f()
          const p = (m === '\\s+' || m === ' +' ? s().split(m === ' +' ? / +/ : /\s+/) : m === '' ? [...s()] : s().split(m)) as string[]
          while (p.length > 1 && p[p.length - 1] === '') p.pop()
          return new Day(p.map((x) => may.hop(x)), may.idMoi(), T.string)
        })
      }
    }
    return null
  }

  function day(a: E, con: Kieu): E | null {
    const c = ds()
    const v = (): Day => d.coGiaTri(a.f(), a)
    const o = (x: Day, i: number): O => {
      const h = x.o[i]
      if (!h) throw loiChay(x.o.length ? `Có ${x.o.length} phần tử, đánh số từ 0 tới ${x.o.length - 1}, không có vị trí ${i}.` : 'Đang rỗng, chưa có phần tử nào.', dong)
      return h
    }
    const gt = (t: Kieu, f: () => GT, t2 = thuan(c)) => d.gt(n, t, f, t2)
    const giaTri = (i: number) => d.doi(c[i], con, `Hàm ${ten}`)
    if (ten === 'size') return gt(cpp ? T.long : T.int, () => v().o.length)
    if (ten === (cpp ? 'empty' : 'isEmpty')) return gt(T.bool, () => !v().o.length)
    if (ten === 'clear') return gt(T.void, () => void (v().o = []), false)
    if (cpp) {
      switch (ten) {
        case 'push_back': {
          can(c, 1)
          const f = giaTri(0)
          return gt(T.void, () => void v().o.push(may.hop(d.sao(f()))), false)
        }
        case 'pop_back':
          return gt(T.void, () => {
            if (!v().o.pop()) throw loiChay('vector đang rỗng nên không bỏ bớt được.', dong)
          }, false)
        case 'at':
          can(c, 1)
          return gt(con, () => o(v(), Number(c[0].f())).v)
        case 'front':
          return gt(con, () => o(v(), 0).v)
        case 'back':
          return gt(con, () => o(v(), v().o.length - 1).v)
        case 'begin':
          return gt({ k: 'tro', con }, () => new Tro(v().o[0], v(), 0))
        case 'end':
          return gt({ k: 'tro', con }, () => new Tro(undefined, v(), v().o.length))
        case 'resize':
          return gt(T.void, () => {
            const x = v()
            const m = Number(c[0].f())
            while (x.o.length < m) x.o.push(may.hop(d.macDinh(con, false)))
            x.o.length = m
          }, false)
      }
      return null
    }
    switch (ten) {
      case 'add': {
        can(c, [1, 2])
        const f = giaTri(c.length - 1)
        if (c.length === 1) return gt(T.bool, () => (v().o.push(may.hop(f())), true), false)
        return gt(T.void, () => void v().o.splice(c[0].f(), 0, may.hop(f())), false)
      }
      case 'get':
        can(c, 1)
        return gt(con, () => o(v(), c[0].f()).v)
      case 'set': {
        can(c, 2)
        const f = giaTri(1)
        return gt(con, () => {
          const h = o(v(), c[0].f())
          const cu = h.v
          h.v = f()
          return cu
        }, false)
      }
      case 'remove': {
        can(c, 1)
        if (!laNguyen(c[0].t)) return d.loi(dong, 'Lăng chỉ hỗ trợ remove(vị trí).')
        return gt(con, () => {
          const x = v()
          const h = o(x, c[0].f())
          x.o = x.o.filter((y) => y !== h)
          return h.v
        }, false)
      }
      case 'contains':
      case 'indexOf': {
        can(c, 1)
        const f = giaTri(0)
        return ten === 'contains' ? gt(T.bool, () => { const x = f(); return v().o.some((y) => y.v === x) }) : gt(T.int, () => { const x = f(); return v().o.findIndex((y) => y.v === x) })
      }
    }
    return null
  }

  function mayQuet(): E | null {
    const bang: Record<string, Kieu> = { nextInt: T.int, nextLong: T.long, nextDouble: T.double, nextFloat: T.float, next: T.string, nextBoolean: T.bool }
    if (ten in bang) return d.gt(n, bang[ten], () => d.docGiaTri(bang[ten], `${ten}()`, dong))
    if (ten === 'nextLine') return d.gt(n, T.string, () => may.docDong())
    if (ten.startsWith('hasNext')) return d.gt(n, T.bool, () => may.conDuLieu() || may.choGo())
    if (ten === 'close') return d.gt(n, T.void, () => undefined)
    return null
  }
}
