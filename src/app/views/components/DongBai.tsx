import { Link } from 'react-router'
import type { SimMeta } from '../../models/registry.ts'
import { HinhBai } from './HinhBai.tsx'

/** Một bài trong danh sách: hình nhỏ bên trái, tên và một dòng phụ. Đủ thấp để một màn hình điện thoại thấy nhiều bài. */
export function DongBai({ meta, phu, ghiNhanNhap }: { meta: SimMeta; phu: string; ghiNhanNhap: boolean }) {
  return (
    <Link to={`/bai/${meta.id}`} className="the-bai" title={meta.tomTat} style={{ '--mau-mon': `var(--mon-${meta.mon})` } as React.CSSProperties}>
      <HinhBai meta={meta} />
      <span className="the-bai-noi">
        <strong>{meta.title}</strong>
        <span className="chi-tiet-phu">
          {phu}
          {ghiNhanNhap && meta.chuaDuyet && ' · ✎ Bản nháp'}
        </span>
      </span>
    </Link>
  )
}
