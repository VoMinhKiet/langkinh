<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 12 (Tin học ứng dụng), Kết nối tri thức, chuyên đề phân tích dữ liệu, Bài 14, trang 82 tới 85 theo giáo án trên mạng. TODO-KIEMTRA: số trang, mốc mạnh yếu -->

## Ghi nhớ

- Hệ số tương quan $r$ nằm từ $-1$ tới $1$: dương là cùng chiều, âm là ngược chiều, gần 0 là không theo đường thẳng nào.
- Một điểm lạ có thể đổi hẳn $r$, nên phải nhìn đồ thị trước khi tin con số.
- Đi cùng nhau không có nghĩa là gây ra nhau.

## Lý thuyết

**1. Biểu đồ phân tán**

Mỗi cặp số là một chấm. Nhìn hướng của đám chấm là đoán được dấu của $r$, nhìn độ gọn là đoán được độ lớn.

**2. Cách tính**

$$ r = \frac{\sum (x - \bar x)(y - \bar y)}{\sqrt{\sum (x - \bar x)^2 \cdot \sum (y - \bar y)^2}} $$

Trong bảng tính: `=CORREL(A2:A8,B2:B8)`. Hai vùng phải dài bằng nhau và giữ đúng thứ tự từng cặp.

**3. Đọc kết quả**

| Giá trị của r | Cách gọi trong bài |
|---|---|
| từ 0,7 tới 1 | cùng chiều, mạnh |
| từ 0,5 tới 0,7 | cùng chiều, vừa |
| từ −0,5 tới 0,5 | yếu |
| từ −0,7 tới −0,5 | ngược chiều, vừa |
| từ −1 tới −0,7 | ngược chiều, mạnh |

Các mốc này chỉ là quy ước, mỗi ngành dùng một kiểu. Có quá ít cặp số thì $r$ không đáng tin, nên có từ 5 cặp trở lên.

**4. Tương quan và nguyên nhân**

Khi $r$ cao, có thể: việc thứ nhất gây ra việc thứ hai, ngược lại, cả hai cùng do việc thứ ba, hoặc chỉ là trùng hợp. Con số $r$ không phân biệt được bốn khả năng này.

> Mọi số liệu trong bài đều tự đặt để dễ nhìn, không phải số khảo sát.

## Hướng dẫn

1. **Chấm điểm.** Đổi cặp dữ liệu, đoán $r$ trước khi hàm tính ra.
2. **Bốn góc.** Đếm số chấm ở góc + và góc −.
3. **Một điểm lạ.** Kéo chấm đỏ đi khắp đồ thị.
4. **Không phải nguyên nhân.** Bật nguyên nhân chung để thấy điều gì đứng sau.

## Câu hỏi gợi mở

- Đặt chấm đỏ ở đâu thì $r$ gần như không đổi?
- Trường có nhiều máy tính thì điểm thi cao hơn. Có những cách giải thích nào?

## Tự kiểm tra

**Câu 1.** Ba điểm (1; 1), (2; 2), (3; 3). Không tính, cho biết $r$ bằng bao nhiêu.

<details><summary>Xem đáp án</summary>

Ba điểm nằm thẳng hàng và đi lên.

<p class="kq">Đáp án: r = 1</p>
</details>

**Câu 2.** Số lính cứu hỏa tới càng nhiều thì thiệt hại càng lớn, $r = 0,8$. Có nên cử ít lính hơn không?

<details><summary>Xem đáp án</summary>

Đám cháy lớn làm cho cả hai số cùng tăng.

<p class="kq">Đáp án: không, vì nguyên nhân chung là đám cháy lớn</p>
</details>
