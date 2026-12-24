import { Icon } from '../../../engine/views/Icon.tsx'

/** Nút bật, tắt chế độ máy chiếu. Trang gọi `useProjectorMode` một lần rồi đưa xuống, để phím P không bị nghe hai lần. */
export function NutMayChieu({ bat, doi, gon = false }: { bat: boolean; doi(): void; gon?: boolean }) {
  return (
    <button type="button" className="nut nut-may-chieu" aria-pressed={bat} aria-keyshortcuts="P" title="Bật/tắt chế độ máy chiếu (phím P)" onClick={doi}>
      <Icon ten="mayChieu" /> {gon ? 'Máy chiếu' : 'Chế độ máy chiếu'}
      <kbd className="phim-tat" aria-hidden="true">
        P
      </kbd>
    </button>
  )
}
