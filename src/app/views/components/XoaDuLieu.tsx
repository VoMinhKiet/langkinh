import { useXoaDuLieu } from '../../viewmodels/useXoaDuLieu.ts'

/** Nút xóa các lựa chọn đã lưu trên máy, có bước xác nhận. */
export function XoaDuLieu() {
  const { dangHoi, ketQua, hoi, huy, xoa, nutMoRef, nutGiuRef } = useXoaDuLieu()

  return (
    <div className="xoa-du-lieu">
      {dangHoi ? (
        <div
          role="group"
          aria-labelledby="hoi-xoa"
          className="xoa-xac-nhan"
          onKeyDown={(e) => {
            if (e.key === 'Escape') huy()
          }}
        >
          <p id="hoi-xoa">Xóa hết các lựa chọn Lăng Kính đã lưu trên máy này?</p>
          <button type="button" className="nut" onClick={xoa}>
            Xóa
          </button>
          <button ref={nutGiuRef} type="button" className="nut" aria-describedby="hoi-xoa" onClick={huy}>
            Giữ lại
          </button>
        </div>
      ) : (
        <button ref={nutMoRef} type="button" className="nut" onClick={hoi}>
          Xóa các lựa chọn đã lưu
        </button>
      )}
      <p role="status" className="xoa-ket-qua">
        {ketQua}
      </p>
    </div>
  )
}
