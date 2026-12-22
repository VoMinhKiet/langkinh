<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 6, Kết nối tri thức, Bài 15 "Thuật toán" (trang 63–66) và Bài 16 "Các cấu trúc điều khiển" (trang 67–70). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Thuật toán là dãy chỉ dẫn rõ ràng, có trình tự, làm theo thì xong nhiệm vụ.
- Có thể mô tả thuật toán bằng ngôn ngữ tự nhiên hoặc bằng sơ đồ khối.
- Ba cấu trúc điều khiển là tuần tự, rẽ nhánh và lặp.

## Lý thuyết

**1. Thuật toán** là một dãy các chỉ dẫn rõ ràng, có trình tự, sao cho khi làm theo thì giải quyết được nhiệm vụ đã cho.

- **Đầu vào**: những gì có trước khi làm.
- **Đầu ra**: kết quả nhận được.

**2. Hai cách mô tả thuật toán**

- Liệt kê các bước bằng **ngôn ngữ tự nhiên**.
- Vẽ **sơ đồ khối**:

| Hình | Ý nghĩa |
|---|---|
| Hình tròn, bầu dục | Bắt đầu, kết thúc |
| Hình bình hành | Đầu vào, đầu ra |
| Hình chữ nhật | Bước xử lí |
| Hình thoi | Kiểm tra điều kiện |
| Mũi tên | Hướng thực hiện |

**3. Ba cấu trúc điều khiển**

- **Tuần tự**: làm lần lượt từ bước đầu đến bước cuối.
- **Rẽ nhánh**: điều kiện đúng thì làm việc này, sai thì làm việc khác. *Dạng thiếu* chỉ có việc khi điều kiện đúng, *dạng đủ* có cả hai.
- **Lặp**: làm đi làm lại một việc tới khi đạt điều kiện dừng.

> **Đơn giản hóa:** robot trong bài chỉ biết ba lệnh là tiến một ô, rẽ trái, rẽ phải.

## Hướng dẫn

1. **Tuần tự.** Bấm **Tiến** để robot làm từng bước. Đổi thứ tự rồi chạy lại.
2. **Sơ đồ khối.** Xem cùng thuật toán đó ở dạng sơ đồ khối.
3. **Rẽ nhánh.** Đổi thời tiết và xem đường đi trên sơ đồ.
4. **Lặp.** Dời bức tường xa hoặc gần, đếm số lần lặp.
5. **Xếp thẻ.** Nhận ra cấu trúc trong việc hằng ngày.

## Câu hỏi gợi mở

- Bước "tiến thêm một chút" có đủ rõ ràng cho robot không?
- Viết thuật toán gấp một chiếc máy bay giấy. Đầu vào, đầu ra là gì?
- Vòng lặp mà không bao giờ gặp điều kiện dừng thì chuyện gì xảy ra?

## Tự kiểm tra

**Câu 1.** Trong sơ đồ khối, hình nào dùng để kiểm tra điều kiện?

<details><summary>Xem đáp án</summary>

Từ hình này có hai mũi tên đi ra, một cho Đúng và một cho Sai.

<p class="kq">Đáp án: Hình thoi</p>
</details>

**Câu 2.** Câu "Nếu làm xong bài tập thì được đi đá bóng" có cấu trúc rẽ nhánh dạng thiếu hay dạng đủ?

<details><summary>Xem đáp án</summary>

Câu chỉ nói việc sẽ làm khi điều kiện đúng, không nói gì khi điều kiện sai.

<p class="kq">Đáp án: Dạng thiếu</p>
</details>
