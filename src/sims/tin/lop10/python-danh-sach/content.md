<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 22 "Kiểu dữ liệu danh sách" (trang 115–119), Bài 23 "Một số lệnh làm việc với dữ liệu danh sách" (120–124). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Danh sách là dãy giá trị có thứ tự, chỉ số đếm từ 0 tới len(A) − 1.
- append thêm vào cuối, insert chèn vào giữa, del và remove xóa phần tử.
- Duyệt danh sách bằng `for i in range(len(A))` hoặc `for x in A`.

## Lý thuyết

**1. Danh sách là gì?**

Danh sách (kiểu `list`) là một dãy giá trị xếp theo thứ tự, viết trong ngoặc vuông: `A = [5, 8, 2, 9]`.

- `len(A)` là số phần tử.
- `A[i]` là phần tử có chỉ số i. Chỉ số đếm **từ 0 tới len(A) − 1**.
- `A[i] = x` thay giá trị của một phần tử.

**2. Duyệt danh sách**

```python
for i in range(len(A)):
    print(A[i])

for x in A:
    print(x)
```

**3. Các lệnh thường dùng**

| Lệnh | Việc làm |
|---|---|
| `A.append(x)` | thêm x vào cuối |
| `A.insert(k, x)` | chèn x vào vị trí k |
| `del A[k]` | xóa phần tử ở vị trí k |
| `A.remove(x)` | xóa phần tử **đầu tiên** có giá trị x |
| `A.clear()` | xóa hết |
| `x in A` | x có trong A không (True/False) |

> Vừa duyệt vừa xóa rất dễ sai: xóa xong, các toa sau dồn lên. Vì vậy bước 4 chỉ tăng i khi **không** xóa.

## Hướng dẫn

1. **Chỉ số.** Đổi vị trí, xem toa nào được lấy và được thay.
2. **Duyệt.** Bấm **Tiến**, nhìn mũi tên i đi qua từng toa.
3. **Thêm, xóa.** Xem các toa dồn chỗ. Thử x = 9 để xem `remove(9)` xóa toa nào.
4. **Xóa số âm.** Chọn dãy toàn số âm.

## Câu hỏi gợi mở

- `A[4]` của danh sách có 4 phần tử thì sao?
- Có cách nào xóa số âm mà không cần xóa trực tiếp trên A không?

## Tự kiểm tra

**Câu 1.** A = [4, 7, 1]. Sau `A.insert(1, 9)` thì A là gì?

<details><summary>Xem đáp án</summary>

Số 9 vào vị trí 1, các số 7 và 1 lùi về sau.

<p class="kq">Đáp án: [4, 9, 7, 1]</p>
</details>

**Câu 2.** A = [2, 5, 2, 8]. Sau `A.remove(2)` thì A là gì?

<details><summary>Xem đáp án</summary>

Chỉ xóa số 2 đầu tiên.

<p class="kq">Đáp án: [5, 2, 8]</p>
</details>
