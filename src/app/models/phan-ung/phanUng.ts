// Model: một phản ứng đã cân bằng, và các phép dựng nó từ tên chất.
import { canBang, chuDep, daCanBang } from './congThuc.ts'
import { layChat, type Chat, type The } from './chat.ts'

export type Kieu = 'hoa-hop' | 'phan-huy' | 'the' | 'trao-doi' | 'trung-hoa' | 'oxi-hoa-khu' | 'tao-phuc' | 'acid-base' | 'cong' | 'chay' | 'trung-hop' | 'thuy-phan' | 'ester-hoa' | 'len-men' | 'mau'
export const TEN_KIEU: Record<Kieu, string> = {
  'hoa-hop': 'Phản ứng hóa hợp', 'phan-huy': 'Phản ứng phân hủy', the: 'Phản ứng thế', 'trao-doi': 'Phản ứng trao đổi', 'trung-hoa': 'Phản ứng trung hòa',
  'oxi-hoa-khu': 'Phản ứng oxi hóa – khử', 'tao-phuc': 'Phản ứng tạo phức', 'acid-base': 'Phản ứng acid – base',
  cong: 'Phản ứng cộng', chay: 'Phản ứng cháy (oxi hóa hoàn toàn)', 'trung-hop': 'Phản ứng trùng hợp', 'thuy-phan': 'Phản ứng thủy phân', 'ester-hoa': 'Phản ứng ester hóa', 'len-men': 'Phản ứng lên men', mau: 'Phản ứng màu, dùng để nhận biết',
}

export interface Muc {
  he: number
  /** Hệ số để hiện: bỏ trống khi bằng 1, có chữ n khi phương trình có polymer. */
  heChu: string
  chat: Chat
  the: The
  /** Kí hiệu khí bay lên hoặc kết tủa. */
  dau: '' | '↑' | '↓'
}
export interface PhanUng {
  trai: Muc[]
  phai: Muc[]
  kieu: Kieu
  dieuKien: string[]
  thuanNghich: boolean
  /** Chỉ là sơ đồ vì có chất không viết được công thức, nên không cân bằng. */
  soDo?: boolean
  /** Hiện tượng viết riêng; bỏ trống thì suy ra từ màu và thể các chất. */
  hienTuong?: string
  viSao: string
  luuY?: string
  /** Quy tắc đã dùng, ghi lại cho người sửa dữ liệu, không hiện trên màn hình. */
  dua: string
  /** Lửa: màu ngọn lửa khi cháy. */
  lua?: 'vang' | 'tim' | 'do' | 'luc' | 'sang' | 'xanh'
  /** Phản ứng tiếp theo khi cho thêm một chất tới dư. */
  tiep?: { nut: string; pu: PhanUng }
}
export interface TuyChon {
  kieu?: Kieu
  dieuKien?: string[]
  thuanNghich?: boolean
  soDo?: boolean
  hienTuong?: string
  luuY?: string
  dua?: string
  lua?: PhanUng['lua']
  he?: number[]
  tiep?: PhanUng['tiep']
}

/** Tên chất kèm thể riêng cho phản ứng này: "NH3:dd", "H2O:k". */
const tachThe = (s: string): [Chat, The | undefined] => {
  const [id, the] = s.split(':')
  return [layChat(id), the as The | undefined]
}

/** Dựng phản ứng từ danh sách chất, tự cân bằng. Ném lỗi nếu không cân bằng được để test bắt được ngay. */
export function pu(trai: string[], phai: string[], viSao: string, o: TuyChon = {}): PhanUng {
  const T = trai.map(tachThe), P = phai.map(tachThe)
  const he = o.soDo ? [...T, ...P].map(() => 1) : o.he ?? canBang(T.map(([c]) => c.ct), P.map(([c]) => c.ct))
  if (!he) throw new Error(`Không cân bằng được: ${trai.join(' + ')} -> ${phai.join(' + ')}`)
  // có dung dịch hoặc nước lỏng thì chất tan nằm trong dung dịch, không thì chất tan ở dạng rắn khô
  const polyme = (c: Chat) => c.ct.endsWith(')n'), coN = !o.soDo && [...T, ...P].some(([c]) => polyme(c))
  const uot = T.some(([c, the]) => { const s = the ?? c.the; return (s === 'dd' && !/^(KClO3|KMnO4)$/.test(c.id)) || (c.id === 'H2O' && s === 'l') })
  const muc = ([c, the]: [Chat, The | undefined], i: number, ben: 0 | 1): Muc => {
    const s: The = the ?? (c.the === 'dd' && !uot && c.loai !== 'acid' ? 'r' : c.the)
    const dau = ben === 0 || !uot ? (ben === 1 && s === 'k' && T.every(([d, dt]) => (dt ?? d.the) !== 'k') ? '↑' : '') : s === 'k' && !T.some(([d, dt]) => (dt ?? d.the) === 'k' && P.length === 1) ? '↑' : s === 'r' && c.loai !== 'kim-loai' && c.id !== 'I2' ? '↓' : ''
    return { he: he[i], heChu: coN && !polyme(c) ? `${he[i] > 1 ? he[i] : ''}n` : he[i] > 1 ? String(he[i]) : '', chat: c, the: s, dau }
  }
  const kq: PhanUng = {
    trai: T.map((x, i) => muc(x, i, 0)), phai: P.map((x, i) => muc(x, T.length + i, 1)),
    kieu: o.kieu ?? (P.length === 1 ? 'hoa-hop' : T.length === 1 ? 'phan-huy' : 'oxi-hoa-khu'),
    dieuKien: o.dieuKien ?? [], thuanNghich: o.thuanNghich ?? false, soDo: o.soDo, hienTuong: o.hienTuong && chuDep(o.hienTuong), viSao: chuDep(viSao), luuY: o.luuY && chuDep(o.luuY), dua: o.dua ?? 'Tính chất hóa học của chất trong SGK', lua: o.lua, tiep: o.tiep && { ...o.tiep, nut: chuDep(o.tiep.nut) },
  }
  if (!o.soDo && !daCanBang(kq.trai.map((m) => [m.he, m.chat.ct]), kq.phai.map((m) => [m.he, m.chat.ct]))) throw new Error(`Hệ số sai: ${trai.join(' + ')}`)
  return kq
}

/** Kết quả khi trộn. */
export type KetQua =
  | { loai: 'co'; cac: PhanUng[] }
  /** Chỉ xảy ra khi đun; đang ở nhiệt độ thường. */
  | { loai: 'can-dun'; cac: PhanUng[]; lyDo: string }
  | { loai: 'khong'; lyDo: string }
  /** App chưa có dữ liệu chắc chắn, nói thẳng chứ không đoán. */
  | { loai: 'chua'; lyDo: string }

export const co = (...cac: PhanUng[]): KetQua => ({ loai: 'co', cac })
export const khong = (lyDo: string): KetQua => ({ loai: 'khong', lyDo: chuDep(lyDo) })
export const CHUA_CO = 'Cặp chất này không nằm trong các phản ứng quen thuộc của chương trình phổ thông, app chưa có dữ liệu chắc chắn nên không đoán.'
export const chua = (lyDo = CHUA_CO): KetQua => ({ loai: 'chua', lyDo: chuDep(lyDo) })
/** Phản ứng cần đun: chưa đun thì báo cần đun. */
export const canDun = (dun: boolean, p: PhanUng | PhanUng[], lyDo = 'Ở nhiệt độ thường chưa thấy phản ứng. Cần đun nóng.'): KetQua => {
  const cac = Array.isArray(p) ? p : [p]
  return dun ? { loai: 'co', cac } : { loai: 'can-dun', cac, lyDo: chuDep(lyDo) }
}
