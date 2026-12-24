import { Icon } from '../../../engine/views/Icon.tsx'
import { HOI_CHE, MUC_THICH, NHAN_DAI_NHAT, NHOM_Y } from '../../models/gopY.ts'
import { useGopY } from '../../viewmodels/useGopY.ts'
import { MatGopY } from './MatGopY.tsx'

/** Nút Góp ý ở đầu trang và bảng câu hỏi thả xuống: chọn nét mặt của Lăng, bấm các ý có sẵn, viết thêm nếu muốn. */
export function GopY() {
  const { open, bamNut, wrapRef, triggerRef, onBlur, bangRef, traLoi, tinhTrang, cauGoi, chonMuc, bamY, viet, gui } = useGopY()
  const dangGui = tinhTrang === 'gui'
  const loi = tinhTrang === 'loi'

  return (
    <div className="gop-y" ref={wrapRef} onBlur={onBlur}>
      <button ref={triggerRef} type="button" className="nut nut-gop-y" aria-label="Góp ý" aria-haspopup="dialog" aria-expanded={open} aria-controls="bang-gop-y" onClick={bamNut}>
        <Icon ten="gopY" />
        <span>Góp ý</span>
      </button>
      {open && (
        <div ref={bangRef} id="bang-gop-y" className="bang-gop-y" role="dialog" aria-label="Góp ý">
          {tinhTrang === 'xong' ? (
            <CamOn />
          ) : (
            <>
              <div className="gy-canh">
                <BaiCo />
                <h2>Bạn thấy Lăng Kính thế nào?</h2>
                <p className="gy-nhac" role="status">
                  {tinhTrang === 'thieu' && 'Chọn một nét mặt trước nhé'}
                </p>
                <div className="gy-nam-mat" role="radiogroup" aria-label="Mức độ thích" data-lac={tinhTrang === 'thieu' || undefined}>
                  {MUC_THICH.map(({ ten }) => (
                    <label key={ten}>
                      <input type="radio" name="muc-thich" checked={traLoi.muc === ten} onChange={() => chonMuc(ten)} />
                      <MatGopY muc={ten} />
                      <span className="gy-ten">{ten}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="gy-than">
                {NHOM_Y.map((n) => (
                  <section key={n.id} data-nhom={n.id}>
                    <h3 id={`gy-${n.id}`}>{n.cauHoi}</h3>
                    <div className="gy-cac-y" role="group" aria-labelledby={`gy-${n.id}`}>
                      {n.y.map((y) => (
                        <button key={y} type="button" className="gy-y" aria-pressed={traLoi.y.includes(y)} onClick={() => bamY(y)}>
                          <Icon ten="dung" />
                          {y}
                        </button>
                      ))}
                    </div>
                  </section>
                ))}
                <section>
                  <h3 id="gy-che-nhat">{HOI_CHE}</h3>
                  <textarea className="gy-viet" rows={2} maxLength={NHAN_DAI_NHAT} aria-labelledby="gy-che-nhat" placeholder={cauGoi} value={traLoi.nhan} onChange={(e) => viet(e.target.value)} />
                </section>
                <div className="gy-cuoi">
                  {loi ? (
                    <p className="gy-loi" role="alert">
                      Chưa gửi được, có thể do mất mạng. Câu trả lời vẫn còn đây.
                    </p>
                  ) : (
                    <small>Không hỏi tên. Câu trả lời được gửi tới người làm Lăng Kính qua Google Biểu mẫu.</small>
                  )}
                  <button type="button" className="nut nut-chinh" aria-disabled={dangGui} onClick={gui}>
                    {dangGui ? 'Đang gửi…' : loi ? 'Gửi lại' : 'Gửi góp ý'}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

/** Đã gửi: lá thư bay vào người Lăng, Lăng tỏa đủ bảy tia. */
function CamOn() {
  return (
    <div className="gy-cam-on" role="status">
      <BaiCo />
      <MatGopY muc="Mê luôn" />
      <Icon ten="guiThu" className="gy-thu" />
      <div className="gy-loi-cam-on">
        <h2>Cảm ơn bạn!</h2>
        <p>Góp ý đã gửi đi rồi.</p>
      </div>
    </div>
  )
}

function BaiCo() {
  return (
    <svg className="gy-co" viewBox="0 0 700 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M-5 65V24Q90 0 190 18Q300 0 410 18Q520 2 610 16Q670 8 705 18V65z" />
      <path d="M-5 65V38Q170 26 350 36Q540 46 705 32V65z" />
    </svg>
  )
}
