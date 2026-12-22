<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 6 "Dữ liệu âm thanh và hình ảnh" (trang 29–34). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Số hóa âm thanh: lấy mẫu, biểu diễn giá trị mẫu bằng n bit ($2^n$ mức), ghi dãy số.
- Tốc độ bit = tần số lấy mẫu × số bit mỗi mẫu × số kênh.
- Dung lượng ảnh không nén (byte) = số điểm ảnh × độ sâu màu : 8.

## Lý thuyết

**1. Biểu diễn âm thanh**

Âm thanh là tín hiệu liên tục. Phương pháp **điều chế mã xung (PCM)** số hóa âm thanh qua ba bước:

1. **Lấy mẫu:** đo độ lớn của tín hiệu ở những thời điểm cách đều nhau. Khoảng cách giữa hai lần đo là chu kì lấy mẫu.
2. **Biểu diễn giá trị mẫu:** đưa về một thang gồm các mức đều nhau. Dùng n bit thì có $2^n$ mức.
3. **Ghi dãy số** thu được.

**Tốc độ bit** (bit rate) là số bit cần cho một giây âm thanh:

Tốc độ bit = tần số lấy mẫu × số bit mỗi mẫu × số kênh.

Định dạng **wav** thường không nén. **mp3** nén có mất mát nên nhỏ hơn nhiều.

**2. Biểu diễn hình ảnh**

- **Hệ màu RGB:** mỗi điểm ảnh gồm ba thành phần đỏ, lục, lam, mỗi thành phần từ 0 tới 255 (8 bit). Trắng là (255, 255, 255), đen là (0, 0, 0).
- **Độ sâu màu:** số bit cho một điểm ảnh. Ảnh màu thông dụng 24 bit, ảnh xám 8 bit, ảnh đen trắng 1 bit.
- **bmp** không nén, **jpeg** nén có mất mát, **png** nén không mất mát và cho phép nền trong suốt.

Dung lượng (byte) = số điểm ảnh × độ sâu màu : 8.

> **Đơn giản hóa:** dung lượng tính cho dữ liệu chưa nén, bỏ qua phần thông tin ở đầu tệp.

## Hướng dẫn

1. **Lấy mẫu.** Tăng số lần lấy mẫu và số bit, xem bậc thang đỏ ôm sát sóng xanh.
2. **Dung lượng.** Đổi tần số, số kênh, độ dài bài hát.
3. **Màu RGB.** Kéo ba đèn, thử pha màu vàng, xanh lơ, trắng.
4. **Độ sâu màu.** Đổi số bit, xem ảnh và cột dung lượng.

## Câu hỏi gợi mở

- Tăng số bit mỗi mẫu thêm 1 thì số mức tăng mấy lần? Dung lượng có tăng gấp đôi không?
- Vì sao ảnh chụp màn hình có chữ nên lưu png thay vì jpeg?

## Tự kiểm tra

**Câu 1.** Thu âm 10 giây, 8000 mẫu mỗi giây, 16 bit, một kênh. Dữ liệu chưa nén bao nhiêu byte?

<details><summary>Xem đáp án</summary>

$8000 * 16 * 1 * 10 : 8 = 160000$

<p class="kq">Đáp án: 160 000 byte</p>
</details>

**Câu 2.** Mã màu (0, 0, 255) là màu gì?

<details><summary>Xem đáp án</summary>

Chỉ có đèn lam sáng hết cỡ.

<p class="kq">Đáp án: Xanh dương (lam)</p>
</details>

**Câu 3.** Ảnh xám 100 × 200 điểm, 8 bit. Dung lượng chưa nén là bao nhiêu byte?

<details><summary>Xem đáp án</summary>

$100 * 200 * 8 : 8 = 20000$

<p class="kq">Đáp án: 20 000 byte</p>
</details>
