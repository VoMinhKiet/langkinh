// Model: hàm có sẵn của Python dùng trong chương trình phổ thông: print, input, len, danh sách, chuỗi, math, random. Thuần TS.
import type { DichPy } from './chayPy.ts'
import { cong, gon, loiChay, type GT } from './coSo.ts'
import { Bo, dangPy, HamSan, Khoang, laInt, laSoPy, List, Lop, MoDun, Tap, tenKieuPy, Thuc, TuDien, veSo, diaChiPy } from './kieuPy.ts'

export const TEN_CO_SAN = ['print', 'input', 'int', 'float', 'str', 'bool', 'len', 'range', 'abs', 'max', 'min', 'sum', 'round', 'sorted', 'list', 'tuple', 'dict', 'set', 'enumerate', 'zip', 'map', 'filter', 'type', 'ord', 'chr', 'pow', 'divmod', 'any', 'all', 'reversed', 'id', 'isinstance']

/** Làm tròn như Python: đúng nửa thì về số chẵn, tính trên giá trị thật của số thực. */
export function lamTron(x: number, le: number): number {
  if (!Number.isFinite(x)) return x
  if (le >= 0) return Number(dangPy(new Thuc(x), `.${Math.min(le, 60)}f`, () => null, 0))
  const m = 10 ** -le
  const q = x / m
  const r = Math.round(q)
  return (Math.abs(q % 1) === 0.5 && r % 2 !== 0 ? r - 1 : r) * m
}

export function thuVienPy(d: DichPy): Record<string, GT> {
  const { may } = d
  const so = (v: GT, ten: string, dong: number): number => {
    if (!laSoPy(v)) throw loiChay(`${ten} cần một số, nhưng nhận được ${tenKieuPy(v)}.`, dong, typeof v === 'string' ? 'Đổi chuỗi thành số bằng int(...) hoặc float(...).' : undefined)
    return veSo(v)
  }
  const nguyen = (v: GT, ten: string, dong: number): number => {
    if (!laInt(v) && typeof v !== 'boolean') throw loiChay(`${ten} cần số nguyên, nhưng nhận được ${tenKieuPy(v)}.`, dong, v instanceof Thuc ? 'Phép / luôn cho số thực. Dùng // hoặc int(...).' : typeof v === 'string' ? 'input() trả về chuỗi, đổi bằng int(...).' : undefined)
    return Number(v)
  }
  const dem = (ds: GT[], n: number | [number, number], ten: string, dong: number): void => {
    const [a, b] = Array.isArray(n) ? n : [n, n]
    if (ds.length < a || ds.length > b) throw loiChay(`${ten} cần ${a === b ? a : `từ ${a} tới ${b}`} giá trị, nhưng được đưa ${ds.length}.`, dong)
  }
  const kq: Record<string, GT> = {}
  const ham = (ten: string, n: number | [number, number], f: (ds: GT[], dong: number, kw: Map<string, GT>) => GT) => {
    kq[ten] = new HamSan(ten, (ds, kw, dong) => {
      dem(ds, n, ten, dong)
      return f(ds, dong, kw)
    })
  }
  const NHIEU: [number, number] = [0, 1e6]
  const chonLon = (ten: 'max' | 'min') =>
    ham(ten, [1, 1e6], (ds, dong, kw) => {
      const cac = ds.length === 1 ? [...d.duyet(ds[0], dong)] : ds
      if (!cac.length) throw loiChay(`${ten} không dùng được với danh sách rỗng.`, dong)
      const key = kw.get('key')
      const k = (v: GT) => (key ? d.goi(key, [v], new Map(), dong) : v)
      return cac.reduce((a, b) => ((ten === 'max' ? d.nho(k(a), k(b), dong) : d.nho(k(b), k(a), dong)) ? b : a))
    })

  ham('print', NHIEU, (ds, dong, kw) => {
    for (const k of kw.keys()) if (!['sep', 'end', 'flush', 'file'].includes(k)) throw loiChay(`print không có tham số ${k}.`, dong)
    may.in(ds.map(d.str).join(kw.get('sep') ?? ' ') + (kw.get('end') ?? '\n'), dong)
    return null
  })
  ham('input', [0, 1], (ds, dong) => {
    if (ds.length) may.in(d.str(ds[0]), dong)
    return may.docDong()
  })
  ham('int', [0, 2], (ds, dong) => {
    const v = ds[0] ?? 0
    if (typeof v === 'string') {
      const s = v.trim()
      if (ds.length === 2) return parseInt(s, Number(ds[1]))
      if (!/^[+-]?\d+$/.test(s)) throw loiChay(`int(...) không đổi "${v}" thành số nguyên được.`, dong, /^[+-]?\d*\.\d+$/.test(s) ? 'Số có phần thập phân thì dùng float(...).' : s === '' ? 'Dòng vừa đọc đang trống.' : /^[+-]?\d+( +[+-]?\d+)+$/.test(s) ? 'Dòng này có nhiều số. Tách ra bằng input().split().' : 'Chuỗi chỉ được chứa chữ số.')
      return gon(BigInt(s.replace('+', '')))
    }
    if (v instanceof Thuc) return gon(BigInt(Math.trunc(v.v)))
    if (laSoPy(v)) return typeof v === 'boolean' ? Number(v) : v
    throw loiChay(`int(...) không đổi ${tenKieuPy(v)} thành số được.`, dong)
  })
  ham('float', [0, 1], (ds, dong) => {
    const v = ds[0] ?? 0
    if (typeof v === 'string') {
      const s = v.trim()
      if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)) throw loiChay(`float(...) không đổi "${v}" thành số được.`, dong, /^\d+,\d+$/.test(s) ? 'Trong code, phần thập phân viết bằng dấu chấm: 3.5.' : undefined)
      return new Thuc(Number(s))
    }
    return new Thuc(so(v, 'float(...)', dong))
  })
  ham('str', [0, 1], (ds) => (ds.length ? d.str(ds[0]) : ''))
  ham('bool', [0, 1], (ds) => ds.length > 0 && d.dung(ds[0]))
  ham('repr', 1, (ds) => d.repr(ds[0]))
  ham('len', 1, ([v], dong) => {
    if (typeof v === 'string') return /[\ud800-\udfff]/.test(v) ? [...v].length : v.length
    if (v instanceof List || v instanceof Bo) return v.o.length
    if (v instanceof TuDien || v instanceof Tap) return v.m.size
    if (v instanceof Khoang) return v.dai
    throw loiChay(`len(...) không đo được ${tenKieuPy(v)}.`, dong, laSoPy(v) ? 'Số không có độ dài. Muốn đếm chữ số thì len(str(n)).' : undefined)
  })
  ham('range', [1, 3], (ds, dong) => {
    const n = ds.map((v) => nguyen(v, 'range(...)', dong))
    if (n[2] === 0) throw loiChay('Bước nhảy của range không được bằng 0.', dong)
    return n.length === 1 ? new Khoang(0, n[0], 1) : new Khoang(n[0], n[1], n[2] ?? 1)
  })
  ham('abs', 1, ([v], dong) => {
    so(v, 'abs(...)', dong)
    return v instanceof Thuc ? new Thuc(Math.abs(v.v)) : v < 0 ? -v : v
  })
  chonLon('max')
  chonLon('min')
  ham('sum', [1, 2], ([v, dau], dong) => {
    let s: GT = dau ?? 0
    for (const x of d.duyet(v, dong)) {
      so(x, 'sum(...)', dong)
      s = s instanceof Thuc || x instanceof Thuc ? new Thuc(veSo(s) + veSo(x)) : cong(s, typeof x === 'boolean' ? Number(x) : x)
    }
    return s
  })
  ham('round', [1, 2], ([v, le], dong) => {
    const x = so(v, 'round(...)', dong)
    if (le === undefined || le === null) return laInt(v) ? v : gon(BigInt(lamTron(x, 0)))
    return laInt(v) ? v : new Thuc(lamTron(x, Number(le)))
  })
  ham('pow', [2, 3], ([a, b, m], dong) => {
    const x = so(a, 'pow(...)', dong) ** so(b, 'pow(...)', dong)
    if (m !== undefined) return gon(BigInt(a) ** BigInt(b) % BigInt(m))
    return laInt(a) && laInt(b) && b >= 0 ? gon(BigInt(a) ** BigInt(b)) : new Thuc(x)
  })
  ham('divmod', 2, ([a, b], dong) => {
    const x = nguyen(a, 'divmod', dong)
    const y = nguyen(b, 'divmod', dong)
    if (!y) throw loiChay('Chia cho 0.', dong)
    return d.bo([Math.floor(x / y), x - Math.floor(x / y) * y])
  })
  const sapXep = (vs: GT[], kw: Map<string, GT>, dong: number): GT[] => {
    const key = kw.get('key')
    const cap = vs.map((v) => [key ? d.goi(key, [v], new Map(), dong) : v, v])
    const dao = d.dung(kw.get('reverse') ?? false)
    return cap.sort(([a], [b]) => (d.nho(a, b, dong) ? -1 : d.nho(b, a, dong) ? 1 : 0) * (dao ? -1 : 1)).map((c) => c[1])
  }
  ham('sorted', 1, ([v], dong, kw) => d.list(sapXep([...d.duyet(v, dong)], kw, dong)))
  kq['#sapXep'] = sapXep
  ham('list', [0, 1], (ds, dong) => d.list(ds.length ? [...d.duyet(ds[0], dong)] : []))
  ham('tuple', [0, 1], (ds, dong) => d.bo(ds.length ? [...d.duyet(ds[0], dong)] : []))
  ham('set', [0, 1], (ds, dong) => {
    const t = new Tap(may.idMoi())
    if (ds.length) for (const v of d.duyet(ds[0], dong)) t.m.set(d.khoa(v, dong), v)
    return t
  })
  ham('dict', [0, 0], () => new TuDien(may.idMoi()))
  ham('enumerate', [1, 2], ([v, dau], dong) => d.list([...d.duyet(v, dong)].map((x, i) => d.bo([i + Number(dau ?? 0), x]))))
  ham('zip', [1, 9], (ds, dong) => {
    const cac = ds.map((v) => [...d.duyet(v, dong)])
    return d.list(Array.from({ length: Math.min(...cac.map((c) => c.length)) }, (_, i) => d.bo(cac.map((c) => c[i]))))
  })
  ham('map', [2, 2], ([f, v], dong) => d.list([...d.duyet(v, dong)].map((x) => d.goi(f, [x], new Map(), dong))))
  ham('filter', [2, 2], ([f, v], dong) => d.list([...d.duyet(v, dong)].filter((x) => d.dung(d.goi(f, [x], new Map(), dong)))))
  ham('reversed', 1, ([v], dong) => d.list([...d.duyet(v, dong)].reverse()))
  ham('any', 1, ([v], dong) => [...d.duyet(v, dong)].some((x) => d.dung(x)))
  ham('all', 1, ([v], dong) => [...d.duyet(v, dong)].every((x) => d.dung(x)))
  ham('type', 1, ([v]) => {
    const ten = tenKieuPy(v)
    return v?.lop instanceof Lop ? v.lop : (kq[ten] ?? new HamSan(ten, () => null))
  })
  ham('isinstance', 2, ([v, l]) => (l instanceof HamSan ? tenKieuPy(v) === l.ten : v?.lop === l))
  ham('ord', 1, ([v], dong) => {
    if (typeof v !== 'string' || v.length !== 1) throw loiChay('ord(...) cần đúng một kí tự.', dong)
    return v.codePointAt(0)
  })
  ham('chr', 1, ([v], dong) => String.fromCodePoint(nguyen(v, 'chr(...)', dong)))
  ham('bin', 1, ([v]) => '0b' + BigInt(v).toString(2))
  ham('hex', 1, ([v]) => '0x' + BigInt(v).toString(16))
  // Chỉ để so hai biến có cùng chỉ tới một giá trị không, không phải địa chỉ thật.
  const soHieu = new Map<GT, number>()
  ham('id', 1, ([v]) => {
    if (v?.id) return Number(diaChiPy(v.id))
    const k = v instanceof Thuc ? 'f' + v.v : typeof v + String(v)
    if (!soHieu.has(k)) soHieu.set(k, 140_700_000_000_000 + soHieu.size * 32)
    return soHieu.get(k)
  })

  const m1 = (ten: string, f: (x: number) => number, ktra?: (x: number) => string | null) =>
    new HamSan(ten, (ds, _kw, dong) => {
      dem(ds, 1, ten, dong)
      const x = so(ds[0], ten + '(...)', dong)
      const l = ktra?.(x)
      if (l) throw loiChay(l, dong)
      return new Thuc(f(x))
    })
  const n1 = (ten: string, f: (x: number) => number) => new HamSan(ten, (ds, _kw, dong) => (laInt(ds[0]) ? ds[0] : gon(BigInt(f(so(ds[0], ten + '(...)', dong))))))
  kq['mo:math'] = new MoDun('math', {
    pi: new Thuc(Math.PI),
    e: new Thuc(Math.E),
    inf: new Thuc(Infinity),
    sqrt: m1('sqrt', Math.sqrt, (x) => (x < 0 ? 'Không lấy căn bậc hai của số âm được.' : null)),
    sin: m1('sin', Math.sin),
    cos: m1('cos', Math.cos),
    tan: m1('tan', Math.tan),
    log: m1('log', Math.log),
    log2: m1('log2', Math.log2),
    log10: m1('log10', Math.log10),
    exp: m1('exp', Math.exp),
    fabs: m1('fabs', Math.abs),
    radians: m1('radians', (x) => (x * Math.PI) / 180),
    floor: n1('floor', Math.floor),
    ceil: n1('ceil', Math.ceil),
    pow: new HamSan('pow', (ds, _k, dong) => new Thuc(so(ds[0], 'pow', dong) ** so(ds[1], 'pow', dong))),
    factorial: new HamSan('factorial', (ds, _k, dong) => {
      let r = 1n
      for (let i = 2n; i <= BigInt(nguyen(ds[0], 'factorial', dong)); i++) r *= i
      return gon(r)
    }),
    gcd: new HamSan('gcd', (ds, _k, dong) => {
      let [a, b] = ds.map((v) => Math.abs(nguyen(v, 'gcd', dong)))
      while (b) [a, b] = [b, a % b]
      return a
    }),
  })
  kq['mo:random'] = new MoDun('random', {
    randint: new HamSan('randint', (ds, _k, dong) => {
      dem(ds, 2, 'randint', dong)
      const [a, b] = ds.map((v) => nguyen(v, 'randint', dong))
      return a + Math.floor(may.ngau() * (b - a + 1))
    }),
    random: new HamSan('random', () => new Thuc(may.ngau())),
    choice: new HamSan('choice', (ds, _k, dong) => {
      const v = [...d.duyet(ds[0], dong)]
      return v[Math.floor(may.ngau() * v.length)]
    }),
    seed: new HamSan('seed', (ds) => (may.gieo(Number(ds[0] ?? 1)), null)),
  })
  kq['mo:dataclasses'] = new MoDun('dataclasses', { dataclass: new HamSan('dataclass', (ds) => ds[0]) })
  return kq
}

/** Hàm gắn với một giá trị: a.append(3), s.upper(). */
export function phuongThuc(d: DichPy, v: GT, ten: string, dongGoi: number): GT | undefined {
  const { may } = d
  const lam = (n: number | [number, number], f: (ds: GT[], dong: number, kw: Map<string, GT>) => GT) =>
    new HamSan(ten, (ds, kw, dong) => {
      const [a, b] = Array.isArray(n) ? n : [n, n]
      if (ds.length < a || ds.length > b) throw loiChay(`${ten} cần ${a === b ? a : `từ ${a} tới ${b}`} giá trị, nhưng được đưa ${ds.length}.`, dong)
      return f(ds, dong, kw)
    })
  const viTri = (x: GT, dai: number, dong: number): number => {
    const i = Number(x) < 0 ? Number(x) + dai : Number(x)
    if (i < 0 || i >= dai) throw loiChay(dai ? `Danh sách có ${dai} phần tử, không có vị trí ${x}.` : 'Danh sách đang rỗng.', dong)
    return i
  }
  if (v instanceof List) {
    switch (ten) {
      case 'append':
        return lam(1, ([x]) => (v.o.push(may.hop(x)), null))
      case 'extend':
        return lam(1, ([x], dong) => {
          for (const y of [...d.duyet(x, dong)]) v.o.push(may.hop(y))
          return null
        })
      case 'insert':
        return lam(2, ([i, x]) => (v.o.splice(Number(i), 0, may.hop(x)), null))
      case 'pop':
        return lam([0, 1], ([i], dong) => v.o.splice(viTri(i ?? -1, v.o.length, dong), 1)[0].v)
      case 'remove':
        return lam(1, ([x], dong) => {
          const i = v.o.findIndex((o) => d.bang(o.v, x))
          if (i < 0) throw loiChay(`Danh sách không có ${d.repr(x)} để xóa.`, dong)
          v.o.splice(i, 1)
          return null
        })
      case 'index':
        return lam(1, ([x], dong) => {
          const i = v.o.findIndex((o) => d.bang(o.v, x))
          if (i < 0) throw loiChay(`Danh sách không có ${d.repr(x)}.`, dong)
          return i
        })
      case 'count':
        return lam(1, ([x]) => v.o.filter((o) => d.bang(o.v, x)).length)
      case 'clear':
        return lam(0, () => ((v.o = []), null))
      case 'copy':
        return lam(0, () => d.list(v.o.map((o) => o.v)))
      case 'reverse':
        return lam(0, () => {
          const gt = v.o.map((o) => o.v).reverse()
          v.o.forEach((o, i) => (o.v = gt[i]))
          return null
        })
      case 'sort':
        return lam(0, (_ds, dong, kw) => {
          const f = d['coSan']['#sapXep'] as (vs: GT[], kw: Map<string, GT>, dong: number) => GT[]
          const gt = f(v.o.map((o) => o.v), kw, dong)
          v.o.forEach((o, i) => (o.v = gt[i]))
          return null
        })
    }
    return undefined
  }
  if (v instanceof Bo) {
    if (ten === 'count') return lam(1, ([x]) => v.o.filter((o) => d.bang(o.v, x)).length)
    if (ten === 'index') return lam(1, ([x]) => v.o.findIndex((o) => d.bang(o.v, x)))
    return undefined
  }
  if (v instanceof TuDien) {
    switch (ten) {
      case 'keys':
        return lam(0, () => d.list([...v.m.values()].map((e) => e.k)))
      case 'values':
        return lam(0, () => d.list([...v.m.values()].map((e) => e.o.v)))
      case 'items':
        return lam(0, () => d.list([...v.m.values()].map((e) => d.bo([e.k, e.o.v]))))
      case 'get':
        return lam([1, 2], ([k, md], dong) => v.m.get(d.khoa(k, dong))?.o.v ?? md ?? null)
      case 'pop':
        return lam([1, 2], ([k, md], dong) => {
          const kh = d.khoa(k, dong)
          const e = v.m.get(kh)
          if (!e && md === undefined) throw loiChay(`Từ điển không có khóa ${d.repr(k)}.`, dong)
          v.m.delete(kh)
          return e ? e.o.v : md
        })
    }
    return undefined
  }
  if (v instanceof Tap) {
    if (ten === 'add') return lam(1, ([x], dong) => (v.m.set(d.khoa(x, dong), x), null))
    if (ten === 'remove' || ten === 'discard') return lam(1, ([x], dong) => (v.m.delete(d.khoa(x, dong)), null))
    return undefined
  }
  if (typeof v !== 'string') return undefined
  const chu = (x: GT, dong: number): string => {
    if (typeof x !== 'string') throw loiChay(`${ten} cần một chuỗi, nhưng nhận được ${tenKieuPy(x)}.`, dong)
    return x
  }
  switch (ten) {
    case 'upper':
      return lam(0, () => v.toUpperCase())
    case 'lower':
      return lam(0, () => v.toLowerCase())
    case 'title':
      return lam(0, () => v.toLowerCase().replace(/\p{L}+/gu, (t) => t[0].toUpperCase() + t.slice(1)))
    case 'capitalize':
      return lam(0, () => v.charAt(0).toUpperCase() + v.slice(1).toLowerCase())
    case 'strip':
      return lam(0, () => v.trim())
    case 'lstrip':
      return lam(0, () => v.trimStart())
    case 'rstrip':
      return lam(0, () => v.trimEnd())
    case 'split':
      return lam([0, 1], ([x], dong) => d.list(x === undefined || x === null ? (v.trim() ? v.trim().split(/\s+/) : []) : v.split(chu(x, dong))))
    case 'join':
      return lam(1, ([x], dong) =>
        [...d.duyet(x, dong)]
          .map((y) => {
            if (typeof y !== 'string') throw loiChay(`join chỉ ghép các chuỗi, trong danh sách có ${tenKieuPy(y)}.`, dong, 'Đổi từng phần tử bằng str(...) trước.')
            return y
          })
          .join(v),
      )
    case 'replace':
      return lam(2, ([a, b], dong) => v.split(chu(a, dong)).join(chu(b, dong)))
    case 'find':
      return lam(1, ([x], dong) => v.indexOf(chu(x, dong)))
    case 'index':
      return lam(1, ([x], dong) => {
        const i = v.indexOf(chu(x, dong))
        if (i < 0) throw loiChay(`Chuỗi không chứa ${d.repr(x)}.`, dong)
        return i
      })
    case 'count':
      return lam(1, ([x], dong) => v.split(chu(x, dong)).length - 1)
    case 'startswith':
      return lam(1, ([x], dong) => v.startsWith(chu(x, dong)))
    case 'endswith':
      return lam(1, ([x], dong) => v.endsWith(chu(x, dong)))
    case 'isdigit':
    case 'isnumeric':
      return lam(0, () => /^\d+$/.test(v))
    case 'isalpha':
      return lam(0, () => /^\p{L}+$/u.test(v))
    case 'isupper':
      return lam(0, () => v !== v.toLowerCase() && v === v.toUpperCase())
    case 'islower':
      return lam(0, () => v !== v.toUpperCase() && v === v.toLowerCase())
    case 'zfill':
      return lam(1, ([n]) => v.padStart(Number(n), '0'))
    case 'center':
      return lam([1, 2], ([n, c]) => dangPy(v, `${c ?? ' '}^${n}`, () => null, dongGoi))
    case 'ljust':
      return lam([1, 2], ([n, c]) => v.padEnd(Number(n), c ?? ' '))
    case 'rjust':
      return lam([1, 2], ([n, c]) => v.padStart(Number(n), c ?? ' '))
    case 'format':
      return lam([0, 20], (ds, dong) => {
        let i = 0
        return v.replace(/\{(\d*)(?::([^}]*))?\}/g, (_m, k: string, dang: string | undefined) => dangPy(ds[k === '' ? i++ : Number(k)], dang ?? '', d.goiStr, dong))
      })
  }
  return undefined
}
