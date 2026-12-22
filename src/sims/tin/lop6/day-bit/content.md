<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 6, Kết nối tri thức, Bài 3 (trang 12–15). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Mọi thông tin trong máy tính đều được biểu diễn bằng dãy bit.
- Bit là đơn vị nhỏ nhất, mỗi bit là 0 hoặc 1. Tám bit là một byte.
- KB, MB, GB, TB: đơn vị sau gấp 1 024 lần đơn vị trước.

## Lý thuyết

**1. Biểu diễn thông tin trong máy tính**

- Thông tin trong máy tính được biểu diễn bằng các **dãy bit**.
- **Bit** là đơn vị nhỏ nhất trong lưu trữ thông tin. Mỗi bit là một kí hiệu 0 hoặc 1.
- Số, văn bản, hình ảnh, âm thanh đều được chuyển thành dãy bit.

Ba bit viết được 8 dãy khác nhau, đủ cho các số từ 0 đến 7:

| Số | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Dãy bit | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |

**2. Đơn vị đo dung lượng thông tin**

| Đơn vị | Cách đọc | Kí hiệu | Giá trị |
|---|---|---|---|
| Byte | bai | B | 8 bit |
| Kilobyte | ki-lô-bai | KB | 1 024 B |
| Megabyte | mê-ga-bai | MB | 1 024 KB |
| Gigabyte | gi-ga-bai | GB | 1 024 MB |
| Terabyte | tê-ra-bai | TB | 1 024 GB |

Số 1 024 là $2^10$, một số tròn đối với máy tính vì máy dùng hai kí hiệu 0 và 1.

> **Đơn giản hóa:** bức tranh trong bài chỉ có hai màu nên mỗi ô cần một bit. Ảnh màu thật cần nhiều bit hơn cho mỗi điểm. Cỡ của trang chữ, bức ảnh, bộ phim là số ước chừng. Thẻ nhớ thật dành một phần nhỏ cho hệ thống nên chứa được ít hơn kết quả tính.

## Hướng dẫn

1. **Trái hay phải.** Bấm một con số trên hàng rồi bấm **Tiến**. Mỗi lần chia đôi cho thêm một bit.
2. **Bức tranh.** Bấm vào các ô để tô hoặc xóa, xem dãy bit của từng hàng.
3. **Đơn vị đo.** Leo từng bậc từ byte đến terabyte.
4. **Thẻ nhớ.** Chọn thẻ và cỡ ảnh, xem phép tính số ảnh chứa được.

## Câu hỏi gợi mở

- Muốn ghi các số từ 0 đến 15 thì cần mấy bit?
- Tranh 16 × 16 ô cần bao nhiêu byte?
- Điện thoại báo sắp đầy bộ nhớ. Bạn nên xóa tệp loại nào trước để có nhiều chỗ trống nhất?

## Tự kiểm tra

**Câu 1.** Dãy bit của số 6 khi dùng ba bit là gì?

<details><summary>Xem đáp án</summary>

Số 6 ở nửa phải của 0–7: ghi 1. Còn 4, 5, 6, 7 thì 6 ở nửa phải: ghi 1. Còn 6, 7 thì 6 ở nửa trái: ghi 0.

<p class="kq">Đáp án: 110</p>
</details>

**Câu 2.** Một thẻ nhớ 16 GB chứa được khoảng bao nhiêu tấm ảnh, mỗi tấm 8 MB?

<details><summary>Xem đáp án</summary>

16 GB = 16 × 1 024 = 16 384 MB. Lấy 16 384 : 8 = 2 048.

<p class="kq">Đáp án: khoảng 2 048 tấm</p>
</details>
