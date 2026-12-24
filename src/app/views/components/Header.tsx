import { Link } from 'react-router'
import { useProjectorMode } from '../../viewmodels/useProjectorMode.ts'
import { ChuLogo } from './ChuLogo.tsx'
import { GopY } from './GopY.tsx'
import { LapLanh } from './LapLanh.tsx'
import { NutMayChieu } from './NutMayChieu.tsx'
import { SettingsMenu } from './SettingsMenu.tsx'

const SAO_LOGO = [
  { x: '-0.45rem', y: '-0.3rem', s: '0.8rem', d: '0s' },
  { x: '2.75rem', y: '2.2rem', s: '0.6rem', d: '1.1s' },
]

export function Header() {
  const { projector, toggleProjector } = useProjectorMode()

  return (
    <header className="header">
      <nav aria-label="Điều hướng chính">
        <Link to="/" className="ten-app" aria-label="Lăng Kính, về trang chủ">
          <img className="logo-app" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
          <ChuLogo />
          <LapLanh sao={SAO_LOGO} />
        </Link>
      </nav>
      <div className="cong-cu">
        <GopY />
        <NutMayChieu bat={projector} doi={toggleProjector} />
        <SettingsMenu />
      </div>
    </header>
  )
}
