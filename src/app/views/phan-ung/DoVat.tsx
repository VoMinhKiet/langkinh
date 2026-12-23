import { Mascot } from '../../../engine/views/Mascot.tsx'

// Đồ vật trong phòng thí nghiệm, vẽ nét đậm. Màu tô chọn bằng lớp to-*, định nghĩa trong hoachat.css.

export function HinhLoBiAn() {
  return (
    <svg className="do-ve" viewBox="0 0 48 48" aria-hidden="true">
      <path className="to-kinh" d="M14 19h20l5 7v14a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4V26Z" />
      <path className="to-tim" d="M9 31q7-4 15 0t15 0v9a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4Z" />
      <path className="to-vang nap-lo" d="M13 11h22v8H13Z" />
      <text x="24" y="41">?</text>
    </svg>
  )
}
export function HinhSo() {
  return (
    <svg className="do-ve" viewBox="0 0 48 48" aria-hidden="true">
      <path className="to-do" d="M9 6h27a4 4 0 0 1 4 4v32H13a4 4 0 0 1-4-4Z" /><path className="to-giay" d="M13 42a4 4 0 0 1 0-8h27v8Z" /><path className="net" d="M16 6v28" />
      <path className="to-vang" d="m28 11 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8Z" />
    </svg>
  )
}
/** Cốc và que khuấy trên nút Trộn. */
export function HinhCoc() {
  return (
    <svg className="hinh-coc" viewBox="0 0 48 48" aria-hidden="true">
      <path className="coc" d="M12 12h24l-2 27a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4Z" /><path className="nuoc" d="M13.5 25q5-4 10.5 0t10.5 0l-1 14a3 3 0 0 1-3.5 3H18a3 3 0 0 1-3-3Z" />
      <path className="que" d="M29 4 22 33" /><circle cx="20" cy="34" r="2" /><circle cx="28" cy="31" r="1.5" />
    </svg>
  )
}
/** Đèn cồn trên nút Đun nóng: tắt thì ngọn lửa chỉ là nét đứt. */
export function HinhDen() {
  return (
    <svg className="hinh-den" viewBox="0 0 28 34" aria-hidden="true">
      <path className="lua" d="M14 2c7 8 9 12 7 17-1 4-4 5-7 5s-6-1-7-5C5 14 7 10 14 2Z" /><path className="lua-trong" d="M14 12c3 4 4 6 3 9-1 2-5 2-6 0-1-3 0-5 3-9Z" /><path className="den" d="M8 26h12l3 7H5Z" />
    </svg>
  )
}
/** Đồ đặt trên nóc tủ: chồng sách, xương rồng, Lăng, bình tam giác. */
export function NocTu() {
  return (
    <div className="noc-tu" aria-hidden="true">
      <svg className="do-ve" viewBox="0 0 150 70">
        <path className="to-do" d="M6 56h64v13H6Z" /><path className="to-vang" d="M12 43h54v13H12Z" /><path className="to-lam" d="M8 30h58v13H8Z" /><path className="net" d="M18 30v13M56 43v13M16 56v13" />
        <path className="to-luc" d="M104 48V22a9 9 0 0 1 18 0v26ZM122 38h5a5 5 0 0 0 5-5v-6" /><path className="to-dat" d="M96 48h34l-4 21h-26Z" /><path className="net" d="M109 24v4M115 34v4M109 41v3" /><circle className="to-hong" cx="113" cy="13" r="4.5" />
      </svg>
      <Mascot size={70} />
      <svg className="do-ve" viewBox="0 0 120 70">
        <path className="to-kinh" d="M26 8h18v18l17 35a5 5 0 0 1-5 8H14a5 5 0 0 1-5-8l17-35Z" /><path className="to-tim" d="M19 41h32l10 20a5 5 0 0 1-5 8H14a5 5 0 0 1-5-8Z" /><circle className="to-giay" cx="29" cy="55" r="3.5" /><circle className="to-giay" cx="42" cy="50" r="2.5" /><path className="to-giay" d="M22 4h26v6H22Z" />
        <path className="to-kinh" d="M82 16h16v44a8 8 0 0 1-16 0Z" /><path className="to-luc" d="M82 40h16v20a8 8 0 0 1-16 0Z" /><path className="to-giay" d="M78 12h24v5H78Z" />
      </svg>
    </div>
  )
}
