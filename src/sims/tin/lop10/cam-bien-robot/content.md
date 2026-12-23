<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 10 (Khoa học máy tính), Kết nối tri thức, Chuyên đề 1 "Thực hành với các bộ phận của robot giáo dục": Bài 1, 2, 3. TODO-KIEMTRA: số trang; mục lục lấy từ vietjack.com -->

## Ghi nhớ

- Robot có ba phần chính: cảm biến thu thông tin, bảng mạch xử lí, động cơ thực hiện.
- Cảm biến siêu âm đo thời gian sóng đi và về, nên khoảng cách bằng tốc độ âm nhân thời gian rồi chia đôi.
- Mắt dò vạch nhận ra màu đen vì màu đen hút ánh sáng, màu trắng dội ánh sáng lại.

## Lý thuyết

**1. Ba phần chính**

- **Cảm biến** biến thông tin xung quanh (khoảng cách, màu sàn) thành tín hiệu điện.
- **Bảng mạch điều khiển** nhận tín hiệu, chạy chương trình trong bộ nhớ và ra lệnh.
- **Cơ cấu chấp hành** làm ra chuyển động. Robot giáo dục thường dùng động cơ DC để quay bánh và động cơ **servo** để quay tới một góc định trước.

**2. Cảm biến siêu âm**

- Đầu phát kêu một tiếng ở tần số cao hơn tai người nghe được. Đầu thu chờ tiếng dội.
- Âm thanh trong không khí đi khoảng 340 m/s, tức 34 cm mỗi mili giây.
- $d = v \cdot t : 2$, vì $t$ là thời gian của cả lượt đi lẫn lượt về.

**3. Cảm biến dò vạch hai mắt**

| Mắt trái | Mắt phải | Xe đang ở đâu | Lái thế nào |
|---|---|---|---|
| trắng | trắng | vạch nằm giữa hai mắt | đi thẳng |
| đen | trắng | lệch sang phải | rẽ trái |
| trắng | đen | lệch sang trái | rẽ phải |

Hai mắt cùng thấy trắng còn có thể vì xe đã rời hẳn vạch. Chương trình phải nhớ lần cuối thấy đen ở bên nào để quay lại.

> Mô hình đã đơn giản hóa: sóng đi thẳng và dội thẳng về, tốc độ âm lấy tròn 340 m/s, mỗi mắt chỉ phân biệt hai mức trắng và đen. Bề rộng vạch 2 cm và khoảng cách hai mắt 3 cm do bài tự đặt.

## Hướng dẫn

1. **Ba phần của robot.** Bấm Tiến, theo dõi tín hiệu chạy từ cảm biến tới động cơ.
2. **Đo bằng siêu âm.** Kéo thùng hàng ra xa rồi lại gần, xem đồng hồ bấm giờ.
3. **Dò vạch đen.** Kéo xe sang hai bên, tìm lúc hai mắt cùng thấy trắng mà xe vẫn lạc.
4. **Quay đầu tìm lối.** Kéo ba bức tường, đoán xem robot sẽ rẽ hướng nào.

## Câu hỏi gợi mở

- Chiếc gối bông hút âm thanh khá tốt. Đặt gối trước cảm biến siêu âm thì số đo có tin được không?
- Vì sao nhiều xe hơi gắn cảm biến siêu âm ở cản sau?

## Tự kiểm tra

**Câu 1.** Sóng siêu âm đi và về hết 5 ms. Lấy tốc độ âm là 34 cm/ms, vật cách cảm biến bao xa?

<details><summary>Xem đáp án</summary>

$34 \cdot 5 : 2 = 85$

<p class="kq">Đáp án: 85 cm</p>
</details>

**Câu 2.** Mắt trái thấy đen, mắt phải thấy trắng. Xe đang lệch sang bên nào?

<details><summary>Xem đáp án</summary>

Vạch nằm dưới mắt trái, tức là thân xe ở bên phải vạch.

<p class="kq">Đáp án: lệch sang phải, cần rẽ trái</p>
</details>
