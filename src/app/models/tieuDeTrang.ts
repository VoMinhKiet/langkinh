// Model: tên trang hiện trên thẻ trình duyệt (trình đọc màn hình đọc tên này khi chuyển trang).

const TEN_CHUNG = 'Lăng Kính'

/** Tên thẻ của một trang; không truyền tên thì là trang chủ (trùng <title> trong index.html). */
export const tieuDeTrang = (ten?: string): string => (ten ? `${ten} – ${TEN_CHUNG}` : `${TEN_CHUNG} – Mô phỏng khoa học vui`)
