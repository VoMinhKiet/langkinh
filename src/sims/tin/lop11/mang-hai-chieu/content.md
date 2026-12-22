<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 11 (Khoa học máy tính), Kết nối tri thức, Bài 17 "Dữ liệu mảng một chiều và hai chiều" (trang 81–85), Bài 18 thực hành (86–88). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Mảng hai chiều trong Python là danh sách của các danh sách.
- `A[i][j]` là ô ở hàng i, cột j; cả hai chỉ số đếm từ 0.
- Muốn duyệt hết bảng thì dùng hai vòng lặp lồng nhau.

## Lý thuyết

**1. Mảng một chiều**

Trong Python, mảng một chiều là danh sách các giá trị cùng kiểu: `A = [8, 7, 9]`. Có sẵn các hàm `len(A)`, `sum(A)`, `min(A)`, `max(A)`.

**2. Mảng hai chiều**

Bảng số gồm nhiều hàng được lưu thành **danh sách của các danh sách**:

```python
A = [[8, 7, 9],
     [5, 9, 6],
     [10, 6, 8]]
```

- `A[i]` là cả hàng i. `A[i][j]` là ô ở hàng i, cột j. Cả hai chỉ số đếm từ 0.
- `len(A)` là số hàng, `len(A[0])` là số cột.

**3. Duyệt bảng**

- Theo chỉ số: hai vòng lặp lồng nhau. Với mỗi i, vòng lặp j chạy hết các cột.
- Theo hàng: `for hang in A:` thì `hang` lần lượt là từng danh sách con.

> `[[0] * 3] * 3` tạo ra ba hàng **dùng chung một danh sách**, sửa một hàng là cả ba cùng đổi. Vì vậy bước 4 tạo từng hàng mới.

## Hướng dẫn

1. **Một ô.** Đổi hàng, cột và điểm mới.
2. **Đi hết.** Bấm **Tiến**, xem ô vàng đi từ trái sang phải rồi xuống hàng.
3. **Từng hàng.** Xem điểm trung bình của từng bạn.
4. **Đường chéo.** Đổi n.

## Câu hỏi gợi mở

- Viết biểu thức lấy ô cuối cùng của hàng cuối cùng.
- Muốn tính điểm trung bình của từng bài kiểm tra (theo cột) thì làm thế nào?

## Tự kiểm tra

**Câu 1.** A = [[1, 2], [3, 4], [5, 6]]. `A[2][0]` bằng mấy?

<details><summary>Xem đáp án</summary>

Hàng 2 là [5, 6], cột 0 là 5.

<p class="kq">Đáp án: 5</p>
</details>

**Câu 2.** Bảng có 4 hàng, 5 cột. Lệnh trong hai vòng lặp lồng nhau chạy bao nhiêu lần?

<details><summary>Xem đáp án</summary>

Mỗi hàng 5 lần, có 4 hàng.

<p class="kq">Đáp án: 20 lần</p>
</details>
