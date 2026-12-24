import { Link } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import { MonIcon } from './MonIcon.tsx'

/** Lối vào công cụ đồ thị trên trang chủ, dùng chung cho mọi lớp. */
export function LoiVaoDoThi() {
  return (
    <Link to="/do-thi" className="loi-vao-tn" data-mon="toan">
      <span className="loi-vao-tn-hinh"><MonIcon mon="toan" size={44} /></span>
      <span>
        <strong>Đồ thị 2D và 3D</strong>
        <span>Chọn phương trình, đổi tham số, xem hình thay đổi ngay.</span>
      </span>
      <Icon ten="phai" className="loi-vao-tn-mui" />
    </Link>
  )
}
