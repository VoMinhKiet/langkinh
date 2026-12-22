// CẤU HÌNH PHÁP LÝ: nơi DUY NHẤT để điền thông tin đơn vị và các điều kiện phải do chủ dự án quyết định.
// Mọi trang chính sách đọc từ đây. Chưa biết thì để TODO, không điền thông tin đoán.
// Tìm chuỗi TODO-MKIET trong file này để biết còn thiếu gì.

export const TODO = 'TODO-MKIET'

/** Đổi thành true sau khi người có chuyên môn pháp luật đã duyệt. Khi còn false, mọi trang chính sách hiện nhãn "Bản nháp". */
export const DA_DUYET_PHAP_LY = false

/** Ngày các chính sách bắt đầu áp dụng (dạng 01/02/2027). */
export const NGAY_HIEU_LUC: string = TODO

/** Một dòng thông tin: nhãn hiện trên trang và giá trị (hoặc TODO). */
export interface TruongThongTin {
  nhan: string
  giaTri: string
}

/** Thông tin đơn vị vận hành. Tên hiển thị "KMV" lấy từ chân trang, không phải tên pháp lý. */
export const DON_VI: readonly TruongThongTin[] = [
  { nhan: 'Tên hiển thị', giaTri: 'KMV' },
  { nhan: 'Tên pháp lý của người hoặc đơn vị chịu trách nhiệm', giaTri: TODO },
  { nhan: 'Mã số doanh nghiệp hoặc mã số thuế', giaTri: TODO },
  { nhan: 'Địa chỉ', giaTri: TODO },
  { nhan: 'Số điện thoại', giaTri: TODO },
  { nhan: 'Email liên hệ', giaTri: TODO },
  { nhan: 'Nơi nhận yêu cầu về dữ liệu cá nhân và khiếu nại', giaTri: TODO },
]

/** Điều kiện hoàn tiền: chưa quyết định mục nào. Phải điền hết trước khi bán. */
export const DIEU_KIEN_HOAN_TIEN: readonly TruongThongTin[] = [
  { nhan: 'Trường hợp được hoàn tiền', giaTri: TODO },
  { nhan: 'Trường hợp không được hoàn tiền', giaTri: TODO },
  { nhan: 'Thời hạn gửi yêu cầu', giaTri: TODO },
  { nhan: 'Cách gửi yêu cầu', giaTri: TODO },
  { nhan: 'Thời gian xử lý và cách trả lại tiền', giaTri: TODO },
  { nhan: 'Người dưới 18 tuổi mua thì xử lý thế nào', giaTri: TODO },
]

/** Nơi đang đặt trang web. Đổi hosting thì sửa ở đây, vì trang Bảo mật phải nói đúng ai nhận địa chỉ IP. */
export const NOI_DAT_TRANG = {
  ten: 'GitHub Pages',
  ghiNhan: 'GitHub ghi lại địa chỉ IP của người truy cập vì lý do an ninh',
  lienKet: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages',
} as const

export const chuaDien = (giaTri: string): boolean => giaTri === TODO
