import { useDaXong } from '../../viewmodels/useDaXong.ts'

/** Ô ở cuối tab Kiểm tra: tự đóng dấu khi thấy mình đã xong bài. App không tự đánh dấu, nên giáo viên mở bài ra dạy thì trang chủ vẫn sạch. */
export function DongDau({ id }: { id: string }) {
  const { xong, vuaDong, doi } = useDaXong(id)
  return (
    <div className="dong-dau">
      <p role="status">{xong ? <strong className={vuaDong ? 'dau-to vua-dong' : 'dau-to'}>Đã xong</strong> : 'Xong bài này rồi?'}</p>
      <button type="button" className="nut nut-nho" onClick={doi}>
        {xong ? 'Bỏ dấu' : 'Đóng dấu đã xong'}
      </button>
    </div>
  )
}
