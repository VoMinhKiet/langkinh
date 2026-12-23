// Model: bốn chương trình khối lệnh kiểu Scratch, chạy thật bằng engine/models/khoiLenh.ts. Thuần TS, không React/DOM.
// Nguồn: Tin học 8, Kết nối tri thức, Bài 12 "Từ thuật toán đến chương trình" (trang 73–75), Bài 13 "Biểu diễn dữ liệu" (76–79), Bài 14 "Cấu trúc điều khiển" (80–85), Bài 15 "Gỡ lỗi" (86–90). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Các con số do bài tự đặt. Số pi lấy 3,14. Trong trò đoán số, bạn nhỏ luôn đoán số ở giữa khoảng còn lại (SGK để người chơi tự đoán, máy chọn số ngẫu nhiên).
// ĐƠN GIẢN HÓA (ghi trong content.md): chữ trên khối viết theo Scratch tiếng Việt, có rút gọn cho vừa hình.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import { chayKhoi, duyetKhoi, tienToi, type KhoiLenh, type May } from '../../../../engine/models/khoiLenh.ts'

export const LON_NHAT = 30
export const PI = 3.14
const CANH = 60
export interface BienHien {
  ten: string
  gt: string
  kieu: string
}
export interface Canh extends LoiKe {
  loai: 've' | 'bien' | 'doan'
  may: May
  bien: BienHien[]
  /** Khung bao của cả hình sẽ vẽ: x nhỏ, x lớn, y nhỏ, y lớn. */
  bao: readonly [number, number, number, number]
  /** Các số còn có thể là số bí mật; số bạn nhỏ vừa đoán. */
  khoang: readonly [number, number]
  /** Bài hình tròn: đã biết bán kính, đã tính chu vi (viền đậm), đã tính diện tích (tô kín). */
  tron?: { r: string; vien: boolean; to: boolean }
  /** Bài tính tổng: mỗi số đã cộng là một chồng khối; `mat` là số bị xóa vì tổng quay về 0. */
  chong?: readonly { so: number; mat: boolean }[]
  phu: PhuKe
}
export const CHU = { ban: 'Khoa', so: 'số', xau: 'xâu', logic: 'lôgic', con: (a: number, b: number) => (a === b ? `Chỉ còn số ${a}` : `Còn từ ${a} đến ${b}`) }
const so = (m: May, k: string) => Number(m.bien[k])
const viet = (n: number, le = 2) => formatDecimal(n, le)
const CO: KhoiLenh = { loai: 'su-kien', chu: 'khi bấm lá cờ xanh', giai: () => 'Bấm lá cờ: chương trình chạy từ trên xuống.' }

export const VE = (n: number, goc: number): KhoiLenh[] => [
  CO,
  { loai: 'but', chu: 'đặt bút xuống', lam: (m) => (m.but = true), giai: () => 'Từ giờ chú mèo đi tới đâu, nét vẽ theo tới đó.' },
  {
    loai: 'dieu-khien', chu: `lặp lại [${n}] lần`, lap: () => n,
    than: [
      { loai: 'di', chu: `di chuyển [${CANH}] bước`, lam: (m) => tienToi(m, CANH), giai: () => `Đi thẳng ${CANH} bước, vẽ một cạnh.` },
      { loai: 'di', chu: `xoay phải [${goc}] độ`, lam: (m) => (m.huong += goc), giai: (m) => `Quay thêm ${goc}°. Đã quay tất cả ${m.huong - 90}°.` },
    ],
  },
]
export function ketHinh(n: number, goc: number): string {
  const tong = n * goc
  const kin = goc % 360 !== 0 && tong % 360 === 0
  if (!kin) return `Đã quay ${n} × ${goc}° = ${tong}°. Chưa tròn vòng 360° nên hình không khép kín.`
  if (tong === 360) return `${n} × ${goc}° = 360°: quay đúng một vòng, được hình ${n} cạnh đều.`
  return `${n} × ${goc}° = ${tong}°, tức ${tong / 360} vòng: nét cuối gặp lại điểm đầu.`
}
export const HINH_TRON = (r: number): KhoiLenh[] => [
  CO,
  { loai: 'hoi', chu: 'hỏi [Bán kính?] và đợi', lam: (m) => Object.assign(m, { noi: 'Bán kính là bao nhiêu?', traLoi: r }), giai: () => `Chú mèo hỏi. Người dùng gõ ${viet(r)} rồi nhấn Enter.` },
  { loai: 'bien', chu: 'đặt [r] thành [trả lời]', lam: (m) => { m.bien.r = m.traLoi; m.noi = '' }, giai: () => `Biến r giữ số ${viet(r)}. Lần chạy khác, r có thể giữ số khác.` },
  { loai: 'bien', chu: 'đặt [chu vi] thành [2 * 3.14 * r]', lam: (m) => (m.bien['chu vi'] = 2 * PI * so(m, 'r')), giai: (m) => `2 và 3,14 là hằng, r là biến: 2 × 3,14 × ${viet(r)} = ${viet(so(m, 'chu vi'))}.` },
  { loai: 'bien', chu: 'đặt [diện tích] thành [3.14 * r * r]', lam: (m) => (m.bien['diện tích'] = PI * so(m, 'r') ** 2), giai: (m) => `3,14 × ${viet(r)} × ${viet(r)} = ${viet(so(m, 'diện tích'))}. Kết quả là kiểu số.` },
  { loai: 'bien', chu: 'đặt [to hơn] thành <r ≻ 10>', lam: (m) => (m.bien['to hơn'] = so(m, 'r') > 10 ? 'đúng' : 'sai'), giai: (m) => `Phép so sánh r > 10 cho giá trị ${m.bien['to hơn']}. Đó là kiểu lôgic.` },
  { loai: 'noi', chu: 'nói [kết hợp [Diện tích: ] và [diện tích]]', lam: (m) => (m.noi = `Diện tích: ${viet(so(m, 'diện tích'))}`), giai: () => 'Ghép chữ "Diện tích: " với con số thì được kiểu xâu kí tự.' },
]
export const DOAN = (bi: number): KhoiLenh[] => {
  const hoi: KhoiLenh = {
    loai: 'hoi', chu: 'hỏi [Số mấy?] và đợi',
    lam: (m) => Object.assign(m, { noi: 'Số mấy?', traLoi: Math.floor((so(m, 'lo') + so(m, 'hi')) / 2) }),
    giai: (m) => `Khoa đoán ${m.traLoi}, số ở giữa khoảng còn lại.`,
  }
  return [
    CO,
    { loai: 'bien', chu: 'đặt [số] thành [số bí mật]', lam: (m) => (m.bien['số'] = bi), giai: () => `Chú mèo nghĩ một số từ 1 đến ${LON_NHAT} và giữ kín.` },
    hoi,
    {
      loai: 'dieu-khien', kieu: 'lap-den', chu: 'lặp cho đến khi <trả lời = số>', dieuKien: (m) => m.traLoi === m.bien['số'],
      giai: (m) => (m.traLoi === m.bien['số'] ? `${m.traLoi} đúng là số bí mật: thoát khỏi vòng lặp.` : `${m.traLoi} chưa phải số bí mật: làm các lệnh bên trong.`),
      than: [
        {
          loai: 'dieu-khien', kieu: 'neu', chu: 'nếu <trả lời ≻ số> thì', dieuKien: (m) => Number(m.traLoi) > so(m, 'số'),
          giai: (m) => (Number(m.traLoi) > so(m, 'số') ? `${m.traLoi} lớn hơn số bí mật: điều kiện đúng.` : `${m.traLoi} không lớn hơn số bí mật: điều kiện sai.`),
          than: [{ loai: 'noi', chu: 'nói [Lớn quá!]', lam: (m) => { m.noi = 'Lớn quá!'; m.bien.hi = Number(m.traLoi) - 1 }, giai: (m) => `Bỏ được các số từ ${m.traLoi} trở lên.` }],
          khac: [{ loai: 'noi', chu: 'nói [Nhỏ quá!]', lam: (m) => { m.noi = 'Nhỏ quá!'; m.bien.lo = Number(m.traLoi) + 1 }, giai: (m) => `Bỏ được các số từ ${m.traLoi} trở xuống.` }],
        },
        hoi,
      ],
    },
    { loai: 'noi', chu: 'nói [Đúng rồi!]', lam: (m) => { m.noi = 'Đúng rồi!'; m.bien.lo = bi; m.bien.hi = bi }, giai: () => 'Đoán trúng, trò chơi kết thúc.' },
  ]
}
export const TONG = (n: number, dung: boolean): KhoiLenh[] => {
  const ve0: KhoiLenh = { loai: 'bien', chu: 'đặt [tổng] thành [0]', lam: (m) => (m.bien['tổng'] = 0), giai: () => (dung ? 'Tổng bắt đầu từ 0. Lệnh này chỉ chạy một lần.' : 'Tổng lại bị đưa về 0. Những gì cộng trước đó mất hết!') }
  return [
    CO,
    ...(dung ? [ve0] : []),
    { loai: 'bien', chu: 'đặt [i] thành [1]', lam: (m) => (m.bien.i = 1), giai: () => 'Biến i lần lượt là các số cần cộng, bắt đầu từ 1.' },
    {
      loai: 'dieu-khien', chu: `lặp lại [${n}] lần`, lap: () => n,
      than: [
        ...(dung ? [] : [ve0]),
        { loai: 'bien', chu: 'thay đổi [tổng] một lượng [i]', lam: (m) => (m.bien['tổng'] = so(m, 'tổng') + so(m, 'i')), giai: (m) => `Cộng thêm ${m.bien.i} vào tổng: ${so(m, 'tổng') - so(m, 'i')} + ${m.bien.i} = ${m.bien['tổng']}.` },
        { loai: 'bien', chu: 'thay đổi [i] một lượng [1]', lam: (m) => (m.bien.i = so(m, 'i') + 1), giai: (m) => `Biến i tăng thêm 1, thành ${m.bien.i}.` },
      ],
    },
    { loai: 'noi', chu: 'nói [tổng]', lam: (m) => (m.noi = `Tổng là ${m.bien['tổng']}`), giai: (m) => `Chương trình chạy xong và nói ${m.bien['tổng']}.` },
  ]
}
export const tongDung = (n: number): number => (n * (n + 1)) / 2
export function ketGoLoi(n: number, ra: number): string {
  const dung = tongDung(n)
  if (ra !== dung) return `Cần ${dung} mà ra ${ra}: lỗi lôgic. Lệnh "đặt tổng thành 0" nằm nhầm trong vòng lặp.`
  return n === 1 ? 'Ra 1, khớp với phép tính tay. Nhưng mới thử một bộ dữ liệu, hãy thử thêm số khác.' : `Tính tay cũng được ${dung}. Hãy thử thêm vài số nữa cho chắc.`
}
/** Các số đã được cộng vào tổng sau mỗi bước chạy. Tổng bị đưa về 0 thì các số cộng trước đó mất. */
export function chongKhoi(vet: readonly { may: May }[]): { so: number; mat: boolean }[][] {
  let ds: { so: number; mat: boolean }[] = []
  let cu = 0
  return vet.map(({ may }) => {
    const tong = Number(may.bien['tổng'] ?? 0)
    if (tong > cu) ds = [...ds, { so: tong - cu, mat: false }]
    else if (tong < cu) ds = ds.map((v) => ({ ...v, mat: true }))
    cu = tong
    return ds
  })
}
const KIEU: Record<string, string> = { 'to hơn': CHU.logic }
export function init(p: Params): KeVaChoi<Canh> {
  const ds = [() => VE(p.n, p.goc), () => HINH_TRON(p.r), () => DOAN(p.bi), () => TONG(p.m, p.ban === 1)][p.buoc]()
  const moDau = [
    `Chú mèo sẽ đi rồi quay, lặp lại ${p.n} lần. Bấm Tiến để chạy từng khối.`,
    'Chương trình tính chu vi và diện tích hình tròn từ bán kính bạn gõ vào.',
    `Số bí mật nằm trong 1–${LON_NHAT}. Khoa sẽ đoán, chú mèo báo lớn hay nhỏ.`,
    `Chương trình phải cộng 1 tới ${p.m}. Tính tay trước: kết quả đúng là ${tongDung(p.m)}.`,
  ][p.buoc]
  const ketThuc = (m: May) => [
    () => ketHinh(p.n, p.goc),
    () => 'Ba kiểu dữ liệu đã gặp: số, xâu kí tự và lôgic (đúng hoặc sai).',
    () => 'Không biết trước số lần đoán nên dùng "lặp cho đến khi" chứ không dùng "lặp n lần".',
    () => ketGoLoi(p.m, Number(m.bien['tổng'])),
  ][p.buoc]()
  const vet = chayKhoi(ds, { bien: p.buoc === 2 ? { lo: 1, hi: LON_NHAT } : {}, moDau, ketThuc })
  const net = vet[vet.length - 1].may.net
  const xs = [0, ...net.flatMap((d) => [d[0], d[2]])]
  const ys = [0, ...net.flatMap((d) => [d[1], d[3]])]
  const bao = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)] as const
  const hang = duyetKhoi(ds)
  const chong = p.buoc === 3 ? chongKhoi(vet) : []
  return moKe(vet.map((b, i): Canh => ({
    ...(p.buoc === 1 && b.may.bien.r !== undefined ? { tron: { r: `r = ${viet(so(b.may, 'r'))}`, vien: b.may.bien['chu vi'] !== undefined, to: b.may.bien['diện tích'] !== undefined } } : {}),
    ...(p.buoc === 3 ? { chong: chong[i] } : {}),
    nhan: b.nhan, chu: b.chu, may: b.may, bao,
    loai: p.buoc === 0 ? 've' : p.buoc === 2 ? 'doan' : 'bien',
    bien: p.buoc === 2 ? [] : Object.entries(b.may.bien).map(([ten, v]) => ({ ten, gt: typeof v === 'number' ? viet(v) : v, kieu: KIEU[ten] ?? CHU.so })),
    khoang: [so(b.may, 'lo'), so(b.may, 'hi')],
    phu: { khoi: { hang, dang: b.khoi } },
  })))
}
