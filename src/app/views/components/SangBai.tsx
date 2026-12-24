import { Link } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import { useSangBai, useViTriBo, type ViTriBo } from '../../viewmodels/useBoBai.ts'

/** Nút sang bài trên đầu trang bài, chỉ có khi bài đang mở nằm trong Bộ bài của tôi. */
export function SangBai({ id }: { id: string }) {
  const viTri = useViTriBo(id)
  return viTri && <CacNut viTri={viTri} />
}

function CacNut({ viTri }: { viTri: ViTriBo }) {
  const { thu, tong, truoc, sau, tenSau } = viTri
  useSangBai(viTri)
  return (
    <div className="sang-bai" role="group" aria-label="Bộ bài của tôi">
      {truoc ? (
        <Link to={`/bai/${truoc}`} aria-label="Bài trước" aria-keyshortcuts="PageUp" title="Bài trước (phím PageUp)">
          <Icon ten="trai" />
        </Link>
      ) : (
        <span className="sang-bai-het" aria-hidden="true">
          <Icon ten="trai" />
        </span>
      )}
      <span className="sang-bai-dem" aria-label={`Bài ${thu} trong ${tong} bài`}>
        {thu}/{tong}
      </span>
      <Link
        to={sau ? `/bai/${sau}` : '/'}
        className="sang-bai-sau"
        aria-label={tenSau ? `Bài sau: ${tenSau}` : 'Xong tiết, về trang chủ'}
        aria-keyshortcuts="PageDown"
        title={tenSau ? `Bài sau: ${tenSau} (phím PageDown)` : 'Về trang chủ (phím PageDown)'}
      >
        <span>{tenSau ?? 'Xong tiết'}</span>
        <Icon ten={sau ? 'phai' : 'dung'} />
      </Link>
    </div>
  )
}
