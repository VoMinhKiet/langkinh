<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 10 (Khoa học máy tính), Kết nối tri thức, Chuyên đề 2 "Kết nối robot với máy tính": Bài 5, 6, 7, 8. TODO-KIEMTRA: số trang, thứ tự các chỗ cần kiểm tra trong Bài 8; mục lục lấy từ vietjack.com -->

## Ghi nhớ

- Phần mềm lập trình dịch khối lệnh thành dãy bit rồi nạp vào bộ nhớ của robot.
- Nạp xong thì robot tự chạy, không cần nối với máy tính nữa.
- Sửa chương trình trên máy tính mà chưa nạp lại thì robot vẫn chạy bản cũ.

## Lý thuyết

**1. Phần mềm lập trình điều khiển robot**

- Là nơi viết, dịch, kiểm tra và nạp chương trình. Ví dụ: Arduino IDE, mBlock, GaraBlock.
- Chương trình có phần chạy một lần lúc bật nguồn và phần lặp mãi trong lúc robot hoạt động.

**2. Dịch rồi mới nạp**

Bảng mạch của robot chỉ hiểu dãy bit. Vì vậy mỗi lần nạp gồm hai việc: **dịch** khối lệnh thành mã máy, rồi **truyền** mã đó sang bộ nhớ của robot.

**3. Các cách kết nối**

| Cách | Điểm mạnh | Điểm yếu |
|---|---|---|
| Cáp USB | chắc chắn, dây còn cấp được điện | vướng dây |
| Bluetooth | không dây, ghép đôi nhanh | chỉ dùng được ở gần |
| Wifi | không dây, xa hơn Bluetooth | cần có mạng, phải cài đặt |

**4. Khi robot không chạy**

Kiểm từ chỗ dễ thấy tới chỗ khó thấy: nguồn điện, dây nối, cổng kết nối trong phần mềm, rồi mới tới chương trình.

> Mô hình đã đơn giản hóa: mỗi lệnh trong bài ứng với đúng 8 bit do bài tự đặt để minh họa. Mã máy thật dài hơn nhiều và khác nhau tùy bảng mạch.

## Hướng dẫn

1. **Dịch.** Bấm Tiến, xem từng khối lệnh biến thành dãy bit. Mở thêm bảng mã để so.
2. **Nạp.** Đổi cách kết nối, theo dõi các thẻ bit chui vào bộ nhớ.
3. **Sửa rồi quên nạp.** Chạy lần đầu với "Chưa nạp", rồi đổi sang "Đã nạp".
4. **Robot không chạy.** Chọn một chỗ trục trặc, đoán xem phải kiểm mấy bước mới tìm ra.

## Câu hỏi gợi mở

- Máy giặt cũng có chương trình nằm sẵn bên trong. Ai đã nạp nó?
- Vì sao không nên rút cáp giữa lúc đang nạp?

## Tự kiểm tra

**Câu 1.** Chương trình có 5 lệnh, mỗi lệnh dài 8 bit. Phải truyền bao nhiêu bit sang robot?

<details><summary>Xem đáp án</summary>

$5 \cdot 8 = 40$

<p class="kq">Đáp án: 40 bit</p>
</details>

**Câu 2.** Vừa đổi "Tiến 1 giây" thành "Tiến 3 giây" nhưng robot vẫn chỉ tiến 1 giây. Nên nghĩ tới nguyên nhân nào trước?

<details><summary>Xem đáp án</summary>

Bản mới mới chỉ có trên máy tính.

<p class="kq">Đáp án: chưa nạp lại chương trình</p>
</details>
