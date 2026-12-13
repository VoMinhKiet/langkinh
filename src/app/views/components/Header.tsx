import { Link } from 'react-router'
import { useProjectorMode } from '../../viewmodels/useProjectorMode.ts'
import { useTheme } from '../../viewmodels/useTheme.ts'
import { ThemeToggle } from './ThemeToggle.tsx'

export function Header() {
  const { theme, setTheme } = useTheme()
  const { projector, toggleProjector } = useProjectorMode()

  return (
    <header className="header">
      <nav aria-label="Điều hướng chính">
        <Link to="/" className="ten-app" aria-label="Lăng Kính, về trang chủ">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="32" height="32" />
          Lăng Kính
        </Link>
      </nav>
      <div className="cong-cu" role="group" aria-label="Tùy chọn hiển thị">
        <ThemeToggle theme={theme} onChange={setTheme} />
        <button
          type="button"
          className="nut"
          aria-pressed={projector}
          onClick={toggleProjector}
        >
          Chế độ máy chiếu
        </button>
      </div>
    </header>
  )
}
