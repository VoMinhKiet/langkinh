import { Link } from 'react-router'
import type { SimMeta } from '../../models/registry.ts'
import { HinhBai } from './HinhBai.tsx'

interface Props {
  meta: SimMeta
  /** Nhãn phía trên tên bài: số bài trong SGK, có thể kèm môn và lớp. */
  nhan: string
  ghiNhanNhap: boolean
  daXem?: boolean
  keTiep?: boolean
}

/** Một bài trong danh sách: hình nhỏ bên trái, số bài SGK và tên bài. Mọi thẻ cao bằng nhau (xem trangchu.css). */
export function DongBai({ meta, nhan, ghiNhanNhap, daXem, keTiep }: Props) {
  return (
    <Link
      to={`/bai/${meta.id}`}
      className={keTiep ? 'the-bai ke-tiep' : 'the-bai'}
      title={`${meta.title}. ${meta.tomTat ?? ''}`}
      style={{ '--mau-mon': `var(--mon-${meta.mon})` } as React.CSSProperties}
    >
      <span className="the-bai-anh">
        <HinhBai meta={meta} />
        {keTiep && <span className="nhan-ke-tiep">▶ Học tiếp</span>}
      </span>
      <span className="the-bai-noi">
        <span className="the-bai-dau">
          <span className="the-bai-so">{nhan}</span>
          {ghiNhanNhap && meta.chuaDuyet && <span role="img" aria-label="Bản nháp" title="Bản nháp">✎</span>}
          {meta.coSan && <span className="nhan-san" role="img" aria-label="Có sân sáng tạo" title="Có sân sáng tạo">✦</span>}
          {daXem && <span className="dau-da-xem" role="img" aria-label="Đã mở" title="Đã mở">✓</span>}
        </span>
        <strong>{meta.title}</strong>
      </span>
    </Link>
  )
}
