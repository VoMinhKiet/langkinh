import { Link, useParams } from 'react-router'
import { Icon } from '../../../engine/views/Icon.tsx'
import { GIAY_PHEP_MARKDOWN, GIAY_PHEP_MIT, GIAY_PHEP_OFL, PHAN_MEM } from '../../models/giayPhep.ts'
import { timTrangPhapLy, type KhoiNoiDung } from '../../models/phapLy.ts'
import { chuaDien, DA_DUYET_PHAP_LY, type TruongThongTin } from '../../models/thongTinDonVi.ts'
import { useTieuDeTrang } from '../../viewmodels/useTieuDeTrang.ts'
import { XoaDuLieu } from '../components/XoaDuLieu.tsx'
import { NotFoundPage } from './NotFoundPage.tsx'

/** Giá trị trong file cấu hình; chưa có thì hiện nhãn "Coming soon" kèm đồng hồ cát. */
function GiaTri({ giaTri }: { giaTri: string }) {
  return chuaDien(giaTri) ? <span className="sap-co"><Icon ten="dongHoCat" /> {giaTri}</span> : giaTri
}

function BangThongTin({ truong }: { truong: readonly TruongThongTin[] }) {
  return (
    <dl className="thong-tin-don-vi">
      {truong.map((t) => (
        <div key={t.nhan}>
          <dt>{t.nhan}</dt>
          <dd>
            <GiaTri giaTri={t.giaTri} />
          </dd>
        </div>
      ))}
    </dl>
  )
}

function NguyenVan({ ten, cacDoan }: { ten: string; cacDoan: readonly string[] }) {
  return (
    <details>
      <summary>Nguyên văn giấy phép {ten} (tiếng Anh)</summary>
      <div lang="en">
        {cacDoan.map((d) => (
          <p key={d}>{d}</p>
        ))}
      </div>
    </details>
  )
}

function GiayPhep() {
  return (
    <>
      <ul>
        {PHAN_MEM.map((p) => (
          <li key={p.ten}>
            <strong>{p.ten}</strong>: {p.dungDe}
            <span className="ban-quyen" lang="en">
              {p.banQuyen.join(' · ')}
            </span>
          </li>
        ))}
      </ul>
      <NguyenVan ten="MIT" cacDoan={GIAY_PHEP_MIT} />
      <NguyenVan ten="Markdown" cacDoan={GIAY_PHEP_MARKDOWN} />
      <NguyenVan ten="SIL Open Font" cacDoan={GIAY_PHEP_OFL} />
    </>
  )
}

/** Tên mục dài chỉ được ngắt dòng sau dấu chấm, không gãy giữa chữ trên điện thoại. */
function NgatSauCham({ chu }: { chu: string }) {
  const cho = chu.indexOf('.') + 1 || chu.length
  return (
    <>
      {chu.slice(0, cho)}
      <wbr />
      {chu.slice(cho)}
    </>
  )
}

function Khoi({ khoi }: { khoi: KhoiNoiDung }) {
  switch (khoi.kieu) {
    case 'doan':
      return <p>{khoi.chu}</p>
    case 'danh-sach':
      return (
        <ul>
          {khoi.muc.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )
    case 'bang':
      return (
        <table>
          <caption>{khoi.tenBang}</caption>
          <thead>
            <tr>
              {khoi.cot.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {khoi.hang.map(([a, b]) => (
              <tr key={b}>
                <td>{a}</td>
                <td>
                  <code><NgatSauCham chu={b} /></code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )
    case 'thong-tin':
      return <BangThongTin truong={khoi.truong} />
    case 'lien-ket':
      return (
        <p>
          <a href={khoi.url} rel="noreferrer">
            {khoi.chu}
          </a>
        </p>
      )
    case 'xoa-du-lieu':
      return <XoaDuLieu />
    case 'giay-phep':
      return <GiayPhep />
  }
}

/** Một trang chính sách, nội dung lấy từ models/phapLy.ts. */
export function PhapLyPage() {
  const { slug } = useParams()
  const trang = timTrangPhapLy(slug)
  if (!trang) return <NotFoundPage />
  return <NoiDung key={trang.slug} trang={trang} />
}

function NoiDung({ trang }: { trang: NonNullable<ReturnType<typeof timTrangPhapLy>> }) {
  useTieuDeTrang(trang.tieuDe)
  return (
    <>
      <p className="lien-ket-ve">
        <Link to="/" className="ve-nha"><Icon ten="trai" />Về trang chủ</Link>
      </p>
      <article className="noi-dung-bai phap-ly">
        <h1>{trang.tieuDe}</h1>
        {!DA_DUYET_PHAP_LY && (
          <p className="phap-ly-nhap">
            <strong className="nhan-nhap">Bản nháp</strong> Nội dung trang này chưa được luật sư xem xét và có thể còn thay đổi.
          </p>
        )}
        <p>
          <strong>Ngày áp dụng:</strong> <GiaTri giaTri={trang.ngayApDung} />
        </p>
        <p className="phap-ly-tom-tat">{trang.tomTat}</p>
        {trang.muc.map((m) => (
          <section key={m.tieuDe}>
            <h2>{m.tieuDe}</h2>
            {m.khoi.map((k, i) => (
              <Khoi key={i} khoi={k} />
            ))}
          </section>
        ))}
      </article>
    </>
  )
}
