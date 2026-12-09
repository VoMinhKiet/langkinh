import { Link } from 'react-router'
import { useProjectorMode } from '../../viewmodels/useProjectorMode.ts'
import { useTheme } from '../../viewmodels/useTheme.ts'
import { ThemeToggle } from './ThemeToggle.tsx'

export function Header() {
  const { theme, setTheme } = useTheme()
  const { projector, toggleProjector } = useProjectorMode()

  return (
    <header className="header">
      <Link to="/" className="ten-app">
        <img src="/favicon.svg" alt="" width="32" height="32" />
        Lăng Kính
      </Link>
      <div className="cong-cu">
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
