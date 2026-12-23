import { sanWeb } from '../../../../engine/viewmodels/sanWeb.ts'
import { veSanWeb } from '../../../../engine/views/veSanChu.ts'

export const san = sanWeb('Đây là trang của bạn. Đổi chữ giữa các thẻ, thêm một dòng vào danh sách, rồi bấm Chạy.', [
  { ten: 'Trang giới thiệu', chu: '<h1>Xin chào!</h1>\n<p>Mình thích <strong>bóng đá</strong> và <em>vẽ tranh</em>.</p>\n<h2>Ba điều mình muốn thử</h2>\n<ol>\n  <li>Viết một trò chơi</li>\n  <li>Trồng một cái cây</li>\n  <li>Nấu cơm cho cả nhà</li>\n</ol>' },
  { ten: 'Thời khóa biểu', chu: '<h1>Thời khóa biểu</h1>\n<table border="1">\n  <tr><th>Thứ Hai</th><th>Thứ Ba</th></tr>\n  <tr><td>Toán</td><td>Tin học</td></tr>\n  <tr><td>Ngữ văn</td><td>Thể dục</td></tr>\n</table>' },
  { ten: 'Trang trắng', chu: '<p>Viết gì đó ở đây</p>' },
], veSanWeb)
