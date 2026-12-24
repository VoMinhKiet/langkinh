import { Link } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import { MonIcon } from './MonIcon.tsx'

/** Lối vào phòng thí nghiệm hóa học trên trang chủ, dùng chung cho mọi lớp. */
export function LoiVaoThiNghiem() {
  return (
    <Link to="/phan-ung" className="loi-vao-tn" data-mon="hoahoc">
      <span className="loi-vao-tn-hinh"><MonIcon mon="hoahoc" size={44} /></span>
      <span>
        <strong>Phản ứng hóa học</strong>
        <span>Trộn hai chất bất kì, xem hiện tượng và phương trình.</span>
      </span>
      <Icon ten="phai" className="loi-vao-tn-mui" />
    </Link>
  )
}
