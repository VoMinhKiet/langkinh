<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 12, Kết nối tri thức, Bài 7 "HTML và cấu trúc trang web" (trang 40–45), Bài 8 "Định dạng văn bản" (46–51), Bài 9 "Tạo danh sách, bảng" (52–57). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Phần tử HTML gồm thẻ bắt đầu, nội dung và thẻ kết thúc; các phần tử lồng nhau như cái cây.
- `<head>` chứa thông tin về trang, `<body>` chứa những gì hiện ra.
- `<ol>` có thứ tự, `<ul>` không có thứ tự; bảng gồm hàng `<tr>` và ô `<td>`, `<th>`.

## Lý thuyết

**1. Thẻ HTML**

- Trang web viết bằng **ngôn ngữ đánh dấu siêu văn bản HTML**. Mỗi **thẻ** viết trong cặp dấu `<` và `>`.
- Phần lớn là **thẻ đôi**: thẻ bắt đầu `<p>` và thẻ kết thúc `</p>`. Một số là **thẻ đơn**: `<br>`, `<hr>`, `<img>`.
- **Phần tử HTML** gồm thẻ bắt đầu, nội dung và thẻ kết thúc. Các phần tử lồng nhau tạo thành cấu trúc hình cây, gốc là `html`.
- Trình duyệt bỏ qua các dấu cách thừa và dấu xuống dòng trong mã.

**2. Khung của một tệp HTML**

- `<!DOCTYPE html>` khai báo loại tệp.
- `<head>` chứa thông tin chung, `<title>` là tên trang.
- `<body>` chứa nội dung hiện ra.

**3. Các thẻ định dạng**

- Tiêu đề: `<h1>` đến `<h6>`. Đoạn: `<p>`. Khối: `<div>`. Một phần nhỏ trong dòng: `<span>`.
- Đậm: `<strong>`, `<b>`. Nghiêng: `<em>`, `<i>`. Chỉ số trên, dưới: `<sup>`, `<sub>`.
- **Thuộc tính** viết trong thẻ bắt đầu, ví dụ `<p style="color:red">`.

**4. Danh sách và bảng**

- `<ol>` có thứ tự, có `type` và `start`. `<ul>` không có thứ tự. Mỗi mục là một `<li>`.
- Bảng: `<table>`, `<caption>`, hàng `<tr>`, ô tiêu đề `<th>`, ô dữ liệu `<td>`. Gộp hàng `rowspan`, gộp cột `colspan`.

> Trang trong bài được vẽ lại bằng một bộ đọc HTML nhỏ của Lăng Kính, khoảng cách và viền bảng có thể khác trình duyệt thật một chút.

## Hướng dẫn

1. Bấm **Tiến** để chạy từng dòng. Khung đỏ là phần tử vừa sinh ra.
2. **Danh sách.** Đổi kiểu, gõ số bắt đầu.
3. **Bảng.** Đổi cách gộp ô, xem mã đổi ở dòng nào.
4. Gõ lại mã vào Notepad, lưu với đuôi `.html` rồi mở bằng trình duyệt.

## Câu hỏi gợi mở

- Vì sao tên trang nằm ở thẻ trình duyệt mà không nằm trong trang?
- Có nên dùng `<h1>` chỉ để chữ to lên không?

## Tự kiểm tra

**Câu 1.** Viết mã để hiện x² + 1.

<details><summary>Xem đáp án</summary>

Số mũ dùng thẻ sup.

<p class="kq">Đáp án: <code>x&lt;sup&gt;2&lt;/sup&gt; + 1</code></p>
</details>

**Câu 2.** `<ol type="A" start="3">` thì mục đầu tiên mang chữ gì?

<details><summary>Xem đáp án</summary>

Bắt đầu từ chữ thứ ba.

<p class="kq">Đáp án: C</p>
</details>

**Câu 3.** Bảng có 3 cột. Một hàng chỉ có một ô thì ô đó cần thuộc tính gì?

<details><summary>Xem đáp án</summary>

Một ô phải rộng bằng ba cột.

<p class="kq">Đáp án: <code>colspan="3"</code></p>
</details>
