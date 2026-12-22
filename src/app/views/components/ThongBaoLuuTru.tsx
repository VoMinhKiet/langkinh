import { Link } from 'react-router'
import { DUONG_DAN_DU_LIEU, THONG_BAO_LUU_TRU } from '../../models/phapLy.ts'
import { useThongBaoLuuTru } from '../../viewmodels/useThongBaoLuuTru.ts'

/** Dải thông báo app nhớ gì trên máy. Nằm trong dòng chảy của trang (không nổi) nên không che nội dung nào. */
export function ThongBaoLuuTru({ sauKhiDong }: { sauKhiDong: () => void }) {
  const { hien, dong } = useThongBaoLuuTru()
  if (!hien) return null

  return (
    <aside className="thong-bao-luu" aria-label="Dữ liệu lưu trên máy">
      <p>
        {THONG_BAO_LUU_TRU} <Link to={DUONG_DAN_DU_LIEU}>Xem chi tiết</Link>
      </p>
      <button
        type="button"
        className="nut nut-nho"
        onClick={() => {
          dong()
          sauKhiDong()
        }}
      >
        Đã hiểu
      </button>
    </aside>
  )
}
