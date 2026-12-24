import { Fragment, useEffect, useRef, useSyncExternalStore } from 'react'
import { Icon } from '../../../engine/views/Icon.tsx'
import { bangPhimStore, NHOM_PHIM } from '../../models/phimTat.ts'
import { usePhimTat } from '../../viewmodels/usePhimTat.ts'

/** Bảng phím tắt, mở bằng phím ? hoặc từ Cài đặt. Hộp thoại gốc của trình duyệt lo việc giữ focus và phím Esc. */
export function BangPhimTat() {
  const mo = useSyncExternalStore(bangPhimStore.subscribe, bangPhimStore.getSnapshot)
  usePhimTat('?', bangPhimStore.doi)
  return mo && <Bang />
}

function Bang() {
  const hop = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = hop.current
    const truoc = document.activeElement
    d?.showModal()
    return () => {
      d?.close()
      if (truoc instanceof HTMLElement) truoc.focus()
    }
  }, [])
  return (
    <dialog
      ref={hop}
      className="bang-phim"
      aria-labelledby="ten-bang-phim"
      onCancel={(e) => {
        e.preventDefault()
        bangPhimStore.dong()
      }}
      // Bấm ra nền tối quanh bảng thì đóng: chỉ lúc đó đích mới là chính <dialog>.
      onClick={(e) => e.target === e.currentTarget && bangPhimStore.dong()}
      // Đang xem bảng thì phím không điều khiển mô phỏng phía sau.
      onKeyDown={(e) => {
        e.stopPropagation()
        if (e.key === '?') bangPhimStore.dong()
      }}
    >
      <div className="bang-phim-trong">
        <header>
          <h2 id="ten-bang-phim">Phím tắt</h2>
          <button type="button" className="nut nut-nho" aria-label="Đóng bảng phím tắt" onClick={bangPhimStore.dong}>
            <Icon ten="dong" />
          </button>
        </header>
        <div className="bang-phim-nhom">
          {NHOM_PHIM.map((n) => (
            <section key={n.ten}>
              <h3>{n.ten}</h3>
              <dl>
                {n.cac.map((p) => (
                  <div key={p.phim.join() + p.viec}>
                    <dt>
                      {p.phim.map((k, i) => (
                        <Fragment key={k}>
                          {i > 0 && ' + '}
                          <kbd>{k}</kbd>
                        </Fragment>
                      ))}
                    </dt>
                    <dd>{p.viec}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </dialog>
  )
}
