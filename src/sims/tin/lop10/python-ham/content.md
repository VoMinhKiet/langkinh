<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 26 "Hàm trong Python" (trang 134–137), Bài 27 "Tham số của hàm" (138–141), Bài 28 "Phạm vi của biến" (142–146). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Gặp def, Python chỉ ghi nhớ hàm; có lời gọi thì thân hàm mới chạy.
- Tham số là tên khi định nghĩa hàm; đối số là giá trị đưa vào khi gọi.
- Biến tạo trong hàm là biến riêng, hàm chạy xong thì biến đó mất.

## Lý thuyết

**1. Hàm**

```python
def tên_hàm(tham_số):
    khối lệnh
    return giá_trị
```

- Gặp `def`, Python chỉ **ghi nhớ** hàm. Khi có lời gọi `tên_hàm(...)`, thân hàm mới chạy.
- `return` kết thúc hàm và trả giá trị về nơi gọi. Hàm không có `return` thì chỉ làm việc chứ không trả giá trị (trả về `None`).

**2. Tham số và đối số**

- **Tham số** là tên viết khi định nghĩa hàm, ví dụ `n` trong `def prime(n)`.
- **Đối số** là giá trị đưa vào khi gọi, ví dụ `7` trong `prime(7)`.

**3. Phạm vi của biến**

- Biến tạo trong hàm là biến **riêng** của hàm. Hàm chạy xong thì biến đó mất. Trùng tên với biến bên ngoài cũng không sao: đó là hai hộp khác nhau.
- Muốn hàm sửa biến bên ngoài thì khai báo `global t`.

## Hướng dẫn

1. **Gọi hàm.** Bấm **Tiến**, xem lúc nào thân hàm mới chạy.
2. **Trả về.** Đổi n, xem hàm trả về True hay False.
3. **Tham số.** Đổi mốc b của lần gọi thứ hai.
4. **Biến riêng.** So hai cách: có và không có `global t`.

## Câu hỏi gợi mở

- `prime(1)` trả về gì, và vì sao đúng?
- Vì sao nên hạn chế dùng `global`?

## Tự kiểm tra

**Câu 1.** Có `def f(x, y): return x * y`. Giá trị `f(3, f(2, 2))` là bao nhiêu?

<details><summary>Xem đáp án</summary>

Tính bên trong trước: f(2, 2) = 4. Rồi f(3, 4) = 12.

<p class="kq">Đáp án: 12</p>
</details>

**Câu 2.** Trong hàm có lệnh `t = 1`, không khai báo global. Biến t bên ngoài đang là 8. Gọi hàm xong, t bên ngoài bằng mấy?

<details><summary>Xem đáp án</summary>

t trong hàm là biến riêng.

<p class="kq">Đáp án: 8</p>
</details>
