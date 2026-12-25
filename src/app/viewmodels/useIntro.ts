import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { itChuyenDong } from '../../engine/viewmodels/chuyenDong.ts'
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
/** Vẽ nháp nhiều nhất ngần này ms rồi chiếu luôn: máy yếu mà nháp cho hết thì phải nhìn màn hình trống gần chục giây. */
const NHAP_TOI_DA = 600
/** Mỗi khung hình phim tiến nhiều nhất ngần này giây. Máy chậm vẫn theo kịp giờ thật; chuyển sang thẻ khác rồi quay lại thì chiếu tiếp, không nhảy cóc. */
const KHUNG_TOI_DA = 0.25
/** Ngần này khung liền nhau đều chậm hơn mức trên thì thôi chiếu, hiện luôn hình cuối. */
const KHUNG_QUA_CHAM = 8

/** Phần vẽ do view đưa vào: `nap` đọc bảng màu, `khung` vẽ hình ở giây thứ t. */
export interface PhimIntro {
  nap(doc: (bien: string) => string): void
  khung(ctx: CanvasRenderingContext2D, rong: number, cao: number, t: number, phan: boolean): void
}

/**
 * Tự hạ độ nét khi máy vẽ không kịp: xem trung vị của 12 khung một (máy rất chậm thì 5 khung), chậm hơn ~48 khung/giây thì vẽ thưa lại.
 * Dùng trung vị để một lần khựng do chương trình khác không làm hình mờ đi.
 */
class DoNet {
  tiLe = 1
  private mau: number[] = []
  private tong = 0
  private cho = 3
  /** Báo thời gian của khung vừa rồi (ms). Trả về true nếu vừa hạ độ nét. */
  them(ms: number): boolean {
    if (this.cho > 0) {
      this.cho--
      return false
    }
    this.mau.push(ms)
    this.tong += ms
    if (this.mau.length < (this.tong > 400 ? 5 : 12)) return false
    const giua = this.mau.sort((a, b) => a - b)[this.mau.length >> 1]
    this.mau = []
    this.tong = 0
    if (giua <= 21 || this.tiLe <= 0.42) return false
    this.tiLe *= giua > 36 ? 0.6 : 0.8
    this.cho = 3
    return true
  }
}

/**
 * Chiếu phim giới thiệu lên canvas rồi dừng ở màn hình cuối (hình vẫn sống, không tự đóng), phát tiếng nhẹ,
 * nhận Esc để bỏ qua, và dọn hết khi kết thúc hoặc khi component bị gỡ.
 * Phim không bao giờ được chặn đường vào app: máy không vẽ được thì bỏ qua phim, vẽ quá chậm thì tới thẳng hình cuối.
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
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) {
      introStore.finish()
      return
    }
    const net = new DoNet()
    const nhap = [...VE_NHAP]
    let dungYen = itChuyenDong()
    let t = 0
    let dau = 0
    let truoc = 0
    let cham = 0
    let raf = 0
    let tieng = 0

    const doCo = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const ti = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(DIEM_ANH_TOI_DA / Math.max(1, width * height))) * net.tiLe
      canvas.width = Math.max(1, Math.round(width * ti))
      canvas.height = Math.max(1, Math.round(height * ti))
    }
    /** Vẽ một khung. Trả về false nếu máy không vẽ được: đóng phim, vào thẳng app. */
    const ve = (luc: number): boolean => {
      try {
        phim.khung(ctx, canvas.width, canvas.height, luc, document.documentElement.dataset.theme === 'codien')
        return true
      } catch (loi) {
        console.warn('Không chiếu được phần giới thiệu, vào thẳng app.', loi)
        cancelAnimationFrame(raf)
        introStore.finish()
        return false
      }
    }

    /** Hiện hình cuối đứng yên: khi đã tắt hiệu ứng, hoặc khi máy vẽ quá chậm. */
    const hinhCuoi = () => {
      dungYen = true
      cancelAnimationFrame(raf)
      t = HINH_CUOI
      if (!ve(t)) return
      setSanSang(true)
      setScene(3)
      setXong(true)
    }

    const buoc = (gio: number) => {
      raf = requestAnimationFrame(buoc)
      dau ||= gio
      const luc = nhap.shift()
      if (luc !== undefined && gio - dau < NHAP_TOI_DA) {
        ve(luc)
        return
      }
      if (truoc === 0) {
        truoc = gio
        setSanSang(true)
      }
      const khung = (gio - truoc) / 1000
      truoc = gio
      if (net.them(khung * 1000)) doCo()
      cham = khung > KHUNG_TOI_DA ? cham + 1 : 0
      if (cham >= KHUNG_QUA_CHAM) {
        hinhCuoi()
        return
      }
      t += Math.min(KHUNG_TOI_DA, khung)
      if (!ve(t)) return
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
      if (dungYen) ve(t)
    })
    theoCo.observe(canvas)
    raf = requestAnimationFrame(dungYen ? hinhCuoi : buoc)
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
