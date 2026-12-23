<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 11 (Tin học ứng dụng), Kết nối tri thức, chuyên đề phần mềm chỉnh sửa ảnh. TODO-KIEMTRA: tên bài, số trang -->

## Ghi nhớ

- Ảnh ghép gồm nhiều lớp chồng lên nhau, lớp trên che lớp dưới, chỗ trong suốt thì nhìn xuyên qua.
- Mặt nạ trắng cho lớp hiện ra, đen che đi, xám hiện một phần.
- Tô mặt nạ không xóa ảnh gốc, nên tô nhầm thì tô lại được.

## Lý thuyết

**1. Lớp ảnh**

Mỗi lớp giống một tấm kính có vẽ hình. Có thể kéo, ẩn, đổi thứ tự hoặc sửa từng lớp mà không đụng tới lớp khác. Lưu bằng định dạng riêng của phần mềm thì giữ được các lớp, xuất ra JPG hay PNG thì các lớp gộp làm một.

**2. Mặt nạ lớp**

Mặt nạ là một tấm trắng đen cùng cỡ với lớp. Với một điểm ảnh:

$$ k = t \cdot m + d \cdot (1 - m) $$

trong đó $t$ là độ sáng ở lớp trên, $d$ ở lớp dưới, $m$ là độ trắng của mặt nạ, từ 0 (đen) tới 1 (trắng).

**3. Đổi phông**

1. Đặt ảnh người ở lớp trên, phông mới ở lớp dưới.
2. Gắn mặt nạ cho lớp người, tô trắng phần người, tô đen phần phông cũ.
3. Mép tóc và mép áo tô xám để chuyển êm sang phông mới.

> Trong hình, điểm ảnh chỉ có một số đo độ sáng. Ảnh màu tính như vậy cho cả ba màu đỏ, lục, lam.

Ghép ảnh người khác để trêu chọc hay lừa dối là việc không được làm. Ảnh đã ghép nên ghi rõ là ảnh ghép.

## Hướng dẫn

1. **Chồng các lớp.** Đổi thứ tự ba tấm kính.
2. **Mặt nạ trắng, đen, xám.** Kéo thanh độ trắng, xem lớp trên mờ dần.
3. **Đổi phông.** Chọn phông mới, rồi thử mặt nạ tô lem.

## Câu hỏi gợi mở

- Muốn dòng chữ mờ dần từ trái sang phải thì tô mặt nạ thế nào?
- Vì sao dùng mặt nạ an toàn hơn dùng tẩy?

## Tự kiểm tra

**Câu 1.** Lớp trên sáng 200, lớp dưới sáng 100, mặt nạ xám 50%. Điểm ảnh ghép sáng bao nhiêu?

<details><summary>Xem đáp án</summary>

$200 \cdot 0,5 + 100 \cdot 0,5 = 150$

<p class="kq">Đáp án: 150</p>
</details>

**Câu 2.** Có ba lớp: chữ, phong cảnh kín khung, bạn nhỏ, xếp từ trên xuống. Nhìn thấy những gì?

<details><summary>Xem đáp án</summary>

Phong cảnh kín khung che bạn nhỏ ở dưới.

<p class="kq">Đáp án: chữ và phong cảnh</p>
</details>
