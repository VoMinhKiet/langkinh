<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 11 (Định hướng Khoa học máy tính), Kết nối tri thức, Bài 21 (trang 99–103), Bài 22 (104–105). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Nổi bọt đổi chỗ hai phần tử đứng cạnh nhau khi phần tử trước lớn hơn.
- Chọn tìm phần tử nhỏ nhất đưa lên đầu; chèn đưa từng phần tử vào đúng chỗ bên trái.
- Trường hợp xấu nhất, cả ba cách đều cần số phép tính tỉ lệ với $n^2$.

## Lý thuyết

**Bài toán sắp xếp:** cho danh sách `A` có `n` phần tử, đổi chỗ các phần tử để dãy tăng dần:

`A[0] ≤ A[1] ≤ ... ≤ A[n - 1]`

Cả ba thuật toán dưới đây đều **sắp xếp tại chỗ**: chỉ đổi chỗ bên trong danh sách, không tạo danh sách mới.

**1. Sắp xếp nổi bọt.** So sánh hai phần tử **đứng cạnh nhau**, phần tử trước lớn hơn phần tử sau thì đổi chỗ. Đi hết dãy một lượt thì phần tử lớn nhất "nổi" về cuối. Lặp lại `n - 1` lượt, mỗi lượt ngắn hơn lượt trước một cặp.

**2. Sắp xếp chọn.** Ở lượt thứ `i`, tìm **phần tử nhỏ nhất** trong các phần tử từ `A[i]` đến `A[n - 1]`, ghi vị trí của nó vào `iMin`, rồi đổi chỗ với `A[i]`. Sau lượt đó `A[0]` đến `A[i]` đã đúng chỗ hẳn.

**3. Sắp xếp chèn.** Phần bên trái luôn có thứ tự. Lấy phần tử tiếp theo cất vào `value`, dời các phần tử lớn hơn nó sang phải một ô, rồi **chèn** `value` vào chỗ trống.

| | Nổi bọt | Chọn | Chèn |
|---|---|---|---|
| Số lần so sánh | $frac(n*(n-1), 2)$ | $frac(n*(n-1), 2)$ | từ $n-1$ đến $frac(n*(n-1), 2)$ |
| Số lần đổi hoặc dời chỗ | từ $0$ đến $frac(n*(n-1), 2)$ | nhiều nhất $n-1$ | từ $0$ đến $frac(n*(n-1), 2)$ |
| Dãy đã có thứ tự sẵn | vẫn so đủ mọi cặp | vẫn so đủ mọi cặp | nhanh nhất, chỉ so $n-1$ lần |

Trong trường hợp xấu nhất, cả ba thuật toán đều cần số phép tính tỉ lệ với $n^2$.

> **Đơn giản hóa:** bạn đang chờ chèn được vẽ đứng trên ghế. Trong máy, giá trị ấy nằm trong biến `value`, còn ô cũ của nó bị ghi đè nên có lúc trong `A` có hai số giống nhau. Chênh lệch chiều cao trong hình được phóng to cho dễ thấy. Số lần đổi chỗ của sắp xếp chọn không tính những lượt mà phần tử nhỏ nhất đã đứng đúng chỗ.

## Hướng dẫn

Bên trái là các bạn xếp hàng, dưới chân là danh sách `A` trong máy. Bên phải là chương trình, dòng tô vàng là dòng vừa chạy. Mũi tên `i`, `j`, `iMin` chỉ vào ô mà biến đó đang giữ chỉ số. Ô xanh là ô đã đúng người.

1. **Nổi bọt.** Bấm **Tiến** từng dòng. Để ý hai bạn có vệt sáng dưới chân: hai bạn đó đang được so chiều cao.
2. **Chọn.** Tam giác xanh trên đầu chỉ bạn thấp nhất tìm được tới lúc này.
3. **Chèn.** Bạn được xét đứng lên ghế, các bạn cao hơn nhường chỗ sang phải.
4. **Tự thử.** Chọn thuật toán, số bạn và gõ chiều cao tùy ý. So số lần so sánh của ba thuật toán trên cùng một hàng.

Bấm **2×** để chạy nhanh hơn khi đã hiểu.

## Câu hỏi gợi mở

- Với hàng đứng ngược hoàn toàn, mỗi thuật toán đổi chỗ bao nhiêu lần? Bạn kiểm tra bằng bước Tự thử.
- Trong nổi bọt, nếu một lượt không có ai đổi chỗ thì có cần chạy tiếp không? Bạn sẽ sửa chương trình thế nào?
- Khi sắp bài trên tay lúc chơi bài, bạn đang dùng thuật toán nào?

## Tự kiểm tra

**Câu 1.** Dãy `[4, 3, 1, 2]` sau **lượt đầu tiên** của sắp xếp nổi bọt trở thành dãy nào?

<details><summary>Xem đáp án</summary>

So 4 với 3: đổi, được 3, 4, 1, 2. So 4 với 1: đổi, được 3, 1, 4, 2. So 4 với 2: đổi, được 3, 1, 2, 4.

<p class="kq">Đáp án: [3, 1, 2, 4]</p>
</details>

**Câu 2.** Dãy `[4, 5, 2, 1, 3]` sắp xếp chọn cần đổi chỗ những cặp nào?

<details><summary>Xem đáp án</summary>

Lượt 1 nhỏ nhất là 1, đổi với 4: 1, 5, 2, 4, 3. Lượt 2 nhỏ nhất là 2, đổi với 5: 1, 2, 5, 4, 3. Lượt 3 nhỏ nhất là 3, đổi với 5: 1, 2, 3, 4, 5. Lượt 4 không phải đổi.

<p class="kq">Đáp án: 1 và 4, 2 và 5, 3 và 5</p>
</details>

**Câu 3.** Dãy có 6 phần tử thì sắp xếp chọn so sánh bao nhiêu lần?

<details><summary>Xem đáp án</summary>

$frac(6*5, 2) = 15$. Số lần so sánh của sắp xếp chọn không phụ thuộc dãy ban đầu.

<p class="kq">Đáp án: 15 lần</p>
</details>
