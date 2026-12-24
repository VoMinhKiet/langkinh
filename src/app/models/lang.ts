// Model: Lăng ở trang chủ phản ứng khi được chạm, và thay đồ theo dịp trong năm. Thuần TS, không React.
import { TU_DO, type MonDo } from './dienMao.ts'

export type PhanUngLang = 'cuoi' | 'giat' | 'cauVong' | 'chong'
/** Lời của Lăng và thời gian diễn (ms) của từng phản ứng. */
export const PHAN_UNG_LANG: Readonly<Record<PhanUngLang, { loi: string; dai: number }>> = {
  cuoi: { loi: 'Hì hì!', dai: 1500 },
  giat: { loi: 'Ối, giật cả mình!', dai: 1300 },
  cauVong: { loi: 'Bảy sắc đây!', dai: 2000 },
  chong: { loi: 'Chóng mặt quá!', dai: 2500 },
}
/** Chạm lần lượt thì diễn theo thứ tự này, nên chạm ba lần là gặp cầu vồng. */
export const THU_TU_LANG: readonly PhanUngLang[] = ['cuoi', 'giat', 'cauVong']
/** Chạm dồn đủ số lần này trong khoảng thời gian này (ms) thì Lăng chóng mặt. */
export const CHAM_DON = { lan: 4, trong: 1700 }

export interface NhoCham {
  /** Đã diễn bao nhiêu phản ứng theo thứ tự. */
  luot: number
  /** Thời điểm các lần chạm gần đây (ms). */
  gan: readonly number[]
}
export const NHO_CHAM: NhoCham = { luot: 0, gan: [] }

/** Thêm một lần chạm lúc `luc` (ms): Lăng diễn gì, và cần nhớ gì cho lần sau. Đang chóng mặt thì chưa diễn gì mới. */
export function chamLang(nho: NhoCham, luc: number, dang: PhanUngLang | null): { ve: PhanUngLang | null; nho: NhoCham } {
  if (dang === 'chong') return { ve: null, nho }
  const gan = [...nho.gan.filter((t) => luc - t < CHAM_DON.trong), luc]
  if (gan.length >= CHAM_DON.lan) return { ve: 'chong', nho: { ...nho, gan: [] } }
  return { ve: THU_TU_LANG[nho.luot % THU_TU_LANG.length], nho: { luot: nho.luot + 1, gan } }
}

export type Dip = 'tet' | 'khaiGiang' | 'nhaGiao' | 'giangSinh'
/** `cho`: chỗ trên người mà đồ của dịp chiếm. Người dùng đã mặc món khác ở chỗ đó thì giữ món của người dùng. */
export const DIP: Readonly<Record<Dip, { loi: string; cho: (typeof TU_DO)[number]['cho'] | null }>> = {
  tet: { loi: 'Chúc mừng năm mới!', cho: 'dau' },
  khaiGiang: { loi: 'Chào năm học mới!', cho: 'co' },
  nhaGiao: { loi: 'Nhớ ơn thầy cô!', cho: null },
  giangSinh: { loi: 'Giáng sinh vui vẻ!', cho: 'dau' },
}

/** Ngày mùng 1 Tết theo lịch Việt Nam (múi giờ UTC+7), dạng tháng-ngày. Năm 2030 lịch Việt Nam sớm hơn lịch Trung Quốc một ngày. Hết bảng thì thêm năm mới. */
export const MUNG_MOT: Readonly<Record<number, string>> = {
  2027: '02-06',
  2028: '01-26',
  2029: '02-13',
  2030: '02-02',
  2031: '01-23',
  2032: '02-11',
  2033: '01-31',
  2034: '02-19',
  2035: '02-08',
  2036: '01-28',
}
/** Đồ Tết mặc từ 7 ngày trước mùng 1 tới hết mùng 7. */
const TRUOC_TET = 7
const SAU_TET = 6
/** Các dịp có ngày dương lịch cố định: từ ngày tới ngày, tính cả hai đầu, dạng tháng × 100 + ngày. */
const CO_DINH: readonly { dip: Dip; tu: number; den: number }[] = [
  { dip: 'khaiGiang', tu: 901, den: 907 },
  { dip: 'nhaGiao', tu: 1116, den: 1120 },
  { dip: 'giangSinh', tu: 1218, den: 1225 },
]

/** Dịp của một ngày (theo giờ trên máy), ngày thường thì null. */
export function dipCuaNgay(ngay: Date): Dip | null {
  const tet = MUNG_MOT[ngay.getFullYear()]
  if (tet) {
    const [thang, ng] = tet.split('-').map(Number)
    const cach = Math.round((Date.UTC(ngay.getFullYear(), ngay.getMonth(), ngay.getDate()) - Date.UTC(ngay.getFullYear(), thang - 1, ng)) / 864e5)
    if (cach >= -TRUOC_TET && cach <= SAU_TET) return 'tet'
  }
  const so = (ngay.getMonth() + 1) * 100 + ngay.getDate()
  return CO_DINH.find((d) => so >= d.tu && so <= d.den)?.dip ?? null
}

/** Có vẽ món mặc của dịp không: chỗ đó còn trống mới vẽ. */
export const conChoMac = (dip: Dip, mac: readonly MonDo[]): boolean => !TU_DO.some((m) => m.cho === DIP[dip].cho && mac.includes(m.id))

/** Câu Lăng nói. Vào dịp lễ thì tiếng cười đổi thành lời chúc. */
export const loiLang = (ve: PhanUngLang, dip: Dip | null): string => (dip && ve === 'cuoi' ? DIP[dip].loi : PHAN_UNG_LANG[ve].loi)
