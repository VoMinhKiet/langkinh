import { Link } from 'react-router'
import { CAC_TRANG_PHAP_LY, duongDanPhapLy } from '../../models/phapLy.ts'

export function Footer() {
  return (
    <footer className="footer">
      <nav aria-label="Chính sách và thông tin">
        <ul className="footer-lien-ket">
          {CAC_TRANG_PHAP_LY.map((t) => (
            <li key={t.slug}>
              <Link to={duongDanPhapLy(t.slug)}>{t.tenNgan}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <small>Phát triển bởi KMV</small>
    </footer>
  )
}
