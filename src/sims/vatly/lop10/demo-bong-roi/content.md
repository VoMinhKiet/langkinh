<!-- NHAP-AI: can doi chieu SGK -->

## Ghi nhớ

- Bỏ qua lực cản không khí, bóng rơi với gia tốc $g$ không đổi.
- Rơi từ độ cao $h_0$ mất $t = sqrt(frac(2 h_0, g))$.
- Mỗi lần nảy bóng mất bớt tốc độ nên lên thấp dần.

## Lý thuyết

Thả một quả bóng từ độ cao $h_0$, bỏ qua lực cản không khí. Bóng chỉ chịu trọng lực nên rơi với gia tốc $g$ không đổi. Chọn chiều dương hướng lên, khi đó:

$$v = -g t$$

$$y = h_0 - frac(1, 2) g t^2$$

Bóng chạm sàn khi $y = 0$, tức sau khoảng thời gian:

$$t = sqrt(frac(2 h_0, g))$$

Khi chạm sàn, vận tốc đổi chiều và độ lớn nhân với hệ số nảy $e$ ($0 <= e < 1$): $v' = -e v$. Sau mỗi lần nảy bóng lên thấp dần.

> **Đơn giản hóa:** mô hình bỏ qua lực cản không khí, bóng coi là chất điểm, va chạm sàn chỉ đổi chiều vận tốc và nhân với $e$. Đây là bài demo để thử khung mô phỏng, không phải bài học chính thức.

## Hướng dẫn

1. Bấm **Chạy** và quan sát đồ thị $y–t$, $v–t$ được vẽ dần.
2. Kéo thanh trượt **Độ cao ban đầu**: mô phỏng đặt lại ngay.
3. Kéo **Hệ số nảy** hoặc **g** khi đang chạy: mô phỏng cập nhật tức thì, không đặt lại.
4. Thử tốc độ 0,25× hoặc bấm **Tiến** / **Lùi** để quan sát kỹ lúc bóng chạm sàn.
5. Bấm **Về mặc định** để trả mọi tham số về giá trị ban đầu.

## Câu hỏi gợi mở

- Thả bóng từ trên cao: bóng rơi nhanh dần hay chậm dần? Mũi tên vận tốc cho biết điều gì?
- Tăng gia tốc $g$ lên thì bóng chạm sàn sớm hơn hay muộn hơn? Dự đoán trước rồi thử nhé.
- Đặt hệ số nảy $e = 0$: bóng còn nảy lại không? Vì sao?

## Tự kiểm tra

**Câu 1.** Với $h_0 = 10 "m"$, $g = 9,8 "m/s"^2$, sau bao lâu bóng chạm sàn lần đầu?

<details>
<summary>Xem đáp án</summary>

1. Công thức: $$t = sqrt(frac(2 h_0, g))$$
2. Thay số: $$t = sqrt(frac(2 * 10, 9,8))$$
3. Tính: $2 * 10 / 9,8 ≈ 2,04$ nên $t ≈ 1,43 "s"$.

<p class="kq">Đáp số: t ≈ 1,43 s</p>

</details>

**Câu 2.** Vận tốc ngay trước khi chạm sàn lần đầu (cùng số liệu) là bao nhiêu?

<details>
<summary>Xem đáp án</summary>

1. Công thức: $$|v| = g t$$
2. Thay số: $$|v| = 9,8 * 1,43$$
3. Tính: $|v| ≈ 14,0 "m/s"$, hướng xuống.

<p class="kq">Đáp số: |v| ≈ 14,0 m/s</p>

</details>

**Câu 3.** Với $e = 0,5$, bóng nảy lên cao tối đa bao nhiêu ngay sau lần chạm đầu tiên?

<details>
<summary>Xem đáp án</summary>

1. Vận tốc ngay sau va chạm: $v' = e * 14,0 ≈ 7,0 "m/s"$.
2. Độ cao cực đại: $$h = frac(v'^2, 2 g) = frac(7,0^2, 2 * 9,8)$$
   $$h = 2,5 "m"$$
3. Nhận xét: kết quả bằng $h_0 e^2 = 10 * 0,5^2 = 2,5 "m"$.

<p class="kq">Đáp số: h = 2,5 m</p>

</details>
