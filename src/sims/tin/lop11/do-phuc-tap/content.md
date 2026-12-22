<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 11 (Khoa học máy tính), Kết nối tri thức, Bài 23 "Kiểm thử và đánh giá chương trình" (trang 106–110), Bài 24 "Đánh giá độ phức tạp thời gian thuật toán" (111–114), Bài 25 thực hành (115–117). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Kiểm thử giúp tìm ra lỗi nhưng không chứng minh được chương trình đúng.
- Độ phức tạp thời gian đếm số phép toán theo n và viết bằng kí hiệu O lớn.
- Hai đoạn nối tiếp thì lấy đoạn chậm hơn; hai vòng lặp lồng nhau thì nhân số lần.

## Lý thuyết

**1. Kiểm thử và chứng minh**

- Kiểm thử với nhiều bộ dữ liệu giúp **tìm ra lỗi**. Đúng hết các bộ thử vẫn chưa chứng minh được chương trình đúng.
- Muốn chắc chắn phải **lập luận** rằng thuật toán đúng với mọi dữ liệu vào.

**2. Hiệu quả của chương trình**

Hai tiêu chí chính: **độ phức tạp thời gian** và **độ phức tạp không gian** (bộ nhớ).

**3. Độ phức tạp thời gian**

- Đếm số lần chạy của **phép toán tích cực** (phép được làm nhiều nhất) theo n, gọi là T(n).
- Khi n lớn, chỉ thành phần tăng nhanh nhất là đáng kể. Viết bằng kí hiệu **O lớn**, bỏ hằng số: T(n) = 3n² + 5n + 2 là O(n²).

| Độ phức tạp | Ví dụ |
|---|---|
| O(1) | lấy A[i] |
| O(log n) | tìm kiếm nhị phân |
| O(n) | tìm kiếm tuần tự, tính tổng |
| O(n log n) | các cách sắp xếp nhanh |
| O(n²) | sắp xếp chèn, chọn, nổi bọt |

**4. Quy tắc**

- **Cộng**: hai đoạn nối tiếp nhau thì lấy đoạn chậm hơn.
- **Nhân**: hai vòng lặp lồng nhau thì nhân số lần lặp.

> Bước 4 giả sử máy làm một triệu phép tính mỗi giây. Máy thật nhanh hơn nhiều, nhưng tỉ lệ giữa ba chương trình vẫn thế.

## Hướng dẫn

1. **Đúng chưa?** So máy in ra với đáp án, rồi đổi dòng for.
2. **Đếm lệnh.** Đổi n và kiểu vòng lặp, đếm chấm.
3. **Tăng gấp đôi.** Bấm **Tiến**, so hai cột chấm.
4. **Thời gian.** Tăng n, xem thẻ O(n³).

## Câu hỏi gợi mở

- Hai vòng lặp nối tiếp nhau (không lồng) thì độ phức tạp là gì?
- T(n) = 2n(n − 2) + 4 thuộc O nào?

## Tự kiểm tra

**Câu 1.** T(n) = n³ + 100n² + 5. Viết theo O lớn.

<details><summary>Xem đáp án</summary>

Thành phần tăng nhanh nhất là n³.

<p class="kq">Đáp án: O(n³)</p>
</details>

**Câu 2.** Thuật toán O(n²) xử lí 1000 phần tử hết 1 giây. 3000 phần tử hết khoảng bao lâu?

<details><summary>Xem đáp án</summary>

n gấp 3 thì thời gian gấp 3 × 3 = 9.

<p class="kq">Đáp án: Khoảng 9 giây</p>
</details>
