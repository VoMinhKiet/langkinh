// Model: dòng thời gian của video, hoạt hình từ ảnh tĩnh, dung lượng tệp video khi xuất. Thuần TS, không React/DOM.
// Nguồn: Tin học 9, Kết nối tri thức, Bài 9b "Các chức năng chính của phần mềm làm video" (trang 55–59), Bài 10b "Chuẩn bị dữ liệu và dựng video" (60–64), Bài 11b "Thực hành: Dựng video theo kịch bản" (65–68), Bài 12b "Hoàn thành việc dựng video" (69–72), Bài 13b "Biên tập và xuất video" (73–75). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Dung lượng = tốc độ bit × thời gian : 8. Tốc độ bit 2,5 / 5 / 8 Mb/s cho 480p / 720p / 1080p là mức YouTube khuyên khi tải lên (video 30 hình/giây). Tệp thật thay đổi theo nội dung.
// ĐƠN GIẢN HÓA (ghi trong content.md): mỗi bước Tiến là một giây; không vẽ hiệu ứng chuyển cảnh.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const SO_ANH = 12
export const CANH_VIDEO = [
  { ten: 'Trồng cây', hinh: 'cayXanh' },
  { ten: 'Tưới nước', hinh: 'mua' },
  { ten: 'Cả nhóm', hinh: 'nhom' },
] as const
export const PHU_DE = ['Trồng thêm một cây', 'Nhớ tưới mỗi ngày', 'Trường mình thêm xanh']
export const CHAT_LUONG = [{ ten: '480p', w: 854, h: 480, mbps: 2.5 }, { ten: '720p', w: 1280, h: 720, mbps: 5 }, { ten: '1080p', w: 1920, h: 1080, mbps: 8 }]
export const dungLuongMB = (pg: number, phut: number): number => (CHAT_LUONG[pg].mbps * phut * 60) / 8
export const CHU = { hinh: 'Hình', chu: 'Phụ đề', nhac: 'Nhạc', im: 'im lặng', duAn: 'Tệp dự án', duAnGhi: 'chỉ ghi cách ghép', video: 'Tệp video', doan: (i: number) => `Chữ ${i}`, giay: (n: number) => `${n}s` }
export interface Canh extends LoiKe {
  loai: 'hoat-hinh' | 'dong' | 'xuat'
  /** Ảnh thứ mấy (hoạt hình), giây thứ mấy (dòng thời gian). */
  i: number
  dai?: readonly number[]
  nhac?: number
  /** Cảnh đang chiếu ở giây này. */
  canh?: number
  pg?: number
  mb?: string
}
export function canhLuc(dai: readonly number[], t: number): number {
  let het = 0
  for (let i = 0; i < dai.length; i++) {
    het += dai[i]
    if (t < het) return i
  }
  return dai.length - 1
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 0) {
    const giay = formatDecimal(SO_ANH / p.fps, 2)
    return moKe(Array.from({ length: SO_ANH }, (_, i): Canh => ({
      loai: 'hoat-hinh', i, nhan: `Ảnh ${i + 1}/${SO_ANH}`,
      chu: i === SO_ANH - 1 ? `${SO_ANH} ảnh, chiếu ${p.fps} ảnh mỗi giây: đoạn phim dài ${giay} giây.` : i === 0 ? 'Mỗi ảnh chỉ khác ảnh trước một chút. Bấm Tiến để lật từng ảnh.' : `Lật nhanh thì mắt thấy quả bóng nảy. Mỗi ảnh hiện ${formatDecimal(1 / p.fps, 2)} giây.`,
    })))
  }
  if (p.buoc === 2) {
    const q = CHAT_LUONG[p.pg]
    const mb = dungLuongMB(p.pg, p.phut)
    return moKe<Canh>([{ loai: 'xuat', i: 0, pg: p.pg, mb: `${formatDecimal(mb, 0)} MB`, nhan: `Xuất ${q.ten}`, chu: `Mỗi khung hình ${q.w} × ${q.h} điểm ảnh. Khoảng ${formatDecimal(q.mbps, 1)} × ${formatDecimal(p.phut * 60, 0)} : 8 = ${formatDecimal(mb, 0)} MB.` }])
  }
  const dai = [p.a, p.b, p.c]
  const tong = p.a + p.b + p.c
  return moKe([
    ...Array.from({ length: tong }, (_, t): Canh => {
      const k = canhLuc(dai, t)
      const im = t >= p.nhac
      return { loai: 'dong', i: t, dai, nhac: p.nhac, canh: k, nhan: `Giây ${t + 1}`, chu: `Dưới vạch đỏ: ảnh "${CANH_VIDEO[k].ten}", phụ đề, ${im ? 'nhưng hết nhạc rồi nên im lặng' : 'và nhạc'}.` }
    }),
    { loai: 'dong', i: tong, dai, nhac: p.nhac, canh: 2, nhan: 'Hết video', chu: p.nhac < tong ? `Video dài ${tong} giây mà nhạc chỉ ${p.nhac} giây. Chọn nhạc dài hơn hoặc cho lặp lại.` : p.nhac > tong ? `Video dài ${tong} giây, nhạc ${p.nhac} giây: phần nhạc thừa bị cắt.` : `Hình và nhạc cùng dài ${tong} giây: vừa khít.` },
  ])
}
