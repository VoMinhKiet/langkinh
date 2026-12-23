<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 10 (Tin học ứng dụng), Kết nối tri thức, Chuyên đề 3 "Thực hành sử dụng phần mềm trình chiếu", Bài 3. TODO-KIEMTRA: số trang; mục lục lấy từ vietjack.com -->

## Ghi nhớ

- Hiệu ứng thường chạy theo hàng đợi, bấm đâu cũng như nhau. Hiệu ứng có nút kích hoạt chỉ chạy khi bấm đúng vật đã gắn.
- Trò chơi là một sơ đồ: mỗi trang là một điểm, mỗi nút là một mũi tên dẫn sang trang khác.
- Phải tắt chuyển trang bằng cú bấm, nếu không người chơi bấm vào chỗ trống là lọt sang trang kế tiếp.

## Lý thuyết

**1. Nút kích hoạt (Trigger)**

Bình thường các hiệu ứng trên một trang xếp thành hàng. Mỗi cú bấm, hiệu ứng đứng đầu hàng chạy rồi rời hàng. Gắn nút kích hoạt cho hiệu ứng thì nó ra khỏi hàng và chỉ nghe lời vật được gắn.

| | Hiệu ứng thường | Có nút kích hoạt |
|---|---|---|
| Bấm ở đâu | bất cứ đâu | đúng vật đã gắn |
| Thứ tự chạy | người soạn định trước | người chơi quyết định |

**2. Liên kết giữa các trang**

Mỗi đáp án là một nút có liên kết tới một trang. Vẽ các trang và mũi tên ra giấy trước khi làm sẽ thấy ngay chỗ thiếu.

- Trang không có mũi tên đi ra là **ngõ cụt**.
- Trang không có mũi tên đi vào thì không ai tới được.

**3. Lối tắt**

Khi trình chiếu, bấm vào vùng trống là sang trang kế tiếp theo thứ tự trong tệp, bỏ qua mọi liên kết. Phím mũi tên và phím cách cũng vậy. Muốn chặn cả phím thì dùng kiểu chiếu chỉ nhận nút bấm.

> Hình chỉ vẽ một câu hỏi để dễ theo dõi. Tên lệnh trên thanh công cụ khác nhau tùy phần mềm và phiên bản.

## Hướng dẫn

1. **Bấm đâu, lật đó.** Chọn không có nút kích hoạt rồi bấm thẻ B hoặc C. Sau đó bật nút kích hoạt và bấm lại.
2. **Đường đi giữa các trang.** Bỏ nút quay lại ở trang Sai, xem người chơi mắc kẹt.
3. **Bịt lối tắt.** So sánh hai lựa chọn khi bấm ra ngoài nút.

## Câu hỏi gợi mở

- Nếu đổi chỗ trang Đúng và trang Sai trong tệp thì bấm vào vùng trống sẽ tới đâu? Như vậy đã đủ chưa?
- Trò chơi có 5 câu hỏi dùng chung một trang Sai. Nút Thử lại phải nối về đâu?

## Tự kiểm tra

**Câu 1.** Ba hiệu ứng A, B, C xếp hàng, không có nút kích hoạt. Người chơi bấm vào C hai lần. Những hiệu ứng nào đã chạy?

<details><summary>Xem đáp án</summary>

Mỗi cú bấm chạy hiệu ứng đứng đầu hàng.

<p class="kq">Đáp án: A rồi B</p>
</details>

**Câu 2.** Sơ đồ có mũi tên: Câu 1 tới Đúng, Câu 1 tới Sai, Đúng tới Câu 2. Trang nào là ngõ cụt giữa chừng?

<details><summary>Xem đáp án</summary>

Trang Sai có lối vào mà không có lối ra. Câu 2 là trang cuối nên được phép dừng ở đó.

<p class="kq">Đáp án: trang Sai</p>
</details>
