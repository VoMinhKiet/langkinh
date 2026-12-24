import { Link } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import { useTieuDeTrang } from '../../viewmodels/useTieuDeTrang.ts'

export function NotFoundPage() {
  useTieuDeTrang('Không tìm thấy trang')
  return (
    <>
      <h1>Không tìm thấy trang</h1>
      <p>Đường dẫn này không tồn tại hoặc bài chưa được thêm.</p>
      <p>
        <Link to="/"><Icon ten="trai" /> Về trang chủ</Link>
      </p>
    </>
  )
}
