// Model: mô tả cảnh thí nghiệm (dụng cụ, chất nào nằm đâu, màu gì, đổi ra sao) để view chỉ việc vẽ, và để lời kể hiện tượng khớp với hình.
import { layChat, type Chat, type The } from './chat.ts'
import { KHONG_CONG_THUC } from './chatHuuCo.ts'
import { TEN_MAU, type Mau } from './mau.ts'
import type { KetQua, Muc, PhanUng } from './phanUng.ts'
import { chiSoDuoi } from './congThuc.ts'

/** 'bam': kim loại bám lên miếng kim loại hoặc lắng xuống. 'guong': lớp bạc mỏng phủ thành ống trong phản ứng tráng gương. */
export type DangRan = 'mieng' | 'bot' | 'ket-tua' | 'bam' | 'guong'
export interface Khoi { id: string; mau: Mau; dang: DangRan; /** Chìm trong chất lỏng đang có. */ chim?: boolean }
/** Lithium, sodium, potassium nhẹ hơn nước nên nổi và chạy trên mặt nước. Trong ethanol, methanol thì sodium và potassium chìm. */
export const noiTrenNuoc = (k: Khoi): boolean => ['Li', 'Na', 'K'].includes(k.id) && !k.chim
/** Trạng thái trong ống nghiệm hoặc bình ở một thời điểm. */
export interface TrangThai {
  /** Màu chất lỏng, null khi không có chất lỏng. */
  long: Mau | null
  ran: Khoi[]
  /** Màu khí trong ống hoặc bình, null khi không đáng kể. */
  khi: Mau | null
}
export interface Buoc {
  tu: TrangThai
  den: TrangThai
  /** Khí sủi lên từ chất lỏng hoặc chất rắn. */
  sui: Mau | null
  lua: NonNullable<PhanUng['lua']> | null
  dun: boolean
  pu: PhanUng | null
  /** Chữ ghi cạnh chất lỏng, chất rắn, chất khí khi bước này xong. */
  nhan: { long: string; ran: string; khi: string }
}
/** Cách cho chất thứ hai vào. */
export type CachThem = 'tha-ran' | 'rot-long' | 'suc-khi' | 'binh-khi' | 'ran-ran' | 'mot-chat'
export interface Canh {
  cach: CachThem
  /** Chất có sẵn trong ống nghiệm hoặc bình, và chất cho vào sau. */
  san: Chat
  them: Chat | null
  /** Mỗi phản ứng là một bước, nối tiếp nhau. */
  buoc: Buoc[]
}

const MIENG = ['Li', 'K', 'Ba', 'Ca', 'Na', 'Mg', 'Al', 'Zn', 'Fe', 'Ni', 'Pb', 'Cu', 'Ag', 'Pt', 'Au', 'C', 'CaCO3', 'CaO', 'FeS2']
export const dangCua = (c: Chat): DangRan => (MIENG.includes(c.id) ? 'mieng' : 'bot')
const mauO = (c: Chat, the: The): Mau => (the === 'r' ? c.mauRan : c.mau)
/** Bromine và iodine tan trong nước cho màu khác lúc nguyên chất. */
const mauTan = (id: string): Mau | null => (id === 'Br2' ? 'vang-nau' : id === 'I2' ? 'nau-do' : id === 'Cl2' ? 'vang-luc' : null)
const coMau = (m: Mau | null): m is Mau => m !== null && m !== 'khong-mau'
/** Chất rắn khô tan được trong nước, dùng để biết thả vào nước thì nó tan hay chìm. */
const tan = (c: Chat) => c.the === 'dd'

function cachThem(a: Chat, b: Chat | null, pu: PhanUng | null): { cach: CachThem; san: Chat; them: Chat | null; hoi: boolean } {
  if (!b) return { cach: 'mot-chat', san: a, them: null, hoi: false }
  const the = (c: Chat): The => pu?.trai.find((m) => m.chat.id === c.id)?.the ?? c.the
  const ta = the(a), tb = the(b), hoi = (a.id === 'H2O' && ta === 'k') || (b.id === 'H2O' && tb === 'k')
  const long = (t: The) => t === 'l' || t === 'dd'
  const kho = pu !== null && !pu.trai.some((m) => m.the === 'dd' || (m.the === 'l' && m.chat.id === 'H2O')) && !pu.phai.some((m) => m.the === 'dd') && !(pu.trai.some((m) => m.the === 'l' && m.chat.id === 'Br2') && pu.phai.some((m) => m.the === 'dd'))
  // NH3 là khí nhưng khi có dung dịch khác thì dùng dung dịch ammonia
  const nuoc = (c: Chat, t: The) => long(t) || (c.id === 'NH3' && !kho)
  const la = nuoc(a, ta), lb = nuoc(b, tb)
  if (la && lb) return { cach: 'rot-long', san: a, them: b, hoi }
  if (la || lb) {
    const [l, k] = la ? [a, b] : [b, a], tk = la ? tb : ta
    if (kho && tk === 'k') return { cach: 'binh-khi', san: k, them: l, hoi }
    if (kho) return { cach: 'ran-ran', san: k, them: l, hoi }
    return { cach: tk === 'k' ? 'suc-khi' : 'tha-ran', san: l, them: k, hoi }
  }
  if (ta === 'k' || tb === 'k') { const [k, r] = ta === 'k' ? [a, b] : [b, a]; return { cach: 'binh-khi', san: k, them: r, hoi } }
  return { cach: 'ran-ran', san: a, them: b, hoi }
}

/** Trạng thái sau một phản ứng. */
function sau(tu: TrangThai, pu: PhanUng): TrangThai {
  const mat = new Set(pu.trai.map((m) => m.chat.id)), uot = tu.long !== null
  const ran = tu.ran.filter((k) => !mat.has(k.id))
  let long = tu.long, khi: Mau | null = null
  if (uot) {
    if (pu.trai.some((m) => (m.the === 'dd' && coMau(m.chat.mau)) || (m.the !== 'k' && mauTan(m.chat.id)))) long = 'khong-mau'
    for (const m of pu.phai) if ((m.the === 'dd' || m.the === 'l') && coMau(m.chat.mau)) long = m.chat.mau
    for (const m of pu.phai) if (m.the !== 'k' && mauTan(m.chat.id)) long = mauTan(m.chat.id)
    // Cl₂, Br₂ tan một phần trong nước, phản ứng thuận nghịch nên vẫn còn màu
    if (pu.thuanNghich) for (const m of pu.trai) if (mauTan(m.chat.id)) long = mauTan(m.chat.id)
    // cả ống chất lỏng nguyên chất chuyển hết thành chất rắn hoặc khí
    if (pu.trai.length === 1 && pu.trai[0].the === 'l' && pu.dieuKien.includes('xúc tác') && pu.phai.every((m) => m.the === 'r' || m.the === 'k')) long = null
  }
  for (const m of pu.phai) {
    if (m.the === 'r' && !(uot && m.chat.id === 'I2')) ran.push({ id: m.chat.id, mau: m.chat.mauRan, dang: !uot ? (m.chat.loai === 'kim-loai' ? 'mieng' : 'bot') : m.chat.id === 'Ag' && mat.has('[Ag(NH3)2]OH') ? 'guong' : m.chat.loai === 'kim-loai' ? 'bam' : 'ket-tua' })
    if (m.the === 'k' && (khi === null || !coMau(khi))) khi = m.chat.mau
    if (!uot && (m.the === 'l' || m.the === 'dd') && m.chat.id !== 'H2O') ran.push({ id: m.chat.id, mau: m.chat.mau, dang: 'bot' })
  }
  if (pu.thuanNghich && !uot) for (const m of pu.trai) if (m.the === 'k' && coMau(m.chat.mau)) khi = m.chat.mau
  return { long, ran, khi }
}

/** Chữ ghi khi hai chất chỉ nằm lẫn với nhau. */
function nhanLan(san: Chat, them: Chat | null, tu: TrangThai, cach: CachThem): Buoc['nhan'] {
  const ca = them ? [san, them] : [san], ct = (ds: Chat[]) => ds.map((c) => chiSoDuoi(c.ct) + (c.id.endsWith('-dac') ? ' đặc' : '')).join(' và ')
  const ran = ca.filter((c) => tu.ran.some((k) => k.id === c.id))
  return { long: tu.long ? ct(ca.filter((c) => !ran.includes(c) && c.the !== 'k')) : '', ran: ct(ran), khi: cach === 'binh-khi' ? ct(ca.filter((c) => c.the === 'k')) : '' }
}
/** Cảnh lúc chưa trộn, kể cả khi app chưa có dữ liệu cho cặp này. */
export const canhCho = (aId: string, bId: string | null, kq: KetQua, dun: boolean): Canh => dungCanh(aId, bId, kq.loai === 'chua' ? { loai: 'khong', lyDo: '' } : kq, dun)!

/** Dựng cảnh cho một kết quả tra cứu. Trả về null khi chưa có dữ liệu, vì không được diễn điều chưa biết. */
export function dungCanh(aId: string, bId: string | null, kq: KetQua, dun: boolean): Canh | null {
  if (kq.loai === 'chua') return null
  const a = layChat(aId), b = bId ? layChat(bId) : null, cac = kq.loai === 'co' ? kq.cac : [], p0 = cac[0] ?? null
  const { cach, san, them } = cachThem(a, b, p0)
  const uot = cach === 'rot-long' || cach === 'suc-khi' || cach === 'tha-ran' || (cach === 'mot-chat' && (p0 ? p0.trai[0].the !== 'r' && p0.trai[0].the !== 'k' : a.the === 'dd' || a.the === 'l'))
  let long: Mau | null = null
  const ran: Khoi[] = []
  let khi: Mau | null = null
  const ca = b ? [san, them!] : [san]
  for (const c of ca) {
    const t: The = p0?.trai.find((m) => m.chat.id === c.id)?.the ?? c.the
    if (uot && (t === 'dd' || t === 'l' || (c.id === 'NH3' && cach === 'rot-long'))) {
      const m = mauTan(c.id) ?? c.mau
      if (!coMau(long)) long = m
    } else if (t === 'k') { if (!uot && !coMau(khi)) khi = c.mau } else if (t === 'r' || !uot) ran.push({ id: c.id, mau: mauO(c, tan(c) ? 'r' : t), dang: dangCua(c), ...(ca.some((x) => x.id === 'CH3OH' || x.id === 'C2H5OH') && { chim: true }) })
  }
  if (uot && long === null) long = 'khong-mau'
  let tu: TrangThai = { long, ran, khi }
  if (!cac.length) {
    // không phản ứng: chỉ trộn lẫn; iodine và sulfur không tan, khí không tan thì bay đi
    return { cach, san, them, buoc: [{ tu, den: tu, sui: null, lua: null, dun, pu: null, nhan: nhanLan(san, them, tu, cach) }] }
  }
  const buoc: Buoc[] = []
  for (const pu of cac) {
    buoc.push(noiTiep(tu, pu, dun))
    tu = buoc[buoc.length - 1].den
  }
  return { cach, san, them, buoc }
}
/** Bước tiếp theo, bắt đầu từ trạng thái đang có. */
export function noiTiep(tu: TrangThai, pu: PhanUng, dun: boolean): Buoc {
  const khi = pu.phai.filter((m) => m.the === 'k' && m.chat.id !== 'H2O')
  const mauKhi = khi.find((m) => coMau(m.chat.mau))?.chat.mau ?? khi[0]?.chat.mau ?? null
  const ranHoacUot = tu.long !== null || pu.trai.every((m) => m.the !== 'k')
  const den = sau(tu, pu), ct = (ds: Muc[]) => ds.map((m) => chiSoDuoi(m.chat.ct)).join(' và ')
  const long = pu.phai.filter((m) => m.the === 'l' && m.chat.id !== 'H2O'), chu = pu.phai.filter((m) => m.the === 'dd' && KHONG_CONG_THUC.includes(m.chat.id))
  const tan = pu.phai.filter((m) => (m.the === 'dd' && !chu.includes(m)) || (m.the !== 'k' && mauTan(m.chat.id) && den.long !== null))
  const nhan = {
    long: den.long === null ? '' : chu.length ? chu[0].chat.ct.toLowerCase() : long.length ? ct(long) : pu.dieuKien.some((x) => x.includes('đặc')) ? 'hỗn hợp' : tan.length ? `dung dịch ${ct(tan)}` : pu.phai.some((m) => m.chat.id === 'H2O') || pu.trai.some((m) => m.chat.id === 'H2O') ? 'nước' : 'dung dịch',
    ran: den.ran.filter((k) => !k.id.endsWith('-dac')).map((k) => chiSoDuoi(layChat(k.id).ct)).join(' và '),
    khi: khi.length ? `khí ${ct(khi)}` : pu.phai.some((m) => m.the === 'k') ? 'hơi nước' : '',
  }
  return { tu, den, sui: ranHoacUot ? mauKhi : null, lua: pu.lua ?? null, dun: dun && pu.dieuKien.length > 0, pu, nhan }
}

const hoa = (s: string) => s[0].toUpperCase() + s.slice(1)
const goi = (m: Muc) => `${chiSoDuoi(m.chat.ct)} màu ${TEN_MAU[m.chat.mauRan]}`
/** Câu tả hiện tượng: lấy câu viết riêng nếu có, không thì suy ra từ hai trạng thái. */
export function taHienTuong(b: Buoc): string {
  const p = b.pu
  if (!p) return ''
  if (p.hienTuong) return p.hienTuong
  const y: string[] = [], uot = b.tu.long !== null
  const tanDi = p.trai.filter((m) => m.the === 'r' || (m.the === 'l' && m.chat.loai === 'kim-loai'))
  const ketTua = p.phai.filter((m) => m.the === 'r' && m.chat.id !== 'I2' && m.chat.loai !== 'kim-loai'), kl = p.phai.filter((m) => m.the === 'r' && m.chat.loai === 'kim-loai')
  const khi = p.phai.filter((m) => m.the === 'k' && m.chat.id !== 'H2O'), hoi = p.phai.some((m) => m.the === 'k' && m.chat.id === 'H2O')
  const taKhi = (m: Muc) => `khí ${m.chat.mau === 'khong-mau' ? 'không màu' : `màu ${TEN_MAU[m.chat.mau]}`}${m.chat.id === 'NO' ? ', hóa nâu đỏ khi gặp không khí' : /^mùi|, mùi/.test(m.chat.ta ?? '') ? `, ${m.chat.ta!.match(/mùi [^,]+/)![0]}` : ''} (${chiSoDuoi(m.chat.ct)})`
  if (uot) {
    if (tanDi.length) y.push(`${tanDi.map((m) => `${chiSoDuoi(m.chat.ct)}`).join(' và ')} ${ketTua.length ? 'phản ứng dần' : 'tan dần'}`)
    if (khi.length) y.push(`có bọt ${khi.map(taKhi).join(' và ')} thoát ra`)
    if (kl.length) y.push(`có kim loại ${kl.map((m) => `${m.chat.ten} màu ${TEN_MAU[m.chat.mauRan]}`).join(', ')} bám hoặc lắng xuống`)
    if (ketTua.length) y.push(`xuất hiện kết tủa ${ketTua.map(goi).join(' và ')}`)
    if (b.tu.long !== b.den.long) y.push(coMau(b.den.long) ? (coMau(b.tu.long) ? `dung dịch chuyển từ màu ${TEN_MAU[b.tu.long]} sang ${TEN_MAU[b.den.long]}` : `dung dịch có màu ${TEN_MAU[b.den.long]}`) : `màu ${TEN_MAU[b.tu.long!]} của dung dịch mất dần`)
  } else {
    if (b.lua) y.push('phản ứng cháy sáng')
    const r = p.phai.filter((m) => m.the === 'r')
    if (r.length) y.push(`${tanDi.length ? 'chất ban đầu chuyển thành' : 'tạo thành'} chất rắn ${r.map(goi).join(' và ')}`)
    if (khi.length) y.push(`có ${khi.map(taKhi).join(' và ')}`)
    if (hoi) y.push('có hơi nước ngưng tụ ở chỗ lạnh')
    const l = p.phai.filter((m) => m.the === 'l')
    if (l.length && !hoi) y.push(`tạo chất lỏng ${l.map((m) => `${chiSoDuoi(m.chat.ct)} ${TEN_MAU[m.chat.mau]}`).join(', ')}`)
  }
  if (!y.length) return 'Không thấy dấu hiệu gì rõ bằng mắt thường.'
  return `${hoa(y.length > 1 ? `${y.slice(0, -1).join(', ')}, ${y[y.length - 1]}` : y[0])}.`
}
