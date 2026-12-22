<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 8, Kết nối tri thức, Bài 8b "Phần mềm chỉnh sửa ảnh" (trang 56–61), Bài 9b "Thay đổi khung hình, kích thước ảnh" (62–65), Bài 10b "Thêm văn bản, tạo hiệu ứng cho ảnh" (66–69), Bài 11b "Thực hành tổng hợp" (72). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Mỗi đối tượng nên nằm trên một lớp riêng; lớp trên che lớp dưới.
- Kích thước ảnh ghi chiều rộng trước, chiều cao sau, tính bằng điểm ảnh.
- Tăng độ sáng thì mọi điểm sáng lên; tăng tương phản thì sáng và tối tách xa nhau.

## Lý thuyết

**1. Phần mềm chỉnh sửa ảnh** (ví dụ GIMP) giúp cắt, xoay, đổi kích thước, chỉnh màu sắc, độ sáng, thêm chữ và tạo hiệu ứng cho ảnh.

**2. Lớp ảnh**

- Mỗi đối tượng thường đặt trên một **lớp** (layer) riêng. Lớp có thể ẩn, hiện, đổi thứ tự.
- Lớp trên che lớp dưới. Chỉnh sửa một lớp không ảnh hưởng tới lớp khác.

**3. Kích thước ảnh**

Kích thước ảnh ghi theo thứ tự **chiều rộng × chiều cao**, tính bằng điểm ảnh (pixel). Số điểm ảnh của ảnh rộng 16, cao 12:

$16 * 12 = 192$

- **Cắt ảnh** (Crop): bỏ phần thừa, số điểm ảnh giảm.
- **Xoay ảnh** (Rotate): xoay 90° thì chiều rộng và chiều cao đổi cho nhau.
- **Đổi kích thước** (Scale): nên giữ tỉ lệ rộng và cao để hình không bị méo.

**4. Độ sáng, độ tương phản**

- **Độ sáng** (Brightness): tăng thì mọi điểm ảnh cùng sáng lên.
- **Độ tương phản** (Contrast): tăng thì chỗ sáng sáng hơn, chỗ tối tối hơn.

> **Đơn giản hóa:** ảnh trong bài là ảnh xám nhỏ, mỗi điểm một số từ 0 đến 255. Ảnh màu có ba số cho mỗi điểm. Công thức chỉnh tương phản trong bài là cách đơn giản nhất. Phần mềm thật dùng công thức phức tạp hơn.

## Hướng dẫn

1. **Lớp ảnh.** Đổi thứ tự ba lớp, ẩn hiện lớp mèo.
2. **Cắt và xoay.** Kéo để cắt hai bên, chọn góc xoay, đọc kích thước mới.
3. **Sáng, tương phản.** Xem con số trong từng điểm ảnh thay đổi (trên màn hình đủ rộng).

## Câu hỏi gợi mở

- Muốn ghép mình vào ảnh chụp Vịnh Hạ Long, bạn cần mấy lớp?
- Tăng sáng tới mức nhiều điểm thành 255 rồi giảm lại, ảnh có trở về như cũ không?
- Chỉnh sửa ảnh người khác để trêu chọc thì có nên không?

## Tự kiểm tra

**Câu 1.** Ảnh có chiều cao 1509 điểm ảnh, chiều rộng 2000 điểm ảnh. Kích thước ảnh viết thế nào?

<details><summary>Xem đáp án</summary>

Quy ước viết chiều rộng trước, chiều cao sau.

<p class="kq">Đáp án: 2000 × 1509</p>
</details>

**Câu 2.** Có bốn lớp ảnh, lớp trên cùng là một bức ảnh kín khung và không trong suốt. Bạn nhìn thấy mấy lớp?

<details><summary>Xem đáp án</summary>

Lớp trên cùng che hết các lớp bên dưới.

<p class="kq">Đáp án: 1 lớp</p>
</details>
