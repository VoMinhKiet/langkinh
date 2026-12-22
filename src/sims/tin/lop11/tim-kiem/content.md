<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 11 (Khoa học máy tính), Kết nối tri thức, Bài 19 "Bài toán tìm kiếm" (trang 89–93), Bài 20 thực hành (94–98). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Tìm tuần tự dùng cho mọi dãy, xấu nhất phải xét cả n phần tử.
- Tìm nhị phân chỉ dùng cho dãy đã sắp xếp, mỗi lần so bỏ được một nửa.
- Dãy 1 000 000 phần tử: tuần tự tới 1 000 000 lần, nhị phân nhiều nhất 20 lần.

## Lý thuyết

**1. Tìm kiếm tuần tự**

- Duyệt từ đầu tới cuối, so từng phần tử với K. Gặp thì dừng, hết dãy mà không gặp thì trả về −1.
- Dùng được cho **mọi dãy**. Trường hợp xấu nhất phải xét cả n phần tử.

**2. Tìm kiếm nhị phân**

Chỉ dùng cho dãy **đã sắp xếp**.

- Xét phần tử ở giữa: `mid = (left + right) // 2`.
- Bằng K thì xong. Nhỏ hơn K thì bỏ nửa bên trái (`left = mid + 1`). Lớn hơn K thì bỏ nửa bên phải (`right = mid - 1`).
- Khi `left > right` là không còn gì để tìm.

**3. So sánh**

| Số phần tử | Tuần tự, nhiều nhất | Nhị phân, nhiều nhất |
|---|---|---|
| 11 | 11 | 4 |
| 100 | 100 | 7 |
| 1000 | 1000 | 10 |
| 1 000 000 | 1 000 000 | 20 |

## Hướng dẫn

1. **Tuần tự.** Gõ số cần tìm, bấm **Tiến** xem lật từng thẻ.
2. **Nhị phân.** Cùng những số đó đã xếp tăng dần. Để ý ba mũi tên left, mid, right.
3. **Chia đôi mãi.** Đổi số thẻ, đếm số lần chia.

## Câu hỏi gợi mở

- Nếu chỉ tìm đúng một lần trong dãy chưa sắp xếp, có nên sắp xếp trước không?
- Dãy xếp giảm dần thì sửa chương trình nhị phân ở chỗ nào?

## Tự kiểm tra

**Câu 1.** A = [2, 5, 8, 12, 16]. Tìm 16 bằng nhị phân thì xét lần lượt những số nào?

<details><summary>Xem đáp án</summary>

Giữa của 0 và 4 là 2: số 8. Bỏ nửa trái, giữa của 3 và 4 là 3: số 12. Còn vị trí 4: số 16.

<p class="kq">Đáp án: 8, 12, 16</p>
</details>

**Câu 2.** Dãy 11 số chưa sắp xếp, không có số K. Tìm tuần tự phải so bao nhiêu lần?

<details><summary>Xem đáp án</summary>

Phải xét hết mới biết là không có.

<p class="kq">Đáp án: 11 lần</p>
</details>
