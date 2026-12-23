<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Chuyên đề học tập Tin học 10 (Tin học ứng dụng), Kết nối tri thức, Chuyên đề 2 "Thực hành sử dụng phần mềm bảng tính": Bài 3, 4, 5, 6. TODO-KIEMTRA: số trang; mục lục lấy từ vietjack.com -->

## Ghi nhớ

- VLOOKUP dò giá trị ở cột đầu của bảng, thấy rồi thì lấy ô cùng dòng ở cột được chỉ định.
- Tham số cuối là FALSE thì phải trùng khít, là TRUE thì tra theo bậc và cột đầu phải tăng dần.
- TODAY() luôn cho ngày hôm nay, nên tờ báo giá tự biết mình còn hạn hay không.

## Lý thuyết

**1. Hàm tìm kiếm VLOOKUP**

`=VLOOKUP(giá trị cần tìm, vùng bảng, số thứ tự cột, kiểu tìm)`

- Hàm chỉ dò ở **cột đầu tiên** của vùng bảng.
- Số thứ tự cột đếm từ 1, tính trong vùng bảng, không phải trong cả trang tính.

**2. Hai kiểu tìm**

| Tham số cuối | Cách tìm | Dùng khi |
|---|---|---|
| `FALSE` | phải trùng khít, không có thì báo `#N/A` | tra theo mã, theo tên |
| `TRUE` | lấy mốc lớn nhất không vượt quá giá trị cần tìm | tra theo bậc: giảm giá, xếp loại điểm |

**3. Hàm thời gian**

- `TODAY()` trả về ngày hôm nay. `NOW()` trả về cả ngày lẫn giờ.
- Ngày trong bảng tính là một con số, nên cộng 7 là ra bảy ngày sau.

**4. Khi chép công thức**

Vùng bảng nên viết bằng địa chỉ tuyệt đối, ví dụ `$E$2:$G$6`, để chép xuống dưới không bị trượt.

> Đơn giá, bậc giảm giá và hạn 7 ngày trong bài đều là số tự đặt để tính cho gọn. Công thức trong hình viết địa chỉ thường cho dễ đọc.

## Hướng dẫn

1. **Tra đúng mã.** Đổi mã và số cột, xem hàm mở ngăn nào. Thử mã gõ nhầm.
2. **Tra theo bậc.** Kéo số khách qua các mốc 10, 20, 40.
3. **Lập báo giá.** Đổi số khách, rồi cho khách mở tệp sau hơn 7 ngày.

## Câu hỏi gợi mở

- Cô giáo có bảng điểm và bảng xếp loại. Nên dùng FALSE hay TRUE?
- Nếu gõ thẳng ngày hôm nay thay vì dùng TODAY() thì ngày mai tờ báo giá sai ở đâu?

## Tự kiểm tra

**Câu 1.** Bảng giảm giá có các mốc 1, 10, 20, 40 ứng với 0%, 5%, 10%, 15%. Đoàn 39 khách được giảm bao nhiêu?

<details><summary>Xem đáp án</summary>

Mốc lớn nhất không vượt quá 39 là 20.

<p class="kq">Đáp án: 10%</p>
</details>

**Câu 2.** Giá một khách là 750 nghìn đồng, đoàn 20 khách, giảm 10%. Phải trả bao nhiêu?

<details><summary>Xem đáp án</summary>

$750 \cdot 20 = 15000$, bớt $1500$ còn $13500$ nghìn đồng

<p class="kq">Đáp án: 13.500.000 đồng</p>
</details>
