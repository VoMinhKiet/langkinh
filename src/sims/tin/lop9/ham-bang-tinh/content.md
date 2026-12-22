<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 9, Kết nối tri thức, Bài 9a, 10a, 11a, 12a, 13a (trang 34–54). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Xác thực dữ liệu đặt điều kiện cho ô, nhờ đó nhập liệu thống nhất và ít sai.
- COUNTIF đếm số ô thỏa mãn điều kiện, SUMIF tính tổng ở các hàng thỏa mãn.
- IF trả giá trị thứ nhất khi điều kiện đúng, giá trị thứ hai khi sai.

## Lý thuyết

**1. Xác thực dữ liệu (Data Validation)** đặt điều kiện cho dữ liệu nhập vào ô, ví dụ chỉ được chọn trong một danh sách. Nhờ đó dữ liệu viết thống nhất và ít sai.

Cách làm: chọn vùng ô, vào **Data**, chọn **Data Validation**. Ở mục **Allow** chọn **List**, ở mục **Source** chọn vùng chứa danh sách.

**2. Ba hàm có điều kiện**

| Hàm | Cách viết | Kết quả |
|---|---|---|
| **COUNTIF** | `=COUNTIF(range, criteria)` | số ô trong vùng thỏa mãn điều kiện |
| **SUMIF** | `=SUMIF(range, criteria, sum_range)` | tổng các ô của `sum_range` ở những hàng thỏa mãn điều kiện |
| **IF** | `=IF(logical_test, value_if_true, value_if_false)` | giá trị thứ nhất nếu điều kiện đúng, giá trị thứ hai nếu sai |

- Vùng dữ liệu nên viết bằng địa chỉ tuyệt đối, ví dụ `=COUNTIF($A$2:$A$7,D2)`, để chép công thức xuống dưới không bị trôi.
- Điều kiện là chữ hoặc phép so sánh thì đặt trong dấu nháy kép: `"Ăn uống"`, `">100"`.
- Có thể lồng IF trong IF khi có nhiều hơn hai trường hợp.

**3. Quy tắc 50-30-20** gợi ý chia thu nhập: 50% cho nhu cầu thiết yếu, 30% cho mong muốn cá nhân, 20% để dành.

> **Đơn giản hóa:** sách để Thu nhập, Chi tiêu, Tổng hợp ở các trang tính khác nhau. Ở đây gộp vào một trang cho dễ nhìn. Máy tính thật dò cả cột trong nháy mắt; mô phỏng làm chậm từng hàng để bạn theo dõi. Tiền tính bằng nghìn đồng.

## Hướng dẫn

1. **Chọn từ danh sách.** Bấm **Tiến** để thấy dữ liệu gõ sai bị chặn, rồi chọn đúng từ danh sách.
2. **COUNTIF.** Chọn khoản chi. Máy dò từng hàng, hàng khớp thì đếm thêm 1.
3. **SUMIF.** Vẫn dò như vậy, nhưng hàng khớp thì cộng tiền ở cột B.
4. **IF.** Đổi thu nhập và số tiền đã chi, xem nhận xét ở cột E thay đổi.

## Câu hỏi gợi mở

- Muốn biết mỗi lần ăn uống trung bình tốn bao nhiêu thì dùng hai hàm nào?
- Với khoản để dành, vì sao điều kiện dùng dấu < chứ không dùng dấu >?
- Bảng điểm của lớp có thể dùng COUNTIF vào việc gì?

## Tự kiểm tra

**Câu 1.** Viết công thức đếm số học sinh có điểm từ 8 trở lên, biết điểm nằm ở khối ô C2:C41.

<details><summary>Xem đáp án</summary>

Điều kiện là phép so sánh nên đặt trong dấu nháy kép.

<p class="kq">Đáp án: =COUNTIF(C2:C41,">=8")</p>
</details>

**Câu 2.** Ô B2 bằng 45. Công thức `=IF(B2>=50,"Đạt","Chưa đạt")` cho kết quả gì?

<details><summary>Xem đáp án</summary>

45 >= 50 là sai nên hàm lấy giá trị thứ hai.

<p class="kq">Đáp án: Chưa đạt</p>
</details>
