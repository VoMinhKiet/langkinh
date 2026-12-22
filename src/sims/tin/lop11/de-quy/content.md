<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 11 (Khoa học máy tính), Kết nối tri thức, Chuyên đề 1 "Đệ quy" (Bài 1–5), Chuyên đề 2 "Chia để trị", Chuyên đề 3 "Duyệt". TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Hàm đệ quy có phần cơ sở trả kết quả ngay và phần đệ quy gọi lại chính nó.
- Tháp Hà Nội n đĩa cần 2ⁿ − 1 lần chuyển.
- Chia để trị giải từng phần rồi ghép lại; quay lui thì bí ở đâu lùi lại thử cách khác.

## Lý thuyết

**1. Đệ quy**

Hàm **đệ quy** là hàm có lời gọi lại chính nó. Bao giờ cũng có hai phần:

- **Phần cơ sở**: trường hợp đơn giản, trả kết quả ngay (0! = 1).
- **Phần đệ quy**: đưa về bài toán cùng loại nhưng nhỏ hơn (n! = n × (n − 1)!).

Các lời gọi xếp thành chồng. Lời gọi sau cùng xong trước, rồi gỡ dần xuống. Thiếu phần cơ sở thì gọi mãi, Python báo `RecursionError`.

**2. Tháp Hà Nội**

Chuyển n đĩa từ A sang C: chuyển n − 1 đĩa nhỏ sang B, chuyển đĩa to sang C, rồi chuyển n − 1 đĩa từ B sang C. Số lần chuyển là 2ⁿ − 1.

**3. Chia để trị**

Chia bài toán thành những bài nhỏ hơn hẳn (thường là một nửa), giải từng phần rồi ghép lại. Ví dụ: tìm kiếm nhị phân, tính lũy thừa bằng cách chia đôi số mũ, sắp xếp trộn.

**4. Duyệt và quay lui**

Thử từng khả năng. Đặt được thì đi tiếp, bí thì **quay lui**, bỏ lựa chọn vừa rồi và thử cái khác. Ví dụ: bài toán xếp hậu.

> Ở bước 4, các dòng bên trong hàm kiểm tra `duoc` được gộp lại cho gọn. Bài dừng ở cách xếp đầu tiên, dù bàn cờ 4 × 4 còn một cách nữa.

## Hướng dẫn

1. **Giai thừa.** Đổi n, xem chồng lời gọi cao lên rồi thấp dần.
2. **Tháp Hà Nội.** Đổi số đĩa, đếm số lần chuyển.
3. **Chia để trị.** Đổi số mũ, so số lời gọi với cách nhân lần lượt.
4. **Xếp hậu.** Dấu × là ô đã bị ăn. Để ý lúc máy quay lui.

## Câu hỏi gợi mở

- Tính giai thừa bằng vòng lặp thì viết thế nào? Cách nào dễ đọc hơn?
- Thêm một đĩa thì số lần chuyển của Tháp Hà Nội tăng khoảng mấy lần?

## Tự kiểm tra

**Câu 1.** Hàm f(n): nếu n = 1 trả về 1, ngược lại trả về n + f(n − 1). f(4) bằng mấy?

<details><summary>Xem đáp án</summary>

4 + 3 + 2 + 1.

<p class="kq">Đáp án: 10</p>
</details>

**Câu 2.** Tháp Hà Nội có 5 đĩa. Cần ít nhất bao nhiêu lần chuyển?

<details><summary>Xem đáp án</summary>

2 mũ 5 trừ 1.

<p class="kq">Đáp án: 31 lần</p>
</details>
