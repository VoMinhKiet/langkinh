<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 19 "Câu lệnh điều kiện if" (trang 101–105). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Điều kiện của if cho True hoặc False; so sánh bằng viết là ==.
- Đúng thì chạy khối sau if, sai thì chạy khối sau else.
- Có nhiều trường hợp thì thêm elif; Python chỉ chạy nhánh đúng đầu tiên.

## Lý thuyết

**1. Biểu thức lôgic**

Biểu thức lôgic chỉ nhận giá trị `True` (đúng) hoặc `False` (sai).

- So sánh: `<`, `>`, `<=`, `>=`, `==` (bằng), `!=` (khác).
- `A and B` đúng khi cả hai cùng đúng. `A or B` đúng khi có ít nhất một vế đúng. `not A` đảo ngược.

**2. Câu lệnh if**

```python
if điều_kiện:
    khối lệnh 1
else:
    khối lệnh 2
```

- Điều kiện đúng thì chạy khối lệnh 1, sai thì chạy khối lệnh 2. Phần `else` có thể bỏ (dạng thiếu).
- Nhiều trường hợp thì dùng thêm `elif`. Python thử từ trên xuống, gặp điều kiện đúng đầu tiên thì chạy nhánh đó và bỏ qua các nhánh còn lại.
- Khối lệnh viết sau dấu `:`, **lùi vào và thẳng hàng**.

**3. Bài toán tiền điện**

Giá trong SGK: 50 kWh đầu giá 1,678; từ 51 đến 100 giá 1,734; từ 101 trở lên giá 2,014 (nghìn đồng). Với 120 kWh:

50 × 1,678 + 50 × 1,734 + 20 × 2,014 = **210,88**

> Chương trình tính sẵn hai số 83.9 và 170.6 để dòng lệnh ngắn hơn. Giá điện là số liệu trong đề bài, không phải giá hiện nay.

## Hướng dẫn

1. **True, False.** Đổi n, xem kết quả các phép so sánh.
2. **if, else.** Bấm **Tiến**, xem robot chọn ngả nào.
3. **if, elif, else.** Gõ số điện 50, 51, 100, 101.
4. **Lùi vào.** Đổi điểm và cách lùi của dòng cuối.

## Câu hỏi gợi mở

- Viết `if n = 5:` thì chuyện gì xảy ra?
- Đổi thứ tự hai điều kiện `k <= 50` và `k <= 100` thì kết quả còn đúng không?

## Tự kiểm tra

**Câu 1.** Với n = 9, biểu thức `n > 5 and n % 2 == 0` có giá trị gì?

<details><summary>Xem đáp án</summary>

9 > 5 là đúng, nhưng 9 chia 2 dư 1 nên vế sau sai.

<p class="kq">Đáp án: False</p>
</details>

**Câu 2.** Chương trình có 5 nhánh if, elif, else. Một lần chạy có mấy nhánh được thực hiện?

<details><summary>Xem đáp án</summary>

Gặp điều kiện đúng đầu tiên là chạy rồi thoát.

<p class="kq">Đáp án: Đúng 1 nhánh</p>
</details>
