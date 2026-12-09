<!-- NHAP-AI: can giao vien duyet -->

## Lý thuyết ngắn

Thả một quả bóng từ độ cao h₀, bỏ qua lực cản không khí. Bóng chỉ chịu trọng lực nên rơi với gia tốc g không đổi:

- v = −g·t (chiều dương hướng lên, nên v âm khi bóng rơi xuống)
- y = h₀ − ½·g·t²

Khi chạm sàn, vận tốc đổi chiều và độ lớn nhân với hệ số nảy e (0 ≤ e < 1). Sau mỗi lần nảy bóng lên thấp dần.

> **Đơn giản hóa:** mô hình bỏ qua lực cản không khí, bóng coi là chất điểm, va chạm sàn chỉ đổi chiều vận tốc và nhân với e. Đây là bài demo để thử khung mô phỏng, không phải bài học chính thức.

## Hướng dẫn thao tác

1. Bấm **Chạy** và quan sát đồ thị y–t, v–t được vẽ dần.
2. Kéo thanh trượt **Độ cao ban đầu**: mô phỏng đặt lại ngay.
3. Kéo **Hệ số nảy** hoặc **g** khi đang chạy: mô phỏng cập nhật tức thì, không đặt lại.
4. Thử tốc độ 0,25× để quan sát kỹ lúc bóng chạm sàn.

## Câu hỏi tự kiểm tra

**Câu 1.** Với h₀ = 10 m, g = 9,8 m/s², sau bao lâu bóng chạm sàn lần đầu?

<details>
<summary>Xem đáp án</summary>

t = √(2·h₀/g) = √(2·10/9,8) ≈ 1,43 s.

</details>

**Câu 2.** Vận tốc ngay trước khi chạm sàn lần đầu (cùng số liệu) là bao nhiêu?

<details>
<summary>Xem đáp án</summary>

|v| = g·t ≈ 9,8 × 1,43 ≈ 14,0 m/s, hướng xuống.

</details>

**Câu 3.** Với e = 0,5, bóng nảy lên cao tối đa bao nhiêu ngay sau lần chạm đầu tiên?

<details>
<summary>Xem đáp án</summary>

Vận tốc sau va chạm là e·14,0 ≈ 7,0 m/s nên độ cao cực đại = (7,0)² / (2·9,8) = 2,5 m, tức h₀·e².

</details>
