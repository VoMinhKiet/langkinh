import { Link } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import type { SimMeta } from '../../models/registry.ts'
import { bayVaoCap } from './bayVaoCap.ts'
import { HinhBai } from './HinhBai.tsx'

interface Props {
  meta: SimMeta
  /** Nhãn phía trên tên bài: số bài trong SGK, có thể kèm môn và lớp. */
  nhan: string
  ghiNhanNhap: boolean
  /** Người dùng đã tự đóng dấu "Đã xong". */
  daXong: boolean
  keTiep?: boolean
  /** Bài đang nằm trong Bộ bài của tôi. */
  daGhim: boolean
  ghim(id: string): void
}

/** Một bài trong danh sách (đặt trong <li>): hình nhỏ bên trái, số bài SGK và tên bài, nút ghim ở góc. Mọi thẻ cao bằng nhau (xem trangchu.css). */
export function DongBai({ meta, nhan, ghiNhanNhap, daXong, keTiep, daGhim, ghim }: Props) {
  const tenGhim = daGhim ? 'Bỏ khỏi bộ bài' : 'Ghim vào bộ bài'
  return (
    <>
      <Link
        to={`/bai/${meta.id}`}
        className={keTiep ? 'the-bai ke-tiep' : 'the-bai'}
        title={`${meta.title}. ${meta.tomTat ?? ''}`}
        style={{ '--mau-mon': `var(--mon-${meta.mon})` } as React.CSSProperties}
      >
        <span className="the-bai-anh">
          <HinhBai meta={meta} />
          {keTiep && <span className="nhan-ke-tiep"><Icon ten="chay" /> Học tiếp</span>}
        </span>
        <span className="the-bai-noi">
          <span className="the-bai-dau">
            <span className="the-bai-so">{nhan}</span>
            {ghiNhanNhap && meta.chuaDuyet && <span role="img" aria-label="Bản nháp" title="Bản nháp"><Icon ten="banNhap" /></span>}
            {meta.coSan && <span className="nhan-san" role="img" aria-label="Có sân sáng tạo" title="Có sân sáng tạo"><Icon ten="sanTao" /></span>}
            {daXong && <span className="con-dau" role="img" aria-label="Đã xong" title="Đã xong"><Icon ten="dung" /></span>}
          </span>
          <strong>{meta.title}</strong>
        </span>
      </Link>
      <button
        type="button"
        className="nut-ghim"
        aria-label={`${tenGhim}: ${meta.title}`}
        title={tenGhim}
        aria-pressed={daGhim}
        onClick={(e) => {
          ghim(meta.id)
          if (!daGhim) bayVaoCap(e.currentTarget)
        }}
      >
        <Icon ten="ghim" />
      </button>
    </>
  )
}
