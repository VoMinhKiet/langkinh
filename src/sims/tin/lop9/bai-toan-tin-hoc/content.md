<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 9, Kết nối tri thức, Bài 14 "Giải quyết vấn đề" (trang 76–78), Bài 15 "Bài toán tin học" (79–82), Bài 16 "Thực hành: Lập chương trình máy tính" (83–86). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Mô tả bài toán tin học là chỉ rõ đầu vào và đầu ra.
- Quy trình: xác định bài toán, xây dựng thuật toán, viết chương trình, chạy thử.
- Xét số nguyên tố chỉ cần thử các số i thỏa mãn $i * i ≤ n$.

## Lý thuyết

**1. Các bước giải quyết vấn đề**

1. Tìm hiểu vấn đề.
2. Phân tích vấn đề, chia thành các phần nhỏ.
3. Lựa chọn giải pháp.
4. Thực hiện giải pháp.
5. Đánh giá kết quả.

Giải pháp có thể mô tả dưới dạng **thuật toán**. Ví dụ, thuật toán **bám tường** giúp robot thoát mê cung mà không cần bản đồ.

**2. Bài toán tin học**

Bài toán tin học là nhiệm vụ có thể giao cho máy tính. Muốn mô tả một bài toán cần chỉ rõ:

- **Đầu vào:** các dữ liệu được cung cấp.
- **Đầu ra:** kết quả cần tìm, liên quan với đầu vào ra sao.

**3. Quy trình giải bài toán trên máy tính**

Xác định bài toán → xây dựng thuật toán → viết chương trình → chạy thử, gỡ lỗi với nhiều bộ dữ liệu, kể cả dữ liệu không hợp lí.

**4. Xét số nguyên tố**

Nếu n có ước i khác 1 và n thì n cũng có một ước không vượt quá $sqrt(n)$. Vì vậy chỉ cần thử các số i thỏa mãn:

$i * i ≤ n$

> **Đơn giản hóa:** mê cung trong bài không có vòng kín nên bám tường nào cũng ra. Mức lương 30 nghìn đồng một giờ là số giả định.

## Hướng dẫn

1. **Mê cung.** Bấm **Tiến** từng bước, xem robot dùng quy tắc nào. Đổi sang bám tường trái.
2. **Tính lương.** Gõ số giờ dưới 40, đúng 40, trên 40, rồi thử số âm.
3. **Số nguyên tố.** Các chấm xếp thành cột i chấm. Cột cuối thiếu chấm nghĩa là chia còn dư.

## Câu hỏi gợi mở

- Mê cung có một bức tường đứng riêng ở giữa thì bám bức tường đó robot có ra được không?
- Xét số 97 thì phải thử tới số nào?

## Tự kiểm tra

**Câu 1.** Một người làm 50 giờ trong tuần, 30 nghìn đồng một giờ, quá 40 giờ thì gấp 1,5. Lương bao nhiêu?

<details><summary>Xem đáp án</summary>

$40 * 30 + 10 * 45 = 1200 + 450 = 1650$

<p class="kq">Đáp án: 1650 nghìn đồng</p>
</details>

**Câu 2.** Đầu vào và đầu ra của bài toán sắp xếp dãy số tăng dần là gì?

<details><summary>Xem đáp án</summary>

Đầu vào là dữ liệu có trước, đầu ra là thứ cần tìm.

<p class="kq">Đáp án: Đầu vào: dãy số. Đầu ra: dãy số đó xếp tăng dần</p>
</details>

**Câu 3.** Để xét 29 có phải số nguyên tố không, cần thử những số nào?

<details><summary>Xem đáp án</summary>

$5 * 5 = 25 ≤ 29$ còn $6 * 6 = 36 > 29$.

<p class="kq">Đáp án: 2, 3, 4, 5</p>
</details>
