import { cotX, dienTich, keoNam, tiepTuyen, type DienTich, type TiepTuyen } from '../../models/do-thi/congCu.ts'
import { goKhoi, goPhang } from '../../models/do-thi/go.ts'
import type { Diem3, DiemNam, Dong, DoThiKhoi, DoThiPhang, GiaTri, HamSo, PhuongTrinh, PTKhoi, PTPhang, ThamSoDT } from '../../models/do-thi/kieu.ts'
import { banKinhNhin, PT_KHOI, quanHe, tenMatCat, type QuanHe } from '../../models/do-thi/khongGian.ts'
import { chiaO, duongChung, type Doan, type OMat } from '../../models/do-thi/luoiO.ts'
import { giaoDiem, PT_PHANG } from '../../models/do-thi/phang.ts'
import { buocDep, lam, so, td, vietPi } from '../../models/do-thi/so.ts'
import { doDiem, phongQuanh, vuaKhung, xCua, yCua, type DiemDo, type NhinKhoi, type NhinPhang } from './khungNhin.ts'

export type Che = '2' | '3'
export type CongCu = 'tiep' | 'dt' | 'bang' | 'cat'
interface Hinh<K> {
  pt: PhuongTrinh<K>
  p: GiaTri
  /** Thứ tự màu, giữ nguyên khi bỏ bớt hình khác. */
  q: number
  t: K
  /** Khoảng của thanh trượt, nới ra khi gõ số nằm ngoài. */
  khoang: Record<string, [number, number]>
}
export type HinhPhang = Hinh<DoThiPhang>
export interface HinhKhoiVe extends Hinh<DoThiKhoi> {
  o: OMat[]
  /** Bản ít ô, vẽ khi máy yếu đang xoay. */
  tho: OMat[]
}
/** Điểm nắm đang hiện trên hình: của tham số, của tiếp tuyến hoặc của hai cận diện tích. */
export type Nam = { x: number; y: number } & ({ loai: 'ts'; diem: DiemNam } | { loai: 'tiep' } | { loai: 'can'; i: 0 | 1 })
interface NhoLai {
  che: Che
  dang: Record<Che, number>
  ds: Record<Che, { id: string; go?: string; p: GiaTri; q: number }[]>
}

const VI_DU_GO: Record<Che, string> = { '2': 'x² − 4', '3': 'xy/4' }
export const TOI_DA: Record<Che, number> = { '2': 3, '3': 2 }
/** Vẽ chậm hơn mức này (ms mỗi khung) thì dùng bản ít ô khi hình đang chuyển động. */
const CHAM = 24
const GOC_NHIN = { xoay: 0.5, ngang: 0.36 }
const hoi = (q: string): boolean => typeof matchMedia === 'function' && matchMedia(q).matches
const itChuyenDong = (): boolean => hoi('(prefers-reduced-motion: reduce)') || (typeof document !== 'undefined' && document.documentElement.classList.contains('no-fx'))
const kep = (x: number, a: number, b: number): number => Math.max(a, Math.min(b, x))

const macDinh = (pt: PhuongTrinh<unknown>): GiaTri => Object.fromEntries(pt.ts.map((t) => [t.k, t.mac]))
function dung<K>(pt: PhuongTrinh<K>, q: number, p?: GiaTri): Hinh<K> {
  const P = { ...macDinh(pt), ...p }
  return { pt, p: P, q, t: pt.tinh(P), khoang: Object.fromEntries(pt.ts.map((t) => [t.k, [Math.min(t.min, P[t.k]), Math.max(t.max, P[t.k])]])) }
}
const tim = <K>(ds: readonly PhuongTrinh<K>[], id: string): PhuongTrinh<K> => ds.find((x) => x.id === id) ?? ds[0]
const hinhPhang = (pt: PTPhang, q: number, p?: GiaTri): HinhPhang => dung(pt, q, p)
const hinhKhoi = (pt: PTKhoi, q: number, p?: GiaTri): HinhKhoiVe => ({ ...dung(pt, q, p), o: [], tho: [] })
/** Phương trình tự gõ từ chuỗi chắc chắn đọc được (ví dụ có sẵn, hoặc đã đọc được trước đó). */
const chac = <K>(r: PhuongTrinh<K> | { loi: string }): PhuongTrinh<K> => {
  if ('loi' in r) throw new Error(r.loi)
  return r
}

/** Trạng thái của trang Đồ thị. Phần React chỉ nghe báo đổi rồi đọc lại; phần canvas nghe riêng để vẽ. */
export class DoThi {
  che: Che = '2'
  readonly ds: { '2': HinhPhang[]; '3': HinhKhoiVe[] } = { '2': [hinhPhang(tim(PT_PHANG, 'parabol'), 0)], '3': [hinhKhoi(tim(PT_KHOI, 'paraboloid'), 0)] }
  dang: Record<Che, number> = { '2': 0, '3': 0 }

  readonly v2: NhinPhang = { tx: 0, ty: 0, don: 46, rong: 0, cao: 0 }
  readonly v3: NhinKhoi = { ...GOC_NHIN, R: 5 }

  /** Giao điểm của các cặp đồ thị phẳng. */
  giao: { x: number; y: number; cap: readonly [number, number] }[] = []
  private quanHe: QuanHe = { dong: [], diem: [] }
  /** Đường chung của hai mặt. */
  chung: Doan[] = []

  private cc: CongCu | '' = ''
  tiep = 2
  can: [number, number] = [0, 2]
  bang = { tu: -3, buoc: 1 }
  cat = { tr: 2, h: 1 }
  kqTiep: TiepTuyen | null = null
  kqDienTich: DienTich | null = null
  /** Đường cắt của từng hình. */
  duongCat: Doan[][] = []

  /** Tham số đang chỉnh, để hiện lời giải thích. */
  dangK = ''
  /** Chữ đang gõ dở chưa đọc được, và lời báo của nó. */
  chuGo: string | null = null
  loiGo = ''

  /** Phần đồ thị phẳng đã vẽ, 0 tới 1. */
  phanVe = 1
  /** Đồ thị trước khi chỉnh, vẽ mờ phía sau. */
  bong: DoThiPhang | null = null
  /** Điểm đang dò. */
  diemDo: DiemDo | null = null
  namDang = -1
  tuXoay = false
  veTho = false
  ngoaiKhung = false
  meo = { chu: '', hien: false }

  private xoayDau = 0
  private cham = 16
  private keoTS = false
  private dangCam = false
  private daDoiKhung = false
  private readonly lich: string[] = []
  private henMeo: ReturnType<typeof setTimeout> | undefined

  private readonly ngheUi = new Set<() => void>()
  private readonly ngheHinh = new Set<() => void>()
  private phienBan = 0

  constructor() {
    this.tinh()
  }

  /* ---- Báo đổi ---- */
  subscribe = (fn: () => void): (() => void) => {
    this.ngheUi.add(fn)
    return () => this.ngheUi.delete(fn)
  }
  getSnapshot = (): number => this.phienBan
  /** Nghe để vẽ lại hình. */
  ngheVe = (fn: () => void): (() => void) => {
    this.ngheHinh.add(fn)
    return () => this.ngheHinh.delete(fn)
  }
  private veLai() {
    for (const f of this.ngheHinh) f()
  }
  private bao() {
    this.phienBan++
    for (const f of this.ngheUi) f()
    this.veLai()
  }

  /* ---- Đọc trạng thái ---- */
  get cacHinh(): readonly (HinhPhang | HinhKhoiVe)[] {
    return this.ds[this.che]
  }
  get hinh(): HinhPhang | HinhKhoiVe {
    return this.cacHinh[this.dang[this.che]]
  }
  private get phang(): HinhPhang {
    return this.ds['2'][this.dang['2']]
  }
  /** Hàm số của đồ thị đang chọn; đường tròn, elip... thì không có. */
  get ham(): HamSo | undefined {
    return this.che === '2' && !this.phang.t.rong ? this.phang.t.ham : undefined
  }
  /** Đồ thị hàm số thứ hai, để tính diện tích giữa hai đồ thị. */
  get hamHai(): HinhPhang | undefined {
    return this.ds['2'].find((d, i) => i !== this.dang['2'] && d.t.ham && !d.t.rong)
  }
  /** Công cụ đang mở, hoặc '' khi hình hiện tại không dùng được công cụ đó. */
  get congCu(): CongCu | '' {
    return this.cc && (this.che === '3' ? this.cc === 'cat' : this.cc !== 'cat' && !!this.ham) ? this.cc : ''
  }
  get coHoanTac(): boolean {
    return this.lich.length > 0
  }
  /** Mọi đồ thị đều là lượng giác thì trục Ox chia theo π. */
  get chiaPi(): boolean {
    return this.che === '2' && this.ds['2'].every((d) => (d.pt.go !== undefined ? /sin|cos|tan/i.test(d.pt.go) : ['sin', 'cos', 'tan'].includes(d.pt.id)))
  }
  vietX = (x: number): string => (this.chiaPi ? vietPi(x) : so(x))
  get diemChung(): readonly Diem3[] {
    return this.quanHe.diem
  }
  get coHoanhDo(): number[] {
    return cotX(this.bang.tu, this.bang.buoc)
  }
  /** Các dòng thông tin dưới công thức. */
  get thongTin(): readonly Dong[] {
    if (this.che === '3') return [...this.hinh.t.dong, ...this.quanHe.dong]
    const d = this.dang['2']
    const cap = this.ds['2'].flatMap((_, i): Dong[] => {
      if (i === d) return []
      const chung = this.giao.filter((g) => g.cap.includes(i) && g.cap.includes(d)).slice(0, 6)
      return [[`Giao điểm ${Math.min(i, d) + 1} và ${Math.max(i, d) + 1}`, chung.map((g) => td(g.x, g.y)).join(', ') || 'không có']]
    })
    return [...this.phang.t.dong, ...cap]
  }
  get dongMatCat(): Dong[] {
    return this.ds['3'].flatMap((d, i, a): Dong[] => (d.t.rong || d.t.duong ? [] : [[a.length > 1 ? `Hình ${i + 1}` : 'Mặt cắt là', tenMatCat(d.pt, d.p, this.cat.tr, this.cat.h) || 'đường màu vàng']]))
  }
  get loiDienTich(): string {
    const b = this.hamHai
    if (this.kqDienTich?.hong || !b) return this.kqDienTich?.loi ?? ''
    return `Miền nằm giữa đồ thị ${this.dang['2'] + 1} và đồ thị ${this.ds['2'].indexOf(b) + 1}.`
  }
  get moTa(): string {
    const { pt, p } = this.hinh
    return `Đồ thị ${pt.ten}: ${pt.viet(p)}. Phím mũi tên để ${this.che === '2' ? 'dời' : 'xoay'}, phím + và − để phóng.`
  }

  /* ---- Tính lại ---- */
  private tinh() {
    if (this.che === '3') return this.chia()
    const ds = this.ds['2']
    this.giao = ds.flatMap((a, i) => ds.slice(i + 1).flatMap((b, j) => giaoDiem(a.t, b.t).map((q) => ({ ...q, cap: [i, i + 1 + j] as const }))))
    this.tinhCongCu()
  }
  private chia() {
    const { R } = this.v3
    // Máy yếu đang kéo thanh trượt: chỉ tính bản thô, thả tay thì tính lại bản mịn.
    const nhanh = this.keoTS && this.cham > CHAM
    for (const d of this.ds['3']) {
      d.tho = chiaO(d.t, R, 2)
      d.o = nhanh ? d.tho : chiaO(d.t, R)
    }
    const [A, B] = this.ds['3']
    this.chung = []
    this.quanHe = { dong: [], diem: [] }
    if (B) {
      if (!A.t.rong && !B.t.rong && !A.t.duong && !B.t.duong) {
        // Đi dọc lưới của mặt cong, thử vào phương trình của mặt kia: mặt phẳng nên làm mặt được thử.
        const [luoi, thu] = A.pt.id === 'matphang' ? [B, A] : [A, B]
        if (thu.t.an) this.chung = duongChung(luoi.o, thu.t.an)
      }
      this.quanHe = quanHe(A, B)
    }
    this.tinhCat()
  }
  private tinhCat() {
    const { tr, h } = this.cat
    this.duongCat = this.cc === 'cat' ? this.ds['3'].map((d) => duongChung(d.o, (...q) => q[tr] - h)) : []
  }
  private tinhCongCu() {
    this.kqTiep = this.kqDienTich = null
    const f = this.ham
    if (!f) return
    if (this.cc === 'tiep') this.kqTiep = tiepTuyen(f, this.tiep)
    if (this.cc === 'dt') {
      const b = this.hamHai
      const [u, v] = [Math.min(...this.can), Math.max(...this.can)]
      this.kqDienTich = dienTich(f, u, v, b?.t.ham, [...(this.phang.t.cuc?.(u, v) ?? []), ...(b?.t.cuc?.(u, v) ?? [])])
    }
  }
  /** Sau mỗi lần đổi hình hoặc tham số. */
  private capNhat() {
    this.tinh()
    this.bao()
  }
  private boGo() {
    this.chuGo = null
    this.loiGo = ''
  }

  /* ---- Hoàn tác: nhớ lại toàn bộ trước mỗi lần đổi ---- */
  private chupLai(): string {
    const goi = (ds: readonly (HinhPhang | HinhKhoiVe)[]) => ds.map((d) => ({ id: d.pt.id, go: d.pt.go, p: d.p, q: d.q }))
    return JSON.stringify({ che: this.che, dang: this.dang, ds: { '2': goi(this.ds['2']), '3': goi(this.ds['3']) } } satisfies NhoLai)
  }
  nho = (): void => {
    const s = this.chupLai()
    if (this.lich.at(-1) !== s) this.lich.push(s)
    if (this.lich.length > 60) this.lich.shift()
  }
  hoanTac = (): void => {
    const nay = this.chupLai()
    let s = this.lich.pop()
    while (s === nay) s = this.lich.pop()
    if (s) {
      const x = JSON.parse(s) as NhoLai
      if (x.che !== this.che) this.sangChe(x.che)
      this.dang = x.dang
      this.ds['2'] = x.ds['2'].map((d) => hinhPhang(d.go === undefined ? tim(PT_PHANG, d.id) : chac(goPhang(d.go)), d.q, d.p))
      this.ds['3'] = x.ds['3'].map((d) => hinhKhoi(d.go === undefined ? tim(PT_KHOI, d.id) : chac(goKhoi(d.go)), d.q, d.p))
      this.diemDo = null
      this.phanVe = 1
      this.dangK = ''
      this.boGo()
      this.tinh()
    }
    this.bao()
  }

  /* ---- Chọn hình ---- */
  private sangChe(che: Che) {
    this.che = che
    this.cc = ''
    this.tuXoay = false
    this.diemDo = this.bong = null
    this.ngoaiKhung = false
    this.dangK = ''
    this.boGo()
  }
  doiChe = (che: Che): void => {
    if (che === this.che) return
    this.sangChe(che)
    if (che === '3') this.xoayMo()
    this.tinh()
    this.nhacMeo()
    this.bao()
  }
  /** Đổi hình đang chọn sang phương trình khác; id 'go' là tự gõ. */
  chon = (id: string): void => {
    if (id === this.hinh.pt.id) return
    this.nho()
    const i = this.dang[this.che]
    const { q } = this.hinh
    if (this.che === '2') {
      this.ds['2'][i] = hinhPhang(id === 'go' ? chac(goPhang(VI_DU_GO['2'])) : tim(PT_PHANG, id), q)
      this.veTuDau()
    } else {
      this.ds['3'][i] = hinhKhoi(id === 'go' ? chac(goKhoi(VI_DU_GO['3'])) : tim(PT_KHOI, id), q)
      if (this.ds['3'].length < 2) this.xoayMo()
    }
    this.sauKhiDoiHinh()
  }
  private sauKhiDoiHinh() {
    this.diemDo = null
    this.dangK = ''
    this.boGo()
    if (this.meo.hien) this.nhacMeo()
    this.capNhat()
  }
  chonHinh = (i: number): void => {
    this.nho()
    this.dang[this.che] = i
    this.sauKhiDoiHinh()
  }
  themHinh = (): void => {
    const cac = this.cacHinh
    if (cac.length >= TOI_DA[this.che]) return
    this.nho()
    const q = [0, 1, 2].find((x) => !cac.some((d) => d.q === x)) ?? 0
    if (this.che === '2') {
      this.ds['2'].push(hinhPhang(tim(PT_PHANG, 'thang'), q))
      this.veTuDau()
    } else this.ds['3'].push(hinhKhoi(tim(PT_KHOI, this.hinh.pt.id === 'matphang' ? 'matcau' : 'matphang'), q))
    this.dang[this.che] = cac.length - 1
    this.sauKhiDoiHinh()
  }
  boHinh = (i: number): void => {
    if (this.cacHinh.length < 2) return
    this.nho()
    this.ds[this.che].splice(i, 1)
    if (this.dang[this.che] > i || this.dang[this.che] >= this.cacHinh.length) this.dang[this.che]--
    this.sauKhiDoiHinh()
  }

  /* ---- Tham số ---- */
  thamSo(k: string): ThamSoDT | undefined {
    return this.hinh.pt.ts.find((t) => t.k === k)
  }
  /** Chọn một tham số để xem nó làm gì. */
  chonThamSo = (k: string): void => {
    this.dangK = k
    this.bao()
  }
  get loiThamSo(): string {
    const { pt, p } = this.hinh
    return pt.nghia[this.dangK]?.(p) ?? ''
  }
  private datNhieu(moi: GiaTri) {
    const h = this.hinh
    this.diemDo = null
    this.phanVe = 1
    for (const [k, v] of Object.entries(moi)) {
      const x = Number(v.toFixed(6))
      h.p = { ...h.p, [k]: x }
      const kh = h.khoang[k]
      if (kh && (x < kh[0] || x > kh[1])) h.khoang[k] = [Math.min(kh[0], x), Math.max(kh[1], x)]
    }
    if (this.che === '2') this.phang.t = this.phang.pt.tinh(this.phang.p)
    else {
      const d = this.ds['3'][this.dang['3']]
      d.t = d.pt.tinh(d.p)
    }
    this.capNhat()
  }
  datThamSo = (k: string, x: number): void => {
    this.dangK = k
    this.datNhieu({ [k]: x })
  }
  /** Tăng hoặc giảm một nấc. */
  nhich = (k: string, dau: 1 | -1): void => {
    const t = this.thamSo(k)
    if (!t) return
    this.nho()
    this.datThamSo(k, this.hinh.p[k] + dau * t.buoc)
  }
  /** Thanh trượt: đưa về nấc tròn. */
  truot = (k: string, x: number): void => {
    const t = this.thamSo(k)
    if (t) this.datThamSo(k, Math.round(x / t.buoc) * t.buoc)
  }
  batDauTruot = (): void => {
    this.nho()
    this.keoTS = true
    if (this.che === '2') this.bong = this.phang.t
  }
  thoiTruot = (): void => {
    if (!this.keoTS) return
    this.keoTS = false
    this.bong = null
    if (this.che === '3') this.chia()
    this.veLai()
  }
  /** Người dùng gõ vào ô phương trình. Chưa đọc được thì giữ hình cũ và hiện lời báo. */
  docGo = (s: string): void => {
    this.chuGo = s
    const giu = (pt: PhuongTrinh<unknown>): GiaTri => Object.fromEntries(pt.ts.filter((t) => t.k in this.hinh.p).map((t) => [t.k, this.hinh.p[t.k]]))
    const i = this.dang[this.che]
    const { q } = this.hinh
    const r = this.che === '2' ? goPhang(s) : goKhoi(s)
    this.loiGo = 'loi' in r ? r.loi : ''
    if ('loi' in r) return this.bao()
    if (this.che === '2') this.ds['2'][i] = hinhPhang(r as PTPhang, q, giu(r))
    else this.ds['3'][i] = hinhKhoi(r as PTKhoi, q, giu(r))
    if (!r.ts.some((t) => t.k === this.dangK)) this.dangK = ''
    this.diemDo = null
    this.phanVe = 1
    this.capNhat()
  }

  /* ---- Công cụ ---- */
  /** Mở một công cụ, hoặc đóng khi nó đang mở. Cận và tiếp điểm đặt sẵn ở chỗ đang nhìn thấy. */
  batCongCu = (k: CongCu): void => {
    this.cc = this.congCu === k ? '' : k
    this.diemDo = null
    const f = this.ham
    if (f && (this.cc === 'tiep' || this.cc === 'dt')) {
      const pi = this.chiaPi
      const nuaKhung = this.v2.rong / 2 / this.v2.don
      const thay = (x: number) => Math.abs(x - this.v2.tx) < nuaKhung * 0.9
      if (this.cc === 'dt') {
        const ng = this.phang.t.diem.filter((q) => q.y === 0 && thay(q.x)).map((q) => q.x).sort((a, b) => a - b)
        this.can = pi ? [0, Math.PI] : ng.length > 1 ? [ng[0], ng[1]] : [0, 2]
      } else {
        if (pi) this.tiep = Math.PI / 6
        else if (!thay(this.tiep)) this.tiep = Math.round(this.v2.tx)
        // Rơi đúng chỗ không có tiếp tuyến thì dời đi vài nấc.
        for (let i = 0; i < 12 && tiepTuyen(f, this.tiep).k === undefined; i++) this.tiep += 0.5
      }
    }
    if (this.che === '3') this.cat.h = kep(this.cat.h, -this.v3.R, this.v3.R)
    this.tinhCongCu()
    this.tinhCat()
    this.bao()
  }
  dongCongCu = (): void => {
    if (this.congCu) this.batCongCu(this.congCu)
  }
  private doiCongCu() {
    this.tinhCongCu()
    this.tinhCat()
    this.bao()
  }
  datTiep = (x: number): void => {
    this.tiep = x
    this.doiCongCu()
  }
  datCan = (i: 0 | 1, x: number): void => {
    this.can[i] = x
    this.doiCongCu()
  }
  datBang = (moi: Partial<{ tu: number; buoc: number }>): void => {
    this.bang = { ...this.bang, ...moi }
    this.doiCongCu()
  }
  datCat = (moi: Partial<{ tr: number; h: number }>): void => {
    this.cat = { ...this.cat, ...moi }
    this.cat.h = kep(this.cat.h, -this.v3.R, this.v3.R)
    this.doiCongCu()
  }

  /* ---- Khung nhìn ---- */
  datCo = (rong: number, cao: number): void => {
    const cu = this.v2.rong
    this.v2.rong = rong
    this.v2.cao = cao
    // Mở trang, xoay điện thoại hoặc đổi cỡ cửa sổ thì căn lại, trừ khi người dùng đã tự dời hình.
    if (!cu || (Math.abs(rong - cu) > 80 && !this.daDoiKhung)) this.veGiua()
    else this.veLai()
  }
  veGiua = (): void => {
    this.daDoiKhung = false
    this.diemDo = null
    if (this.che === '3') {
      this.xoayDau = 0
      Object.assign(this.v3, GOC_NHIN, { R: banKinhNhin(this.ds['3']) })
      this.chia()
    } else vuaKhung(this.v2, [...this.ds['2'].flatMap((d) => (d.t.rong ? [] : [...d.t.diem, ...(d.pt.nam?.(d.p) ?? [])])), ...this.giao])
    this.bao()
  }
  phong = (h: number, px = this.v2.rong / 2, py = this.v2.cao / 2): void => {
    this.daDoiKhung = true
    if (this.che === '2') {
      phongQuanh(this.v2, h, px, py)
      this.diemDo = null
      return this.veLai()
    }
    this.v3.R = kep(this.v3.R / h, 1, 40)
    this.cat.h = kep(this.cat.h, -this.v3.R, this.v3.R)
    this.chia()
    this.bao()
  }
  /** Dời (2D) hoặc xoay (3D) theo quãng kéo tính bằng điểm ảnh. */
  keoNen = (dx: number, dy: number): void => {
    this.daDoiKhung = true
    if (this.che === '2') {
      this.v2.tx -= dx / this.v2.don
      this.v2.ty += dy / this.v2.don
      this.diemDo = null
    } else {
      this.xoayDau = 0
      this.v3.xoay -= dx * 0.009
      this.v3.ngang = kep(this.v3.ngang + dy * 0.008, -1.5, 1.5)
    }
    this.veLai()
  }
  doiTuXoay = (): void => {
    this.tuXoay = !this.tuXoay
    this.bao()
  }
  /** Vừa chọn hình không gian: xoay nhẹ một đoạn để thấy nó là hình khối. */
  private xoayMo() {
    Object.assign(this.v3, GOC_NHIN)
    if (itChuyenDong() || this.tuXoay) return
    this.xoayDau = 1
    this.v3.xoay -= 0.63
  }
  private veTuDau() {
    this.phanVe = itChuyenDong() ? 1 : 0
  }
  /** Tiến hoạt cảnh thêm `dt` ms. Trả về true nếu còn phải vẽ tiếp. */
  nhip = (dt: number): boolean => {
    if (this.che === '2') {
      this.veTho = false
      if (this.phanVe >= 1) return false
      this.phanVe = Math.min(1, this.phanVe + dt / 650)
      return true
    }
    const xoay = this.tuXoay || this.xoayDau > 0
    if (xoay) {
      this.v3.xoay += dt * (this.tuXoay ? 0.00045 : 0.0009 * this.xoayDau)
      if (!this.tuXoay) this.xoayDau = Math.max(0, this.xoayDau - dt / 1400)
    }
    const dong = xoay || this.dangCam || this.keoTS
    if (dong) this.cham += (dt - this.cham) * 0.15
    this.veTho = dong && this.cham > CHAM
    return xoay
  }
  /** Phần vẽ báo lại: có đoạn nào của đồ thị nằm trong khung không. */
  thayDoThi = (thay: boolean): void => {
    const ngoai = this.che === '2' && !thay && this.phanVe >= 1 && !this.phang.t.rong
    if (ngoai === this.ngoaiKhung) return
    this.ngoaiKhung = ngoai
    this.bao()
  }

  /* ---- Chạm và kéo trên hình ---- */
  get cacNam(): Nam[] {
    if (this.che === '3' || this.phang.t.rong) return []
    if (this.congCu === 'tiep') return this.kqTiep?.y0 === undefined ? [] : [{ loai: 'tiep', x: this.tiep, y: this.kqTiep.y0 }]
    if (this.congCu === 'dt') return ([0, 1] as const).map((i) => ({ loai: 'can', i, x: this.can[i], y: 0 }))
    return (this.phang.pt.nam?.(this.phang.p) ?? []).filter((d) => Number.isFinite(d.x + d.y)).map((diem) => ({ loai: 'ts', x: diem.x, y: diem.y, diem }))
  }
  private timNam(px: number, py: number, tam: number): number {
    const [x, y] = [xCua(this.v2, px), yCua(this.v2, py)]
    let k = -1
    let gan = tam
    this.cacNam.forEach((q, i) => {
      const c = Math.hypot(q.x - x, q.y - y) * this.v2.don
      if (c < gan) {
        gan = c
        k = i
      }
    })
    return k
  }
  /** Nấc tròn theo x: bội của π/12 khi trục chia theo π. */
  private tronX(x: number): number {
    const b = this.chiaPi ? Math.PI / 12 : buocDep(6 / this.v2.don)
    return lam(Number((Math.round(x / b) * b).toFixed(12)))
  }
  private doO(px: number, py: number, tam: number): DiemDo | null {
    return this.che === '2' ? doDiem(this.v2, this.ds['2'], px, py, tam, this.chiaPi) : null
  }
  /** Đặt ngón tay hoặc nhấn chuột. `tam`: bán kính bắt điểm nắm. */
  cam = (px: number, py: number, tam: number): void => {
    this.dangCam = true
    this.xoayDau = 0
    this.diemDo = null
    this.namDang = this.che === '2' ? this.timNam(px, py, tam) : -1
    if (this.cacNam[this.namDang]?.loai === 'ts') {
      this.nho()
      this.bong = this.phang.t
    }
    this.tatMeo()
    this.veLai()
  }
  /** Kéo điểm nắm đang cầm tới (px, py). */
  keoNamToi = (px: number, py: number): void => {
    const q = this.cacNam[this.namDang]
    if (!q) return
    const [x, y] = [xCua(this.v2, px), yCua(this.v2, py)]
    if (q.loai === 'tiep') return this.datTiep(this.tronX(x))
    if (q.loai === 'can') return this.datCan(q.i, this.tronX(x))
    const { pt, p } = this.phang
    const doi = Object.entries(keoNam(pt, q.diem, x, y, p)).filter(([k, v]) => v !== p[k])
    if (!doi.length) return
    this.dangK = doi[0][0]
    this.datNhieu(Object.fromEntries(doi))
  }
  boNam = (): void => {
    this.namDang = -1
    this.bong = null
  }
  tha = (): void => {
    this.dangCam = false
    this.boNam()
    this.veLai()
  }
  /** Chạm vào đường: đọc tọa độ, hoặc đặt tiếp điểm khi đang mở Tiếp tuyến. */
  cham1 = (px: number, py: number): void => {
    const q = this.doO(px, py, 40)
    if (q && this.congCu === 'tiep') return this.datTiep(this.tronX(q.x))
    this.diemDo = q
    this.veLai()
  }
  /** Rê chuột. Trả về true nếu đang ở trên một điểm nắm. */
  re = (px: number, py: number): boolean => {
    if (this.che === '3') return false
    const tren = this.timNam(px, py, 18) >= 0
    const cu = this.diemDo
    this.diemDo = tren ? null : this.doO(px, py, 26)
    if (cu?.x !== this.diemDo?.x || cu?.y !== this.diemDo?.y) this.veLai()
    return tren
  }
  roiHinh = (): void => {
    if (!this.diemDo) return
    this.diemDo = null
    this.veLai()
  }

  /* ---- Lời nhắc ở góc hình ---- */
  private hienMeo(chu: string, ms: number) {
    clearTimeout(this.henMeo)
    this.meo = { chu, hien: true }
    this.henMeo = setTimeout(this.tatMeo, ms)
  }
  private tatMeo = (): void => {
    if (!this.meo.hien) return
    clearTimeout(this.henMeo)
    this.meo = { ...this.meo, hien: false }
    this.bao()
  }
  nhacMeo = (): void => {
    const cham = hoi('(hover: none)')
    const chu = this.che === '3' ? (cham ? 'Kéo để xoay, chụm hai ngón để phóng' : 'Kéo để xoay, lăn chuột để phóng') : this.cacNam.length ? 'Kéo chấm trắng để đổi đồ thị, kéo nền để dời' : 'Kéo để dời, chạm vào đường để đọc tọa độ'
    this.hienMeo(chu, 6000)
  }
  baoNhanh = (chu: string): void => {
    this.hienMeo(chu, 2500)
    this.bao()
  }
  /** Mở trang: nhắc cách kéo. */
  vao = (): void => {
    this.nhacMeo()
    this.bao()
  }
  /** Rời trang: dừng mọi thứ còn chạy, giữ nguyên các hình để lát quay lại. */
  roi = (): void => {
    clearTimeout(this.henMeo)
    this.tuXoay = false
    this.xoayDau = 0
    this.phanVe = 1
    this.keoTS = this.dangCam = false
    this.boNam()
  }
}
