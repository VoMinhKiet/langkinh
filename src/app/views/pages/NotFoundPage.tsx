import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <>
      <h1>Không tìm thấy trang</h1>
      <p>Đường dẫn này không tồn tại hoặc bài chưa được thêm.</p>
      <p>
        <Link to="/">← Về trang chủ</Link>
      </p>
    </>
  )
}
