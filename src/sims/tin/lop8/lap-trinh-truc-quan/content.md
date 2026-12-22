<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 8, Kết nối tri thức, Bài 12 "Từ thuật toán đến chương trình" (trang 73–75), Bài 13 "Biểu diễn dữ liệu" (76–79), Bài 14 "Cấu trúc điều khiển" (80–85), Bài 15 "Gỡ lỗi" (86–90). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Kịch bản thành thuật toán, thuật toán thành chương trình.
- Biến có giá trị thay đổi được khi chương trình chạy; hằng thì không đổi.
- Lỗi cú pháp làm chương trình không chạy; lỗi lôgic thì chạy nhưng ra kết quả sai.

## Lý thuyết

**1. Từ thuật toán đến chương trình**

- **Kịch bản** → **thuật toán** → **chương trình**. Mỗi bước của thuật toán được chuyển thành khối lệnh của ngôn ngữ lập trình trực quan (như Scratch).
- Vẽ đa giác đều n cạnh: lặp n lần việc "đi thẳng, rồi quay". Đi hết một vòng thì quay tổng cộng 360°, nên mỗi lần quay:

$g = frac(360°, n)$

**2. Biểu diễn dữ liệu**

- **Kiểu dữ liệu:** số, xâu kí tự, lôgic (đúng hoặc sai).
- **Biến:** ô nhớ có tên, giá trị có thể thay đổi khi chương trình chạy.
- **Hằng:** giá trị không đổi trong suốt chương trình, ví dụ 3,14.
- **Biểu thức:** hằng, biến nối với nhau bằng phép toán, ví dụ `3.14 * r * r`.

**3. Cấu trúc điều khiển**

- **Tuần tự:** các lệnh chạy lần lượt.
- **Rẽ nhánh:** nếu … thì …; nếu … thì … nếu không thì …
- **Lặp:** lặp n lần (biết trước số lần); lặp cho đến khi điều kiện đúng (không biết trước); liên tục.

**4. Gỡ lỗi**

- **Lỗi cú pháp:** viết sai quy tắc của ngôn ngữ, chương trình không chạy. Lập trình trực quan ít gặp lỗi này vì khối lệnh có sẵn.
- **Lỗi lôgic:** chương trình chạy nhưng cho kết quả sai.
- **Kiểm thử:** chạy với nhiều bộ dữ liệu đã biết kết quả đúng. Gặp lỗi thì chạy từng lệnh, theo dõi giá trị của biến.

> **Đơn giản hóa:** chữ trên khối viết theo Scratch tiếng Việt, có rút gọn. Trong trò đoán số, bạn Khoa luôn đoán số ở giữa khoảng còn lại.

## Hướng dẫn

1. **Vẽ hình.** Đổi số lần lặp và góc quay. Thử 4 lần 90°, 5 lần 72°, 5 lần 144°.
2. **Biến, biểu thức.** Gõ bán kính, theo dõi từng biến nhận giá trị và kiểu dữ liệu của nó.
3. **Đoán số.** Chọn số bí mật, xem khoảng số còn lại co dần.
4. **Gỡ lỗi.** Chạy bản có lỗi, tìm khối làm sai, rồi chuyển sang bản đã sửa.

## Câu hỏi gợi mở

- Vẽ hình 12 cạnh đều thì mỗi lần quay bao nhiêu độ?
- Vì sao đoán số trong 1–30 không bao giờ cần quá 5 lần nếu luôn đoán ở giữa?
- Muốn vẽ hình tròn bằng cách đi và quay, bạn làm thế nào?

## Tự kiểm tra

**Câu 1.** Lặp 6 lần "đi 60 bước, xoay phải g độ". Để được lục giác đều thì g bằng bao nhiêu?

<details><summary>Xem đáp án</summary>

$g = frac(360, 6) = 60$

<p class="kq">Đáp án: 60°</p>
</details>

**Câu 2.** Biểu thức `r > 10` cho kết quả kiểu gì?

<details><summary>Xem đáp án</summary>

Phép so sánh chỉ có thể đúng hoặc sai.

<p class="kq">Đáp án: Kiểu lôgic</p>
</details>

**Câu 3.** Chương trình chạy hết, không báo gì, nhưng kết quả sai. Đó là lỗi cú pháp hay lỗi lôgic?

<details><summary>Xem đáp án</summary>

Lỗi cú pháp thì chương trình không chạy được.

<p class="kq">Đáp án: Lỗi lôgic</p>
</details>
