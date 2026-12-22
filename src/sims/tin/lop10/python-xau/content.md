<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 24 "Xâu kí tự" (trang 125–128), Bài 25 "Một số lệnh làm việc với xâu kí tự" (129–133). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Xâu là dãy kí tự, vị trí đếm từ 0; không sửa được từng kí tự.
- `s[a:b]` lấy đoạn từ vị trí a tới b − 1.
- find cho vị trí xâu con (không có thì −1), split tách từ, join nối lại.

## Lý thuyết

**1. Xâu là một dãy kí tự**

- `len(s)` là độ dài, tính cả dấu cách.
- `s[i]` là kí tự ở vị trí i, đếm từ 0.
- `s[a:b]` là đoạn từ vị trí a tới **b − 1**.
- Xâu **không cho sửa** từng kí tự: `s[0] = 'B'` báo lỗi. Danh sách thì sửa được.

**2. Duyệt xâu**

```python
for ch in s:
    print(ch)
```

**3. Tìm xâu con**

- `t in s` cho True hoặc False.
- `s.find(t)` cho vị trí đầu tiên của t trong s, không có thì cho **−1**.
- `s.find(t, k)` tìm từ vị trí k trở đi.

**4. Tách và nối**

- `s.split()` tách xâu thành danh sách các từ, bỏ hết dấu cách thừa. `s.split(',')` tách theo dấu phẩy.
- `' '.join(A)` nối các xâu trong danh sách A, chen dấu cách ở giữa.

## Hướng dẫn

1. **Kí tự.** Đổi a, b và xem những hạt được chọn. Dòng cuối cố ý gây lỗi.
2. **Đếm.** Bấm **Tiến**, xem ch là hạt nào.
3. **Tìm.** Chọn xâu cần tìm, thử cả xâu không có.
4. **Tách, nối.** Xem các dấu cách thừa biến mất.

## Câu hỏi gợi mở

- `s[a:b]` có mấy kí tự (khi b không vượt quá độ dài)?
- Làm sao biết một câu có bao nhiêu từ?

## Tự kiểm tra

**Câu 1.** s = 'LỚP MƯỜI'. `s[4:8]` là gì?

<details><summary>Xem đáp án</summary>

Lấy các vị trí 4, 5, 6, 7.

<p class="kq">Đáp án: 'MƯỜI'</p>
</details>

**Câu 2.** `len('a b c'.split())` bằng mấy?

<details><summary>Xem đáp án</summary>

Tách được ['a', 'b', 'c'].

<p class="kq">Đáp án: 3</p>
</details>
