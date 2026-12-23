import { sanWeb } from '../../../../engine/viewmodels/sanWeb.ts'
import { veSanWeb } from '../../../../engine/views/veSanChu.ts'

export const san = sanWeb('Phần trong thẻ style là quần áo của trang. Đổi màu, đổi cỡ chữ, đổi khung cho hợp ý bạn.', [
  { ten: 'Tấm thiệp', chu: '<style>\n  body { background-color: lavender; }\n  h1 { color: purple; text-align: center; }\n  .khung {\n    background-color: white;\n    border: 4px solid orange;\n    padding: 16px;\n  }\n</style>\n<h1>Chúc mừng sinh nhật</h1>\n<div class="khung">\n  <p>Tuổi mới nhiều niềm vui nhé!</p>\n</div>' },
  { ten: 'Bảng tin màu', chu: '<style>\n  h2 { color: white; background-color: teal; padding: 8px; }\n  p { font-size: 20px; }\n  .gap { color: red; font-weight: bold; }\n</style>\n<h2>Tin của lớp</h2>\n<p>Thứ Bảy đi cắm trại.</p>\n<p class="gap">Nhớ mang áo mưa!</p>' },
  { ten: 'Chưa mặc áo', chu: '<style>\n\n</style>\n<h1>Trang của tôi</h1>\n<p>Viết thêm vài dòng CSS ở phía trên.</p>' },
], veSanWeb)
