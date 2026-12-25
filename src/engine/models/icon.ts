// Bộ icon tự vẽ của Lăng Kính: mỗi icon là vài nét trên khung 24 × 24. Thuần dữ liệu, views/Icon.tsx lo việc hiện ra.
// Quy định: không dùng emoji hay kí hiệu Unicode (▶ ✎ ☀...) làm icon, vì mỗi điện thoại tự thay bằng hình riêng của máy.
// Cần icon mới thì thêm một dòng ở đây. src/icon.test.ts canh việc này.

/** Tông màu tô, lấy từ biến CSS trong styles/icon.css. */
export type TongMau = 'vang' | 'do' | 'luc' | 'lam' | 'tim' | 'troi' | 'trang'
export interface NetIcon {
  /** net: nét không tô · khoi: viền và tô · manh: như khoi, viền mảnh · vach: nét có màu · cham: chấm đặc. */
  kieu: 'net' | 'khoi' | 'manh' | 'vach' | 'cham'
  d: string
  mau?: TongMau
  /** Độ dày nét nếu khác mặc định. */
  day?: number
}
export interface HinhIcon {
  net: readonly NetIcon[]
  /** Lật trái phải: icon này là bản soi gương của icon kia. */
  lat: boolean
}

const net = (d: string, day?: number): NetIcon => ({ kieu: 'net', d, day })
const khoi = (mau: TongMau, d: string): NetIcon => ({ kieu: 'khoi', mau, d })
const manh = (mau: TongMau, d: string): NetIcon => ({ kieu: 'manh', mau, d })
const vach = (mau: TongMau, d: string): NetIcon => ({ kieu: 'vach', mau, d })
const cham = (d: string): NetIcon => ({ kieu: 'cham', d })
const tron = (x: number, y: number, r: number): string => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`
/** Hình chữ nhật bo góc `b`. */
const hop = (x: number, y: number, w: number, h: number, b: number): string => {
  const g = (dx: number, dy: number) => `a${b} ${b} 0 0 1 ${dx} ${dy}`
  return `M${x + b} ${y}h${w - 2 * b}${g(b, b)}v${h - 2 * b}${g(-b, b)}h${2 * b - w}${g(-b, -b)}v${2 * b - h}${g(b, -b)}z`
}
const lat = (ds: readonly NetIcon[]) => ({ lat: ds })

const BO = {
  // Chạy mô phỏng
  chay: [khoi('luc', 'M7 5.2c0-1.2 1.3-1.9 2.3-1.3l10.2 6.8c.9.6.9 2 0 2.6L9.3 20.1c-1 .6-2.3-.1-2.3-1.3z')],
  tamDung: [khoi('vang', hop(5, 4, 5, 16, 1.8)), khoi('vang', hop(14, 4, 5, 16, 1.8))],
  lui: [khoi('lam', 'M19 6.2v11.6c0 1-1.1 1.6-1.9 1L9 13.1c-.7-.5-.7-1.7 0-2.2l8.1-5.7c.8-.6 1.9 0 1.9 1z'), net('M5 5v14', 2.6)],
  tien: lat([khoi('lam', 'M19 6.2v11.6c0 1-1.1 1.6-1.9 1L9 13.1c-.7-.5-.7-1.7 0-2.2l8.1-5.7c.8-.6 1.9 0 1.9 1z'), net('M5 5v14', 2.6)]),
  datLai: [net('M5.5 9.3A7.5 7.5 0 1 1 4.7 14.6'), net('M5 4v5.5h5.5'), khoi('vang', tron(12, 13, 2.2))],
  hoanTac: [net('M9 4.5L4 9.5l5 5'), net('M4.5 9.5H14a5.2 5.2 0 0 1 0 10.4h-3.5')],
  // Dấu dùng chung
  dong: [net('M6 6l12 12M18 6L6 18', 2.8)],
  dung: [net('M4.5 12.8l4.9 4.9L19.5 7', 2.8)],
  them: [net('M12 5v14M5 12h14', 2.8)],
  bot: [net('M5 12h14', 2.8)],
  trai: [net('M15 5.5L8.5 12l6.5 6.5', 2.6)],
  phai: [net('M9 5.5l6.5 6.5L9 18.5', 2.6)],
  xuong: [net('M5.5 9l6.5 6.5L18.5 9', 2.6)],
  tangDan: [khoi('luc', 'M12 5.5l8 12.5H4z')],
  giamDan: [khoi('do', 'M12 18.5L4 6h16z')],
  thuanNghich: [net('M3 9.5h17l-5-5M21 14.5H4l5 5')],
  tim: [khoi('troi', tron(10.5, 10.5, 7)), net('M15.7 15.7L21 21', 2.8)],
  // Nhãn và thông báo
  banNhap: [khoi('vang', 'M4 20l1.1-4.4L16 4.7a2 2 0 0 1 2.8 0l.5.5a2 2 0 0 1 0 2.8L8.4 18.9z'), net('M14.3 6.4l3.3 3.3')],
  sanTao: [khoi('vang', 'M12 3a9 9 0 0 0 0 18c1.6 0 2.3-1 2.1-2.2-.2-1.6.7-2.6 2.3-2.6H18a3 3 0 0 0 3-3C21 7.4 17 3 12 3z'), manh('do', tron(7.6, 12.6, 1.5)), manh('lam', tron(10.4, 7.8, 1.5)), manh('luc', tron(15.6, 8.6, 1.5))],
  banMoi: [khoi('vang', 'M10 3.5l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z'), khoi('do', 'M18.5 14.5l.95 2.55 2.55.95-2.55.95-.95 2.55-.95-2.55-2.55-.95 2.55-.95z'), net('M19 3v4M17 5h4')],
  sanSang: [khoi('luc', 'M7 18.5a4.5 4.5 0 0 1-.6-8.95 6 6 0 0 1 11.4 1A4 4 0 0 1 17.5 18.5z'), net('M9 13.3l2.3 2.3 4-4.2')],
  canhBao: [khoi('vang', 'M10.3 4.3L2.9 17.3a2 2 0 0 0 1.7 3h14.8a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z'), net('M12 9.3v4.4', 2.4), cham(tron(12, 17, 1.3))],
  dunNong: [khoi('do', 'M12 2.5c.6 3.5 6.3 5.9 6.3 11.7a6.3 6.3 0 0 1-12.6 0c0-2.6 1.2-4.2 2.6-5.5.2 1.5.8 2.3 1.7 2.7-.4-3 .3-6.5 2-8.9z'), manh('vang', 'M12 13c1.5 1.2 2.5 2.3 2.5 3.9a2.5 2.5 0 0 1-5 0c0-1.6 1-2.7 2.5-3.9z')],
  khamPha: [khoi('vang', 'M12 3L14.7 8.88L21.13 9.63L16.37 14.02L17.64 20.37L12 17.2L6.36 20.37L7.63 14.02L2.87 9.63L9.3 8.88z')],
  dongHoCat: [khoi('vang', 'M7.5 3.5v2.7c0 2.7 3.3 3.8 3.3 5.8s-3.3 3.1-3.3 5.8v2.7h9v-2.7c0-2.7-3.3-3.8-3.3-5.8s3.3-3.1 3.3-5.8V3.5z'), net('M5.5 3.3h13M5.5 20.7h13', 2.4)],
  // Đầu trang và lúc giảng
  caiDat: [khoi('tim', 'M10.3 2.5h3.4l.6 2.6 1.9.8 2.3-1.4 2.4 2.4-1.4 2.3.8 1.9 2.6.6v3.4l-2.6.6-.8 1.9 1.4 2.3-2.4 2.4-2.3-1.4-1.9.8-.6 2.6h-3.4l-.6-2.6-1.9-.8-2.3 1.4-2.4-2.4 1.4-2.3-.8-1.9-2.6-.6v-3.4l2.6-.6.8-1.9-1.4-2.3 2.4-2.4 2.3 1.4 1.9-.8z'), khoi('trang', tron(12, 13.4, 3))],
  mayChieu: [khoi('troi', hop(3.5, 4, 17, 11, 0.5)), net('M2 4h20', 2.6), net('M12 15v3M8 21.3l4-3.3 4 3.3'), vach('do', 'M7 11.5l3.2-3 2.6 1.8L17 7.5')],
  amThanh: [khoi('vang', 'M3.5 9.3h3.7L12 5v14l-4.8-4.3H3.5z'), net('M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.2a8.2 8.2 0 0 1 0 11.6')],
  phimTat: [khoi('trang', hop(2, 6, 20, 12.5, 2.5)), net('M6 10h.01M10 10h.01M14 10h.01M18 10h.01', 2.4), net('M7.5 14.5h9')],
  butVe: [khoi('do', 'M4 20l1.1-4.4L16 4.7a2 2 0 0 1 2.8 0l.5.5a2 2 0 0 1 0 2.8L8.4 18.9z'), net('M14.3 6.4l3.3 3.3M13 20.5h7.5')],
  muiTen: [net('M5 19L19 5M10 5h9v9', 2.6)],
  khoanh: [vach('do', 'M3 12a9 6.5 0 1 0 18 0a9 6.5 0 1 0 -18 0z')],
  thungRac: [khoi('do', 'M6 8l1 12.5h10L18 8z'), net('M4 7.5h16M9.5 7V3.8h5V7M10.3 11.5v5.2M13.7 11.5v5.2')],
  // Năm tia của trang bài
  xem: [khoi('trang', 'M1.8 12S5.6 5.3 12 5.3 22.2 12 22.2 12 18.4 18.7 12 18.7 1.8 12 1.8 12z'), khoi('lam', tron(12, 12, 3.4)), cham(tron(12, 12, 1.3))],
  thu: [net('M3 8h18M3 16h18'), khoi('vang', tron(8.5, 8, 3)), khoi('lam', tron(15.5, 16, 3))],
  hieu: [khoi('troi', 'M12 6.5C10 5 7 4.6 2.8 5v13.5c4.2-.4 7.2 0 9.2 1.5 2-1.5 5-1.9 9.2-1.5V5C17 4.6 14 5 12 6.5z'), net('M12 6.5V20M6 9.3c1.3 0 2.3.2 3.2.6M6 13c1.3 0 2.3.2 3.2.6M18 9.3c-1.3 0-2.3.2-3.2.6')],
  kiemTra: [khoi('trang', hop(4.5, 4.2, 15, 17, 2.5)), khoi('vang', hop(8.8, 2.3, 6.4, 4, 1.4)), net('M8.3 13.7l2.7 2.7 4.9-5.3', 2.4)],
  // Môn học
  vatly: [net('M2 12A10 4.2 0 1 0 22 12A10 4.2 0 1 0 2 12z'), net('M7 3.34A10 4.2 60 1 0 17 20.66A10 4.2 60 1 0 7 3.34z'), net('M17 3.34A10 4.2 120 1 0 7 20.66A10 4.2 120 1 0 17 3.34z'), khoi('lam', tron(12, 12, 2.4))],
  hoahoc: [khoi('trang', 'M9.8 3v6.2L4.3 18.7A1.7 1.7 0 0 0 5.8 21.3h12.4a1.7 1.7 0 0 0 1.5-2.6L14.2 9.2V3z'), manh('luc', 'M7.2 14.7h9.6l2.3 4.1a1 1 0 0 1-.9 1.5H5.8a1 1 0 0 1-.9-1.5z'), net('M8.3 3h7.4'), cham(tron(10.3, 17.6, 1)), cham(tron(13.8, 16.8, 0.8))],
  sinhhoc: [khoi('luc', 'M5 19C3.5 10.5 9.5 4 20 4c0 10.5-5.5 17-15 15z'), net('M3.5 21.5C6.5 16 10.5 12 15.5 8.8M10 13v-3M8 16h4.5')],
  toan: [khoi('tim', 'M3.5 20.5V4.8c0-.9 1-1.3 1.6-.7l14.8 14.8c.6.6.2 1.6-.7 1.6z'), khoi('trang', 'M7.8 16.3v-4l4 4z'), net('M14.5 3.5v6M11.5 6.5h6', 2.4)],
  tin: [khoi('lam', hop(4, 4.5, 16, 11.5, 2)), net('M2 19.8h20', 2.6), net('M10 8l-2.3 2.3L10 12.5M14 8l2.3 2.3-2.3 2.2')],
  // Hộp đồ trong sân sáng tạo
  hop: [khoi('vang', 'M12 2.8l8.2 4.5v9.4L12 21.2l-8.2-4.5V7.3z'), net('M3.8 7.3L12 11.9l8.2-4.6M12 11.9v9.3')],
  doiCho: [net('M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3')],
  tay: [khoi('vang', 'M9 13V4.7a1.8 1.8 0 0 1 3.6 0V10l5.2.95c1.6.3 2.5 1.6 2.3 3.1l-.6 4a3.7 3.7 0 0 1-3.7 3.15H12.2c-1.2 0-2.3-.5-3.1-1.4L4.6 15c-1.3-1.6.6-3.5 2.2-2.4z')],
  congTac: [khoi('luc', hop(2.2, 6.5, 19.6, 11, 5.5)), khoi('trang', tron(16.3, 12, 3.1))],
  den: [khoi('vang', 'M12 2.8a6.5 6.5 0 0 0-4 11.6c.9.8 1.3 1.6 1.3 2.6h5.4c0-1 .4-1.8 1.3-2.6A6.5 6.5 0 0 0 12 2.8z'), net('M9.7 20.8h4.6')],
  denTat: [khoi('trang', 'M12 2.8a6.5 6.5 0 0 0-4 11.6c.9.8 1.3 1.6 1.3 2.6h5.4c0-1 .4-1.8 1.3-2.6A6.5 6.5 0 0 0 12 2.8z'), net('M9.7 20.8h4.6M4 4l16 15')],
  xayThem: [khoi('lam', hop(3.5, 7, 10, 14, 1.5)), net('M6.8 11h.01M10.2 11h.01M6.8 14.5h.01M10.2 14.5h.01', 2.4), net('M7 21v-2.5h3V21'), net('M18.5 4v6M15.5 7h6', 2.4)],
  botTang: [khoi('lam', hop(3.5, 7, 10, 14, 1.5)), net('M6.8 11h.01M10.2 11h.01M6.8 14.5h.01M10.2 14.5h.01', 2.4), net('M7 21v-2.5h3V21'), net('M15.5 7h6', 2.4)],
  xoay: [net('M18.5 9.3A7.5 7.5 0 1 0 19.3 14.6'), net('M19 4v5.5h-5.5'), khoi('vang', hop(9.7, 10.7, 4.6, 4.6, 1))],
  dao: [khoi('troi', 'M2.5 19.5c2.2-1.6 4-1.6 6.3 0 2.2 1.6 4.2 1.6 6.4 0 2.3-1.6 4.1-1.6 6.3 0'), khoi('vang', 'M5.5 17.5c1.2-3 3.6-4.5 6.5-4.5s5.3 1.5 6.5 4.5'), net('M12 13c-.1-3 .4-5 1.5-7'), khoi('luc', 'M13.5 6c-2.3-2.6-5.3-2.4-7 .2 2.5-.6 4.8-.4 7-.2zM13.5 6c1.5-2.8 4.7-3.2 6.9-1-2.5.1-4.9.3-6.9 1z')],
  cau: [net('M3 18.5h18M4.5 21V8.5M19.5 21V8.5M4.5 9.5c3.5 6.5 11.5 6.5 15 0'), net('M9 13.3v5M12 14.3v4M15 13.3v5', 1.6)],
  duyetRong: [khoi('troi', tron(12, 12, 9.5)), khoi('lam', tron(12, 12, 5.6)), khoi('vang', tron(12, 12, 1.9))],
  duyetSau: [net('M7 5h9v6.5H8.5V18'), net('M5 15.8L8.5 19.5l3.5-3.7'), khoi('vang', tron(5.5, 5, 2.6))],
  mayTinh: [khoi('lam', hop(3, 3.5, 18, 12.5, 2)), net('M12 16v4M7.5 20.5h9')],
  dienThoai: [khoi('luc', hop(6.5, 2.2, 11, 19.6, 2.6)), net('M10.5 18.5h3')],
  boDinhTuyen: [khoi('tim', hop(2.5, 12.5, 19, 7.5, 2)), net('M7 12.5V7M17 12.5V7'), net('M9.3 6.5a3.8 3.8 0 0 1 5.4 0'), cham(tron(6.7, 16.3, 1.2)), cham(tron(10.5, 16.3, 1.2))],
  noiDay: [net('M6.5 16.5c0-7 11-2 11-9'), khoi('vang', hop(3, 16, 7, 5, 1.2)), khoi('lam', hop(14, 3, 7, 5, 1.2))],
  guiThu: [khoi('trang', hop(2.5, 5, 19, 14, 2.2)), net('M3.5 6.8l8.5 6.7 8.5-6.7')],
  diToi: [khoi('luc', 'M12 2.8l7.5 8.4h-4.2v9.3H8.7v-9.3H4.5z')],
  quayPhai: [net('M4.5 18v-4.5a7 7 0 0 1 14 0v2'), net('M15 13l3.5 3.5L22 13')],
  quayTrai: lat([net('M4.5 18v-4.5a7 7 0 0 1 14 0v2'), net('M15 13l3.5 3.5L22 13')]),
  doiMau: [khoi('trang', tron(12, 12, 9)), khoi('tim', 'M12 3a9 9 0 0 1 0 18z')],
  // Công cụ đồ thị
  doThi: [net('M4 3v17h17'), vach('tim', 'M7 6.5c1.5 12 8.5 12 11.5-1.5'), manh('vang', tron(12.2, 14.8, 1.9))],
  truc2d: [net('M12 21.5V2.5M2.5 17h19'), vach('do', 'M5.5 4.5c2 13 11 13 13 0')],
  truc3d: [khoi('lam', 'M12 2.8l8.2 4.5v9.4L12 21.2l-8.2-4.5V7.3z'), net('M3.8 7.3L12 11.9l8.2-4.6M12 11.9v9.3')],
  phongTo: [khoi('troi', tron(10.5, 10.5, 7)), net('M15.7 15.7L21 21', 2.8), net('M10.5 7.8v5.4M7.8 10.5h5.4')],
  thuNho: [khoi('troi', tron(10.5, 10.5, 7)), net('M15.7 15.7L21 21', 2.8), net('M7.8 10.5h5.4')],
  veGiua: [net('M12 2.5V7M12 17v4.5M2.5 12H7M17 12h4.5'), khoi('vang', tron(12, 12, 5)), cham(tron(12, 12, 1.3))],
  tiepTuyen: [net('M3 5.5c2 13.5 13 15 18 5'), vach('do', 'M2.5 12.5L20.5 21'), khoi('vang', tron(10.7, 16.2, 2.3))],
  dienTich: [khoi('luc', 'M6.5 19.5V11C9 4.5 13.5 5.5 17.5 12v7.5z'), net('M2.5 19.5h19')],
  bangSo: [khoi('trang', hop(3, 4, 18, 16, 2.5)), net('M3 9.5h18M10 4v16'), net('M3 14.7h18', 1.4)],
  luuAnh: [net('M4 15.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3.5'), khoi('lam', 'M9.7 3h4.6v6.5h3.7L12 16 6 9.5h3.7z')],
  matCat: [net('M12 2.5l7.5 4v11L12 21.5l-7.5-4v-11z'), khoi('vang', 'M1.8 12L12 7.5 22.2 12 12 16.5z')],
  tuGo: [khoi('trang', hop(2, 5, 20, 14, 3)), net('M6 9.5l4 5.5M10 9.5L6 15M13.5 11h5M13.5 14h5')],
  // Bộ bài
  ghim: [khoi('do', 'M8.6 3h6.8l-.9 5.8 3.5 3.3v2.2H6v-2.2l3.5-3.3z'), net('M12 14.5v7', 2.4)],
  keoXep: [net('M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01', 3.4)],
  gopY: [khoi('vang', 'M6 3.5h12a3 3 0 0 1 3 3v7.6a3 3 0 0 1-3 3h-5.2l-4.6 4v-4H6a3 3 0 0 1-3-3V6.5a3 3 0 0 1 3-3z'), manh('do', 'M12 14.1c-2.3-1.5-4.2-2.9-4.2-4.8a2.2 2.2 0 0 1 4.2-1a2.2 2.2 0 0 1 4.2 1c0 1.9-1.9 3.3-4.2 4.8z')],
  hoi: [net('M8.2 8.6a3.8 3.8 0 1 1 5.9 3.2c-1.4.95-2.1 1.7-2.1 3.2', 2.6), cham(tron(12, 19, 1.7))],
  // Góc lập trình
  xoaLui: [khoi('do', 'M8.6 5.5H20a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H8.6L2.5 12z'), net('M11.5 9.3l5.4 5.4M16.9 9.3l-5.4 5.4', 2.2)],
  chuHoa: [khoi('trang', 'M12 3.5l8 8.5h-4.3v7.5H8.3V12H4z')],
  thutVao: [net('M3 12h13.5M12 7l5 5-5 5', 2.4), net('M21 5v14', 2.6)],
  muiLen: [net('M12 19.5V5M6 11l6-6 6 6', 2.4)],
  muiXuong: [net('M12 4.5V19M6 13l6 6 6-6', 2.4)],
  xuongHang: [net('M20 5v6.5a3 3 0 0 1-3 3H4.5M9 9.5l-5 5 5 5', 2.6)],
  tungBuoc: [khoi('vang', 'M7.2 2.8c2.3 0 3.4 2 3.4 4.4 0 1.8-.6 3-.9 4.6H5.2C5 10.200 4 9 4 7.200c0-2.400 1-4.400 3.200-4.400z'), khoi('vang', 'M16.800 7.300c2.200 0 3.200 2 3.200 4.300 0 1.900-1 3-1.200 4.600h-4.400c-.3-1.600-.9-2.700-.9-4.600 0-2.300 1.100-4.300 3.300-4.300z'), net('M5.500 14.700h4M14.700 19.200h3.900', 3)],
  chepLai: [khoi('trang', hop(3.500, 7.500, 12, 13.500, 2)), khoi('lam', hop(8.500, 3, 12, 13.500, 2))],
  muiDai: [net('M2 12h20M16 6.5l6 5.5-6 5.5', 1.8)],
} satisfies Record<string, readonly NetIcon[] | { lat: readonly NetIcon[] }>

export type TenIcon = keyof typeof BO
export const CAC_ICON = Object.keys(BO) as TenIcon[]
export function layIcon(ten: TenIcon): HinhIcon {
  const h = BO[ten]
  return 'lat' in h ? { net: h.lat, lat: true } : { net: h, lat: false }
}
