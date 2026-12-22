<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 7, Kết nối tri thức, Bài 6 (trang 28–33), Bài 7 (34–38), Bài 8 (39–44), Bài 9 (45–50), Bài 10 (51–54). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Ô tính là giao của một cột và một hàng, địa chỉ viết tên cột trước, ví dụ C5.
- Công thức luôn bắt đầu bằng dấu = và nên dùng địa chỉ ô để kết quả tự cập nhật.
- Các hàm hay dùng: SUM, AVERAGE, MAX, MIN, COUNT; chúng bỏ qua ô chữ và ô trống.

## Lý thuyết

**Phần mềm bảng tính** giúp lưu dữ liệu dưới dạng bảng, tính toán tự động và vẽ biểu đồ.

**1. Ô, hàng, cột, vùng**

- Các **cột** có tên A, B, C... Các **hàng** có tên 1, 2, 3...
- **Ô tính** là giao của một cột và một hàng. Địa chỉ ô = tên cột rồi tên hàng, chẳng hạn `C5`.
- **Vùng** là nhiều ô liền kề tạo thành hình chữ nhật. Địa chỉ vùng = ô góc trên bên trái `:` ô góc dưới bên phải, chẳng hạn `C4:D6`.

**2. Kiểu dữ liệu**

Ô tính chứa được **văn bản**, **số**, **ngày tháng** hoặc **công thức**. Bình thường số tự căn sang phải, văn bản tự căn sang trái.

**3. Công thức**

Công thức luôn **bắt đầu bằng dấu `=`**. Các phép toán: `+` cộng, `-` trừ, `*` nhân, `/` chia, `^` lũy thừa.

Dùng **địa chỉ ô** thay cho con số thì khi số trong ô thay đổi, kết quả **tự cập nhật**. Vì vậy nên gõ `=C4*D4` chứ không gõ `=20*7`.

**4. Sao chép công thức**

Khi chép ô có công thức sang ô khác, địa chỉ trong công thức tự điều chỉnh để **giữ nguyên vị trí tương đối**. Chép `=C4*D4` xuống một hàng được `=C5*D5`.

**5. Hàm**

Cú pháp: `=<tên hàm>(<các tham số>)`

| Hàm | Tác dụng |
|---|---|
| `SUM` | Tính tổng |
| `AVERAGE` | Tính trung bình cộng |
| `MAX` | Tìm giá trị lớn nhất |
| `MIN` | Tìm giá trị nhỏ nhất |
| `COUNT` | Đếm số ô chứa số |

Các hàm này chỉ xử lí ô chứa **số**, bỏ qua ô văn bản và ô trống.

**6. Trình bày bảng tính**

Có thể chọn số chữ số thập phân, tách hàng nghìn, viết kiểu phần trăm hoặc ngày tháng; chèn, xóa, ẩn hàng cột; gộp ô; kẻ đường viền và khung trước khi in. Định dạng chỉ đổi **cách hiển thị**, giá trị trong ô vẫn giữ nguyên.

> **Lưu ý về dấu chấm:** trong trang tính của bài, số thập phân viết bằng dấu chấm như phần mềm dùng tiếng Anh trong SGK, chẳng hạn `7.67`. Khi viết ra giấy bạn vẫn dùng dấu phẩy: 7,67.

## Hướng dẫn

1. **Ô tính.** Bấm vào một ô trên hình. Đọc địa chỉ ở góc trên bên trái và nội dung ở thanh công thức.
2. **Công thức.** Kéo thanh trượt để đổi số ở ô C4, D4. Nhìn ô E4.
3. **Sao chép.** Bấm **Tiến** để xem công thức được chép xuống và địa chỉ đổi theo.
4. **Hàm.** Chọn một hàm rồi đổi số liệu. Vùng `C3:C6` được viền màu.
5. **Tự thử.** Đổi cả sáu số, xem tổng ở ô E7.

## Câu hỏi gợi mở

- Nếu ô C5 bị gõ nhầm thành chữ "hai" thì ô E5 báo gì?
- Chép công thức từ E4 sang F4 (sang phải một cột) thì được công thức nào?
- Vì sao dùng `=SUM(E4:E6)` tiện hơn `=E4+E5+E6` khi có 100 hàng?

## Tự kiểm tra

**Câu 1.** Ô E4 có công thức `=C4*D4`. Chép xuống ô E9 thì được công thức gì?

<details><summary>Xem đáp án</summary>

E9 ở dưới E4 năm hàng, nên mỗi địa chỉ cũng xuống năm hàng.

<p class="kq">Đáp án: =C9*D9</p>
</details>

**Câu 2.** Vùng A1:A4 lần lượt chứa 6, 8, "vắng", 10. Hàm `=AVERAGE(A1:A4)` cho kết quả bao nhiêu?

<details><summary>Xem đáp án</summary>

Ô chứa chữ bị bỏ qua, chỉ còn ba số: (6 + 8 + 10) : 3 = 8.

<p class="kq">Đáp án: 8</p>
</details>
