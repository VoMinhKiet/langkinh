<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 12, Kết nối tri thức, Bài 10 "Tạo liên kết" (trang 58–62), Bài 11 "Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web" (63–67), Bài 12 "Tạo biểu mẫu" (68–72). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Liên kết viết bằng `<a href="đích">`: đường dẫn tương đối cho trang của mình, tuyệt đối cho trang khác.
- Ảnh cần `src` đúng đường dẫn; `alt` là chữ hiện ra khi không tải được ảnh.
- Biểu mẫu gửi đi các cặp tên và giá trị của những phần tử có `name`.

## Lý thuyết

**1. Liên kết**

- **Siêu văn bản** là văn bản có chứa liên kết tới tài liệu khác. Tạo liên kết: `<a href="đích">chữ</a>`.
- **Đường dẫn tuyệt đối** ghi đủ giao thức và tên miền, ví dụ `https://...`. Dùng cho **liên kết ngoài**.
- **Đường dẫn tương đối** tính từ vị trí tệp hiện tại, ví dụ `monhoc/covua.html`. Dùng cho **liên kết trong** cùng website.
- Tới một chỗ trong cùng trang: đặt `id` cho phần tử rồi viết `href="#tên_id"`.

**2. Ảnh, âm thanh, video, khung nội tuyến**

- Ảnh: `<img src="..." alt="..." width="...">`. `src` là bắt buộc, `alt` là chữ thay thế.
- `<audio>` và `<video>` cần `controls` để hiện nút điều khiển. `<video>` có thêm `width`, `height`, `poster`.
- `<iframe src="...">` nhúng một trang khác vào trang này.

**3. Biểu mẫu**

- `<form>` bao các phần tử: `<input>`, `<label>`, `<select>`, `<textarea>`, `<fieldset>`.
- `type` của input: `text`, `password`, `number`, `date`, `radio`, `checkbox`, `submit`...
- `label` gắn với `input` qua `for` và `id`. Bấm vào nhãn là con trỏ nhảy vào ô.
- Khi gửi, mỗi phần tử có `name` tạo một cặp tên và giá trị. Phần xử lí dữ liệu thường nằm ở máy chủ, không thuộc HTML.

> Biểu mẫu trong bài chỉ cho xem dữ liệu sẽ gửi, không gửi đi đâu cả.

## Hướng dẫn

1. **Liên kết.** Chọn đích rồi bấm **Tiến** để xem trình duyệt đi tìm.
2. **Ảnh.** Thử đường dẫn sai để thấy tác dụng của `alt`.
3. **Âm thanh, phim.** Xem ba thẻ nhúng khác nhau.
4. **Biểu mẫu.** Chạy từng dòng, cuối cùng xem dữ liệu được gửi.

## Câu hỏi gợi mở

- Vì sao nên dùng đường dẫn tương đối cho ảnh của chính mình?
- Hai nút radio khác `name` thì sao?

## Tự kiểm tra

**Câu 1.** Đang ở `index.html`, ảnh `logo.png` nằm trong thư mục `anh`. Viết src thế nào?

<details><summary>Xem đáp án</summary>

Đi vào thư mục anh rồi tới tệp.

<p class="kq">Đáp án: <code>src="anh/logo.png"</code></p>
</details>

**Câu 2.** Muốn bấm chữ "Lên đầu trang" để về tiêu đề có `id="dau"` thì viết gì?

<details><summary>Xem đáp án</summary>

Liên kết trong trang bắt đầu bằng dấu #.

<p class="kq">Đáp án: <code>&lt;a href="#dau"&gt;Lên đầu trang&lt;/a&gt;</code></p>
</details>
