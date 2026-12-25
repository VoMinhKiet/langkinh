import { useState } from 'react'
import { Link } from 'react-router'
import { useSettingsMenu } from '../../viewmodels/useSettingsMenu.ts'
import { LangKinh3D } from './LangKinh3D.tsx'
import { MonIcon } from './MonIcon.tsx'

const VIEN_BONG = 'M88.1 63.7A42 42 0 1 0 67.7 84.1Q80 92 94 95Q86 80 88.1 63.7Z'

/** Bong bóng ở góc phải dưới trang chủ: bấm thì mở lối vào ba công cụ dùng chung cho mọi lớp. */
export function BongBongCongCu() {
  const { open, toggle, wrapRef, triggerRef, onBlur } = useSettingsMenu()
  const [vong, setVong] = useState(0)

  return (
    <div ref={wrapRef} className="bong-cong-cu" data-mo={open || undefined} onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        className="bong-nut"
        aria-label="Công cụ: phản ứng hóa học, đồ thị, lập trình"
        aria-expanded={open}
        aria-controls="bong-muc"
        onClick={() => {
          toggle()
          setVong((v) => v + 1)
        }}
      >
        <svg viewBox="0 0 100 106.7" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id="bong-nen" cx=".4" cy=".3" r=".9">
              <stop offset="0" />
              <stop offset=".6" />
              <stop offset="1" />
            </radialGradient>
          </defs>
          <path className="bong-do" transform="translate(0 6)" d={VIEN_BONG} />
          <path className="bong-than" d={VIEN_BONG} />
        </svg>
        <LangKinh3D vong={vong} />
      </button>
      <nav id="bong-muc" className="bong-muc" aria-label="Công cụ">
        <Link to="/phan-ung" data-mon="hoahoc"><span><MonIcon mon="hoahoc" size={35} /></span>Phản ứng hóa học</Link>
        <Link to="/do-thi" data-mon="toan"><span><MonIcon mon="toan" size={35} /></span>Đồ thị 2D và 3D</Link>
        <Link to="/lap-trinh" data-mon="tin"><span><MonIcon mon="tin" size={35} /></span>Góc lập trình</Link>
      </nav>
    </div>
  )
}
