// CẤU HÌNH PHÁP LÝ: nơi DUY NHẤT để điền thông tin đơn vị và các điều kiện phải do chủ dự án quyết định.
// Mọi trang chính sách đọc từ đây. Chưa biết thì để SAP_CO, không điền thông tin đoán.
// Chỗ nào còn SAP_CO trong file này là chỗ còn thiếu; trên trang nó hiện thành nhãn "Coming soon".

export const SAP_CO = 'Coming soon'

/** Đổi thành true sau khi người có chuyên môn pháp luật đã duyệt. Khi còn false, mọi trang chính sách hiện nhãn "Bản nháp". */
export const DA_DUYET_PHAP_LY = false

/** Ngày áp dụng của trang Bảo mật, Điều khoản và Cookie. Trang Hoàn tiền và Đơn vị chưa có ngày vì nội dung chưa đủ. */
export const NGAY_AP_DUNG = '24/12/2026'

/** Một dòng thông tin: nhãn hiện trên trang và giá trị (hoặc SAP_CO). */
export interface TruongThongTin {
  nhan: string
  giaTri: string
}

/** Thông tin đơn vị vận hành. Tên hiển thị "KMV" lấy từ chân trang, không phải tên pháp lý. */
export const DON_VI: readonly TruongThongTin[] = [
  { nhan: 'Tên hiển thị', giaTri: 'KMV' },
  { nhan: 'Tên pháp lý của người hoặc đơn vị chịu trách nhiệm', giaTri: SAP_CO },
  { nhan: 'Mã số doanh nghiệp hoặc mã số thuế', giaTri: SAP_CO },
  { nhan: 'Địa chỉ', giaTri: SAP_CO },
  { nhan: 'Số điện thoại', giaTri: SAP_CO },
  { nhan: 'Email liên hệ', giaTri: 'vominhkiet5018@gmail.com' },
  { nhan: 'Nơi nhận yêu cầu về dữ liệu cá nhân và khiếu nại', giaTri: 'vominhkiet5018@gmail.com' },
]

/** Điều kiện hoàn tiền: chưa quyết định mục nào. Phải điền hết trước khi bán. */
export const DIEU_KIEN_HOAN_TIEN: readonly TruongThongTin[] = [
  { nhan: 'Trường hợp được hoàn tiền', giaTri: SAP_CO },
  { nhan: 'Trường hợp không được hoàn tiền', giaTri: SAP_CO },
  { nhan: 'Thời hạn gửi yêu cầu', giaTri: SAP_CO },
  { nhan: 'Cách gửi yêu cầu', giaTri: SAP_CO },
  { nhan: 'Thời gian xử lý và cách trả lại tiền', giaTri: SAP_CO },
  { nhan: 'Người dưới 18 tuổi mua thì xử lý thế nào', giaTri: SAP_CO },
]

/** Nơi đang đặt trang web. Đổi hosting thì sửa ở đây, vì trang Bảo mật phải nói đúng ai nhận địa chỉ IP. */
export const NOI_DAT_TRANG = {
  ten: 'GitHub Pages',
  ghiNhan: 'GitHub ghi lại địa chỉ IP của người truy cập vì lý do an ninh',
  lienKet: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages',
} as const

export const chuaDien = (giaTri: string): boolean => giaTri === SAP_CO
