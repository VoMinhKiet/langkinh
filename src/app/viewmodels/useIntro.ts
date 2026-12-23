import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { readThemeColor } from '../../engine/viewmodels/readThemeColor.ts'
import { canhLuc, HINH_CUOI, introStore, MOC } from '../models/intro.ts'
import { NHAC_INTRO } from '../models/nhacIntro.ts'
import { imDan, phatNot } from '../models/sound.ts'

/** Thời gian chờ cho hiệu ứng mờ dần ở cuối (ms). */
const RA_MS = 350
/** Số điểm ảnh tối đa của canvas: màn hình rất nét thì vẽ thưa hơn, mắt không thấy khác. */
const DIEM_ANH_TOI_DA = 2.2e6
/** Các thời điểm vẽ nháp trước khi chiếu, để trình duyệt nạp sẵn phông chữ và hiệu ứng, lần chiếu đầu không khựng. */
const VE_NHAP = [0.5, 2, 3.5, 4.8, 5.2, 7, 8.4, 9, 9.7, 10.4, 10.9, 11.4, 11.8, 12.3, 13.5]

/** Phần vẽ do view đưa vào: `nap` đọc bảng màu, `khung` vẽ hình ở giây thứ t. */
export interface PhimIntro {
  nap(doc: (bien: string) => string): void
  khung(ctx: CanvasRenderingContext2D, rong: number, cao: number, t: number, phan: boolean): void
}

/** Phần giới thiệu có được chuyển động không: không nếu đã tắt hiệu ứng hoặc máy bật "giảm chuyển động". Cổ điển vẫn được, xem fx.css. */
function choPhepChuyenDong(): boolean {
  if (document.documentElement.classList.contains('no-fx')) return false
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/**
 * Tự hạ độ nét khi máy vẽ không kịp: xem trung vị của 12 khung một, chậm hơn ~48 khung/giây thì vẽ thưa lại.
 * Dùng trung vị để một lần khựng do chương trình khác không làm hình mờ đi.
 */
class DoNet {
  tiLe = 1
  private mau: number[] = []
  private cho = 3
  /** Báo thời gian của khung vừa rồi (ms). Trả về true nếu vừa hạ độ nét. */
  them(ms: number): boolean {
    if (this.cho > 0) {
      this.cho--
      return false
    }
    this.mau.push(ms)
    if (this.mau.length < 12) return false
    const giua = this.mau.sort((a, b) => a - b)[6]
    this.mau = []
    if (giua <= 21 || this.tiLe <= 0.42) return false
    this.tiLe *= giua > 36 ? 0.6 : 0.8
    this.cho = 3
    return true
  }
}

/**
 * Chiếu phim giới thiệu lên canvas rồi dừng ở màn hình cuối (hình vẫn sống, không tự đóng), phát tiếng nhẹ,
 * nhận Esc để bỏ qua, và dọn hết khi kết thúc hoặc khi component bị gỡ.
 */
export function useIntro(phim: PhimIntro): {
  scene: 0 | 1 | 2 | 3
  /** Đã vẽ nháp xong, bắt đầu chiếu. */
  sanSang: boolean
  /** Đã tới màn hình cuối: bấm vào đâu cũng vào app. */
  xong: boolean
  leaving: boolean
  skip: () => void
  skipRef: RefObject<HTMLButtonElement | null>
  canvasRef: RefObject<HTMLCanvasElement | null>
} {
  const [scene, setScene] = useState<0 | 1 | 2 | 3>(0)
  const [sanSang, setSanSang] = useState(false)
  const [xong, setXong] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const skipRef = useRef<HTMLButtonElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const doneRef = useRef(false)

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    setLeaving(true)
    imDan(RA_MS / 1000)
    window.setTimeout(() => introStore.finish(), RA_MS)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { alpha: false })
    if (!canvas || !ctx) return
    const dong = choPhepChuyenDong()
    const net = new DoNet()
    const nhap = dong ? [...VE_NHAP] : []
    let t = dong ? 0 : HINH_CUOI
    let truoc = 0
    let raf = 0
    let tieng = 0

    const doCo = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const ti = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(DIEM_ANH_TOI_DA / Math.max(1, width * height))) * net.tiLe
      canvas.width = Math.max(1, Math.round(width * ti))
      canvas.height = Math.max(1, Math.round(height * ti))
    }
    const ve = (luc: number) => phim.khung(ctx, canvas.width, canvas.height, luc, document.documentElement.dataset.theme === 'codien')

    const buoc = (gio: number) => {
      raf = requestAnimationFrame(buoc)
      const luc = nhap.shift()
      if (luc !== undefined) {
        ve(luc)
        return
      }
      if (truoc === 0) {
        truoc = gio
        setSanSang(true)
      }
      if (net.them(gio - truoc)) doCo()
      t += Math.min(0.05, (gio - truoc) / 1000) // chuyển sang thẻ khác rồi quay lại thì chiếu tiếp, không nhảy cóc
      truoc = gio
      ve(t)
      while (tieng < NHAC_INTRO.length && t >= NHAC_INTRO[tieng][0]) {
        if (document.documentElement.dataset.sound === 'on' && !doneRef.current) phatNot(NHAC_INTRO[tieng][1])
        tieng++
      }
      setScene(canhLuc(t))
      setXong(t >= MOC.het)
    }

    phim.nap((bien) => readThemeColor(bien, canvas))
    doCo()
    const theoCo = new ResizeObserver(() => {
      doCo()
      if (!dong) ve(t)
    })
    theoCo.observe(canvas)
    raf = requestAnimationFrame(
      dong
        ? buoc
        : () => {
            ve(t)
            setSanSang(true)
            setScene(3)
            setXong(true)
          },
    )
    return () => {
      cancelAnimationFrame(raf)
      theoCo.disconnect()
    }
  }, [phim])

  // Esc bỏ qua; focus vào nút Bỏ qua ngay khi mở để Enter/Space cũng bỏ qua được.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish()
    }
    document.addEventListener('keydown', onKeyDown)
    skipRef.current?.focus({ preventScroll: true })
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [finish])

  return { scene, sanSang, xong, leaving, skip: finish, skipRef, canvasRef }
}
