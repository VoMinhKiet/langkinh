<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 20 "Câu lệnh lặp for" (trang 106–109), Bài 21 "Câu lệnh lặp while" (110–114). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Dùng for khi biết trước số lần lặp; range(a, b) đi từ a tới b − 1.
- Dùng while khi chưa biết trước số lần lặp; điều kiện còn đúng thì còn lặp.
- Trong while phải có lệnh làm điều kiện thay đổi, nếu không sẽ lặp vô hạn.

## Lý thuyết

**1. Lệnh for và range**

```python
for i in range(a, b):
    khối lệnh lặp
```

- `range(b)` gồm 0, 1, …, b − 1. `range(a, b)` gồm a, a + 1, …, b − 1. Nếu a ≥ b thì rỗng.
- Biến `i` lần lượt nhận từng giá trị, mỗi giá trị chạy khối lệnh một lần. **Biết trước số lần lặp.**

**2. Lệnh while**

```python
while điều_kiện:
    khối lệnh lặp
```

- Điều kiện còn đúng thì còn lặp. **Không biết trước số lần lặp.**
- Trong khối lệnh phải có việc làm cho điều kiện thay đổi, nếu không sẽ lặp vô hạn.

**3. Ba cấu trúc lập trình cơ bản**

Tuần tự, rẽ nhánh (`if`), lặp (`for`, `while`).

**4. In trên một hàng**

`print(k, end=' ')` in xong thì thêm dấu cách thay vì xuống dòng.

## Hướng dẫn

1. **range.** Đổi số đầu, số cuối. Thử để số đầu lớn hơn số cuối.
2. **Cộng dồn.** Theo dõi hộp S: chỉ đổi khi i chẵn.
3. **while.** Mỗi hình vuông là một số k × k. Đổi giới hạn.
4. **Ước số.** Ô xanh là ước của n.

## Câu hỏi gợi mở

- Viết lại chương trình tổng chẵn mà không cần `if`, bạn dùng `range` thế nào?
- Vì sao sau vòng while, k lại lớn hơn số cuối cùng đã cộng?

## Tự kiểm tra

**Câu 1.** `range(3, 8)` có bao nhiêu số?

<details><summary>Xem đáp án</summary>

Gồm 3, 4, 5, 6, 7. $8 - 3 = 5$

<p class="kq">Đáp án: 5 số</p>
</details>

**Câu 2.** Sau đoạn lệnh `S = 0`, `for i in range(5): S = S + i`, S bằng bao nhiêu?

<details><summary>Xem đáp án</summary>

$0 + 1 + 2 + 3 + 4 = 10$

<p class="kq">Đáp án: 10</p>
</details>
