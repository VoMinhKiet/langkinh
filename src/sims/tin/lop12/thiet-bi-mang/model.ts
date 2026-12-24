// Model: Hub và Switch chuyển tín hiệu, đường ra Internet, chọn đường truyền theo điều kiện, ba kiểu nối mạng khi có chỗ hỏng, bốn bước thiết kế mạng. Thuần TS, không React/DOM.
// Nguồn: Tin học 12, Kết nối tri thức, Bài 3 "Một số thiết bị mạng thông dụng"; phần Khoa học máy tính: Bài 22 "Tìm hiểu thiết bị mạng", 23 "Đường truyền mạng và ứng dụng", 24 "Sơ bộ về thiết kế mạng"; phần Tin học ứng dụng: Bài 22 "Thực hành kết nối các thiết bị số". (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): tầm và tốc độ của đường truyền là con số tiêu biểu; kiểu nối chỉ xét còn đường nối hay không; mạng trường dùng bộ chia 24 cổng, dành 1 cổng nối lên.
// TODO-KIEMTRA: tầm và tốc độ tiêu biểu của NFC, cáp xoắn, cáp quang, vệ tinh (SGK chỉ nêu một phần).
import { type KeVaChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import { NHIP_KE } from '../../../../engine/models/kichBan.ts'
export const BUOC = { hub: 0, ra: 1, duong: 2, kieu: 3, tk: 4 }
export const MAY = ['A', 'B', 'C', 'D']
export interface Canh extends LoiKe {
  loai: 'hub' | 'ra' | 'duong' | 'kieu' | 'tk'
  /** Hub, Switch: thiết bị; các gói tin đang ở đâu (tên máy, hoặc 'H' là thiết bị giữa); máy nào nhận dùng, máy nào bỏ đi. */
  sw?: boolean
  goi?: readonly { k: string; tai: string }[]
  dung?: readonly string[]
  bo?: readonly string[]
  dung2?: boolean
  /** Ra Internet: tín hiệu đang ở trạm thứ mấy; loại đường; đã gộp. */
  tram?: number
  gop?: boolean
  ra?: number
  /** Đường truyền: việc và đường đã chọn. */
  viec?: number
  chon?: number
  /** Kiểu nối: kiểu, chỗ hỏng, có hiện hậu quả không, đường đi đang tô. */
  kieu?: number
  dut?: number
  hien?: boolean
  duongDi?: boolean
  /** Thiết kế: số phòng, số máy, số bộ chia mỗi phòng, đã tới bước nào. */
  phong?: number
  may?: number
  chia?: number
  buocTk?: number
  phu?: PhuKe
}
function keHub(p: Params): Canh[] {
  const sw = p.thiet === 1
  const B = MAY[p.toi + 1]
  const [X, Y] = MAY.slice(1).filter((m) => m !== B)
  const ten = sw ? 'Switch' : 'Hub'
  const c = { loai: 'hub' as const, sw }
  const phu = (co: Record<string, string>, dang = -1): PhuKe => ({ bang: { dau: ['Cổng', 'Máy', 'Có tín hiệu?'], hang: MAY.map((m, i) => [String(i + 1), m, co[m] ?? '...']), dang } })
  const ds: Canh[] = [
    { ...c, nhan: ten, chu: `Bốn máy cắm vào ${ten}. Máy A muốn gửi một lá thư cho máy ${B}.`, goi: [{ k: 'g', tai: 'A' }], phu: phu({}) },
    { ...c, nhan: 'Gửi đi', chu: `Tín hiệu từ máy A tới ${ten} trước.`, goi: [{ k: 'g', tai: 'H' }], phu: phu({ A: 'gửi' }, 0) },
  ]
  if (sw) ds.push(
    { ...c, nhan: 'Xem địa chỉ', chu: `Switch nhớ máy nào ở cổng nào. Máy ${B} ở cổng ${p.toi + 2}.`, goi: [{ k: 'g', tai: 'H' }], phu: phu({ A: 'gửi' }, p.toi + 1) },
    { ...c, nhan: 'Đúng máy', chu: `Chỉ máy ${B} nhận được. Hai máy kia không bị làm phiền.`, goi: [{ k: 'g', tai: B }], dung: [B], phu: phu({ A: 'gửi', [B]: 'có', [X]: 'không', [Y]: 'không' }, p.toi + 1) },
    { ...c, nhan: 'Cùng lúc', chu: `Máy ${X} gửi cho ${Y} cùng lúc cũng được. Mỗi lá thư đi một đường riêng.`, dung2: true, goi: [{ k: 'g', tai: B }, { k: 'g2', tai: Y }], dung: [B, Y], phu: phu({ A: 'gửi', [B]: 'từ A', [X]: 'gửi', [Y]: `từ ${X}` }) },
  )
  else ds.push(
    { ...c, nhan: 'Ra mọi cổng', chu: 'Hub chép tín hiệu ra tất cả các cổng còn lại.', goi: [B, X, Y].map((m) => ({ k: `g${m}`, tai: m })), phu: phu({ A: 'gửi', B: 'có', C: 'có', D: 'có' }) },
    { ...c, nhan: 'Nhận, bỏ', chu: `Máy ${B} nhận thư. Máy ${X} và ${Y} thấy không phải của mình nên bỏ đi.`, goi: [{ k: `g${B}`, tai: B }], dung: [B], bo: [X, Y], phu: phu({ A: 'gửi', [B]: 'có, dùng', [X]: 'có, bỏ', [Y]: 'có, bỏ' }, p.toi + 1) },
    { ...c, nhan: 'Xung đột', chu: `Nếu máy ${X} cũng gửi đúng lúc đó, hai tín hiệu trộn vào nhau. Cả hai phải gửi lại.`, dung2: true, goi: [{ k: `g${B}`, tai: 'H' }, { k: 'g2', tai: 'H' }], phu: phu({ A: 'gửi', [X]: 'gửi', [B]: 'nhiễu', [Y]: 'nhiễu' }) },
  )
  return ds
}
export const TRAM = ['Laptop', 'WAP', 'Router', 'Modem', 'Internet']
export const DOI = ['ánh sáng', 'tín hiệu tương tự trên dây đồng', 'sóng điện từ của mạng di động']
export const CHU = { modem: '01 ⇄ ~', so: 'tín hiệu số', hop: 'Hộp Wi-Fi ở nhà', dai: ['ánh sáng', 'dây đồng', 'sóng'], trung: 'Switch trung tâm', vp: 'Văn phòng', may: 'máy', phong: 'Phòng', router: 'Router Wi-Fi', cach: 'cách', tong: 'Tổng' }
function keRa(p: Params): Canh[] {
  const c = { loai: 'ra' as const, ra: p.ra }
  const viec = ['Laptop: gửi yêu cầu xem trang web', 'WAP: nối máy vào mạng bằng sóng Wi-Fi', 'Router: chọn đường ra mạng khác', 'Modem: đổi dạng tín hiệu', 'Internet: máy chủ trả trang web về']
  const phu = (dang: number): PhuKe => ({ buoc: { buoc: viec, dang } })
  return [
    { ...c, tram: 0, nhan: 'Laptop', chu: 'Bạn mở một trang web. Yêu cầu phải đi qua nhiều thiết bị mới ra tới Internet.', phu: phu(1) },
    { ...c, tram: 1, nhan: 'WAP', chu: 'Điểm truy cập không dây nhận sóng Wi-Fi từ laptop, đưa vào mạng trong nhà.', phu: phu(2) },
    { ...c, tram: 2, nhan: 'Router', chu: 'Router nối hai mạng khác nhau. Tin này đi ra ngoài nên qua cổng WAN.', phu: phu(3) },
    { ...c, tram: 3, nhan: 'Modem', chu: `Modem đổi tín hiệu số thành ${DOI[p.ra]}.`, phu: phu(4) },
    { ...c, tram: 4, nhan: 'Internet', chu: 'Yêu cầu tới nơi. Trang web quay về theo đường ngược lại, modem đổi về tín hiệu số.', phu: phu(5) },
    { ...c, tram: 0, gop: true, nhan: 'Gộp lại', chu: 'Hộp Wi-Fi ở nhà thường gộp cả WAP, Router, Switch và modem trong một vỏ.', phu: phu(0) },
  ]
}
/** Đường truyền, xếp từ tầm gần tới tầm xa. `tam` tính bằng mét, `toc` tính bằng Mb/s. */
export const DUONG: readonly { ten: string; tam: number; tamChu: string; toc: number; tocChu: string; day: boolean }[] = [
  { ten: 'NFC', tam: 0.05, tamChu: 'vài cm', toc: 0.4, tocChu: '0,4 Mb/s', day: false },
  { ten: 'Bluetooth', tam: 10, tamChu: '10 m', toc: 1, tocChu: '1 Mb/s', day: false },
  { ten: 'Wi-Fi', tam: 50, tamChu: '50 m', toc: 600, tocChu: '600 Mb/s', day: false },
  { ten: 'Cáp xoắn', tam: 100, tamChu: '100 m', toc: 1000, tocChu: '1 Gb/s', day: true },
  { ten: 'Cáp quang', tam: 40000, tamChu: '40 km', toc: 10000, tocChu: '10 Gb/s', day: true },
  { ten: '4G, 5G', tam: 5000, tamChu: '5 km tới trạm', toc: 1000, tocChu: '1 Gb/s', day: false },
  { ten: 'Vệ tinh', tam: Infinity, tamChu: 'rất xa', toc: 100, tocChu: '100 Mb/s', day: false },
]
export const VIEC: readonly { a: [string, string]; b: [string, string]; xa: number; xaChu: string; toc: number; tocChu: string; khongDay: boolean; vi: string }[] = [
  { a: ['dienThoai', 'Điện thoại'], b: ['mayQuet', 'Máy tính tiền'], xa: 0.04, xaChu: '4 cm', toc: 0.1, tocChu: '0,1 Mb/s', khongDay: true, vi: 'Phải chạm sát mới nhận nên khó bị lấy tiền từ xa.' },
  { a: ['dienThoai', 'Điện thoại'], b: ['taiNghe', 'Tai nghe'], xa: 2, xaChu: '2 m', toc: 0.3, tocChu: '0,3 Mb/s', khongDay: true, vi: 'Đủ cho âm thanh và ít tốn pin.' },
  { a: ['router', 'Hộp Wi-Fi'], b: ['tivi', 'Tivi'], xa: 15, xaChu: '15 m', toc: 25, tocChu: '25 Mb/s', khongDay: true, vi: 'Đủ nhanh cho phim, đi khắp nhà không vướng dây.' },
  { a: ['switch', 'Phòng máy 1'], b: ['switch', 'Phòng máy 2'], xa: 80, xaChu: '80 m', toc: 1000, tocChu: '1 Gb/s', khongDay: false, vi: 'Rẻ, dễ lắp, chạy ổn định trong tòa nhà.' },
  { a: ['nhaMay', 'Chi nhánh 1'], b: ['nhaMay', 'Chi nhánh 2'], xa: 30000, xaChu: '30 km', toc: 10000, tocChu: '10 Gb/s', khongDay: false, vi: 'Đi xa, rất nhanh, không bị nhiễu điện từ.' },
  { a: ['oto', 'Trên ô tô'], b: ['wifi', 'Trạm phát sóng'], xa: 2000, xaChu: '2 km', toc: 10, tocChu: '10 Mb/s', khongDay: true, vi: 'Xe chạy tới đâu cũng có trạm gần đó nối tiếp.' },
  { a: ['nguoi', 'Tàu ngoài khơi'], b: ['nha', 'Đất liền'], xa: 500000, xaChu: '500 km', toc: 1, tocChu: '1 Mb/s', khongDay: true, vi: 'Giữa biển không có trạm, chỉ vệ tinh phủ tới.' },
]
/** Kết quả xét một đường truyền sau `n` điều kiện (1 tầm, 2 dây, 3 tốc độ): '' là còn hợp. */
export function xet(v: number, d: number, n: number): '' | 'quá ngắn' | 'vướng dây' | 'quá chậm' {
  const [V, D] = [VIEC[v], DUONG[d]]
  if (n >= 1 && D.tam < V.xa) return 'quá ngắn'
  if (n >= 2 && V.khongDay && D.day) return 'vướng dây'
  return n >= 3 && D.toc < V.toc ? 'quá chậm' : ''
}
/** Đường có tầm gần nhất mà vẫn đủ mọi điều kiện (danh sách xếp từ gần tới xa). */
export const chonDuong = (v: number): number => DUONG.findIndex((_, d) => xet(v, d, 3) === '')
function keDuong(p: Params): Canh[] {
  const V = VIEC[p.viec]
  const k = chonDuong(p.viec)
  const c = { loai: 'duong' as const, viec: p.viec }
  const phu = (n: number, dang = -1): PhuKe => ({ bang: { dau: ['Đường truyền', 'Tầm', 'Tốc độ', 'Hợp không?'], hang: DUONG.map((d, i) => { const x = xet(p.viec, i, n); return [d.ten, d.tamChu, d.tocChu, n === 0 ? '...' : x ? `✗ ${x}` : i === dang ? '✓ chọn' : 'được'] }), dang } })
  return [
    { ...c, nhan: 'Cần nối', chu: `Hai đầu cách nhau ${V.xaChu}, cần khoảng ${V.tocChu}${V.khongDay ? ', không được vướng dây' : ''}.`, phu: phu(0) },
    { ...c, nhan: 'Đủ xa?', chu: `Gạch những đường có tầm dưới ${V.xaChu}.`, phu: phu(1) },
    { ...c, nhan: 'Có dây?', chu: V.khongDay ? 'Việc này phải không dây. Gạch các loại cáp.' : 'Hai đầu đứng yên nên dùng cáp cũng được. Không gạch thêm.', phu: phu(2) },
    { ...c, nhan: 'Đủ nhanh?', chu: `Gạch những đường chậm hơn ${V.tocChu}.`, phu: phu(3) },
    { ...c, chon: k, nhan: DUONG[k].ten, chu: `Còn lại nhiều đường thì lấy đường tầm gần nhất. ${V.vi}`, phu: phu(3, k) },
  ]
}
export const SO_MAY = 5
export const KIEU = ['Tuyến', 'Vòng', 'Sao']
/** Các dây nối: chỉ số máy 0–4, với kiểu sao thì 5 là thiết bị ở giữa. Dây thứ i là phần tử i. */
export const dayNoi = (kieu: number): [number, number][] => kieu === 0 ? [[0, 1], [1, 2], [2, 3], [3, 4]] : kieu === 1 ? [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]] : [0, 1, 2, 3, 4].map((i): [number, number] => [i, SO_MAY])
/** Các nhóm máy còn liên lạc được với nhau. `dut`: 0 không hỏng, 1–4 đứt dây, 5 hỏng thiết bị ở giữa (chỉ kiểu sao có). */
export function nhomMay(kieu: number, dut: number): number[][] {
  const con = dayNoi(kieu).filter((d, i) => i !== dut - 1 && !(dut === 5 && d[1] === SO_MAY))
  const cha = Array.from({ length: SO_MAY + 1 }, (_, i) => i)
  const goc = (x: number): number => (cha[x] === x ? x : goc(cha[x]))
  for (const [a, b] of con) cha[goc(a)] = goc(b)
  const nhom = new Map<number, number[]>()
  for (let i = 0; i < SO_MAY; i++) nhom.set(goc(i), [...(nhom.get(goc(i)) ?? []), i])
  return [...nhom.values()]
}
function keKieu(p: Params): Canh[] {
  const { kieu, dut } = p
  const c = { loai: 'kieu' as const, kieu }
  const phu = (d: number): PhuKe => ({ bang: { dau: ['Kiểu', 'Số dây', 'Nhóm còn liên lạc'], hang: KIEU.map((k, i) => [k, kFor(i), d < 0 ? '...' : nhomMay(i, d).map((g) => g.map((x) => x + 1).join(' ')).join(' | ')]), dang: kieu } })
  const kFor = (i: number) => String(dayNoi(i).length)
  const gt = ['Kiểu tuyến: mọi máy bám vào một đường trục chung. Nay ít dùng, còn thấy giữa các tầng.', 'Kiểu vòng: mỗi máy nối với hai máy bên cạnh thành một vòng. Hiện nay ít dùng.', 'Kiểu sao: máy nào cũng nối về một Switch ở giữa. Đây là kiểu phổ biến nhất.'][kieu]
  const ds: Canh[] = [
    { ...c, nhan: KIEU[kieu], chu: gt, phu: phu(-1) },
    { ...c, duongDi: true, nhan: 'Bình thường', chu: `Máy 1 gửi cho máy 4: ${['đi dọc theo đường trục', 'đi theo vòng, qua máy 5 là gần nhất', 'đi qua Switch rồi tới nơi'][kieu]}.`, phu: phu(0) },
  ]
  if (dut === 0) return ds
  if (dut === 5 && kieu !== 2) return [...ds, { ...c, nhan: 'Không có', chu: 'Kiểu này không có thiết bị ở giữa nên không hỏng chỗ đó được. Hãy chọn một dây.', phu: phu(0) }]
  const nhom = nhomMay(kieu, dut)
  const ket = dut === 5 ? 'Cả năm máy mất liên lạc. Thiết bị ở giữa là điểm yếu của kiểu sao.'
    : kieu === 0 ? `Mạng tách làm hai phần: ${nhom.map((g) => (g.length === 1 ? `máy ${g[0] + 1}` : `máy ${g[0] + 1} đến ${g.at(-1)! + 1}`)).join(' và ')}.`
    : kieu === 1 ? 'Tín hiệu đi vòng theo hướng còn lại nên năm máy vẫn liên lạc được.'
    : `Chỉ máy ${dut} bị mất mạng. Bốn máy còn lại vẫn chạy như thường.`
  return [...ds, { ...c, dut, nhan: 'Có chỗ hỏng', chu: dut === 5 ? 'Switch ở giữa bị hỏng. Máy nào còn liên lạc được?' : `Dây ${dut} bị đứt. Máy nào còn liên lạc được với nhau?`, phu: phu(0) }, { ...c, dut, hien: true, nhan: 'Hậu quả', chu: ket, phu: phu(dut) }]
}
export const CONG = 24
export const VAN_PHONG = 5
/** Số bộ chia 24 cổng cho một phòng: mỗi bộ dành một cổng để nối lên. */
export const soChia = (may: number): number => Math.ceil(may / (CONG - 1))
/** Số cổng cần ở Switch trung tâm: các bộ chia của mọi phòng, văn phòng và router. */
export const congTrung = (phong: number, may: number): number => phong * soChia(may) + 2
export const coSwitch = (can: number): number => [8, 16, 24].find((x) => x >= can)!
function keTk(p: Params): Canh[] {
  const chia = soChia(p.may)
  const can = congTrung(p.phong, p.may)
  const tong = p.phong * p.may + VAN_PHONG
  const c = { loai: 'tk' as const, phong: p.phong, may: p.may, chia }
  const phu = (dang: number): PhuKe => ({ buoc: { buoc: ['Khảo sát: có bao nhiêu máy, đặt ở đâu', 'Thiết kế logic: chọn kiểu nối', 'Thiết kế vật lí: chọn thiết bị, dây', 'Chọn hệ điều hành mạng'], dang } })
  return [
    { ...c, buocTk: 1, nhan: 'Khảo sát', chu: `${p.phong} × ${p.may} máy ở phòng máy và ${VAN_PHONG} máy văn phòng. Tổng cộng ${tong} máy.`, phu: phu(1) },
    { ...c, buocTk: 2, nhan: 'Logic', chu: 'Chọn kiểu sao nhiều tầng: máy nối về bộ chia của phòng, các phòng nối về trung tâm.', phu: phu(2) },
    { ...c, buocTk: 3, nhan: 'Bộ chia', chu: `Bộ chia ${CONG} cổng dành 1 cổng nối lên, còn ${CONG - 1} cổng. ${p.may} máy cần ${chia} bộ mỗi phòng.`, phu: phu(3) },
    { ...c, buocTk: 4, nhan: 'Trung tâm', chu: `Cần ${p.phong} × ${chia} + 2 = ${can} cổng, tính cả văn phòng và router. Mua Switch ${coSwitch(can)} cổng.`, phu: phu(3) },
    { ...c, buocTk: 4, nhan: 'Hệ điều hành', chu: `${tong} máy thì nên lập miền (domain): một máy chủ giữ tài khoản chung cho cả trường.`, phu: phu(4) },
    { ...c, buocTk: 5, nhan: 'Phân đoạn', chu: 'Mỗi phòng là một phần riêng. Phòng này hỏng thì phòng khác vẫn chạy.', phu: phu(4) },
  ]
}
export function init(p: Params): KeVaChoi<Canh> {
  return moKe<Canh>([keHub, keRa, keDuong, keKieu, keTk][p.buoc](p))
}
/** Làm đứt hoặc nối lại một dây: nhảy tới cảnh hậu quả luôn. */
export function capNhat(s: KeVaChoi<Canh>, p: Params): void {
  if (p.buoc !== BUOC.kieu) return
  s.canh = init(p).canh
  s.tong = s.canh.length
  s.i = s.tong - 1
  s.t = s.i * NHIP_KE
}
/** Bấm vào máy, dây hoặc thiết bị ở bước Kiểu nối thì làm hỏng (hoặc sửa) chỗ đó; ở bước Hub thì chọn máy nhận. */
export function bamVat(p: Params, k: string): Params | null {
  if (p.buoc === BUOC.hub && /^m[1-3]$/.test(k)) return { ...p, toi: Number(k[1]) - 1 }
  if (p.buoc !== BUOC.kieu) return null
  const d = k === 'h' ? 5 : /^d[1-4]$/.test(k) ? Number(k[1]) : 0
  return d ? { ...p, dut: p.dut === d ? 0 : d } : null
}
