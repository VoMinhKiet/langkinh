// NHAP-AI, CHƯA ĐƯỢC LUẬT SƯ DUYỆT: nội dung các trang chính sách. Thuần TS, không React.
// Viết theo đúng app hiện tại: không tài khoản, không thanh toán, không máy chủ riêng, không email, không quảng cáo, không theo dõi.
// Chỗ duy nhất gửi dữ liệu đi là form Góp ý (gopY.ts), và chỉ khi người dùng bấm gửi.
// Thêm bất kỳ tính năng nào trong số đó thì phải sửa các trang này TRƯỚC khi mở tính năng.
// Thông tin đơn vị và điều kiện chờ quyết định nằm ở thongTinDonVi.ts.
import { KHOA_LUU } from './duLieuMay.ts'
import { DIEU_KIEN_HOAN_TIEN, DON_VI, NGAY_AP_DUNG, NOI_DAT_TRANG, SAP_CO, type TruongThongTin } from './thongTinDonVi.ts'

/** Một khối nội dung trong trang. */
export type KhoiNoiDung =
  | { kieu: 'doan'; chu: string }
  | { kieu: 'danh-sach'; muc: readonly string[] }
  | { kieu: 'bang'; tenBang: string; cot: readonly [string, string]; hang: readonly (readonly [string, string])[] }
  | { kieu: 'thong-tin'; truong: readonly TruongThongTin[] }
  | { kieu: 'lien-ket'; chu: string; url: string }
  /** Nút xóa các lựa chọn đã lưu trên máy. */
  | { kieu: 'xoa-du-lieu' }
  /** Danh sách phần mềm nguồn mở và nguyên văn giấy phép (xem giayPhep.ts). */
  | { kieu: 'giay-phep' }

export interface MucNoiDung {
  tieuDe: string
  khoi: readonly KhoiNoiDung[]
}

export interface TrangPhapLy {
  slug: string
  tieuDe: string
  /** Tên ngắn dùng ở chân trang. */
  tenNgan: string
  /** Ngày bắt đầu áp dụng, dạng 24/12/2026, hoặc SAP_CO nếu chưa có. */
  ngayApDung: string
  /** Ý chính, đọc trong vài giây. */
  tomTat: string
  muc: readonly MucNoiDung[]
}

const doan = (chu: string): KhoiNoiDung => ({ kieu: 'doan', chu })
const ds = (...muc: string[]): KhoiNoiDung => ({ kieu: 'danh-sach', muc })

const BAO_MAT: TrangPhapLy = {
  slug: 'bao-mat',
  tieuDe: 'Chính sách bảo mật',
  tenNgan: 'Bảo mật',
  ngayApDung: NGAY_AP_DUNG,
  tomTat: 'Lăng Kính không hỏi tên, email hay trường của bạn. App nhớ vài lựa chọn, lớp đã chọn, ba bài vừa mở và các bài bạn tự đóng dấu "Đã xong" ngay trên máy đang dùng. Chỉ khi bạn bấm gửi ở form Góp ý thì câu trả lời mới được gửi đi.',
  muc: [
    {
      tieuDe: 'App có thu thập thông tin cá nhân không?',
      khoi: [
        doan('App không hỏi thông tin cá nhân. Bạn mở app là dùng được, không cần tài khoản và không phải điền biểu mẫu nào. App không có quảng cáo và không gắn công cụ theo dõi hay thống kê người dùng.'),
        doan('Chữ gõ vào ô tìm bài và số nhập vào mô phỏng chỉ được xử lý trong trình duyệt. App không lưu lại và không gửi đi.'),
        doan('Trang chủ hỏi bạn muốn xem lớp mấy để chỉ hiện bài của lớp đó. Câu trả lời nằm trên máy của bạn, đổi hoặc xóa lúc nào cũng được.'),
      ],
    },
    {
      tieuDe: 'Form Góp ý gửi đi những gì?',
      khoi: [
        doan('Góp ý hay không là tùy bạn. Khi bạn bấm gửi, app gửi đúng những gì bạn thấy trong form: mức độ thích, các ý đã chọn và phần bạn tự viết. Trước khi bấm gửi thì chưa có gì rời khỏi máy.'),
        doan('Form không hỏi tên, email, lớp hay trường. Vì người làm Lăng Kính đọc được phần tự viết, bạn đừng ghi tên, số điện thoại hay chuyện riêng vào đó.'),
        doan('Câu trả lời được lưu trong Google Biểu mẫu và bảng tính của người làm Lăng Kính, kèm thời điểm gửi, và chỉ dùng để sửa app. Lúc gửi, trình duyệt kết nối tới Google nên Google nhận được địa chỉ IP của bạn. Địa chỉ đó không có trong bảng câu trả lời.'),
        { kieu: 'lien-ket', chu: 'Chính sách quyền riêng tư của Google', url: 'https://policies.google.com/privacy?hl=vi' },
      ],
    },
    {
      tieuDe: 'App lưu gì trên máy?',
      khoi: [
        doan('App lưu các lựa chọn như giao diện, âm thanh, chế độ máy chiếu, lớp đang chọn, ba bài vừa mở và các bài bạn đã đóng dấu "Đã xong" để lần sau bạn không phải tìm lại. Trình duyệt cũng giữ một bản sao các file của app để bạn mở được khi mất mạng. Danh sách đầy đủ và nút xóa nằm ở trang "Cookie và dữ liệu trên máy".'),
      ],
    },
    {
      tieuDe: 'Có ai khác nhận được thông tin không?',
      khoi: [
        doan(`Trang web được đặt trên ${NOI_DAT_TRANG.ten}. Khi trình duyệt tải trang, ${NOI_DAT_TRANG.ghiNhan}. Việc này do nhà cung cấp thực hiện. Mã nguồn của app không đọc hay lưu địa chỉ đó.`),
        { kieu: 'lien-ket', chu: `Phần giải thích của ${NOI_DAT_TRANG.ten} (tiếng Anh)`, url: NOI_DAT_TRANG.lienKet },
        doan('Khi bạn gửi góp ý, Google là nơi nhận và lưu câu trả lời, như đã nói ở trên. Ngoài ra app không tải phông chữ, hình ảnh hay mã từ dịch vụ nào khác.'),
      ],
    },
    {
      tieuDe: 'Dành cho phụ huynh',
      khoi: [
        doan('App không hỏi thông tin cá nhân của trẻ nên hiện chưa có bước hỏi tuổi hay xin phụ huynh đồng ý. Phụ huynh nên dặn con đừng viết tên, số điện thoại hay chuyện riêng vào form Góp ý. Nếu sau này app có tài khoản hoặc cần dữ liệu của học sinh, bước xác minh tuổi và xin đồng ý phải làm xong trước khi mở tính năng, và trang này sẽ được viết lại.'),
      ],
    },
    {
      tieuDe: 'Bạn có quyền gì?',
      khoi: [
        doan('Bạn tự xóa được các lựa chọn đã lưu trên máy bất cứ lúc nào.'),
        doan('Góp ý đã gửi thì không gắn với tên ai. Muốn xem, sửa hay xóa một góp ý, bạn viết thư kèm nội dung và khoảng thời gian đã gửi để tìm đúng dòng đó.'),
        doan('Địa chỉ nhận câu hỏi về dữ liệu nằm ở trang "Đơn vị và giấy phép".'),
      ],
    },
    { tieuDe: 'Khi chính sách thay đổi', khoi: [doan('Nội dung mới sẽ được đăng ở trang này cùng ngày áp dụng.')] },
  ],
}

const DIEU_KHOAN: TrangPhapLy = {
  slug: 'dieu-khoan',
  tieuDe: 'Điều khoản dịch vụ',
  tenNgan: 'Điều khoản',
  ngayApDung: NGAY_AP_DUNG,
  tomTat: 'Lăng Kính là công cụ mô phỏng để học và dạy. App đang thử nghiệm, nhiều bài còn là bản nháp, nên hãy đối chiếu với sách giáo khoa.',
  muc: [
    {
      tieuDe: 'Dùng app vào việc gì?',
      khoi: [
        doan('App dành cho việc tự học và giảng dạy. Thầy cô có thể mở app để trình chiếu trong giờ học. Hiện app không cần tài khoản và không có phần nào phải trả tiền.'),
      ],
    },
    {
      tieuDe: 'Nội dung có thể còn sai',
      khoi: [
        doan('Bài có nhãn "Bản nháp" chưa được đối chiếu xong với sách giáo khoa. Nhiều mô phỏng lược bớt một số yếu tố cho dễ hiểu, chỗ đã lược được ghi trong phần lý thuyết của bài đó.'),
        doan('Khi app và sách giáo khoa khác nhau, hãy theo sách giáo khoa. Đừng dùng số liệu trong mô phỏng để làm thí nghiệm thật.'),
      ],
    },
    {
      tieuDe: 'Những việc không nên làm',
      khoi: [
        ds(
          'Sao chép mã nguồn hoặc nội dung để phát hành lại khi chưa được tác giả đồng ý bằng văn bản.',
          'Tìm cách làm hỏng trang web hoặc cản trở người khác sử dụng.',
        ),
      ],
    },
    {
      tieuDe: 'Bản quyền',
      khoi: [
        doan('Tác giả giữ bản quyền mã nguồn và nội dung của Lăng Kính. Các phần mềm nguồn mở mà app sử dụng có giấy phép riêng, ghi ở trang "Đơn vị và giấy phép".'),
      ],
    },
    {
      tieuDe: 'App thay đổi hoặc tạm ngừng',
      khoi: [doan('App đang được làm tiếp nên bài học và tính năng có thể thay đổi, trang web cũng có lúc không truy cập được. Nếu máy đã lưu bản dùng khi mất mạng thì bản đó vẫn mở được.')],
    },
    {
      tieuDe: 'Quyền của người dùng',
      khoi: [doan('Các điều khoản này không làm mất những quyền mà pháp luật Việt Nam dành cho người dùng. Nơi nhận phản ánh nằm ở trang "Đơn vị và giấy phép".')],
    },
  ],
}

const HOAN_TIEN: TrangPhapLy = {
  slug: 'hoan-tien',
  tieuDe: 'Chính sách hoàn tiền',
  tenNgan: 'Hoàn tiền',
  ngayApDung: SAP_CO,
  tomTat: 'Hiện Lăng Kính chưa bán gì và không có chỗ nào để trả tiền, nên chưa có khoản nào cần hoàn.',
  muc: [
    {
      tieuDe: 'Hiện tại',
      khoi: [
        doan('App không có gói trả phí, không có nút mua và không hỏi thông tin thẻ hay tài khoản ngân hàng. Nếu ai đó nhân danh Lăng Kính để đòi tiền, đừng chuyển. Học sinh hãy báo cho người lớn.'),
      ],
    },
    {
      tieuDe: 'Trước khi mở bán',
      khoi: [
        doan('Các điều kiện dưới đây sẽ được công bố đầy đủ trước khi app nhận bất kỳ khoản tiền nào.'),
        { kieu: 'thong-tin', truong: DIEU_KIEN_HOAN_TIEN },
      ],
    },
  ],
}

const COOKIE: TrangPhapLy = {
  slug: 'cookie',
  tieuDe: 'Cookie và dữ liệu trên máy',
  tenNgan: 'Cookie và xóa dữ liệu',
  ngayApDung: NGAY_AP_DUNG,
  tomTat: 'Lăng Kính không đặt cookie. App nhớ vài lựa chọn bằng bộ nhớ của trình duyệt, và bạn xóa được ngay ở trang này.',
  muc: [
    {
      tieuDe: 'Cookie',
      khoi: [doan('Cookie là mẩu dữ liệu nhỏ mà trang web gửi kèm mỗi lần tải trang. Mã nguồn của Lăng Kính không tạo cookie nào, kể cả cookie quảng cáo hay theo dõi.')],
    },
    {
      tieuDe: 'Các lựa chọn app ghi nhớ',
      khoi: [
        doan('App dùng localStorage, là chỗ lưu nằm trong trình duyệt. Mỗi mục chỉ được ghi khi bạn đổi lựa chọn đó, mở một bài, đóng phần giới thiệu hoặc đóng thông báo. Các mục ở lại trên máy cho tới khi bạn xóa.'),
        {
          kieu: 'bang',
          tenBang: 'Các mục Lăng Kính có thể lưu trên máy',
          cot: ['App nhớ gì', 'Tên mục trong trình duyệt'],
          hang: KHOA_LUU.map((k) => [k.noiDung, k.khoa] as const),
        },
      ],
    },
    {
      tieuDe: 'Bản sao để dùng khi mất mạng',
      khoi: [
        doan('Trình duyệt giữ một bản sao các file của app: mã, hình và bài học. Bản sao này giống nhau ở mọi máy và không chứa thông tin về bạn. Nút bên dưới không xóa nó, để máy vẫn mở được app khi mất mạng.'),
        doan('Muốn xóa cả bản sao, bạn mở phần cài đặt của trình duyệt rồi xóa dữ liệu của trang web này.'),
      ],
    },
    {
      tieuDe: 'Xóa các lựa chọn đã lưu',
      khoi: [
        doan('Giao diện sẽ trở về mặc định. Việc xóa chỉ ảnh hưởng tới Lăng Kính trong trình duyệt này.'),
        { kieu: 'xoa-du-lieu' },
      ],
    },
  ],
}

const THONG_TIN: TrangPhapLy = {
  slug: 'thong-tin',
  tieuDe: 'Đơn vị và giấy phép',
  tenNgan: 'Đơn vị và giấy phép',
  ngayApDung: SAP_CO,
  tomTat: 'Ai làm ra Lăng Kính, liên hệ ở đâu và app dùng phần mềm nguồn mở nào.',
  muc: [
    {
      tieuDe: 'Đơn vị chịu trách nhiệm',
      khoi: [doan(`Những dòng ghi "${SAP_CO}" sẽ được bổ sung trước khi app phát hành chính thức.`), { kieu: 'thong-tin', truong: DON_VI }],
    },
    {
      tieuDe: 'Hình ảnh, chữ và âm thanh',
      khoi: [doan('Hình trong app được vẽ bằng mã, không lấy từ kho ảnh. Chữ dùng phông có sẵn trên máy của bạn. Tiếng bấm nút do trình duyệt tự tạo ra, app không có file âm thanh.')],
    },
    { tieuDe: 'Phần mềm nguồn mở', khoi: [doan('Các phần mềm sau có mặt trong app và dùng giấy phép MIT.'), { kieu: 'giay-phep' }] },
  ],
}

/** Các trang, theo thứ tự hiện ở chân trang. */
export const CAC_TRANG_PHAP_LY: readonly TrangPhapLy[] = [BAO_MAT, DIEU_KHOAN, HOAN_TIEN, COOKIE, THONG_TIN]

/** Đường dẫn của một trang chính sách trong app. */
export const duongDanPhapLy = (slug: string): string => `/chinh-sach/${slug}`

export const DUONG_DAN_DU_LIEU = duongDanPhapLy(COOKIE.slug)

export const timTrangPhapLy = (slug: string | undefined): TrangPhapLy | undefined => CAC_TRANG_PHAP_LY.find((t) => t.slug === slug)

/** Nội dung thông báo hiện một lần. Chỉ nói điều app thật sự làm; không có nút đồng ý vì không có gì cần xin đồng ý. */
export const THONG_BAO_LUU_TRU =
  'Lăng Kính nhớ lớp và lựa chọn của bạn ngay trên máy này, không dùng cookie, không theo dõi ai.'
