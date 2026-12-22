import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { introStore } from '../../models/intro.ts'
import { TEN_MON, THU_TU_MON } from '../../models/mon.ts'
import type { MonHoc } from '../../../engine/models/types.ts'
import { choPhepChuyenDong, useIntro } from '../../viewmodels/useIntro.ts'
import { useSapXepDemo } from '../../viewmodels/useSapXepDemo.ts'
import { LapLanh } from './LapLanh.tsx'
import { HinhHoaHoc, HinhSinhHoc, HinhTin, HinhToan, HinhVatLy } from './IntroMon.tsx'

/** Mô tả mỗi cảnh: không hiện trên màn hình, chỉ để trình đọc màn hình đọc cho người khiếm thị. */
const LOI_DAN = [
  'Giữa đêm, trang sách khô khan quá…',
  'Rồi một Lăng Kính chen vào giữa bạn và trang sách.',
  'Bình minh lên, nắng xuyên qua lăng kính thành cầu vồng.',
  'Mỗi bong bóng là một thí nghiệm của một môn: quả bóng rơi (Vật lý), 2H₂ + O₂ thành 2H₂O (Hóa học), lai AaBb × AaBb cho tỉ lệ 9 : 3 : 3 : 1 (Sinh học), giải phương trình bậc hai bằng đồ thị (Toán), sắp xếp dãy số (Tin học).',
]

/**
 * Công thức "khô khan" bay lơ lửng trước bức tường: x, y (em trên sân khấu 160×90), z (1/10 em), nghiêng (độ).
 * Chỉ đặt ở chỗ trống: phía trên mặt bàn (y dưới ~52), không đụng học sinh (x 44–76), dấu "?" và cửa sổ (x từ 104, y tới 40).
 * z nhỏ (sát tường) để khi căn phòng xoay thì chữ không trôi ra ngoài mép khung hình.
 */
const CONG_THUC = [
  { t: 'v = v₀ + at', x: 22, y: 21, z: -20, r: -6 },
  { t: 's = v₀t + ½at²', x: 9, y: 35, z: -60, r: 4 },
  { t: 'Fe + S → FeS', x: 80, y: 28, z: -80, r: 3 },
  { t: 'x² − 5x + 6 = 0', x: 10, y: 7, z: -60, r: -4 },
  { t: 'F = m·a', x: 24, y: 49, z: -30, r: 5 },
  { t: 'sin i = n·sin r', x: 112, y: 48, z: -80, r: -3 },
]

/** Vài ngôi sao trong cửa sổ ban đêm (toạ độ trong khung 48×36). */
const SAO_DEM = [[24, 6], [32, 12], [40, 7], [28, 22], [38, 26], [18, 24], [6, 28], [44, 17]]

/** Vài ngôi sao lấp lánh quanh tiêu đề (đơn vị em của sân khấu). */
const SAO_TIEU_DE = [
  { x: '49em', y: '-1.5em', s: '3em', d: '0s' },
  { x: '108em', y: '0.5em', s: '2.4em', d: '0.6s' },
  { x: '79em', y: '-2em', s: '2em', d: '1.1s' },
]

/** Tâm các bong bóng môn học trên màn hình cuối (em, xếp thành vòm như cầu vồng). */
const BONG_MON: { mon: MonHoc; x: number; y: number }[] = THU_TU_MON.map((mon, i) => ({
  mon,
  x: 22 + i * 29,
  y: [58, 50, 46, 50, 58][i],
}))

/** Phần giới thiệu: chỉ hiện khi store báo đang mở. */
export function Intro() {
  const dangMo = useSyncExternalStore(introStore.subscribe, introStore.getSnapshot)
  return dangMo ? <IntroChay /> : null
}

function IntroChay() {
  const { scene, leaving, skip, skipRef } = useIntro()
  const [coChuyenDong] = useState(choPhepChuyenDong)
  const buocSapXep = useSapXepDemo(scene === 3, coChuyenDong)
  const hinhMon: Record<MonHoc, ReactNode> = {
    vatly: <HinhVatLy />,
    hoahoc: <HinhHoaHoc />,
    sinhhoc: <HinhSinhHoc />,
    toan: <HinhToan />,
    tin: <HinhTin buoc={buocSapXep} />,
  }

  return (
    <div
      className={`intro s${scene}${leaving ? ' intro-ra' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Giới thiệu Lăng Kính"
      onClick={scene === 3 ? skip : undefined}
    >
      <div className="intro-stage" aria-hidden="true">
        <div className="intro-world">
          <div className="l l-wall" />
          <div className="l l-cua-so">
            <div className="troi">
              <svg className="vang-trang" viewBox="0 0 48 36" focusable="false">
                <circle className="trang-nua" cx="11" cy="10" r="4.2" />
                <circle className="trang-khuat" cx="13" cy="9" r="3.6" />
                {SAO_DEM.map(([x, y]) => (
                  <circle key={`${x}-${y}`} className="sao-dem" cx={x} cy={y} r="0.55" />
                ))}
              </svg>
              <i className="mat-troi" />
            </div>
          </div>
          <div className="l l-desk" />

          {CONG_THUC.map((c) => (
            <span
              key={c.t}
              className="l l-cong-thuc"
              style={{ '--x': `${c.x}em`, '--y': `${c.y}em`, '--z': `${c.z / 10}em`, '--r': `${c.r}deg` } as CSSProperties}
            >
              <em>{c.t}</em>
            </span>
          ))}

          <div className="l l-hs">
            <HocSinh />
          </div>
          <div className="l l-sach">
            <div className="sach-trang">
              <i /><i /><i /><i /><b>v = v₀ + at</b>
            </div>
            <div className="sach-trang">
              <i /><i /><i /><i /><b>F = m·a</b>
            </div>
          </div>
          <div className="l l-bong-thoai">
            <span className="hoi">?</span>
            <span className="ngu">z<small>z</small></span>
          </div>

          {/* Đèn bàn: vệt sáng ấm quanh quyển sách (chỉ ban đêm). */}
          <div className="l l-den" />

          {scene >= 2 && <TiaSang />}
          <div className="l l-lang-kinh">
            <LangKinh />
          </div>

        </div>

        {/* Màn hình mới (cảnh 4): nền trời có cầu vồng, tên app và 5 bong bóng môn học. */}
        <div className="man-moi">
          <svg className="cau-vong" viewBox="0 0 160 90" focusable="false">
            {['--c-red', '--c-yellow', '--c-green', '--c-blue', '--c-purple'].map((v, i) => (
              <circle key={v} cx="80" cy="98" r={64 - i * 2.4} style={{ stroke: `var(${v})` }} />
            ))}
          </svg>
          <div className="tieu-de">
            <strong>Lăng Kính</strong>
            <span className="tieu-de-phu">Nhìn bài học qua một lăng kính mới</span>
            <LapLanh sao={SAO_TIEU_DE} />
          </div>
          {BONG_MON.map((b, i) => (
            <div
              key={b.mon}
              className={`mon-bong m-${b.mon}`}
              style={{ '--x': `${b.x}em`, '--y': `${b.y}em`, '--i': i } as CSSProperties}
            >
              <div className="mon-hinh">{hinhMon[b.mon]}</div>
              <span className="mon-ten">{TEN_MON[b.mon]}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="intro-doc" role="status">
        {LOI_DAN[scene]}
      </p>
      {scene === 3 && (
        <p className="intro-goi-y">
          Bấm vào bất kỳ đâu hoặc nhấn <kbd>Enter</kbd> để vào Lăng Kính
        </p>
      )}
      <button ref={skipRef} type="button" className="nut intro-bo-qua" aria-label="Bỏ qua phần giới thiệu" onClick={skip}>
        Bỏ qua ⏭
        <kbd className="phim-tat" aria-hidden="true">
          Esc
        </kbd>
      </button>
    </div>
  )
}

/** Học sinh ngồi sau bàn: cảnh 1–2 mệt mỏi, cảnh 3 ngạc nhiên, cảnh 4 tươi tỉnh (đổi bằng CSS theo lớp s0..s3). */
function HocSinh() {
  return (
    <svg viewBox="0 0 40 50" className="hs" focusable="false">
      <path className="hs-ao" d="M3 50 L6 33 Q20 27 34 33 L37 50 Z" />
      <path className="hs-co" d="M15 29.5 L20 36 L25 29.5" />
      <rect className="hs-da" x="17" y="25" width="6" height="6" rx="2" />
      <circle className="hs-da" cx="20" cy="16" r="10" />
      <path className="hs-toc" d="M9.6 15 Q8 4 20 4.6 Q32 4 30.4 15 Q27 9.5 20 10.5 Q13 9.5 9.6 15 Z" />
      <g className="hs-met">
        <path d="M13.5 16.5 h5 M21.5 16.5 h5" />
        <path d="M16 23 h8" />
      </g>
      <g className="hs-ngac">
        <circle cx="16" cy="16.5" r="2.1" />
        <circle cx="24" cy="16.5" r="2.1" />
        <circle cx="20" cy="23" r="1.9" />
      </g>
      <g className="hs-vui">
        <path d="M13.4 17 q2.6 -3.4 5.2 0 M21.4 17 q2.6 -3.4 5.2 0" />
        <path d="M14.5 21.5 q5.5 5.5 11 0" />
      </g>
    </svg>
  )
}

/** Lăng kính (cùng hình với favicon), có mặt cười. */
function LangKinh() {
  return (
    <div className="lk">
      <i className="lk-bong-do" />
      <svg className="lk-vien" viewBox="0 0 64 64" focusable="false">
        <polygon className="lk-than" points="30,5 52,55 8,55" />
        <polygon className="lk-bong" points="30,9 36,53 12,53" />
        <g className="lk-mat">
          <circle cx="23.5" cy="38" r="4.6" />
          <circle cx="36.5" cy="38" r="4.6" />
          <circle className="long" cx="24.5" cy="38.5" r="2" />
          <circle className="long" cx="37.5" cy="38.5" r="2" />
          <path d="M24 46 q6 6 12 0" />
        </g>
      </svg>
    </div>
  )
}

/**
 * Nắng từ mặt trời (trong cửa sổ) chiếu vào mặt phải lăng kính, rồi tách thành 5 màu bay ra mặt trái, trải lên quyển sách.
 * Toạ độ theo em của sân khấu (lăng kính nhìn như 24,5em, tâm 60,52,5; giữa mặt phải ~ 63,5,51,7; giữa mặt trái ~ 55,51,7).
 * Năm tia dừng phía trên dòng công thức cuối trang để không che chữ; vệt cầu vồng loang trên giấy nằm trong quyển sách (.l-sach::before).
 * Lớp này được thu nhỏ lại đúng bằng hệ số phối cảnh của nó (xem .l-tia), nên toạ độ ở đây là toạ độ NHÌN THẤY trên màn hình,
 * trùng với mặt trời trong cửa sổ và với lăng kính.
 */
function TiaSang() {
  return (
    <svg className="l l-tia" viewBox="0 0 160 90" focusable="false">
      <line className="tia tia-vao" x1="124" y1="23.7" x2="63.5" y2="51.7" pathLength="1" />
      <path className="loe" d="M63.5 48.3 L64.4 50.8 L66.9 51.7 L64.4 52.6 L63.5 55.1 L62.6 52.6 L60.1 51.7 L62.6 50.8 Z" />
      <line className="tia tia-ra r1" x1="55" y1="51.7" x2="36" y2="72" pathLength="1" />
      <line className="tia tia-ra r2" x1="55" y1="51.7" x2="44" y2="73" pathLength="1" />
      <line className="tia tia-ra r3" x1="55" y1="51.7" x2="52" y2="73.5" pathLength="1" />
      <line className="tia tia-ra r4" x1="55" y1="51.7" x2="60" y2="73.5" pathLength="1" />
      <line className="tia tia-ra r5" x1="55" y1="51.7" x2="68" y2="73" pathLength="1" />
    </svg>
  )
}
