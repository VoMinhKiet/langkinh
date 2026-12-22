<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 12, Kết nối tri thức, Bài 13 "Khái niệm, vai trò của CSS" (trang 73–77), Bài 14 "Định dạng văn bản bằng CSS" (78–83), Bài 15 "Tạo màu cho chữ và nền" (84–89), Bài 16 "Định dạng khung" (90–95). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Mẫu CSS gồm bộ chọn và các quy định dạng thuộc tính: giá trị; viết một lần, dùng cho nhiều phần tử.
- CSS nội tuyến đổi một thẻ, CSS trong đổi một trang, CSS ngoài đổi mọi trang có nối tới tệp.
- Khung của phần tử khối: width, rồi padding, rồi border, ngoài cùng là margin.

## Lý thuyết

**1. CSS là gì?**

**CSS** (Cascading Style Sheets) là các mẫu định dạng dùng cho trang web, độc lập với HTML. Một mẫu gồm **bộ chọn** và **vùng mô tả**:

`h1 {color: red; font-size: 36px;}`

Nhiều bộ chọn chung một mẫu thì viết cách nhau bằng dấu phẩy: `h1, h2, h3 {color: red;}`.

**2. Ba cách thiết lập CSS**

- **Nội tuyến**: trong thuộc tính `style` của một thẻ.
- **CSS trong**: trong thẻ `<style>` ở phần `head`.
- **CSS ngoài**: trong tệp `.css` riêng, nối vào trang bằng `<link>`. Một tệp dùng cho nhiều trang.

**3. Định dạng chữ**

`font-family` phông chữ, `font-size` cỡ chữ, `font-weight` độ dày, `font-style` kiểu nghiêng, `color` màu chữ, `text-align` căn lề, `text-indent` thụt đầu dòng, `line-height` chiều cao dòng.

**4. Màu**

- **RGB**: ba số từ 0 tới 255 cho đỏ, lục, lam: `rgb(255, 200, 0)` hoặc `#ffc800`.
- **HSL**: H là góc trên vòng màu (0 tới 360 độ), S là độ bão hòa, L là độ sáng (phần trăm).
- `color` đặt màu chữ, `background-color` đặt màu nền.

**5. Khung**

- **Phần tử khối** (`h1`, `p`, `div`) bắt đầu ở dòng mới và chiếm hết bề ngang. **Phần tử nội tuyến** (`span`, `a`, `b`) nằm trong dòng, không đặt được width, height.
- Từ trong ra ngoài: nội dung, `padding`, `border`, `margin`. Bề rộng khung = width + 2 × (padding + border).

## Hướng dẫn

1. **Cú pháp.** Đổi màu, gõ cỡ chữ, bấm **Tiến** để chạy từng dòng CSS.
2. **Đặt ở đâu.** Đổi cách đặt, đếm số tiêu đề đổi màu.
3. **Màu.** Kéo ba thanh, tìm màu vàng, màu trắng, màu xám.
4. **Khung.** Gõ số, xem khung nở ra ở lớp nào.

## Câu hỏi gợi mở

- Muốn cả website đổi sang màu xanh thì sửa mấy tệp nếu dùng CSS ngoài?
- Vì sao chữ vàng trên nền trắng khó đọc?

## Tự kiểm tra

**Câu 1.** width 200 px, padding 10 px, border 5 px. Khung rộng bao nhiêu?

<details><summary>Xem đáp án</summary>

200 + 2 × (10 + 5) = 230.

<p class="kq">Đáp án: 230 px</p>
</details>

**Câu 2.** `#00ff00` là màu gì?

<details><summary>Xem đáp án</summary>

Đỏ 0, lục 255, lam 0.

<p class="kq">Đáp án: Xanh lục</p>
</details>
