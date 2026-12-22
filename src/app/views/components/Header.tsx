import { Link } from 'react-router'
import { useProjectorMode } from '../../viewmodels/useProjectorMode.ts'
import { LapLanh } from './LapLanh.tsx'
import { SettingsMenu } from './SettingsMenu.tsx'

const SAO_LOGO = [
  { x: '-0.45rem', y: '-0.3rem', s: '0.8rem', d: '0s' },
  { x: '1.9rem', y: '1.4rem', s: '0.6rem', d: '1.1s' },
]

export function Header() {
  const { projector, toggleProjector } = useProjectorMode()

  return (
    <header className="header">
      <nav aria-label="Điều hướng chính">
        <Link to="/" className="ten-app" aria-label="Lăng Kính, về trang chủ">
          <img className="logo-app" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
          Lăng Kính
          <LapLanh sao={SAO_LOGO} />
        </Link>
      </nav>
      <div className="cong-cu">
        <button
          type="button"
          className="nut nut-may-chieu"
          aria-pressed={projector}
          aria-keyshortcuts="P"
          title="Bật/tắt chế độ máy chiếu (phím P)"
          onClick={toggleProjector}
        >
          Chế độ máy chiếu
          <kbd className="phim-tat" aria-hidden="true">
            P
          </kbd>
        </button>
        <SettingsMenu />
      </div>
    </header>
  )
}
