// Model: mạng LAN và Internet, ba loại dịch vụ đám mây, ngôi nhà IoT. Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 2 "Vai trò của thiết bị thông minh và tin học đối với xã hội" (trang 11–14), Bài 7 "Thực hành sử dụng thiết bị số thông dụng" (35–38), Bài 8 "Mạng máy tính trong cuộc sống hiện đại" (41–45). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): mỗi mạng chỉ vẽ vài máy; chồng phần mềm của dịch vụ đám mây gộp còn ba tầng.
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export type NoiO = 'dt' | 'router' | 'in' | 'isp' | 'web'
export const DUONG: readonly (readonly NoiO[])[] = [['dt', 'router', 'in'], ['dt', 'router', 'isp', 'web', 'isp', 'router', 'dt']]
export const CHU = {
  dt: 'Điện thoại', router: 'Router Wi-Fi', in: 'Máy in', isp: 'Nhà cung cấp mạng', web: 'Máy chủ web', lan: 'Mạng LAN', wan: 'Internet',
  em: 'Bạn lo', ho: 'Nhà cung cấp lo', nao: 'Bộ điều khiển', quat: 'Điều hòa', den: 'Đèn', bat: 'BẬT', tat: 'tắt',
}
/** Ba tầng từ trên xuống. */
export const TANG = ['Phần mềm: soạn thảo, học trực tuyến', 'Nền tảng: hệ điều hành, công cụ lập trình', 'Hạ tầng: máy chủ, ổ đĩa, đường mạng']
/** Số tầng nhà cung cấp lo, tính từ dưới lên. */
export const TANG_THUE = [0, 1, 2, 3]
export const NGUONG_NONG = 28
export const NGUONG_TOI = 40
export interface Canh extends LoiKe {
  loai: 'mang' | 'may' | 'iot'
  /** Chỗ gói tin đang ở, và chỗ vừa đi qua. */
  o?: NoiO
  viec?: number
  mh?: number
  nd?: number
  as?: number
  /** 0 mới đo, 1 đang xét, 2 đã ra lệnh. */
  muc?: number
}
export const BO_THE: BoThe = {
  hoi: 'Ví dụ này thuộc nhóm nào?',
  gio: ['Mạng LAN', 'Đám mây', 'IoT'],
  the: [
    { ten: 'Viết chung Google Docs', hinh: 'vanBan', gio: 1, vi: 'phần mềm và tệp đều nằm trên máy chủ ở xa.', goi: 'Tệp được lưu ở máy của bạn hay ở xa?' },
    { ten: 'Bóng đèn tự báo hỏng', hinh: 'den', gio: 2, vi: 'đồ vật có cảm biến, tự gửi dữ liệu qua mạng.', goi: 'Đồ vật này tự gửi tin, không cần ai bấm.' },
    { ten: 'Chép tệp giữa 2 máy ở lớp', hinh: 'manHinh', gio: 0, vi: 'dữ liệu chỉ đi trong phòng máy, qua switch.', goi: 'Dữ liệu có cần đi ra khỏi trường không?' },
    { ten: 'Vườn rau tự tưới', hinh: 'cayXanh', gio: 2, vi: 'cảm biến độ ẩm nối mạng, tự điều khiển máy bơm.', goi: 'Có cảm biến, tự hành động.' },
    { ten: 'Thuê máy chủ qua mạng', hinh: 'oCung', gio: 1, vi: 'thuê hạ tầng, dùng bao nhiêu trả bấy nhiêu.', goi: 'Không phải mua máy, chỉ thuê dùng.' },
    { ten: 'In bài ở phòng máy', hinh: 'mayIn', gio: 0, vi: 'máy tính và máy in cùng một mạng cục bộ.', goi: 'Hai máy ở cách nhau bao xa?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 3) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 0) {
    const loi: Record<string, string> = p.viec === 0
      ? { dt: 'Điện thoại gửi bài cần in tới router qua sóng Wi-Fi.', router: 'Router thấy máy in cũng ở trong nhà nên chuyển thẳng tới.', in: 'Máy in nhận và in. Dữ liệu chưa hề ra khỏi nhà: chỉ dùng mạng LAN.' }
      : { dt: 'Điện thoại gửi yêu cầu mở trang web tới router.', router: 'Máy chủ không ở trong nhà nên router chuyển ra ngoài.', isp: 'Nhà cung cấp dịch vụ Internet chuyển tiếp qua nhiều mạng khác.', web: 'Máy chủ web có thể ở nước khác. Nó gửi trang web trở về.' }
    const d = DUONG[p.viec]
    return moKe(d.map((o, i): Canh => ({
      loai: 'mang', viec: p.viec, o, nhan: { ...CHU, router: 'Router', isp: 'Nhà mạng', web: 'Máy chủ' }[o],
      chu: i > 3 ? (i === d.length - 1 ? 'Trang web hiện ra. Cả chuyến đi vòng thế giới chưa tới một giây.' : 'Trang web đang đi ngược đường cũ về nhà.') : loi[o],
    })))
  }
  if (p.buoc === 1) return moKe<Canh>([{ loai: 'may', mh: p.mh, nhan: ['Tự làm hết', 'IaaS', 'PaaS', 'SaaS'][p.mh], chu: ['Mua máy chủ, tự cài đặt, tự viết phần mềm: tốn tiền và công nhất.', 'Thuê hạ tầng: có sẵn máy chủ, ổ đĩa. Bạn tự cài hệ điều hành và phần mềm.', 'Thuê nền tảng: có sẵn chỗ để viết phần mềm. Bạn chỉ lo phần mềm của mình.', 'Thuê phần mềm: mở trình duyệt là dùng, như Google Docs. Bạn không phải lo gì.'][p.mh] }])
  const [nong, toi] = [p.nd >= NGUONG_NONG, p.as < NGUONG_TOI]
  const c = { loai: 'iot' as const, nd: p.nd, as: p.as }
  return moKe<Canh>([
    { ...c, muc: 0, nhan: 'Cảm biến đo', chu: `Nhiệt độ ${p.nd} °C, ánh sáng ${p.as}%. Cảm biến gửi số đo qua mạng không dây.` },
    { ...c, muc: 1, nhan: 'So sánh', chu: `${p.nd} ${nong ? '≥' : '<'} ${NGUONG_NONG}: ${nong ? 'nóng' : 'mát'}. ${p.as} ${toi ? '<' : '≥'} ${NGUONG_TOI}: ${toi ? 'tối' : 'đủ sáng'}.` },
    { ...c, muc: 2, nhan: 'Ra lệnh', chu: `${nong ? 'Bật' : 'Tắt'} điều hòa, ${toi ? 'bật' : 'tắt'} đèn. Không ai phải bấm công tắc: đồ vật tự nói chuyện với nhau.` },
  ])
}
