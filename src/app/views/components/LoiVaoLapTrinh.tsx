import { Link } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import { MonIcon } from './MonIcon.tsx'

/** Lối vào Góc lập trình trên trang chủ, dùng chung cho mọi lớp. */
export function LoiVaoLapTrinh() {
  return (
    <Link to="/lap-trinh" className="loi-vao-tn" data-mon="tin">
      <span className="loi-vao-tn-hinh"><MonIcon mon="tin" size={44} /></span>
      <span>
        <strong>Góc lập trình</strong>
        <span>Học Python, C++ hoặc Java từ bài đầu tiên, gõ và chạy ngay tại đây.</span>
      </span>
      <Icon ten="phai" className="loi-vao-tn-mui" />
    </Link>
  )
}
