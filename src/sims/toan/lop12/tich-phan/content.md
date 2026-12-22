<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Toán 12 tập 2, Kết nối tri thức, Bài 12 "Tích phân", từ trang 12. TODO-KIEMTRA -->

## Ghi nhớ

- Chia càng nhiều cột, tổng diện tích các cột càng gần diện tích thật.
- $∫_a^b f(x) dx = F(b) - F(a)$, với $F$ là một nguyên hàm của $f$.
- Với $f(x)$ không âm, tích phân là diện tích hình thang cong từ $a$ tới $b$.

## Lý thuyết

Diện tích hình chữ nhật thì dễ. Nhưng bức tường có mái cong thì tính thế nào? **Tích phân** trả lời câu hỏi đó.

**Hình thang cong.** Hình giới hạn bởi đồ thị hàm số $y = f(x)$ liên tục, không âm, trục hoành và hai đường thẳng $x = a$, $x = b$ (với $a < b$) gọi là hình thang cong. Nó có ba cạnh thẳng và một cạnh cong.

**Lát gạch.** Chia bức tường thành nhiều cột bằng nhau. Lát *thiếu* thì tổng diện tích gạch nhỏ hơn bức tường, lát *thừa* thì lớn hơn. Diện tích thật luôn bị kẹp ở giữa. Chia càng nhiều cột, hai tổng càng tiến lại gần nhau.

**Quét sơn.** Gọi $S(x)$ là diện tích đã sơn từ $a$ tới $x$. Lăn thêm một đoạn rất hẹp thì diện tích tăng thêm gần bằng $f(x)$ nhân với bề rộng đoạn đó. Vì vậy:

$$S'(x) = f(x)$$

Nghĩa là $S(x)$ là một nguyên hàm của $f(x)$. Nhờ đó, chỉ cần biết một nguyên hàm $F$ bất kỳ của $f$ là tính được cả bức tường:

$$S = F(b) - F(a)$$

**Định nghĩa tích phân.** Cho $f(x)$ liên tục trên đoạn từ $a$ đến $b$, $F(x)$ là một nguyên hàm của $f(x)$. Hiệu $F(b) - F(a)$ gọi là **tích phân** từ $a$ đến $b$ của hàm số $f(x)$:

$$∫_a^b f(x) dx = F(b) - F(a)$$

| Kí hiệu | Tên gọi |
|---|---|
| $a$ | Cận dưới |
| $b$ | Cận trên |
| $f(x)$ | Hàm số dưới dấu tích phân |
| $f(x) dx$ | Biểu thức dưới dấu tích phân |

**Hai quy ước.** Hai cận bằng nhau thì tích phân bằng 0. Đổi chỗ hai cận thì tích phân đổi dấu:

$$∫_a^a f(x) dx = 0$$

$$∫_a^b f(x) dx = -∫_b^a f(x) dx$$

> **Đơn giản hóa:** SGK đi thẳng từ diện tích tới nguyên hàm, không chia thành nhiều cột. Bước *Lát gạch* do bài thêm vào để bạn thấy bằng mắt vì sao diện tích bị kẹp giữa hai tổng. Bốn mái nhà là các hàm số được chọn cho số đẹp, và đều dương nên với $a < b$ tích phân đúng bằng diện tích. Hàm số có chỗ âm thì tích phân và diện tích không còn bằng nhau.

## Hướng dẫn

Bài chia thành 4 bước, bấm **Bước sau** khi đã hiểu bước đang xem.

1. **Đếm ô.** Kéo hai cạnh $a$, $b$ và đếm ô. Mở **Ô nhỏ hơn** để thấy chia ô nhỏ thì ước lượng sát hơn.
2. **Lát gạch.** Tăng số cột (gõ được tới 500). Mở **Lát thừa** để so hai cách lát cạnh nhau.
3. **Quét sơn.** Kéo bạn thợ sơn sang phải. Mở **Đồ thị S(x)**: chỗ tường cao thì đồ thị dốc hơn.
4. **Tích phân.** Đổi mái nhà, kéo $a$ và $b$. Thử kéo cho $a$ trùng $b$, rồi kéo $a$ sang bên phải $b$. Mở **Nguyên hàm F** để thấy $F(b) - F(a)$ là đoạn nào.

## Câu hỏi gợi mở

- Với mái dốc thẳng, vì sao lát thiếu và lát thừa lệch khỏi diện tích thật những lượng bằng nhau?
- Hai nguyên hàm của cùng một hàm số chỉ hơn kém nhau một hằng số. Chọn nguyên hàm nào thì $F(b) - F(a)$ có đổi không?
- Một xe chạy với vận tốc $v(t)$ luôn dương. Diện tích dưới đồ thị $v(t)$ cho biết điều gì?

## Tự kiểm tra

**Câu 1.** Tính tích phân từ 0 đến 5 của $f(x) = 0,4x + 1$, rồi kiểm tra lại bằng công thức diện tích hình thang.

<details>
<summary>Xem đáp án</summary>

1. Một nguyên hàm: $F(x) = 0,2x^2 + x$.
2. $F(5) - F(0) = (5 + 5) - 0 = 10$.
3. Hình thang có hai đáy $f(0) = 1$ và $f(5) = 3$, chiều cao 5: $frac((1 + 3) * 5, 2) = 10$. Hai số khớp nhau.

<p class="kq">Đáp án: 10</p>

</details>

**Câu 2.** Tính diện tích hình thang cong giới hạn bởi $y = x^2$, trục hoành và hai đường thẳng $x = 1$, $x = 2$.

<details>
<summary>Xem đáp án</summary>

1. Hàm số $y = x^2$ không âm nên diện tích bằng tích phân từ 1 đến 2.
2. Một nguyên hàm: $F(x) = frac(x^3, 3)$.
3. $S = F(2) - F(1) = frac(8, 3) - frac(1, 3) = frac(7, 3)$.

<p class="kq">Đáp án: 7/3 (đơn vị diện tích)</p>

</details>

**Câu 3.** Biết $∫_1^4 f(x) dx = 6$. Tính $∫_4^1 f(x) dx$.

<details>
<summary>Xem đáp án</summary>

Đổi chỗ hai cận thì tích phân đổi dấu.

<p class="kq">Đáp án: −6</p>

</details>
