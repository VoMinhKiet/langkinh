// Model: dọn câu hỏi ra để làm và chấm bài làm. Thuần TS.
import { bocKhung, catTrong, gonLai, lay, type BaiHoc, type BaiTap } from './khoaHoc.ts'
import { chayMa } from './may/chay.ts'
import type { CachSua, DoanMan, Ngu } from './may/coSo.ts'

export interface Manh2 {
  chu: string
  /** Số dấu cách đầu dòng, để xếp dòng mà vẫn thấy thụt lề. */
  id: number
}
interface Chung {
  de: string
  giai: string
  goiY?: string
}
export type CauHoi = Chung &
  (
    | { k: 'chon'; code?: string; chon: readonly string[]; dung: number; laCode: boolean }
    | { k: 'dien'; khuc: readonly string[]; dung: readonly string[]; manh: readonly string[]; vao: string }
    | { k: 'xep'; dung: readonly string[]; manh: readonly Manh2[]; vao: string }
    | { k: 'loi'; code: string; dong: number; sua: string }
    | { k: 'viet'; khung: string; mau: string; thu: readonly string[] }
  )

/** Xáo trộn có hạt giống: mở lại câu cũ vẫn thấy thứ tự cũ. */
export function xao<T>(cac: readonly T[], hat: number): T[] {
  const kq = [...cac]
  let h = (hat * 2654435761) >>> 0 || 1
  for (let i = kq.length - 1; i > 0; i--) {
    h ^= h << 13
    h >>>= 0
    h ^= h >>> 17
    h ^= h << 5
    h >>>= 0
    const j = h % (i + 1)
    ;[kq[i], kq[j]] = [kq[j], kq[i]]
  }
  return kq
}

export interface KetQuaGon {
  ra: string
  man: DoanMan[]
  loi: { cau: string; goiY?: string } | null
  /** Dòng báo lỗi, tính theo đoạn code đang hiện. */
  dongLoi: number
  canNhap: boolean
  /** Cách sửa một chạm, dòng tính theo đoạn code đang hiện. */
  sua: CachSua | null
  /** Lời nhắc không phải lỗi, vd viết = thay vì ==. */
  nhac: { dong: number; loi: string }[]
}
/** Chạy đoạn code đang hiện (có thể đã giấu phần khung). */
export function chayGon(gon: string, ngu: Ngu, vao = '', tuongTac = false): KetQuaGon {
  const { ma, lech } = bocKhung(gon, ngu)
  const k = chayMa(ma, ngu, { vao, tuongTac })
  const soDong = gon.split('\n').length
  const s = k.loi?.sua
  // Câu báo lỗi có nhắc số dòng thì đổi theo số dòng đang hiện.
  const doi = (c: string) => (lech ? c.replace(/dòng (\d+)/g, (_, n: string) => `dòng ${Math.max(1, Math.min(soDong, +n - lech))}`) : c)
  return { ra: k.ra, man: k.man, loi: k.loi && { cau: doi(k.loi.message), goiY: k.loi.goiY && doi(k.loi.goiY) }, dongLoi: k.loi ? Math.min(Math.max(1, k.loi.dong - lech), soDong) : 0, canNhap: k.canNhap, sua: s && s.dong - lech >= 1 && s.dong - lech <= soDong ? { ...s, dong: s.dong - lech, ten: s.ten.replace(/dòng \d+/, `dòng ${s.dong - lech}`) } : null, nhac: k.canhBao.map((c) => ({ dong: c.dong - lech, loi: doi(c.loi) })).filter((c) => c.dong >= 1 && c.dong <= soDong) }
}

export function dungCau(b: BaiTap, ngu: Ngu, hat: number): CauHoi {
  const L = <T>(x: Parameters<typeof lay<T>>[0]): T => lay<T>(x, ngu)
  const chung: Chung = { de: L(b.de), giai: L(b.giai), goiY: b.goiY && L(b.goiY) }
  const vao = b.vao ?? ''
  if (b.k === 'viet') return { ...chung, k: 'viet', khung: b.khung ? gonLai(L(b.khung), ngu) : '', mau: gonLai(L(b.mau), ngu), thu: L(b.thu) }
  if (b.k === 'loi') return { ...chung, k: 'loi', code: gonLai(L(b.code), ngu), dong: L(b.dong), sua: L(b.sua) }
  if (b.k === 'dien') {
    const dung = L(b.o)
    return { ...chung, k: 'dien', khuc: catTrong(gonLai(L(b.code), ngu)), dung, manh: xao([...dung, ...L(b.them)], hat), vao }
  }
  if (b.k === 'xep') {
    const dung = gonLai(L(b.code), ngu).split('\n').filter((d) => d.trim())
    const cac = [...dung, ...(b.thua ? L(b.thua) : [])].map((chu, id) => ({ chu, id }))
    let manh = xao(cac, hat)
    // Xáo xong mà vẫn đúng thứ tự thì xáo lại.
    for (let i = 1; manh.every((m, j) => m.id === j) && i < 9; i++) manh = xao(cac, hat + i * 101)
    return { ...chung, k: 'xep', dung, manh, vao }
  }
  const code = b.code && gonLai(L(b.code), ngu)
  const cac = b.k === 'chon' ? L(b.chon) : [chayGon(code!, ngu, vao).ra.trimEnd(), ...L(b.khac)]
  const chon = xao(cac, hat)
  return { ...chung, k: 'chon', code, chon, dung: chon.indexOf(cac[0]), laCode: b.k === 'doan' || cac.some((c) => /[()=<>*[\];.]/.test(c) && !/\s\S+\s\S+\s\S+\s\S+/.test(c)) }
}
export const dungBoCau = (bai: BaiHoc, ngu: Ngu): CauHoi[] => bai.tap.map((b, i) => dungCau(b, ngu, bai.id.length * 97 + i * 13 + 5))

/** Hai ô đổi chỗ mà chương trình vẫn đúng thì vẫn tính đúng. */
export function chamDien(c: CauHoi & { k: 'dien' }, dien: readonly string[], ngu: Ngu): boolean {
  if (dien.every((d, i) => d === c.dung[i])) return true
  const ghep = (o: readonly string[]) => c.khuc.map((k, i) => k + (o[i] ?? '')).join('')
  const a = chayGon(ghep(dien), ngu, c.vao)
  // Khác đáp án mẫu nhưng cùng bộ mảnh và cùng kết quả, vd i * j với j * i.
  return !a.loi && [...dien].sort().join('\n') === [...c.dung].sort().join('\n') && a.ra === chayGon(ghep(c.dung), ngu, c.vao).ra
}
export function chamXep(c: CauHoi & { k: 'xep' }, xep: readonly string[], ngu: Ngu): boolean {
  if (xep.join('\n') === c.dung.join('\n')) return true
  if ([...xep].sort().join('\n') !== [...c.dung].sort().join('\n')) return false
  const a = chayGon(xep.join('\n'), ngu, c.vao)
  return !a.loi && a.ra === chayGon(c.dung.join('\n'), ngu, c.vao).ra
}

/** Phần chương trình in ra, bỏ các lời nhắc đứng ngay trước chỗ gõ dữ liệu ("Nhập n: "). */
export function boLoiNhac(man: readonly DoanMan[]): string {
  return man.map((d, i) => (d.k === 'vao' ? '' : man[i + 1]?.k === 'vao' ? d.t.slice(0, d.t.lastIndexOf('\n') + 1) : d.t)).join('')
}
const gonRa = (s: string): string => s.split('\n').map((d) => d.trimEnd()).join('\n').trim()
const boDau = (s: string): string => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase()
const tu = (s: string): string => s.split(/\s+/).filter(Boolean).join(' ')

/** So kết quả. Trả null nếu đúng, còn không thì trả câu giúp người làm thấy sai ở đâu. */
export function soKetQua(mongDoi: string, man: readonly DoanMan[]): string | null {
  const dung = gonRa(mongDoi)
  const ra = man.filter((d) => d.k === 'ra').map((d) => d.t).join('')
  const cac = [gonRa(boLoiNhac(man)), gonRa(ra)]
  if (cac.includes(dung)) return null
  const x = cac[0]
  if (!x && !cac[1]) return 'Chương trình chưa in ra gì.'
  if (tu(x) === tu(dung)) return 'Giá trị đúng rồi, chỉ khác chỗ xuống dòng hoặc dấu cách.'
  if (tu(boDau(x)) === tu(boDau(dung))) return 'Chỉ khác chữ hoa, chữ thường hoặc dấu tiếng Việt.'
  if (tu(x).replace(/\b(\d+)\.0\b/g, '$1') === tu(dung)) return 'Đề cần số nguyên, bạn đang in số có phần thập phân.'
  if ((' ' + tu(x) + ' ').includes(' ' + tu(dung) + ' ')) return 'Có kết quả đúng nhưng in thừa chữ khác. Đề chỉ cần đúng phần kết quả.'
  return 'Kết quả chưa đúng.'
}

export interface KetQuaThu {
  vao: string
  mongDoi: string
  ra: string
  dat: boolean
  nhan: string
  loi: KetQuaGon['loi']
  dongLoi: number
  sua: CachSua | null
}
/** Chấm bài tự viết bằng các bộ dữ liệu của đề. Gặp lỗi thì dừng ở bộ đó. */
export function chamViet(c: CauHoi & { k: 'viet' }, code: string, ngu: Ngu): KetQuaThu[] {
  const kq: KetQuaThu[] = []
  for (const vao of c.thu) {
    const mongDoi = gonRa(chayGon(c.mau, ngu, vao).ra)
    const k = chayGon(code, ngu, vao)
    const nhan = k.loi ? k.loi.cau : (soKetQua(mongDoi, k.man) ?? '')
    kq.push({ vao: vao.trimEnd(), mongDoi, ra: gonRa(k.ra), dat: !nhan, nhan, loi: k.loi, dongLoi: k.dongLoi, sua: k.sua })
    if (k.loi) break
  }
  return kq
}
