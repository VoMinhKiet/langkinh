<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 1 "Thông tin và xử lí thông tin" (trang 5–10), Bài 3 "Một số kiểu dữ liệu và dữ liệu văn bản" (15–19). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Bảng mã ASCII chuẩn dùng 7 bit, có 128 kí tự, đủ cho tiếng Anh.
- Unicode đánh số cho kí tự của hầu hết các ngôn ngữ, đủ cả chữ tiếng Việt.
- UTF-8 ghi mã Unicode thành byte: chữ không dấu 1 byte, chữ có dấu 2 hoặc 3 byte.

## Lý thuyết

**1. Thông tin và dữ liệu**

- **Dữ liệu** là thông tin đã được đưa vào máy tính để máy nhận biết và xử lí được.
- Xử lí thông tin gồm ba bước: tiếp nhận dữ liệu, xử lí dữ liệu, đưa ra kết quả.
- Cùng một dữ liệu, xử lí khác nhau có thể cho thông tin khác nhau. Dữ liệu không đầy đủ thì thông tin không chính xác.

**2. Đơn vị lưu trữ**

1 byte = 8 bit. Các đơn vị KB, MB, GB, TB… hơn kém nhau 1024 lần:

$2^10 = 1024$

**3. Bảng mã ASCII**

- Bảng mã chuẩn dùng 7 bit, có 128 kí tự, đủ cho tiếng Anh. Bản mở rộng dùng 8 bit, có 256 kí tự.
- Mã nhị phân của một kí tự: ghép 4 bit chỉ số hàng với 4 bit chỉ số cột. Chữ A ở hàng 4, cột 1 nên có mã `0100 0001`, tức số 65.

**4. Unicode và UTF-8**

- **Unicode** đánh số cho kí tự của hầu hết các ngôn ngữ, trong đó có đủ chữ tiếng Việt.
- **UTF-8** là cách ghi mã Unicode thành byte: chữ cái không dấu dùng 1 byte, các chữ như é, ô, đ dùng 2 byte, các chữ như ệ, ấ, ở dùng 3 byte.
- Tiêu chuẩn Việt Nam quy định dùng UTF-8 để biểu diễn tiếng Việt.

## Hướng dẫn

1. **Dữ liệu.** Đổi ngữ cảnh của con số 39.
2. **Đơn vị.** Gõ dung lượng, chọn đơn vị rồi bấm **Tiến** xuống từng nấc.
3. **Bảng ASCII.** Bấm vào một ô, xem 4 bit hàng và 4 bit cột ghép lại.
4. **Unicode.** Chọn một từ, bấm **Tiến** để mã hóa từng chữ.

## Câu hỏi gợi mở

- Vì sao tin nhắn SMS có dấu lại gửi được ít chữ hơn tin không dấu?
- Thẻ nhớ ghi 32 GB nhưng máy báo ít hơn. Vì sao?

## Tự kiểm tra

**Câu 1.** Chữ C có mã ASCII bao nhiêu, viết ở dạng nhị phân 8 bit?

<details><summary>Xem đáp án</summary>

A là 65 nên C là 67. $67 = 64 + 2 + 1$

<p class="kq">Đáp án: 67, tức 01000011</p>
</details>

**Câu 2.** Ảnh 4 MB. Thẻ nhớ còn trống 2 GB thì chứa được bao nhiêu ảnh?

<details><summary>Xem đáp án</summary>

$2 * 1024 : 4 = 512$

<p class="kq">Đáp án: 512 ảnh</p>
</details>

**Câu 3.** Lưu chữ "đi" bằng UTF-8 cần mấy byte?

<details><summary>Xem đáp án</summary>

Chữ đ cần 2 byte, chữ i cần 1 byte.

<p class="kq">Đáp án: 3 byte</p>
</details>
