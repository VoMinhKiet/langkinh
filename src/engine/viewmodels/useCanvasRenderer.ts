import { useEffect, useRef, type RefObject } from 'react'
import { laPhongToi, type TenPhong } from '../models/phongNen.ts'
import type { Palette, View } from '../models/types.ts'
import { ganLuoiPhong } from './phongCanvas.ts'
import { readThemeColor } from './readThemeColor.ts'
import { VeNhap, type VeMotNhip } from './veNhap.ts'

/** Đọc màu từ chính canvas (kế thừa từ <html>, canvas có thể khai báo lại biến riêng); cỡ chữ gốc đọc từ <html>. */
function readPalette(p: Palette, el: Element): void {
  p.text = readThemeColor('text', el)
  p.muted = readThemeColor('text-muted', el)
  p.accent = readThemeColor('accent', el)
  p.surface = readThemeColor('surface', el)
  p.border = readThemeColor('border', el)
  p.ink = readThemeColor('ink', el)
  p.blue = readThemeColor('c-blue', el)
  p.red = readThemeColor('c-red', el)
  p.green = readThemeColor('c-green', el)
  p.yellow = readThemeColor('c-yellow', el)
  p.sky = readThemeColor('sky', el)
  p.ground = readThemeColor('ground', el)
  p.grid = readThemeColor('grid', el)
  p.vectorV = readThemeColor('vector-v', el)
  p.vectorA = readThemeColor('vector-a', el)
  p.vectorF = readThemeColor('vector-f', el)
  p.particle1 = readThemeColor('particle-1', el)
  p.particle2 = readThemeColor('particle-2', el)
  p.particle3 = readThemeColor('particle-3', el)
  p.font = readThemeColor('font', el)
  p.fontPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
  p.line = p.fontPx / 16
}

/**
 * Gắn một canvas với một runner (SimRunner hoặc SanRunner): xử lý devicePixelRatio, resize theo khung chứa, đổi theme,
 * và vẽ lại khi runner báo, nhiều nhất một lần mỗi khung hình. Hàm `render` nhận ctx đã scale sẵn nên vẽ theo pixel CSS.
 * `trung`: cho biết khung sắp vẽ có y hệt khung đang hiện không, để bỏ qua khi runner báo mà hình không đổi.
 * `nhipToi`: các nhịp sắp tới để vẽ nháp lúc rảnh; `khoa` đổi (sang bước khác, đổi tham số) thì làm lại từ đầu.
 */
export function useCanvasRenderer(
  runner: { subscribe(fn: () => void): () => void; readonly trongKhung?: boolean },
  render: (ctx: CanvasRenderingContext2D, view: View) => void,
  nen?: () => TenPhong | undefined,
  nhipToi?: { khoa: () => unknown; cac: () => Iterable<VeMotNhip> },
  trung?: { giongCu(): boolean; daVe(): void },
): RefObject<HTMLCanvasElement | null> {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const renderRef = useRef(render)
  const nenRef = useRef(nen)
  const nhipRef = useRef(nhipToi)
  const trungRef = useRef(trung)

  useEffect(() => {
    renderRef.current = render
    nenRef.current = nen
    nhipRef.current = nhipToi
    trungRef.current = trung
  })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    ganLuoiPhong(ctx)

    const palette: Palette = { text: '', muted: '', accent: '', surface: '', border: '', ink: '', blue: '', red: '', green: '', yellow: '', sky: '', ground: '', grid: '', vectorV: '', vectorA: '', vectorF: '', particle1: '', particle2: '', particle3: '', font: '', fontPx: 16, line: 1 }
    const view: View = { width: 0, height: 0, dpr: 1, palette, haiHinh: false }
    const docGiaoDien = () => {
      view.coDien = document.documentElement.dataset.theme === 'codien'
      readPalette(palette, canvas)
    }
    docGiaoDien()

    const nhap = new VeNhap()
    let khoaNhap: unknown
    const veNgay = () => {
      if (view.width < 40 || view.height < 40) return // trang vừa mở, khung chưa có kích thước thật
      // Phông tối (ban đêm, bảng mạch...): canvas khai báo lại bộ màu, code vẽ vẫn đọc cùng tên màu. Cổ điển giữ giấy sáng như tranh SGK.
      view.nen = nenRef.current?.()
      const toi = laPhongToi(view.nen) && !view.coDien
      if (toi !== canvas.classList.contains('nen-toi')) {
        canvas.classList.toggle('nen-toi', toi)
        readPalette(palette, canvas)
      }
      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0)
      ctx.clearRect(0, 0, view.width, view.height)
      renderRef.current(ctx, view)
      trungRef.current?.daVe()
      const sapToi = nhipRef.current
      if (sapToi && sapToi.khoa() !== khoaNhap) {
        khoaNhap = sapToi.khoa()
        nhap.batDau(view, sapToi.cac)
      }
    }

    // Đang chạy mà kéo thì runner báo hai lần trong một khung hình: một lần từ chuột, một lần từ vòng lặp. Lần báo từ chuột chỉ hẹn vẽ;
    // trình duyệt xử lí chuột ngay trước lượt vẽ nên hình vẫn ra đúng khung đó, còn vòng lặp thấy đã hẹn thì thôi. Mỗi khung vẽ một lần.
    let hen = 0
    const paint = () => {
      if (hen) return
      if (runner.trongKhung) veNgay()
      else hen = requestAnimationFrame(() => {
        hen = 0
        veNgay()
      })
    }

    const resize = () => {
      // Đo bằng clientWidth, không dùng getBoundingClientRect: lúc hình thứ hai đang bật ra (CSS transform thu nhỏ),
      // getBoundingClientRect trả về cỡ đã thu nhỏ, hình sẽ vẽ ở cỡ đó rồi bị kéo giãn, chữ to và mờ hơn hình bên cạnh.
      view.dpr = window.devicePixelRatio || 1
      view.width = canvas.clientWidth
      view.height = canvas.clientHeight
      canvas.width = Math.max(1, Math.round(view.width * view.dpr))
      canvas.height = Math.max(1, Math.round(view.height * view.dpr))
      khoaNhap = undefined // cỡ chữ đổi theo khung nên phải vẽ nháp lại
      veNgay() // đổi cỡ làm canvas trắng nên phải vẽ ngay
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    // Đổi theme / chế độ máy chiếu: thay đổi thuộc tính của <html>.
    const themeObserver = new MutationObserver(() => {
      docGiaoDien()
      paint()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] })

    // Kéo cửa sổ sang màn hình khác tỉ lệ (hoặc zoom trình duyệt) làm devicePixelRatio đổi mà kích thước CSS giữ nguyên:
    // ResizeObserver không báo, nên nghe riêng thay đổi độ phân giải.
    let dprQuery: MediaQueryList | null = null
    const onDprChange = () => {
      resize()
      listenDpr()
    }
    const listenDpr = () => {
      dprQuery?.removeEventListener('change', onDprChange)
      dprQuery = window.matchMedia?.(`(resolution: ${window.devicePixelRatio || 1}dppx)`) ?? null
      dprQuery?.addEventListener('change', onDprChange)
    }
    listenDpr()

    const unsubscribe = runner.subscribe(() => {
      if (!trungRef.current?.giongCu()) paint()
    })
    resize()

    return () => {
      if (hen) cancelAnimationFrame(hen)
      nhap.dung()
      resizeObserver.disconnect()
      themeObserver.disconnect()
      dprQuery?.removeEventListener('change', onDprChange)
      unsubscribe()
    }
  }, [runner])

  return canvasRef
}
