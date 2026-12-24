// Chạy chương trình Python từng dòng và ghi lại "vết": sau mỗi dòng, các biến đang chứa gì, màn hình đã hiện gì.
// Hình trong bài luôn vẽ theo vết này nên đó là kết quả chạy thật, không phải viết tay. Thuần TS.
import { ngauNhien, type Rng } from '../rng.ts'
import { docChuongTrinh, HAM_CO_SAN, type BieuThuc, type Lenh } from './cuPhap.ts'
import {
  bangNhau, danhSach, doDaiRange, KIEU_VIET, laDung, lamTron, lgic, LoiPython, moTaKieu, nguyen, NONE, phanTu, so, soThuTu, tenKieu, thuc, tinhHaiNgoi, vietIn, vietMa, xau,
  type GiaTri,
} from './giaTri.ts'

/** Một biến như hình cần vẽ. */
export interface BienHien {
  ten: string
  /** Giá trị viết như trong chương trình (xâu có dấu nháy). */
  giaTri: string
  /** Tên kiểu của Python: int, float, str, bool, list... */
  kieu: string
  /** Các phần tử nếu là danh sách hoặc bộ giá trị. */
  muc?: string[]
  /** Các hàng nếu là danh sách của các danh sách (mảng hai chiều). */
  hang?: string[][]
}
/** Vùng biến của chương trình chính hoặc của một lần gọi hàm. */
export interface KhungHien {
  ten: string
  bien: BienHien[]
}
export type LoaiBuoc = 'gan' | 'in' | 'nhap' | 'dung' | 'sai' | 'khac' | 'lap' | 'het-lap' | 'goi' | 'tra-ve' | 'ham' | 'lenh' | 'loi' | 'xong'
export interface BuocChay {
  /** Dòng vừa chạy, đếm từ 1. */
  dong: number
  loai: LoaiBuoc
  /** Khung đầu là chương trình chính, khung cuối là nơi đang chạy. */
  khung: KhungHien[]
  /** Mọi thứ đã hiện trên màn hình tới lúc này. */
  ra: string
  /** Các biến (và phần tử) vừa đổi ở dòng này. */
  doi: { ten: string; chiSo?: number }[]
  /** Giải thích dòng vừa chạy bằng lời thường. */
  giai: string
  loi?: { ten: string; thongBao: string }
}
export interface KetQuaChay {
  buoc: BuocChay[]
  ra: string
  /** Số dòng lệnh đã chạy. */
  soLenh: number
  loi: LoiPython | null
}
export interface TuyChon {
  /** Các dòng người dùng gõ khi chương trình gọi input(). */
  nhap?: readonly string[]
  /** Quá số dòng này thì dừng và báo vòng lặp vô hạn. */
  gioiHan?: number
  /** Hạt giống cho module random. */
  hatGiong?: number
  /** false: chỉ lấy kết quả và số dòng đã chạy, không ghi vết (nhanh hơn). */
  ghiVet?: boolean
}

export const TEN_CHINH = 'Chương trình chính'
const DAI_NHAT = 78 // lời giải thích phải vừa dải lời kể phía trên hình

const loiKieu = (thongBao: string, giai: string) => new LoiPython('TypeError', thongBao, giai)
const loiGiaTri = (thongBao: string, giai: string) => new LoiPython('ValueError', thongBao, giai)
const chuaHoTro = (gi: string) => new LoiPython('ChuaHoTro', gi, `Bộ chạy trong bài chưa hỗ trợ ${gi}.`)
export const rutGon = (s: string, dai: number): string => (s.length <= dai ? s : s.slice(0, dai - 1) + '…')

interface Khung {
  ten: string
  bien: Map<string, GiaTri>
  cucBo: Set<string> | null
  toanCuc: Set<string>
}
type LenhDef = Extract<Lenh, { k: 'def' }>
type TinHieu = { k: 'tra-ve'; gt: GiaTri } | { k: 'break' } | { k: 'continue' } | null

class MayChay {
  readonly buoc: BuocChay[] = []
  ra = ''
  soLenh = 0
  dong = 0
  private readonly ma: string
  private readonly nhap: string[]
  private readonly gioiHan: number
  private readonly ghiVet: boolean
  private readonly rng: Rng
  private readonly khung: Khung[] = [{ ten: TEN_CHINH, bien: new Map(), cucBo: null, toanCuc: new Set() }]
  private readonly ham = new Map<GiaTri, { lenh: LenhDef; macDinh: (GiaTri | null)[] }>()
  private giaTriNut = new Map<BieuThuc, GiaTri>()
  private doi: BuocChay['doi'] = []

  constructor(ma: string, tc: TuyChon) {
    this.ma = ma
    this.nhap = [...(tc.nhap ?? [])]
    this.gioiHan = tc.gioiHan ?? 3000
    this.ghiVet = tc.ghiVet ?? true
    this.rng = { seed: tc.hatGiong ?? 1 }
  }

  ghi(dong: number, loai: LoaiBuoc, giai: string, loi?: BuocChay['loi']): void {
    if (loai !== 'loi' && loai !== 'xong' && ++this.soLenh > this.gioiHan) {
      throw new LoiPython('ChayMai', 'quá số lệnh cho phép', `Đã chạy ${this.gioiHan} lệnh mà chưa xong. Có lẽ vòng lặp không bao giờ dừng.`)
    }
    this.dong = dong
    if (this.ghiVet) this.buoc.push({ dong, loai, giai: rutGon(giai, 94), khung: this.khung.map(hienKhung), ra: this.ra, doi: this.doi, ...(loi ? { loi } : {}) })
    this.doi = []
  }

  chayKhoi(cac: readonly Lenh[]): TinHieu {
    for (const l of cac) {
      const cu = this.giaTriNut
      this.giaTriNut = new Map()
      this.dong = l.dong
      const th = this.chayLenh(l)
      this.giaTriNut = cu
      if (th) return th
    }
    return null
  }

  private chayLenh(l: Lenh): TinHieu {
    switch (l.k) {
      case 'bt': {
        const nhapCu = this.nhap.length
        const gt = this.tinh(l.bt)
        if (l.bt.k === 'goi' && l.bt.ham.k === 'ten' && l.bt.ham.ten === 'print') {
          const chu = this.vuaIn.replace(/\n$/, '')
          this.ghi(l.dong, 'in', chu === '' ? 'In ra một dòng trống.' : `Màn hình hiện: ${rutGon(chu.replace(/\n/g, ' ↵ '), 60)}`)
        } else if (this.nhap.length < nhapCu) this.ghi(l.dong, 'nhap', 'Đợi người dùng gõ rồi nhấn Enter.')
        else if (l.bt.k === 'goi' && l.bt.ham.k === 'thuoc-tinh') this.ghi(l.dong, 'lenh', this.giaiPhuongThuc(l.bt))
        else if (l.bt.k === 'goi') this.ghi(l.dong, 'lenh', gt.k === 'none' ? `Đã chạy xong ${this.nguon(l.bt)}.` : `${this.moTa(l.bt, gt)}. Giá trị này không được cất lại.`)
        else this.ghi(l.dong, 'lenh', `${this.moTa(l.bt, gt)}. Tính xong rồi bỏ đi, không in và không cất.`)
        return null
      }
      case 'gan': {
        const nhapCu = this.nhap.length
        const gt = this.tinh(l.gt)
        const dau = l.dich[0]
        const moi = dau.k === 'ten' && !this.coBien(dau.ten)
        const cu = dau.k === 'ten' && !moi ? vietMa(this.layBien(dau.ten)) : ''
        for (const d of l.dich) this.gan(d, gt)
        if (this.nhap.length < nhapCu) this.ghi(l.dong, 'nhap', `Người dùng gõ ${rutGon(this.vuaNhap, 24)}. ${this.nguon(dau)} nhận ${kieuVaMa(gt)}.`)
        else this.ghi(l.dong, 'gan', this.giaiGan(l.dich, l.gt, gt, moi, cu))
        return null
      }
      case 'gan-cong': {
        const cu = this.tinh(l.dich)
        const them = this.tinh(l.gt)
        const op = l.op
        let gt: GiaTri
        if (op === '+' && cu.k === 'list') {
          const p = phanTu(them)
          if (!p) throw loiKieu(`'${tenKieu(them)}' object is not iterable`, `Không nối được danh sách với ${moTaKieu(them)}.`)
          cu.v.push(...p)
          gt = cu
        } else gt = tinhHaiNgoi(op, cu, them)
        this.gan(l.dich, gt)
        const ten = this.nguon(l.dich)
        this.ghi(l.dong, 'gan', gt.k === 'list' ? `Nối thêm vào ${ten}: ${rutGon(vietMa(gt), 50)}` : `${ten} ${op} ${this.nguon(l.gt)} = ${rutGon(vietMa(cu), 18)} ${op} ${rutGon(vietMa(them), 18)} = ${rutGon(vietMa(gt), 20)}. Cất vào ${ten}.`)
        return null
      }
      case 'neu': {
        for (const n of l.nhanh) {
          this.giaTriNut = new Map()
          this.dong = n.dong
          const dung = laDung(this.tinh(n.dk))
          this.ghi(n.dong, dung ? 'dung' : 'sai', `${this.moTaDieuKien(n.dk, dung)}${dung ? ', chạy khối lệnh lùi vào.' : ', bỏ qua khối lệnh này.'}`)
          if (dung) return this.chayKhoi(n.than)
        }
        if (l.khac) {
          this.ghi(l.dongKhac, 'khac', 'Các điều kiện ở trên đều sai nên chạy khối else.')
          return this.chayKhoi(l.khac)
        }
        return null
      }
      case 'while': {
        for (let lan = 1; ; lan++) {
          this.giaTriNut = new Map()
          this.dong = l.dong
          const dung = laDung(this.tinh(l.dk))
          this.ghi(l.dong, dung ? 'dung' : 'sai', `${this.moTaDieuKien(l.dk, dung)}${dung ? `, lặp lần thứ ${lan}.` : ', ra khỏi vòng lặp.'}`)
          if (!dung) break
          const th = this.chayKhoi(l.than)
          if (th?.k === 'break') return null
          if (th?.k === 'tra-ve') return th
        }
        return l.khac ? this.chayKhoi(l.khac) : null
      }
      case 'for': {
        const day = this.tinh(l.lap)
        const mucTu = phanTu(day)
        if (!mucTu) throw loiKieu(`'${tenKieu(day)}' object is not iterable`, `Không duyệt được ${moTaKieu(day)} bằng for.`)
        const ten = this.nguon(l.dich)
        for (let lan = 0; lan < (day.k === 'list' ? day.v.length : mucTu.length); lan++) {
          const gt = day.k === 'list' ? day.v[lan] : mucTu[lan]
          this.dong = l.dong
          this.gan(l.dich, gt)
          this.ghi(l.dong, 'lap', `${ten} nhận giá trị ${rutGon(vietMa(gt), 30)}. Lặp lần thứ ${lan + 1}.`)
          const th = this.chayKhoi(l.than)
          if (th?.k === 'break') return null
          if (th?.k === 'tra-ve') return th
        }
        this.ghi(l.dong, 'het-lap', mucTu.length === 0 ? 'Không có giá trị nào để lặp nên bỏ qua khối lệnh.' : `Đã duyệt hết, ra khỏi vòng lặp.`)
        return l.khac ? this.chayKhoi(l.khac) : null
      }
      case 'break':
        this.ghi(l.dong, 'lenh', 'Gặp break: thoát khỏi vòng lặp ngay lập tức.')
        return { k: 'break' }
      case 'continue':
        this.ghi(l.dong, 'lenh', 'Gặp continue: bỏ phần còn lại, sang lần lặp tiếp theo.')
        return { k: 'continue' }
      case 'pass':
        this.ghi(l.dong, 'lenh', 'pass: không làm gì cả.')
        return null
      case 'def': {
        const h: GiaTri = { k: 'ham', ten: l.ten, coSan: false }
        this.ham.set(h, { lenh: l, macDinh: l.ts.map((t) => (t.macDinh ? this.tinh(t.macDinh) : null)) })
        this.datBien(l.ten, h)
        this.doi = []
        this.ghi(l.dong, 'ham', `Ghi nhớ hàm ${l.ten}. Các lệnh bên trong chưa chạy, đợi được gọi.`)
        return null
      }
      case 'return': {
        const gt = l.gt ? this.tinh(l.gt) : NONE
        this.ghi(l.dong, 'tra-ve', l.gt ? `${l.gt.k === 'hang' ? '' : `${this.moTa(l.gt, gt)}. `}Trả ${rutGon(vietMa(gt), 20)} về nơi gọi hàm.` : 'Kết thúc hàm, quay về nơi gọi hàm.')
        return { k: 'tra-ve', gt }
      }
      case 'global':
        this.ghi(l.dong, 'lenh', `Trong hàm này, ${l.ten.join(', ')} là biến của chương trình chính.`)
        return null
      case 'del': {
        for (const d of l.dich) {
          if (d.k === 'ten') {
            this.layBien(d.ten)
            this.khungCua(d.ten).bien.delete(d.ten)
          } else if (d.k === 'chi-so') {
            const a = this.tinh(d.a)
            if (a.k !== 'list') throw loiKieu(`'${tenKieu(a)}' object doesn't support item deletion`, `Không xóa được phần tử của ${moTaKieu(a)}.`)
            a.v.splice(viTri(a.v.length, this.tinh(d.i), 'list assignment index out of range'), 1)
            this.danhDau(d.a)
          }
        }
        this.ghi(l.dong, 'lenh', `Xóa ${l.dich.map((d) => this.nguon(d)).join(', ')}.`)
        return null
      }
      case 'import': {
        const mod = THU_VIEN[l.module]
        if (!mod) throw new LoiPython('ModuleNotFoundError', `No module named '${l.module}'`, `Bộ chạy trong bài không có thư viện ${l.module}.`)
        if (!l.ten) this.datBien(l.la, { k: 'module', ten: l.module })
        else {
          const ds = l.la === '*' ? Object.keys(mod).map((t) => ({ ten: t, la: t })) : l.ten
          for (const t of ds) {
            if (!(t.ten in mod)) throw new LoiPython('ImportError', `cannot import name '${t.ten}' from '${l.module}'`, `Thư viện ${l.module} không có ${t.ten}.`)
            this.datBien(t.la, mod[t.ten])
          }
        }
        this.doi = []
        this.ghi(l.dong, 'lenh', l.ten && l.la !== '*' ? `Lấy ${l.ten.map((t) => t.ten).join(', ')} từ thư viện ${l.module}.` : `Nạp thư viện ${l.module}.`)
        return null
      }
    }
  }

  // ----- Biến -----
  private get hienTai(): Khung {
    return this.khung[this.khung.length - 1]
  }
  private khungCua(ten: string): Khung {
    const k = this.hienTai
    if (k.cucBo && !k.cucBo.has(ten)) return this.khung[0]
    return k
  }
  private coBien(ten: string): boolean {
    return this.khungCua(ten).bien.has(ten)
  }
  private layBien(ten: string): GiaTri {
    const k = this.khungCua(ten)
    const g = k.bien.get(ten)
    if (g) return g
    if (k.cucBo) throw new LoiPython('UnboundLocalError', `cannot access local variable '${ten}' where it is not associated with a value`, `${ten} là biến riêng của hàm ${k.ten} nhưng chưa được gán giá trị.`)
    if ((HAM_CO_SAN as readonly string[]).includes(ten)) return { k: 'ham', ten, coSan: true }
    throw new LoiPython('NameError', `name '${ten}' is not defined`, `Chưa có biến nào tên là ${ten}. Xem lại chính tả hoặc gán giá trị trước.`)
  }
  private datBien(ten: string, gt: GiaTri): void {
    const k = this.khungCua(ten)
    k.bien.set(ten, gt)
    this.doi.push({ ten })
  }
  private danhDau(a: BieuThuc, chiSo?: number): void {
    if (a.k === 'ten') this.doi.push(chiSo === undefined ? { ten: a.ten } : { ten: a.ten, chiSo })
    else if (a.k === 'chi-so') this.danhDau(a.a)
  }
  private gan(d: BieuThuc, gt: GiaTri): void {
    if (d.k === 'ten') this.datBien(d.ten, gt)
    else if (d.k === 'chi-so') {
      const a = this.tinh(d.a)
      if (a.k !== 'list') {
        throw loiKieu(`'${tenKieu(a)}' object does not support item assignment`, a.k === 'str' ? 'Không sửa được từng kí tự của xâu. Phải tạo xâu mới.' : `Không gán được phần tử cho ${moTaKieu(a)}.`)
      }
      const i = viTri(a.v.length, this.tinh(d.i), 'list assignment index out of range')
      a.v[i] = gt
      this.danhDau(d.a, i)
    } else if (d.k === 'bo' || d.k === 'ds') {
      const p = phanTu(gt)
      if (!p) throw loiKieu(`cannot unpack non-iterable ${tenKieu(gt)} object`, `Bên trái có ${d.v.length} biến nhưng bên phải chỉ là một ${moTaKieu(gt)}.`)
      if (p.length < d.v.length) throw loiGiaTri(`not enough values to unpack (expected ${d.v.length}, got ${p.length})`, `Bên trái có ${d.v.length} biến mà bên phải chỉ có ${p.length} giá trị.`)
      if (p.length > d.v.length) throw loiGiaTri(`too many values to unpack (expected ${d.v.length})`, `Bên trái có ${d.v.length} biến mà bên phải có tới ${p.length} giá trị.`)
      const cac = [...p]
      d.v.forEach((x, i) => this.gan(x, cac[i]))
    }
  }

  // ----- Lời giải thích -----
  private nguon(b: { bat: number; ket: number }): string {
    return this.ma.slice(b.bat, b.ket)
  }
  /** Chép lại biểu thức nhưng thay tên biến bằng giá trị lúc tính: "s + i" thành "3 + 4". */
  private thaySo(goc: BieuThuc): string {
    const thay: [number, number, string][] = []
    const di = (b: BieuThuc): void => {
      const gt = this.giaTriNut.get(b)
      if (gt && (b.k === 'ten' || b.k === 'chi-so' || b.k === 'goi' || b.k === 'cat') && gt.k !== 'list' && gt.k !== 'tuple' && gt.k !== 'range' && gt.k !== 'ham' && gt.k !== 'module' && gt.k !== 'none') {
        const s = vietMa(gt)
        thay.push([b.bat, b.ket, rutGon(s.startsWith('-') && b !== goc ? `(${s})` : s, 18)])
        return
      }
      switch (b.k) {
        case 'ds':
        case 'bo':
        case 'so-sanh': b.v.forEach(di); break
        case 'mot': di(b.a); break
        case 'hai':
        case 'logic': di(b.a); di(b.b); break
        case 'neu': di(b.a); di(b.dk); di(b.b); break
        case 'chi-so': di(b.i); break
      }
    }
    di(goc)
    thay.sort((a, b) => a[0] - b[0])
    let kq = ''
    let i = goc.bat
    for (const [bat, ket, s] of thay) {
      kq += this.ma.slice(i, bat) + s
      i = ket
    }
    return kq + this.ma.slice(i, goc.ket)
  }
  /** "s + i = 3 + 4 = 7". Dài quá thì bỏ bớt đoạn đầu. */
  private moTa(b: BieuThuc, gt: GiaTri): string {
    const kq = rutGon(vietMa(gt), 36)
    if (b.k === 'hang') return kq
    const cac = [this.nguon(b), this.thaySo(b), kq].filter((s, i, a) => i === 0 || s !== a[i - 1])
    if (cac.join(' = ').length <= 48) return cac.join(' = ')
    if (cac.length === 3 && `${cac[1]} = ${kq}`.length <= 48) return `${cac[1]} = ${kq}`
    return kq
  }
  private moTaDieuKien(b: BieuThuc, dung: boolean): string {
    const s = this.nguon(b)
    const t = this.thaySo(b)
    const kq = dung ? 'Đúng' : 'Sai'
    if (s === t || t === 'True' || t === 'False') return `${rutGon(s, 40)} là ${kq}`
    return s.length + t.length <= 46 ? `${s} → ${t} là ${kq}` : `${rutGon(t, 46)} là ${kq}`
  }
  private giaiGan(dich: readonly BieuThuc[], bt: BieuThuc, gt: GiaTri, moi: boolean, cu: string): string {
    const d = dich[0]
    const ten = dich.map((x) => this.nguon(x)).join(', ')
    const ma = rutGon(vietMa(gt), 34)
    if (d.k === 'bo') return `Gán cùng lúc: ${d.v.map((x, i) => `${this.nguon(x)} nhận ${rutGon(vietMa(phanTu(gt)![i]), 14)}`).join(', ')}.`
    if (bt.k === 'hang' || bt.k === 'ds' || bt.k === 'sinh' || (bt.k === 'mot' && bt.a.k === 'hang')) return moi ? `Tạo biến ${ten} và cất ${ma} vào đó.` : d.k === 'ten' ? `${ten} đổi từ ${rutGon(cu, 16)} thành ${ma}.` : `Cất ${ma} vào ${ten}.`
    const day = `${this.moTa(bt, gt)}. ${moi ? 'Tạo biến' : 'Cất vào'} ${ten}.`
    return day.length <= DAI_NHAT ? day : `Tính ra ${ma}. ${moi ? 'Tạo biến' : 'Cất vào'} ${ten}.`
  }
  private giaiPhuongThuc(b: BieuThuc): string {
    if (b.k !== 'goi' || b.ham.k !== 'thuoc-tinh') return ''
    const a = this.nguon(b.ham.a)
    const doi = b.doi.map((x) => {
      const g = this.giaTriNut.get(x)
      return rutGon(g ? vietMa(g) : this.nguon(x), 18)
    })
    switch (b.ham.ten) {
      case 'append': return `Thêm ${doi[0]} vào cuối danh sách ${a}.`
      case 'insert': return `Chèn ${doi[1]} vào vị trí ${doi[0]} của ${a}, các phần tử sau dồn lùi.`
      case 'remove': return `Xóa phần tử đầu tiên bằng ${doi[0]} trong ${a}.`
      case 'clear': return `Xóa hết, ${a} thành danh sách rỗng.`
      case 'sort': return `Sắp xếp lại danh sách ${a}.`
      case 'reverse': return `Đảo ngược danh sách ${a}.`
      case 'pop': return `Lấy phần tử ${doi.length ? `ở vị trí ${doi[0]}` : 'cuối'} ra khỏi ${a}.`
      default: return `Chạy ${this.nguon(b)}.`
    }
  }

  // ----- Tính biểu thức -----
  tinh(b: BieuThuc): GiaTri {
    const g = this.tinhThat(b)
    this.giaTriNut.set(b, g)
    return g
  }
  private tinhThat(b: BieuThuc): GiaTri {
    switch (b.k) {
      case 'hang': return b.gt
      case 'ten': return this.layBien(b.ten)
      case 'ds': return danhSach(b.v.map((x) => this.tinh(x)))
      case 'bo': return { k: 'tuple', v: b.v.map((x) => this.tinh(x)) }
      case 'mot': {
        const a = this.tinh(b.a)
        if (b.op === 'not') return lgic(!laDung(a))
        const x = so(a)
        if (!x) throw loiKieu(`bad operand type for unary ${b.op}: '${tenKieu(a)}'`, `Không đặt dấu ${b.op} trước ${moTaKieu(a)} được.`)
        return b.op === '+' ? x : x.k === 'int' ? nguyen(-x.v) : thuc(-x.v)
      }
      case 'hai': return tinhHaiNgoi(b.op, this.tinh(b.a), this.tinh(b.b))
      case 'logic': {
        const a = this.tinh(b.a)
        return laDung(a) === (b.op === 'or') ? a : this.tinh(b.b)
      }
      case 'neu': return laDung(this.tinh(b.dk)) ? this.tinh(b.a) : this.tinh(b.b)
      case 'so-sanh': {
        let a = this.tinh(b.v[0])
        for (let i = 0; i < b.dau.length; i++) {
          const c = this.tinh(b.v[i + 1])
          if (!soSanh(b.dau[i], a, c)) return lgic(false)
          a = c
        }
        return lgic(true)
      }
      case 'chi-so': {
        const a = this.tinh(b.a)
        const i = this.tinh(b.i)
        if (a.k === 'str') {
          const kt = [...a.v]
          return xau(kt[viTri(kt.length, i, 'string index out of range', 'str')])
        }
        if (a.k === 'list' || a.k === 'tuple') return a.v[viTri(a.v.length, i, `${a.k} index out of range`, a.k)]
        if (a.k === 'range') return nguyen(a.tu + BigInt(viTri(doDaiRange(a), i, 'range object index out of range', 'range')) * a.buoc)
        throw loiKieu(`'${tenKieu(a)}' object is not subscriptable`, `${this.nguon(b.a)} là ${moTaKieu(a)} nên không lấy phần tử bằng [ ] được.`)
      }
      case 'cat': {
        const a = this.tinh(b.a)
        const p = a.k === 'str' ? [...a.v].map(xau) : a.k === 'list' || a.k === 'tuple' ? a.v : null
        if (!p) throw loiKieu(`'${tenKieu(a)}' object is not subscriptable`, `Không cắt được ${moTaKieu(a)}.`)
        const doc = (x: BieuThuc | null): number | null => {
          if (!x) return null
          const g = this.tinh(x)
          if (g.k === 'none') return null
          const s = so(g)
          if (s?.k !== 'int') throw loiKieu('slice indices must be integers or None or have an __index__ method', 'Chỉ số khi cắt phải là số nguyên.')
          return Number(s.v)
        }
        const kq = cat(p, doc(b.tu), doc(b.den), doc(b.buoc))
        return a.k === 'str' ? xau(kq.map((x) => (x as { v: string }).v).join('')) : { k: a.k as 'list', v: kq }
      }
      case 'fchuoi': return xau(b.phan.map((p) => (typeof p === 'string' ? p : dinhDang(this.tinh(p.bt), p.dang))).join(''))
      case 'sinh': {
        // Biến chạy trong [ ... for ... ] là biến riêng, tính xong thì mất.
        const kq: GiaTri[] = []
        const k = this.hienTai
        const cuDoi = this.doi
        const cu = new Map(k.bien)
        const cuCucBo = k.cucBo
        k.cucBo = cuCucBo ? new Set(cuCucBo) : null
        const di = (n: number): void => {
          if (n === b.cho.length) {
            kq.push(this.tinh(b.gt))
            return
          }
          const { dich, lap, neu } = b.cho[n]
          const p = phanTu(this.tinh(lap))
          if (!p) throw loiKieu('object is not iterable', 'Không duyệt được giá trị này bằng for.')
          if (dich.k === 'ten') k.cucBo?.add(dich.ten)
          for (const g of p) {
            this.gan(dich, g)
            if (neu.every((d) => laDung(this.tinh(d)))) di(n + 1)
          }
        }
        di(0)
        const bienChay = b.cho.flatMap((c) => (c.dich.k === 'ten' ? [c.dich.ten] : c.dich.k === 'bo' ? c.dich.v.map((x) => (x.k === 'ten' ? x.ten : '')) : []))
        for (const t of bienChay) {
          const g = cu.get(t)
          if (g) k.bien.set(t, g)
          else k.bien.delete(t)
        }
        k.cucBo = cuCucBo
        this.doi = cuDoi.slice()
        return danhSach(kq)
      }
      case 'thuoc-tinh': {
        const a = this.tinh(b.a)
        if (a.k === 'module') {
          const g = THU_VIEN[a.ten][b.ten]
          if (!g) throw new LoiPython('AttributeError', `module '${a.ten}' has no attribute '${b.ten}'`, `Thư viện ${a.ten} không có ${b.ten}.`)
          return g
        }
        throw chuaHoTro(`thuộc tính .${b.ten} khi không gọi như một lệnh`)
      }
      case 'goi': return this.goi(b)
    }
  }

  private vuaNhap = ''
  private vuaIn = ''
  private goi(b: Extract<BieuThuc, { k: 'goi' }>): GiaTri {
    if (b.ham.k === 'thuoc-tinh') {
      const a = this.tinh(b.ham.a)
      if (a.k !== 'module') {
        const doi = b.doi.map((x) => this.tinh(x))
        const khoa = new Map(b.khoa.map((x) => [x.ten, this.tinh(x.gt)]))
        const kq = phuongThuc(a, b.ham.ten, doi, khoa)
        if (a.k === 'list' && ['append', 'insert', 'remove', 'clear', 'sort', 'reverse', 'pop', 'extend'].includes(b.ham.ten)) {
          this.danhDau(b.ham.a, b.ham.ten === 'append' ? a.v.length - 1 : b.ham.ten === 'insert' && doi[0].k === 'int' ? Math.max(0, Math.min(a.v.length - 1, Number(doi[0].v))) : undefined)
        }
        return kq
      }
    }
    const h = this.tinh(b.ham)
    if (h.k !== 'ham') throw loiKieu(`'${tenKieu(h)}' object is not callable`, `${this.nguon(b.ham)} là ${moTaKieu(h)}, không phải hàm nên không gọi được.`)
    const doi = b.doi.map((x) => this.tinh(x))
    const khoa = new Map(b.khoa.map((x) => [x.ten, this.tinh(x.gt)]))
    const tuViet = this.ham.get(h)
    return tuViet ? this.goiHam(tuViet.lenh, tuViet.macDinh, doi, khoa) : this.goiCoSan(h.ten, doi, khoa)
  }

  private goiHam(l: LenhDef, macDinh: (GiaTri | null)[], doi: GiaTri[], khoa: Map<string, GiaTri>): GiaTri {
    const n = l.ts.length
    if (doi.length > n) throw loiKieu(`${l.ten}() takes ${n} positional argument${n === 1 ? '' : 's'} but ${doi.length} ${doi.length === 1 ? 'was' : 'were'} given`, `Hàm ${l.ten} chỉ nhận ${n} đối số mà lại đưa vào ${doi.length}.`)
    const bien = new Map<string, GiaTri>()
    l.ts.forEach((t, i) => {
      if (i < doi.length && khoa.has(t.ten)) throw loiKieu(`${l.ten}() got multiple values for argument '${t.ten}'`, `Tham số ${t.ten} được đưa giá trị hai lần.`)
      const g = doi[i] ?? khoa.get(t.ten) ?? macDinh[i]
      if (g) bien.set(t.ten, g)
    })
    for (const k of khoa.keys()) if (!l.ts.some((t) => t.ten === k)) throw loiKieu(`${l.ten}() got an unexpected keyword argument '${k}'`, `Hàm ${l.ten} không có tham số nào tên ${k}.`)
    const thieu = l.ts.filter((t) => !bien.has(t.ten)).map((t) => t.ten)
    if (thieu.length > 0) throw loiKieu(`${l.ten}() missing ${thieu.length} required positional argument${thieu.length === 1 ? '' : 's'}: ${thieu.map((t) => `'${t}'`).join(' and ')}`, `Gọi hàm ${l.ten} mà thiếu giá trị cho ${thieu.join(', ')}.`)
    if (this.khung.length > 200) throw new LoiPython('RecursionError', 'maximum recursion depth exceeded', `Hàm ${l.ten} gọi chính nó quá nhiều lần. Thiếu trường hợp dừng?`)
    const dongGoi = this.dong
    this.khung.push({ ten: l.ten, bien, cucBo: l.cucBo, toanCuc: l.toanCuc })
    const doiCu = this.doi
    this.doi = l.ts.map((t) => ({ ten: t.ten }))
    this.ghi(l.dong, 'goi', n === 0 ? `Gọi hàm ${l.ten}. Bắt đầu chạy các lệnh trong hàm.` : `Gọi hàm ${l.ten}: ${l.ts.map((t) => `${t.ten} nhận ${rutGon(vietMa(bien.get(t.ten)!), 18)}`).join(', ')}.`)
    const th = this.chayKhoi(l.than)
    this.khung.pop()
    this.doi = doiCu
    this.dong = dongGoi
    return th?.k === 'tra-ve' ? th.gt : NONE
  }

  private goiCoSan(ten: string, doi: GiaTri[], khoa: Map<string, GiaTri>): GiaTri {
    if (ten === 'print') {
      const lay = (k: string, md: string) => {
        const g = khoa.get(k)
        return !g || g.k === 'none' ? md : vietIn(g)
      }
      for (const k of khoa.keys()) if (k !== 'sep' && k !== 'end') throw loiKieu(`'${k}' is an invalid keyword argument for print()`, `Lệnh print không có tham số ${k}.`)
      this.vuaIn = doi.map(vietIn).join(lay('sep', ' ')) + lay('end', '\n')
      this.ra += this.vuaIn
      return NONE
    }
    if (ten === 'input') {
      const nhac = doi[0] ? vietIn(doi[0]) : ''
      const go = this.nhap.shift()
      if (go === undefined) throw new LoiPython('EOFError', 'EOF when reading a line', 'Chương trình đợi gõ thêm nhưng không còn dữ liệu nào.')
      this.ra += `${nhac}${go}\n`
      this.vuaNhap = go
      return xau(go)
    }
    if (ten === 'randint') {
      const [a, b] = doi.map((x) => so(x))
      if (a?.k !== 'int' || b?.k !== 'int') throw loiKieu('randint() requires two integers', 'randint cần hai số nguyên.')
      return nguyen(a.v + BigInt(Math.floor(ngauNhien(this.rng) * Number(b.v - a.v + 1n))))
    }
    if (ten === 'random') return thuc(ngauNhien(this.rng))
    return hamCoSan(ten, doi, khoa)
  }
}

const kieuVaMa = (g: GiaTri): string => `${rutGon(vietMa(g), 18)} (${KIEU_VIET[tenKieu(g)] ?? tenKieu(g)})`

function hienKhung(k: Khung): KhungHien {
  const bien: BienHien[] = []
  for (const [ten, g] of k.bien) {
    if (g.k === 'ham' || g.k === 'module' || g.k === 'kieu') continue
    const b: BienHien = { ten, giaTri: vietMa(g), kieu: tenKieu(g) }
    if (g.k === 'list' || g.k === 'tuple') {
      b.muc = g.v.map(vietMa)
      if (g.v.length > 0 && g.v.every((x) => x.k === 'list')) b.hang = g.v.map((x) => (x as { v: GiaTri[] }).v.map(vietMa))
    }
    bien.push(b)
  }
  return { ten: k.ten, bien }
}

/** Đổi chỉ số (có thể âm) thành vị trí thật, ra ngoài thì báo lỗi IndexError. */
function viTri(n: number, i: GiaTri, thongBao: string, kieu = 'list'): number {
  const s = so(i)
  if (s?.k !== 'int') throw loiKieu(`${kieu === 'str' ? 'string' : kieu} indices must be integers${kieu === 'list' ? ' or slices' : ''}, not ${tenKieu(i)}`, `Chỉ số phải là số nguyên, không phải ${moTaKieu(i)}.`)
  const v = Number(s.v)
  if (v >= n || v < -n) throw new LoiPython('IndexError', thongBao, n === 0 ? `Dãy đang rỗng nên không có phần tử nào ở vị trí ${v}.` : `Chỉ số chỉ đi từ 0 đến ${n - 1}, không có vị trí ${v}.`)
  return v < 0 ? v + n : v
}

function cat<T>(p: readonly T[], tu: number | null, den: number | null, buoc: number | null): T[] {
  const b = buoc ?? 1
  if (b === 0) throw loiGiaTri('slice step cannot be zero', 'Bước nhảy khi cắt không được bằng 0.')
  const n = p.length
  const kep = (v: number, thap: number, cao: number) => Math.min(cao, Math.max(thap, v < 0 ? v + n : v))
  const dau = b > 0 ? (tu === null ? 0 : kep(tu, 0, n)) : tu === null ? n - 1 : kep(tu, -1, n - 1)
  const cuoi = b > 0 ? (den === null ? n : kep(den, 0, n)) : den === null ? -1 : kep(den, -1, n - 1)
  const kq: T[] = []
  for (let i = dau; b > 0 ? i < cuoi : i > cuoi; i += b) kq.push(p[i])
  return kq
}

function soSanh(dau: string, a: GiaTri, b: GiaTri): boolean {
  switch (dau) {
    case '==': return bangNhau(a, b)
    case '!=': return !bangNhau(a, b)
    case 'in': return coTrong(a, b)
    case 'not in': return !coTrong(a, b)
    case '<': return soThuTu(a, b, dau) < 0
    case '<=': return soThuTu(a, b, dau) <= 0
    case '>': return soThuTu(a, b, dau) > 0
    default: return soThuTu(a, b, dau) >= 0
  }
}
function coTrong(a: GiaTri, b: GiaTri): boolean {
  if (b.k === 'str') {
    if (a.k !== 'str') throw loiKieu(`'in <string>' requires string as left operand, not ${tenKieu(a)}`, `Muốn tìm trong xâu thì bên trái phải là xâu, không phải ${moTaKieu(a)}.`)
    return b.v.includes(a.v)
  }
  const p = phanTu(b)
  if (!p) throw loiKieu(`argument of type '${tenKieu(b)}' is not iterable`, `Không tìm trong ${moTaKieu(b)} được.`)
  return p.some((x) => bangNhau(a, x))
}

function dinhDang(g: GiaTri, dang: string): string {
  if (dang === '') return vietIn(g)
  const m = /^([<>^]?)(0?)(\d*)(?:\.(\d+))?([dfs%]?)$/.exec(dang)
  if (!m) throw chuaHoTro(`kiểu định dạng {:${dang}}`)
  const [, canh, khong, rong, le, kieu] = m
  const s = so(g)
  let kq: string
  if (kieu === 'f' || kieu === '%') {
    if (!s) throw loiGiaTri(`Unknown format code '${kieu}' for object of type '${tenKieu(g)}'`, `Định dạng số thực không dùng được cho ${moTaKieu(g)}.`)
    const n = le === undefined ? 6 : Number(le)
    kq = lamTron(Number(s.v) * (kieu === '%' ? 100 : 1), n).toFixed(n) + (kieu === '%' ? '%' : '')
  } else if (le !== undefined && s) throw chuaHoTro(`kiểu định dạng {:${dang}}`)
  else kq = le !== undefined ? vietIn(g).slice(0, Number(le)) : vietIn(g)
  const w = Number(rong || 0)
  if (khong && s && !canh) return kq.startsWith('-') ? '-' + kq.slice(1).padStart(w - 1, '0') : kq.padStart(w, '0')
  if (canh === '^') return kq.padStart(kq.length + Math.floor(Math.max(0, w - kq.length) / 2)).padEnd(w)
  return canh === '>' || (canh === '' && s) ? kq.padStart(w) : kq.padEnd(w)
}

const cs = (ten: string): GiaTri => ({ k: 'ham', ten, coSan: true })
const THU_VIEN: Record<string, Record<string, GiaTri>> = {
  math: { sqrt: cs('sqrt'), floor: cs('floor'), ceil: cs('ceil'), gcd: cs('gcd'), pi: thuc(Math.PI) },
  random: { randint: cs('randint'), random: cs('random') },
}

function doiSangNguyen(g: GiaTri): GiaTri {
  if (g.k === 'str') {
    const s = g.v.trim()
    if (!/^[+-]?\d+(_\d+)*$/.test(s)) throw loiGiaTri(`invalid literal for int() with base 10: ${vietMa(g)}`, `Xâu ${rutGon(vietMa(g), 20)} không phải là một số nguyên.`)
    return nguyen(BigInt(s.replace(/_/g, '').replace(/^\+/, '')))
  }
  const s = so(g)
  if (!s) throw loiKieu(`int() argument must be a string, a bytes-like object or a real number, not '${tenKieu(g)}'`, `Không đổi ${moTaKieu(g)} sang số nguyên được.`)
  if (s.k === 'int') return s
  if (!Number.isFinite(s.v)) throw loiGiaTri('cannot convert float to integer', 'Số này không đổi sang số nguyên được.')
  return nguyen(BigInt(Math.trunc(s.v)))
}
function doiSangThuc(g: GiaTri): GiaTri {
  if (g.k === 'str') {
    const s = g.v.trim()
    if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s)) throw loiGiaTri(`could not convert string to float: ${vietMa(g)}`, `Xâu ${rutGon(vietMa(g), 20)} không phải là một số.`)
    return thuc(Number(s))
  }
  const s = so(g)
  if (!s) throw loiKieu(`float() argument must be a string or a real number, not '${tenKieu(g)}'`, `Không đổi ${moTaKieu(g)} sang số thực được.`)
  return thuc(Number(s.v))
}

function hamCoSan(ten: string, d: GiaTri[], khoa: Map<string, GiaTri>): GiaTri {
  const can = (n: number, m = n) => {
    if (d.length < n || d.length > m) throw loiKieu(`${ten}() takes ${n === m ? `exactly ${n}` : `from ${n} to ${m}`} argument${m === 1 ? '' : 's'} (${d.length} given)`, `Lệnh ${ten} nhận ${n === m ? n : `${n} đến ${m}`} giá trị, ở đây có ${d.length}.`)
  }
  const la = (i: number): { k: 'int'; v: bigint } | { k: 'float'; v: number } => {
    const s = so(d[i])
    if (!s) throw loiKieu(`must be real number, not ${tenKieu(d[i])}`, `Lệnh ${ten} cần một số, không phải ${moTaKieu(d[i])}.`)
    return s
  }
  const soNguyen = (i: number): bigint => {
    const s = so(d[i])
    if (s?.k !== 'int') throw loiKieu(`'${tenKieu(d[i])}' object cannot be interpreted as an integer`, `Lệnh ${ten} cần số nguyên, không phải ${moTaKieu(d[i])}.`)
    return s.v
  }
  const day = (g: GiaTri): GiaTri[] => {
    const p = phanTu(g)
    if (!p) throw loiKieu(`'${tenKieu(g)}' object is not iterable`, `Lệnh ${ten} cần một dãy, không phải ${moTaKieu(g)}.`)
    return p
  }
  if (khoa.size > 0 && ten !== 'sorted') throw chuaHoTro(`tham số có tên trong lệnh ${ten}`)
  switch (ten) {
    case 'int': can(0, 1); return d[0] ? doiSangNguyen(d[0]) : nguyen(0)
    case 'float': can(0, 1); return d[0] ? doiSangThuc(d[0]) : thuc(0)
    case 'str': can(0, 1); return xau(d[0] ? vietIn(d[0]) : '')
    case 'bool': can(0, 1); return lgic(d[0] ? laDung(d[0]) : false)
    case 'list': can(0, 1); return danhSach(d[0] ? [...day(d[0])] : [])
    case 'len': {
      can(1)
      if (d[0].k === 'str') return nguyen([...d[0].v].length)
      const p = phanTu(d[0])
      if (!p) throw loiKieu(`object of type '${tenKieu(d[0])}' has no len()`, `${moTaKieu(d[0])} không có độ dài.`)
      return nguyen(p.length)
    }
    case 'range': {
      can(1, 3)
      const a = d.map((_, i) => soNguyen(i))
      if (a[2] === 0n) throw loiGiaTri('range() arg 3 must not be zero', 'Bước nhảy của range không được bằng 0.')
      return { k: 'range', tu: a.length === 1 ? 0n : a[0], den: a.length === 1 ? a[0] : a[1], buoc: a[2] ?? 1n }
    }
    case 'type': can(1); return { k: 'kieu', ten: tenKieu(d[0]) }
    case 'abs': {
      can(1)
      const s = la(0)
      return s.k === 'int' ? nguyen(s.v < 0n ? -s.v : s.v) : thuc(Math.abs(s.v))
    }
    case 'max':
    case 'min': {
      const p = d.length === 1 ? day(d[0]) : d
      if (p.length === 0) throw loiGiaTri(`${ten}() iterable argument is empty`, `Dãy rỗng nên không có số ${ten === 'max' ? 'lớn' : 'nhỏ'} nhất.`)
      return p.reduce((m, x) => ((ten === 'max' ? soThuTu(x, m, '>') > 0 : soThuTu(x, m, '<') < 0) ? x : m))
    }
    case 'sum': can(1, 2); return day(d[0]).reduce((t, x) => tinhHaiNgoi('+', t, x), d[1] ?? nguyen(0))
    case 'round': {
      can(1, 2)
      const s = la(0)
      if (s.k === 'int') return s
      return d[1] && d[1].k !== 'none' ? thuc(lamTron(s.v, Number(soNguyen(1)))) : nguyen(BigInt(lamTron(s.v)))
    }
    case 'sorted': can(1); return danhSach(sapXep([...day(d[0])], khoa))
    case 'enumerate': can(1); return danhSach(day(d[0]).map((x, i) => ({ k: 'tuple', v: [nguyen(i), x] })))
    case 'ord': {
      can(1)
      const g = d[0]
      if (g.k !== 'str' || [...g.v].length !== 1) throw loiKieu('ord() expected a character', 'ord cần đúng một kí tự.')
      return nguyen(g.v.codePointAt(0)!)
    }
    case 'chr': {
      can(1)
      const n = Number(soNguyen(0))
      if (n < 0 || n > 0x10ffff) throw loiGiaTri('chr() arg not in range(0x110000)', 'Không có kí tự nào có mã này.')
      return xau(String.fromCodePoint(n))
    }
    case 'bin': {
      can(1)
      const n = soNguyen(0)
      return xau(n < 0n ? `-0b${(-n).toString(2)}` : `0b${n.toString(2)}`)
    }
    case 'pow': can(2); return tinhHaiNgoi('**', d[0], d[1])
    case 'sqrt': {
      can(1)
      const v = Number(la(0).v)
      if (v < 0) throw loiGiaTri('math domain error', 'Không lấy được căn bậc hai của số âm.')
      return thuc(Math.sqrt(v))
    }
    case 'floor':
    case 'ceil': {
      can(1)
      const s = la(0)
      return s.k === 'int' ? s : nguyen(BigInt(ten === 'floor' ? Math.floor(s.v) : Math.ceil(s.v)))
    }
    case 'gcd': {
      can(2)
      let a = soNguyen(0)
      let b = soNguyen(1)
      while (b) [a, b] = [b, a % b]
      return nguyen(a < 0n ? -a : a)
    }
  }
  throw chuaHoTro(`lệnh ${ten}`)
}

function sapXep(p: GiaTri[], khoa: Map<string, GiaTri>): GiaTri[] {
  for (const k of khoa.keys()) if (k !== 'reverse') throw chuaHoTro(`tham số ${k} khi sắp xếp`)
  const nguoc = khoa.has('reverse') && laDung(khoa.get('reverse')!)
  return p.sort((a, b) => (nguoc ? soThuTu(b, a, '<') : soThuTu(a, b, '<')))
}

function phuongThuc(a: GiaTri, ten: string, d: GiaTri[], khoa: Map<string, GiaTri>): GiaTri {
  const can = (n: number, m = n) => {
    if (d.length < n || d.length > m) throw loiKieu(`${ten}() takes ${n === m ? `exactly ${n}` : `from ${n} to ${m}`} argument${m === 1 ? '' : 's'} (${d.length} given)`, `Lệnh ${ten} nhận ${n === m ? n : `${n} đến ${m}`} giá trị, ở đây có ${d.length}.`)
  }
  if (khoa.size > 0 && ten !== 'sort') throw chuaHoTro(`tham số có tên trong lệnh ${ten}`)
  if (a.k === 'list') {
    switch (ten) {
      case 'append': can(1); a.v.push(d[0]); return NONE
      case 'clear': can(0); a.v.length = 0; return NONE
      case 'reverse': can(0); a.v.reverse(); return NONE
      case 'sort': can(0); sapXep(a.v, khoa); return NONE
      case 'extend': can(1); a.v.push(...(phanTu(d[0]) ?? [])); return NONE
      case 'insert': {
        can(2)
        const s = so(d[0])
        if (s?.k !== 'int') throw loiKieu(`'${tenKieu(d[0])}' object cannot be interpreted as an integer`, 'Vị trí chèn phải là số nguyên.')
        a.v.splice(Number(s.v), 0, d[1]) // splice xử lí chỉ số âm và quá dài giống Python
        return NONE
      }
      case 'remove': {
        can(1)
        const i = a.v.findIndex((x) => bangNhau(x, d[0]))
        if (i < 0) throw loiGiaTri('list.remove(x): x not in list', `Trong danh sách không có ${rutGon(vietMa(d[0]), 20)} để xóa.`)
        a.v.splice(i, 1)
        return NONE
      }
      case 'pop': {
        can(0, 1)
        if (a.v.length === 0) throw new LoiPython('IndexError', 'pop from empty list', 'Danh sách rỗng nên không lấy ra được gì.')
        return a.v.splice(d[0] ? viTri(a.v.length, d[0], 'pop index out of range') : a.v.length - 1, 1)[0]
      }
      case 'index': {
        can(1)
        const i = a.v.findIndex((x) => bangNhau(x, d[0]))
        if (i < 0) throw loiGiaTri(`${vietMa(d[0])} is not in list`, `Trong danh sách không có ${rutGon(vietMa(d[0]), 20)}.`)
        return nguyen(i)
      }
      case 'count': can(1); return nguyen(a.v.filter((x) => bangNhau(x, d[0])).length)
      case 'copy': can(0); return danhSach([...a.v])
    }
  }
  if (a.k === 'str') {
    const s = a.v
    const chu = (i: number): string => {
      const g = d[i]
      if (g.k !== 'str') throw loiKieu(`must be str, not ${tenKieu(g)}`, `Lệnh ${ten} cần xâu kí tự, không phải ${moTaKieu(g)}.`)
      return g.v
    }
    switch (ten) {
      case 'upper': can(0); return xau(s.toUpperCase())
      case 'lower': can(0); return xau(s.toLowerCase())
      case 'title': can(0); return xau(s.toLowerCase().replace(/\p{L}+/gu, (w) => { const [c, ...r] = [...w]; return c.toUpperCase() + r.join('') }))
      case 'strip': can(0); return xau(s.trim())
      case 'split': {
        can(0, 1)
        if (d.length === 0 || d[0].k === 'none') return danhSach(s.trim() === '' ? [] : s.trim().split(/\s+/).map(xau))
        if (chu(0) === '') throw loiGiaTri('empty separator', 'Kí tự tách không được là xâu rỗng.')
        return danhSach(s.split(chu(0)).map(xau))
      }
      case 'join': {
        can(1)
        const p = phanTu(d[0])
        if (!p) throw loiKieu('can only join an iterable', 'join cần một danh sách các xâu.')
        return xau(p.map((x, i) => {
          if (x.k !== 'str') throw loiKieu(`sequence item ${i}: expected str instance, ${tenKieu(x)} found`, `Phần tử thứ ${i} là ${moTaKieu(x)}, join chỉ nối được các xâu.`)
          return x.v
        }).join(s))
      }
      case 'find': {
        can(1, 2)
        const tu = d[1] ? so(d[1]) : null
        const kt = [...s]
        let bat = tu ? Number(tu.v) : 0
        if (bat < 0) bat = Math.max(0, bat + kt.length)
        if (bat > kt.length) return nguyen(-1)
        const v = kt.slice(bat).join('').indexOf(chu(0))
        return nguyen(v < 0 ? -1 : bat + [...kt.slice(bat).join('').slice(0, v)].length)
      }
      case 'replace': can(2); return xau(chu(0) === '' ? [...s].reduce((t, c) => t + chu(1) + c, '') + chu(1) : s.split(chu(0)).join(chu(1)))
      case 'count': can(1); return nguyen(chu(0) === '' ? [...s].length + 1 : s.split(chu(0)).length - 1)
      case 'startswith': can(1); return lgic(s.startsWith(chu(0)))
      case 'endswith': can(1); return lgic(s.endsWith(chu(0)))
      case 'isdigit': can(0); return lgic(/^\d+$/.test(s))
      case 'isalpha': can(0); return lgic(/^\p{L}+$/u.test(s))
    }
  }
  throw new LoiPython('AttributeError', `'${tenKieu(a)}' object has no attribute '${ten}'`, `${moTaKieu(a)} không có lệnh .${ten}() (hoặc bộ chạy trong bài chưa hỗ trợ).`)
}

/** Chạy cả chương trình. Không bao giờ ném lỗi: lỗi của chương trình nằm ở bước cuối và ở `loi`. */
export function chayPython(ma: string, tc: TuyChon = {}): KetQuaChay {
  const may = new MayChay(ma.replace(/\r\n?/g, '\n'), tc)
  try {
    may.chayKhoi(docChuongTrinh(ma))
    may.ghi(may.dong, 'xong', 'Chương trình đã chạy xong.')
    return { buoc: may.buoc, ra: may.ra, soLenh: may.soLenh, loi: null }
  } catch (e) {
    if (!(e instanceof LoiPython)) throw e
    if (!e.dong) e.dong = may.dong
    may.ghi(e.dong, 'loi', e.giai, { ten: e.ten, thongBao: e.message })
    return { buoc: may.buoc, ra: may.ra, soLenh: may.soLenh, loi: e }
  }
}

/** Các dòng đang hiện trên màn hình. Dòng cuối chưa xuống hàng vẫn được tính. */
export function dongManHinh(ra: string): string[] {
  const d = ra.split('\n')
  if (d[d.length - 1] === '') d.pop()
  return d
}
