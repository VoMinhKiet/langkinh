import { Icon } from '../../../engine/views/Icon.tsx'
import { hienDoThi } from '../../models/mucDoThi.ts'
import { hienLapTrinh } from '../../models/mucLapTrinh.ts'
import { hienPhongThiNghiem } from '../../models/mucPhanUng.ts'
import { loiTienDo, nhanThe, tenLop } from '../../models/trangChu.ts'
import { useBoBai } from '../../viewmodels/useBoBai.ts'
import { useTieuDeTrang } from '../../viewmodels/useTieuDeTrang.ts'
import { useTrangChu } from '../../viewmodels/useTrangChu.ts'
import { DongBai } from '../components/DongBai.tsx'
import { HinhLop } from '../components/HinhLop.tsx'
import { LangCham } from '../components/LangCham.tsx'
import { LapLanh } from '../components/LapLanh.tsx'
import { LoiVaoDoThi } from '../components/LoiVaoDoThi.tsx'
import { LoiVaoLapTrinh } from '../components/LoiVaoLapTrinh.tsx'
import { LoiVaoThiNghiem } from '../components/LoiVaoThiNghiem.tsx'
import { LoTrinh } from '../components/LoTrinh.tsx'
import { MonIcon } from '../components/MonIcon.tsx'

const SAO_HERO = [
  { x: '6%', y: '14%', s: '1.1rem', d: '0s' },
  { x: '24%', y: '70%', s: '0.8rem', d: '0.9s' },
  { x: '84%', y: '20%', s: '0.9rem', d: '1.6s' },
  { x: '93%', y: '62%', s: '1.2rem', d: '0.5s' },
]

/** Trang chủ: chọn lớp một lần (app nhớ lại), sau đó chỉ hiện bài của lớp đó; gõ vào ô tìm thì tìm trong mọi lớp. */
export function HomePage() {
  useTieuDeTrang()
  const tc = useTrangChu()
  const { lop, mon, nhom, dangTim } = tc
  const { ids: boBai, ghim } = useBoBai()
  const chonLop = !dangTim && lop === null
  // Bình thường ba công cụ nằm trong bong bóng ở góc (BongBongCongCu); tìm đúng tên thì hiện luôn trong kết quả.
  const coThiNghiem = dangTim && hienPhongThiNghiem(tc.tuKhoa)
  const coDoThi = dangTim && hienDoThi(tc.tuKhoa)
  const coLapTrinh = dangTim && hienLapTrinh(tc.tuKhoa)
  const loiVao = (coThiNghiem || coDoThi || coLapTrinh) && (
    <div className="cac-loi-vao">
      {coThiNghiem && <LoiVaoThiNghiem />}
      {coDoThi && <LoiVaoDoThi />}
      {coLapTrinh && <LoiVaoLapTrinh />}
    </div>
  )

  return (
    <>
      <section className="hero hien-len">
        <LapLanh sao={SAO_HERO} />
        <LangCham />
        <div className="hero-noi">
          <h1>Chào bạn! Cùng khám phá khoa học nhé</h1>
          <p className="chi-tiet-phu">{tc.tongSoBai} mô phỏng theo chương trình GDPT 2018</p>
        </div>
        <div className="boc-tim">
          <input
            type="search"
            className="o-tim"
            aria-label="Tìm bài trong mọi lớp"
            placeholder="Tìm bài, ví dụ: parabol"
            autoComplete="off"
            enterKeyHint="search"
            value={tc.tuKhoa}
            onChange={(e) => tc.setTuKhoa(e.target.value)}
          />
          <Icon ten="tim" />
        </div>
      </section>

      {chonLop && (
        <section className="chon-lop">
          <h2>Bạn muốn xem lớp mấy?</h2>
          <div className="cac-cap">
            {tc.oLop.map((cap) => (
              <div key={cap.ten} role="group" aria-label={cap.ten}>
                <h3>{cap.ten}</h3>
                <ul>
                  {cap.lop.map(({ lop: l, so, mon: cacMon }) => (
                    <li key={l}>
                      <button
                        type="button"
                        className="nut o-lop"
                        aria-label={`Lớp ${l}, ${so} bài: ${cacMon.map((m) => m.ten).join(', ')}`}
                        disabled={so === 0}
                        onClick={() => tc.chonLop(l)}
                      >
                        <HinhLop lop={l} />
                        <strong>Lớp {l}</strong>
                        <span className="o-lop-so">{so} bài</span>
                        <span className="o-lop-mon">
                          {cacMon.map((m) => (
                            <span key={m.mon} style={{ color: `var(--mon-${m.mon}-chu)` }}>
                              <MonIcon mon={m.mon} size={18} />
                            </span>
                          ))}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <button type="button" className="nut nut-moi-lop" onClick={() => tc.chonLop('moi-lop')}>
            Xem bài của mọi lớp ({tc.tongSoBai} bài) <Icon ten="phai" />
          </button>
        </section>
      )}

      {!dangTim && lop !== null && (
        <div className="thanh-loc">
          <button type="button" className="nut nut-doi-lop" aria-label={`Đang xem ${tenLop(lop).toLowerCase()}, bấm để đổi lớp`} onClick={() => tc.chonLop(null)}>
            {tenLop(lop)} <Icon ten="xuong" />
          </button>
          <div className="the-mon-hang" role="group" aria-label="Lọc theo môn">
            {tc.cacMon.map((m) => (
              <button
                key={m.mon}
                type="button"
                className="the-mon"
                style={{ '--mau-mon': `var(--mon-${m.mon})`, '--mau-mon-chu': `var(--mon-${m.mon}-chu)` } as React.CSSProperties}
                aria-pressed={mon === m.mon}
                aria-label={`${m.ten}, ${m.so} bài`}
                onClick={(e) => {
                  tc.chonMon(m.mon)
                  e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
                }}
              >
                <MonIcon mon={m.mon} size={20} />
                <strong>{m.ten}</strong>
                <span className="so-bai">{m.so}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {loiVao}

      {!dangTim && mon === null && tc.vuaXem.length > 0 && (
        <section className="nhom-bai">
          <h2>Vừa xem</h2>
          <ul className="luoi-bai">
            {tc.vuaXem.map((s) => (
              <li key={s.id}>
                <DongBai meta={s} nhan={nhanThe(s, true)} ghiNhanNhap={tc.ghiNhanNhap} daXong={tc.daXong.includes(s.id)} daGhim={boBai.includes(s.id)} ghim={ghim} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {dangTim && nhom.length === 0 && (
        <div className="rong" role="status">
          <p>Không có bài nào khớp. Thử gõ ngắn hơn, ví dụ "sóng" hoặc "python".</p>
          <button type="button" className="nut" onClick={() => tc.setTuKhoa('')}>
            Xóa chữ đang tìm
          </button>
        </div>
      )}

      <div className="cac-nhom">
        {nhom.map((n) => (
          <section key={n.ten} className="nhom-bai" style={n.mon && ({ '--mau-mon-chu': `var(--mon-${n.mon}-chu)` } as React.CSSProperties)}>
            <h2>
              {n.mon && <MonIcon mon={n.mon} size={24} />} {n.ten}
              {n.chang.length > 0 && (
                <span className="tien-do">
                  {n.sims.some((s) => s.coSan) && <><span className="nhan-san"><Icon ten="sanTao" /></span> có sân sáng tạo<span aria-hidden="true"> · </span></>}
                  {loiTienDo(n, tc.daXong)}
                </span>
              )}
            </h2>
            {n.chang.length > 0 ? (
              <LoTrinh nhom={n} daXong={tc.daXong} ghiNhanNhap={tc.ghiNhanNhap} boBai={boBai} ghim={ghim} />
            ) : (
            <ul className="luoi-bai">
              {n.sims.map((s) => (
                <li key={s.id}>
                  <DongBai meta={s} nhan={nhanThe(s, dangTim || (lop === 'moi-lop' && mon === null))} ghiNhanNhap={tc.ghiNhanNhap} daXong={tc.daXong.includes(s.id)} daGhim={boBai.includes(s.id)} ghim={ghim} />
                </li>
              ))}
            </ul>
            )}
          </section>
        ))}
      </div>

      {tc.nhacNhap && <p className="nhac-nhap"><Icon ten="banNhap" /> {tc.nhacNhap}</p>}
    </>
  )
}
