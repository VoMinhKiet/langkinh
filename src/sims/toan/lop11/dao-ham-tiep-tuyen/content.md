<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Toán 11 tập 2, Kết nối tri thức, Bài 31, trang 81–86. TODO-KIEMTRA -->

## Ghi nhớ

- Độ dốc giữa hai điểm bằng đoạn lên cao chia cho đoạn đi ngang.
- Kéo hai điểm lại sát nhau, cát tuyến thành tiếp tuyến và độ dốc thành đạo hàm.
- Đạo hàm dương: đồ thị đi lên; âm: đi xuống; tại đỉnh hoặc đáy thì bằng 0.

## Lý thuyết

Đứng trên một ngọn đồi, ta hỏi: *chỗ này dốc bao nhiêu?* **Đạo hàm** chính là câu trả lời.

**Đo độ dốc giữa hai điểm.** Đi từ điểm P tới điểm Q, lấy đoạn *lên cao* chia cho đoạn *đi ngang*:

$$k_(PQ) = frac(f(x) - f(x_0), x - x_0)$$

Đường thẳng đi qua P và Q gọi là **cát tuyến**, và $k_(PQ)$ là hệ số góc của nó. Xuống dốc thì độ dốc là số âm.

**Đo độ dốc tại đúng một điểm.** Kéo Q lại gần P. Cát tuyến xoay dần tới một vị trí nhất định, gọi là **tiếp tuyến** của đồ thị tại P. Độ dốc $k_(PQ)$ cũng tiến tới một số, gọi là **đạo hàm** của hàm số tại $x_0$:

$$f'(x_0) = lim_(x -> x_0) frac(f(x) - f(x_0), x - x_0)$$

**Ý nghĩa hình học.** Đạo hàm $f'(x_0)$ là hệ số góc của tiếp tuyến tại điểm $P(x_0; y_0)$. Phương trình tiếp tuyến là:

$$y - y_0 = f'(x_0) (x - x_0)$$

Nhìn dấu của đạo hàm là biết đồi đang thế nào:

| Đạo hàm | Tấm ván | Đồi (đi từ trái sang phải) |
|---|---|---|
| Dương | Chếch lên | Đi lên |
| Bằng 0 | Nằm ngang | Đỉnh đồi hoặc đáy thung lũng |
| Âm | Chúi xuống | Đi xuống |

> **Đơn giản hóa:** bạn nhỏ chỉ đứng ở chỗ được kéo tới, bài không tính lực hay vận tốc. Hai trục có cùng tỉ lệ nên tấm ván nghiêng đúng bằng độ dốc thật. Ba ngọn đồi là các hàm số được chọn cho số đẹp.

## Hướng dẫn

Bài chia thành 4 bước, bấm **Bước sau** khi đã hiểu bước đang xem.

1. **Trượt ván.** Kéo bạn nhỏ dọc theo ngọn đồi. Nhìn mũi ván chếch lên hay chúi xuống.
2. **Đo độ dốc.** Đếm ô: đi ngang mấy ô, lên cao mấy ô. Kéo P và Q tới chỗ khác rồi tính lại.
3. **Kéo Q về P.** Kéo Q (hoặc gõ số gần 2 hơn nữa, như 2,01) và theo dõi độ dốc. Bấm **Kính lúp** để phóng to quanh P: càng gần, đồi trông càng thẳng.
4. **Đạo hàm.** Đổi ngọn đồi, kéo bạn nhỏ và đọc $f'(x_0)$. Bấm **Đồ thị f′** để thấy độ dốc ở mọi chỗ trên cùng một hình.

## Câu hỏi gợi mở

- Vì sao không thể đặt Q trùng hẳn với P rồi chia?
- Trên cùng một ngọn đồi, hai chỗ khác nhau có thể có đạo hàm bằng nhau không?
- Đồ thị là một đường thẳng thì đạo hàm ở các điểm khác nhau có khác nhau không?

## Tự kiểm tra

**Câu 1.** Cho $f(x) = x^2$. Tính độ dốc của cát tuyến đi qua hai điểm có hoành độ 1 và 3.

<details>
<summary>Xem đáp án</summary>

1. Lên cao: $f(3) - f(1) = 9 - 1 = 8$.
2. Đi ngang: $3 - 1 = 2$.
3. Độ dốc: $8 : 2 = 4$.

<p class="kq">Đáp án: 4</p>

</details>

**Câu 2.** Vẫn $f(x) = x^2$. Dùng định nghĩa để tính $f'(1)$.

<details>
<summary>Xem đáp án</summary>

1. Với $x != 1$: $frac(x^2 - 1, x - 1) = frac((x - 1)(x + 1), x - 1) = x + 1$.
2. Khi $x$ dần tới 1 thì $x + 1$ dần tới 2.

<p class="kq">Đáp án: f′(1) = 2</p>

</details>

**Câu 3.** Viết phương trình tiếp tuyến của đồ thị $y = x^2$ tại điểm có hoành độ 1.

<details>
<summary>Xem đáp án</summary>

1. Điểm trên đồ thị: $x_0 = 1$, $y_0 = 1$.
2. Hệ số góc: $f'(1) = 2$.
3. Phương trình: $y - 1 = 2 (x - 1)$, tức là $y = 2x - 1$.

<p class="kq">Đáp án: y = 2x − 1</p>

</details>
