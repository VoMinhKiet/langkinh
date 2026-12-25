// Model: phần dùng chung của bộ chạy code (Python, C++, Java): lỗi, màn hình, dữ liệu nhập, đếm bước và ghi vết. Thuần TS.
// Bộ chạy này chỉ hiểu phần ngôn ngữ dạy ở phổ thông. Gặp thứ chưa hỗ trợ thì báo rõ, không đoán.

export type Ngu = 'py' | 'cpp' | 'java'

/** Giá trị trong lúc chạy: số, bigint, chuỗi, hộp, danh sách... Kiểu thật do bộ dịch của từng ngôn ngữ nắm. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type GT = any

/** Cách sửa bấm một chạm: chèn `chen` vào dòng `dong` ở cột `cot` (đếm từ 0), sau khi bỏ `bo` kí tự. */
export interface CachSua {
  dong: number
  cot: number
  chen: string
  bo?: number
  /** Chữ trên nút, vd "Thêm dấu ; vào cuối dòng 3". */
  ten: string
}

/** Lỗi trong code của người học. `dong` đếm từ 1. */
export class LoiMa extends Error {
  readonly dong: number
  readonly goiY?: string
  readonly sua?: CachSua
  /** dich: sai ngay từ lúc đọc code · chay: sai khi đang chạy. */
  readonly loai: 'dich' | 'chay'
  constructor(loi: string, dong: number, them: { goiY?: string; sua?: CachSua; loai?: 'dich' | 'chay' } = {}) {
    super(loi)
    this.dong = dong
    this.goiY = them.goiY
    this.sua = them.sua
    this.loai = them.loai ?? 'dich'
  }
}
export const loiChay = (loi: string, dong: number, goiY?: string): LoiMa => new LoiMa(loi, dong, { goiY, loai: 'chay' })

/** Chương trình đang chờ gõ thêm dữ liệu. */
export class CanNhap extends Error {}

/** Hộp nhớ: mỗi biến, mỗi phần tử mảng, mỗi trường là một hộp. `v` undefined là chưa có giá trị. */
export interface O {
  v: GT
  id: number
}

export interface DoanMan {
  k: 'ra' | 'vao'
  t: string
}

// ---- Vết: những gì bộ mô phỏng cần để chiếu lại từng bước ----

export type GiaTriXem =
  | { k: 'don'; t: string; loai: 'so' | 'chu' | 'dung' | 'rong' | 'khac' }
  | { k: 'mang'; id: number; o: HopXem[]; ten: string }
  | { k: 'ban-ghi'; id: number; ten: string; o: HopXem[] }
  | { k: 'tro'; den: number | null; t: string }
export interface HopXem {
  id: number
  /** Tên biến, tên trường, hoặc chỉ số của phần tử. */
  ten: string
  kieu: string
  gt: GiaTriXem
}
export interface KhungXem {
  ten: string
  bien: HopXem[]
}
export type LoaiBuoc = 'gan' | 'in' | 'nhap' | 'dk' | 'lap' | 'goi' | 'tra' | 'khac'
export interface Buoc {
  dong: number
  loai: LoaiBuoc
  /** Câu kể, phần nằm giữa hai dấu ` là code. */
  loi: string
  /** Biểu thức được tính dần: `a + b * 2`, `3 + 4 * 2`, `3 + 8`, `11`. */
  tinh?: string[]
  /** Kết quả của điều kiện. */
  dung?: boolean
  khung: KhungXem[]
  /** Ô nhớ xin thêm bằng new (C++). */
  dong_: HopXem[]
  /** Màn hình đã hiện tới kí tự thứ mấy. */
  man: number
  /** id các hộp vừa đổi. */
  doi: number[]
}

export interface BienHien {
  ten: string
  kieu: string
  o: O
  xem: (v: GT) => GiaTriXem
}
export interface Khung {
  ten: string
  o: O[]
  b: BienHien[]
  /** Dòng đang chạy trong khung này. */
  dong: number
}

export interface CanhBao {
  dong: number
  loi: string
}

const TOI_DA_BUOC = 6_000_000
const TOI_DA_MAN = 20_000
const TOI_DA_VET = 700
/** Chạy quá ngần này ms thì coi như vòng lặp không dừng. */
const TOI_DA_MS = 1800

/** Cái "máy" chạy chương trình: màn hình, bàn phím, các khung biến, và cuốn sổ ghi vết. */
export class May {
  man: DoanMan[] = []
  soKiTu = 0
  /** Chỉ phần chương trình in ra, để chấm bài. */
  ra = ''
  K: Khung = { ten: '', o: [], b: [], dong: 1 }
  G: Khung = { ten: 'toàn chương trình', o: [], b: [], dong: 1 }
  chong: Khung[] = []
  canhBao: CanhBao[] = []
  xinThem: { o: O; kieu: string; xem: (v: GT) => GiaTriXem; ten: string }[] = []
  vet: Buoc[] | null
  vetDay = false
  private idKe = 1
  private dem = 0
  private readonly batDau = Date.now()
  private viTri = 0
  private dongDaVong = 0
  private hat = 20261225
  private truoc = new Map<number, string>()

  private readonly vao: string
  private readonly tuongTac: boolean

  constructor(vao: string, tuongTac: boolean, ghiVet: boolean) {
    this.vao = vao
    this.tuongTac = tuongTac
    this.vet = ghiVet ? [] : null
  }

  hop(v: GT): O {
    return { v, id: this.idKe++ }
  }
  idMoi(): number {
    return this.idKe++
  }

  /** Gọi ở mỗi câu lệnh và mỗi vòng lặp: chặn chương trình không bao giờ dừng. */
  nhip(dong: number): void {
    this.K.dong = dong
    if ((++this.dem & 4095) === 0 && (this.dem > TOI_DA_BUOC || Date.now() - this.batDau > TOI_DA_MS))
      throw loiChay('Chương trình chạy mãi mà chưa dừng.', dong, 'Có thể vòng lặp không bao giờ kết thúc. Kiểm tra xem điều kiện dừng có lúc nào sai đi không, và biến đếm có thay đổi không.')
  }

  in(s: string, dong: number): void {
    if (!s) return
    this.ra += s
    this.day('ra', s)
    if (this.soKiTu > TOI_DA_MAN) throw loiChay('Chương trình in ra quá nhiều chữ nên Lăng cho dừng lại.', dong, 'Có thể lệnh in nằm trong một vòng lặp không dừng.')
  }
  private day(k: 'ra' | 'vao', t: string): void {
    const cuoi = this.man[this.man.length - 1]
    if (cuoi?.k === k) cuoi.t += t
    else this.man.push({ k, t })
    this.soKiTu += t.length
  }

  // ---- Bàn phím ----
  private thieu(): never {
    if (this.tuongTac) throw new CanNhap()
    throw loiChay('Chương trình muốn đọc thêm dữ liệu nhưng không còn gì để đọc.', this.K.dong, 'Kiểm tra xem đã nhập đủ số lần chưa, và có lệnh nhập nào bị thừa không.')
  }
  /** Chữ gõ vào cũng hiện trên màn hình, giống khi chạy thật. */
  private vong(den: number): void {
    while (this.dongDaVong < den) {
      const het = this.vao.indexOf('\n', this.dongDaVong)
      const cuoi = het < 0 ? this.vao.length : het + 1
      this.day('vao', this.vao.slice(this.dongDaVong, cuoi))
      if (het < 0) this.day('vao', '\n')
      this.dongDaVong = cuoi
    }
  }
  /** Người dùng còn có thể gõ thêm. */
  choGo(): boolean {
    return this.tuongTac
  }
  conDuLieu(): boolean {
    return /\S/.test(this.vao.slice(this.viTri))
  }
  docDong(): string {
    if (this.viTri >= this.vao.length) this.thieu()
    const het = this.vao.indexOf('\n', this.viTri)
    const s = this.vao.slice(this.viTri, het < 0 ? undefined : het)
    this.viTri = het < 0 ? this.vao.length : het + 1
    this.vong(this.viTri)
    return s.replace(/\r$/, '')
  }
  /** Đọc tới khoảng trắng, như cin >> và Scanner.next(). */
  docTu(): string {
    let i = this.viTri
    while (i < this.vao.length && /\s/.test(this.vao[i])) i++
    if (i >= this.vao.length) {
      this.vong(this.vao.length)
      this.thieu()
    }
    let j = i
    while (j < this.vao.length && !/\s/.test(this.vao[j])) j++
    this.viTri = j
    this.vong(i + 1)
    return this.vao.slice(i, j)
  }
  /** Trả lại phần chữ chưa dùng tới của từ vừa đọc. */
  traLai(n: number): void {
    this.viTri -= n
  }
  docKiTu(): string {
    let i = this.viTri
    while (i < this.vao.length && /\s/.test(this.vao[i])) i++
    if (i >= this.vao.length) this.thieu()
    this.viTri = i + 1
    this.vong(i + 1)
    return this.vao[i]
  }
  /** cin.ignore(): bỏ một kí tự (thường là dấu xuống dòng còn sót). */
  boQua(caDong: boolean): void {
    if (this.viTri >= this.vao.length) return
    if (!caDong) this.viTri++
    else {
      const het = this.vao.indexOf('\n', this.viTri)
      this.viTri = het < 0 ? this.vao.length : het + 1
    }
  }

  /** Số ngẫu nhiên trong [0, 1). Hạt giống cố định, để chạy lại từ đầu sau khi gõ thêm dữ liệu vẫn ra đúng số cũ. */
  ngau(): number {
    this.hat = (Math.imul(this.hat, 1664525) + 1013904223) >>> 0
    return this.hat / 4294967296
  }
  gieo(h: number): void {
    this.hat = h >>> 0
  }

  nhac(dong: number, loi: string): void {
    if (this.canhBao.length < 5 && !this.canhBao.some((c) => c.dong === dong && c.loi === loi)) this.canhBao.push({ dong, loi })
  }

  // ---- Ghi vết ----
  vaoKhung(k: Khung, dong: number): void {
    if (this.chong.length > 2500) throw this.quaSau(dong)
    this.chong.push(this.K)
    this.K = k
  }
  raKhung(): void {
    this.K = this.chong.pop()!
  }
  quaSau(dong: number): LoiMa {
    return loiChay('Hàm tự gọi lại chính nó quá nhiều lần nên hết chỗ nhớ.', dong, 'Hàm đệ quy cần một trường hợp dừng, và mỗi lần gọi phải tiến gần hơn tới trường hợp đó.')
  }

  ghi(dong: number, loai: LoaiBuoc, loi: string, them: { tinh?: string[]; dung?: boolean } = {}): void {
    if (!this.vet) return
    if (this.vet.length >= TOI_DA_VET) {
      this.vetDay = true
      this.vet = null
      return
    }
    const cac = [...this.chong.slice(1), this.K]
    if (this.G !== this.K && this.G.b.length) cac.unshift(this.G)
    const khung = cac.map((k) => ({ ten: k.ten, bien: k.b.map((b) => ({ id: b.o.id, ten: b.ten, kieu: b.kieu, gt: b.o.v === undefined ? CHUA_CO : b.xem(b.o.v) })) }))
    const dong_ = this.xinThem.map((x) => ({ id: x.o.id, ten: x.ten, kieu: x.kieu, gt: x.o.v === undefined ? CHUA_CO : x.xem(x.o.v) }))
    const nay = new Map<number, string>()
    for (const k of khung) for (const b of k.bien) traiHop(b, nay)
    for (const h of dong_) traiHop(h, nay)
    const doi: number[] = []
    for (const [id, t] of nay) if (this.truoc.get(id) !== t) doi.push(id)
    this.truoc = nay
    this.vet.push({ dong, loai, loi, khung, dong_, man: this.soKiTu, doi, ...(them.tinh && them.tinh.length > 1 ? { tinh: them.tinh } : {}), ...(them.dung === undefined ? {} : { dung: them.dung }) })
  }
}

export const CHUA_CO: GiaTriXem = { k: 'don', t: '?', loai: 'rong' }

function traiHop(h: HopXem, kq: Map<number, string>): void {
  const { gt } = h
  if (gt.k === 'don') kq.set(h.id, gt.t)
  else if (gt.k === 'tro') kq.set(h.id, 'den ' + gt.den)
  else {
    kq.set(h.id, 'chua ' + gt.id + ' ' + gt.o.length)
    if (!kq.has(gt.id)) for (const c of gt.o) traiHop(c, kq)
  }
}

/** Kết quả một lần chạy. */
export interface KetQuaChay {
  man: DoanMan[]
  ra: string
  loi: LoiMa | null
  canNhap: boolean
  canhBao: CanhBao[]
  vet: Buoc[]
  /** Vết dài quá nên chỉ giữ phần đầu. */
  vetDay: boolean
}

// ---- Số nguyên lớn: giữ ở dạng number khi còn chính xác, lớn hơn thì dùng bigint ----
export type Nguyen = number | bigint
export const gon = (b: bigint): Nguyen => (b >= -9007199254740991n && b <= 9007199254740991n ? Number(b) : b)
export function cong(a: Nguyen, b: Nguyen): Nguyen {
  if (typeof a === 'number' && typeof b === 'number') {
    const s = a + b
    if (Number.isSafeInteger(s)) return s
  }
  return gon(BigInt(a) + BigInt(b))
}
export function tru(a: Nguyen, b: Nguyen): Nguyen {
  if (typeof a === 'number' && typeof b === 'number') {
    const s = a - b
    if (Number.isSafeInteger(s)) return s
  }
  return gon(BigInt(a) - BigInt(b))
}
export function nhan(a: Nguyen, b: Nguyen): Nguyen {
  if (typeof a === 'number' && typeof b === 'number') {
    const s = a * b
    if (Number.isSafeInteger(s)) return s === 0 ? 0 : s
  }
  return gon(BigInt(a) * BigInt(b))
}

// ---- Viết số thập phân ----
/** Làm tròn như String.format của Java: từ 5 thì lên, tính trên cách viết ngắn gọn của số (2.675 thành 2.68). */
export function coDinhJava(x: number, le: number): string {
  if (!Number.isFinite(x)) return Number.isNaN(x) ? 'NaN' : x > 0 ? 'Infinity' : '-Infinity'
  const [so, mu] = Math.abs(x).toExponential().split('e')
  const chu = so.replace('.', '')
  const nguyen = Number(mu) + 1
  const day = nguyen > 0 ? chu.padEnd(nguyen, '0') : '0'.repeat(-nguyen) + chu
  const cham = Math.max(0, nguyen)
  const dai = (day.slice(cham) + '0'.repeat(le + 1)).slice(0, le + 1)
  const cat = (day.slice(0, cham) || '0') + (le ? '.' + dai.slice(0, le) : '')
  const kq = dai[le] >= '5' ? tangCuoi(cat) : cat
  return (x < 0 || Object.is(x, -0) ? '-' : '') + kq
}

/** Giống toFixed, nhưng đúng nửa thì làm tròn về số chẵn như printf của C và format của Python. */
export function coDinh(x: number, le: number): string {
  if (!Number.isFinite(x)) return Number.isNaN(x) ? 'nan' : x > 0 ? 'inf' : '-inf'
  if (Math.abs(x) >= 1e21) return gon(BigInt(x)).toString() + (le ? '.' + '0'.repeat(le) : '')
  const s = x.toFixed(le)
  const dai = x.toFixed(Math.min(100, le + 40))
  const duoi = dai.slice(dai.indexOf('.') + 1 + le)
  let kq = s
  if (/^50*$/.test(duoi)) {
    // Đúng nửa: phần cắt cụt và phần làm tròn lên, chọn theo quy ước.
    const cat = le ? dai.slice(0, dai.indexOf('.') + 1 + le) : dai.slice(0, dai.indexOf('.'))
    kq = Number(cat[cat.length - 1]) % 2 === 0 ? cat : tangCuoi(cat)
  }
  return (Object.is(x, -0) || x < 0) && !kq.startsWith('-') ? '-' + kq : kq
}
function tangCuoi(s: string): string {
  const am = s.startsWith('-')
  const so = [...(am ? s.slice(1) : s)]
  let i = so.length - 1
  for (; i >= 0; i--) {
    if (so[i] === '.') continue
    if (so[i] !== '9') {
      so[i] = String(Number(so[i]) + 1)
      break
    }
    so[i] = '0'
  }
  return (am ? '-' : '') + (i < 0 ? '1' : '') + so.join('')
}
/** Dạng %e của C: phần mũ ít nhất hai chữ số. */
export const muE = (x: number, le: number): string => x.toExponential(le).replace(/e([+-])(\d)$/, 'e$10$2')
/** Dạng %g của C: tối đa `n` chữ số có nghĩa, bỏ số 0 thừa. cout in số thực theo kiểu này. */
export function kieuG(x: number, n: number): string {
  if (!Number.isFinite(x)) return coDinh(x, 0)
  if (x === 0) return Object.is(x, -0) ? '-0' : '0'
  const so = n || 1
  const mu = Number(x.toExponential(so - 1).split('e')[1])
  if (mu < -4 || mu >= so) return muE(x, so - 1).replace(/\.?0+e/, 'e')
  const s = coDinh(x, Math.max(0, so - 1 - mu))
  return s.includes('.') ? s.replace(/\.?0+$/, '') : s
}

/** Khoảng cách sửa giữa hai chữ, để đoán người học định gõ gì. */
function khoangCach(a: string, b: string): number {
  let hang = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const moi = [i]
    for (let j = 1; j <= b.length; j++) {
      moi[j] = Math.min(hang[j] + 1, moi[j - 1] + 1, hang[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      // Gõ đảo hai chữ cạnh nhau ("pritn") cũng tính là một lỗi.
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && a[i - 1] !== b[j - 1]) moi[j] = Math.min(moi[j], hang[j - 1])
    }
    hang = moi
  }
  return hang[b.length]
}
/** Tên gần giống nhất trong danh sách, hoặc undefined nếu chẳng cái nào giống. */
export function gan(ten: string, cac: Iterable<string>): string | undefined {
  let tot: string | undefined
  let kc = Math.min(3, Math.ceil(ten.length / 3) + 1)
  for (const c of cac) {
    if (c === ten) continue
    const d = c.toLowerCase() === ten.toLowerCase() ? 0.5 : khoangCach(ten.toLowerCase(), c.toLowerCase())
    if (d < kc) {
      kc = d
      tot = c
    }
  }
  return tot
}
