<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 8, Kết nối tri thức, Bài 6 (trang 27–31). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Sắp xếp đổi thứ tự các hàng theo giá trị của một cột, cả hàng đi cùng nhau.
- Lọc chỉ hiện các hàng thỏa mãn điều kiện, các hàng khác ẩn đi chứ không bị xóa.
- Hai hàng bằng nhau ở tiêu chí thứ nhất thì xét tiếp tiêu chí thứ hai.

## Lý thuyết

Dữ liệu khảo sát nhập vào bảng tính thường lộn xộn. Phần mềm bảng tính có hai công cụ giúp tìm thông tin nhanh.

**1. Sắp xếp (Sort)** đổi thứ tự các hàng theo giá trị của một cột.

- **Tăng dần:** số từ nhỏ đến lớn, chữ từ A đến Z.
- **Giảm dần:** số từ lớn đến nhỏ, chữ từ Z đến A.
- Cả hàng dữ liệu đi cùng nhau, thông tin của bạn nào vẫn thuộc về bạn đó.
- Có thể dùng **nhiều tiêu chí**: các hàng bằng nhau ở tiêu chí thứ nhất thì xét tiếp tiêu chí thứ hai.

Danh sách học sinh người Việt được xếp theo **tên** trước, trùng tên mới xét họ đệm. Vì vậy nên tách cột họ đệm và cột tên.

**2. Lọc (Filter)** chỉ **hiện** những hàng thỏa mãn điều kiện, các hàng khác tạm **ẩn đi** chứ không bị xóa. Bỏ lọc thì chúng hiện lại.

| | Sắp xếp | Lọc |
|---|---|---|
| Đổi thứ tự hàng | Có | Không |
| Số hàng nhìn thấy | Giữ nguyên | Có thể ít đi |
| Dùng khi | muốn thấy đầu bảng, cuối bảng | chỉ quan tâm một nhóm |

**Các thao tác chính:** nháy vào một ô trong bảng, chọn thẻ **Data**, rồi chọn **Sort** để sắp xếp hoặc **Filter** để lọc.

> **Đơn giản hóa:** bảng chỉ có tám bạn và ba cột để xếp. Hai bạn bằng nhau ở mọi tiêu chí thì giữ thứ tự cũ.

## Hướng dẫn

1. **Sắp xếp.** Chọn cột và chiều sắp xếp, bấm **Chạy** để xem các hàng đổi chỗ.
2. **Hai tiêu chí.** Bấm **Tiến** hai lần: xếp theo tổ, rồi theo tên trong từng tổ.
3. **Lọc.** Chọn tổ hoặc số giờ. Số hàng bên trái bị nhảy cách quãng: đó là dấu hiệu có hàng đang ẩn.
4. **Kết hợp.** Dùng cả sắp xếp và lọc để trả lời một câu hỏi.

## Câu hỏi gợi mở

- Muốn trao thưởng cho ba bạn tự học nhiều nhất lớp thì làm thế nào?
- Nếu chỉ sắp xếp một cột mà các cột khác đứng yên thì hậu quả là gì?
- Danh bạ điện thoại đang được sắp xếp theo tiêu chí nào?

## Tự kiểm tra

**Câu 1.** Lớp có hai bạn tên An: Trần Thu An và Bùi Hải An. Xếp theo tên rồi đến họ đệm, tăng dần, ai đứng trước?

<details><summary>Xem đáp án</summary>

Hai bạn trùng tên nên xét họ đệm. Chữ B đứng trước chữ T.

<p class="kq">Đáp án: Bùi Hải An</p>
</details>

**Câu 2.** Lọc "tổ 2" xong, bảng còn 3 hàng. Bỏ lọc thì bảng có bao nhiêu hàng, biết lúc đầu có 8 hàng?

<details><summary>Xem đáp án</summary>

Lọc chỉ ẩn hàng, không xóa hàng.

<p class="kq">Đáp án: 8 hàng</p>
</details>
