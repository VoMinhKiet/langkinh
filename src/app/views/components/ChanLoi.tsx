import { Component, type ReactNode } from 'react'

/** Chặn lỗi lúc dựng trang: nói rõ và cho tải lại, thay vì để màn hình trắng trơn. */
export class ChanLoi extends Component<{ children: ReactNode }, { loi: boolean }> {
  state = { loi: false }
  static getDerivedStateFromError() {
    return { loi: true }
  }
  render() {
    if (!this.state.loi) return this.props.children
    return (
      <div role="alert" className="rong">
        <p>Phần này gặp lỗi nên chưa mở được. Bạn tải lại trang giúp Lăng nhé. Nếu vẫn vậy thì cập nhật trình duyệt lên bản mới.</p>
        <button type="button" className="nut" onClick={() => window.location.reload()}>
          Tải lại trang
        </button>
      </div>
    )
  }
}
