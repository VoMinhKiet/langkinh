<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 12, Kết nối tri thức, Bài 15 mục 2 "Bộ chọn là tổ hợp các phần tử có quan hệ" (trang 84–89), Bài 16 mục 3 "Một số bộ chọn đặc biệt" (90–95), Bài 17 "Các mức ưu tiên của bộ chọn" (96–101), Bài 18 thực hành (102–105). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- `.ten` chọn theo lớp, dùng cho nhiều phần tử; `#ten` chọn theo id, chỉ một phần tử.
- Trọng số: id 100, lớp và lớp giả 10, tên thẻ 1; ai nhiều điểm hơn thì thắng.
- Bằng điểm thì mẫu viết sau thắng; `!important` đứng trên tất cả.

## Lý thuyết

**1. Bộ chọn lớp và id**

- `.hay {...}` áp dụng cho mọi phần tử có `class="hay"`. Một phần tử có thể thuộc nhiều lớp.
- `#tin {...}` áp dụng cho phần tử có `id="tin"`. Mỗi id chỉ đặt cho một phần tử.
- Tên phân biệt chữ hoa, chữ thường; không bắt đầu bằng số, không chứa dấu cách.

**2. Bộ chọn là tổ hợp có quan hệ**

| Bộ chọn | Chọn phần tử F |
|---|---|
| `E F` | nằm trong E, ở mọi cấp |
| `E > F` | là con trực tiếp của E |
| `E + F` | đứng liền ngay sau E, cùng cha |
| `E ~ F` | đứng sau E, cùng cha |

**3. Lớp giả và phần tử giả**

- **Lớp giả** viết sau dấu `:` và mô tả trạng thái, ví dụ `a:hover` (chuột đang chỉ vào), `a:visited` (đã xem).
- **Phần tử giả** viết sau dấu `::` và chỉ một phần của phần tử, ví dụ `p::first-letter` (chữ cái đầu).

**4. Thứ tự ưu tiên**

1. Mẫu có `!important`.
2. Mẫu có **trọng số** lớn hơn.
3. Trọng số bằng nhau thì mẫu **viết sau** thắng.
4. Không có mẫu nào trúng thì mới dùng tính **kế thừa** từ phần tử cha.

| Thành phần | Trọng số |
|---|---|
| `style` viết trong thẻ | 1000 |
| id | 100 |
| lớp, lớp giả, thuộc tính | 10 |
| tên phần tử, phần tử giả | 1 |
| `*` | 0 |

Ví dụ `p#tin.hay` có trọng số 1 + 100 + 10 = 111.

## Hướng dẫn

1. **Lớp và id.** Bấm **Tiến**, xem mỗi bộ chọn trúng những dòng nào.
2. **Quan hệ.** Đổi bộ chọn, đoán từng đoạn B, C, D trước khi bấm.
3. **Lớp giả.** Bấm vào một mục trên trang để đưa chuột tới đó.
4. **Ưu tiên.** Thêm từng mẫu, xem ai thắng.

## Câu hỏi gợi mở

- Muốn mọi liên kết trong bảng chọn khác các liên kết còn lại thì viết bộ chọn thế nào?
- Kế thừa giúp gì khi đặt phông chữ cho cả trang?

## Tự kiểm tra

**Câu 1.** Tính trọng số của `div p.hay`.

<details><summary>Xem đáp án</summary>

Hai tên thẻ 1 + 1, một lớp 10.

<p class="kq">Đáp án: 12</p>
</details>

**Câu 2.** `h2 {color: red;}` viết trước, `h2 {color: blue;}` viết sau. Tiêu đề màu gì?

<details><summary>Xem đáp án</summary>

Bằng trọng số, mẫu viết sau thắng.

<p class="kq">Đáp án: Màu xanh dương</p>
</details>
