<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 10, Kết nối tri thức, Bài 12 "Phần mềm thiết kế đồ họa" (trang 63–68), Bài 13 "Bổ sung các đối tượng đồ họa" (69–74), Bài 14 "Làm việc với đối tượng đường và văn bản" (75–79), Bài 15 "Hoàn thiện hình ảnh đồ họa" (80–84). TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Ảnh điểm ảnh phóng to thì vỡ hình; đồ họa vectơ phóng to vẫn sắc nét.
- Màu tô là phần bên trong hình; màu vẽ là đường viền.
- Các phép ghép chính: hợp, hiệu, giao và hiệu đối xứng.

## Lý thuyết

**1. Hai loại đồ họa**

| | Đồ họa điểm ảnh (bitmap) | Đồ họa vectơ |
|---|---|---|
| Tạo thành từ | Các điểm ảnh | Các đường nét xác định bằng phương trình toán học |
| Khi phóng to | Vỡ hình, răng cưa | Vẫn sắc nét |
| Hợp với | Ảnh chụp | Logo, biểu tượng, áp phích |
| Phần mềm | GIMP, Photoshop | Inkscape, Illustrator, CorelDRAW |

Các đối tượng đồ họa xếp theo lớp: đối tượng vẽ sau nằm trên đối tượng vẽ trước.

**2. Màu tô và màu vẽ**

- **Màu tô** (Fill): không màu, đồng nhất, chuyển sắc thẳng (linear), chuyển sắc từ tâm (radial).
- **Màu vẽ** (Stroke): màu, kiểu và độ dày của đường viền.
- **Độ đục** (Opacity): càng nhỏ thì hình càng trong suốt.

**3. Các phép ghép**

- **Hợp** (Union): mọi phần thuộc ít nhất một hình.
- **Hiệu** (Difference): phần thuộc hình dưới nhưng không thuộc hình trên.
- **Giao** (Intersection): phần thuộc cả hai hình.
- **Hiệu đối xứng** (Exclusion): bỏ phần chung.
- Ngoài ra có phép chia (Division) và phép cắt (Cut Path).

**4. Đối tượng đường**

Mỗi đoạn cong xác định bởi bốn điểm: hai **điểm neo** ở đầu mút và hai **điểm chỉ hướng**. Đường nối điểm neo với điểm chỉ hướng là tiếp tuyến của đường cong. Tại **điểm neo trơn**, hai đường chỉ hướng luôn cùng phương; tại **điểm neo góc** thì không.

> Bản điểm ảnh trong bài có 48 × 48 điểm, được lấy từ chính ngôi sao vectơ.

## Hướng dẫn

1. **Phóng to.** Kéo tới 16 lần, so mép của hai hình.
2. **Màu và nét.** Đổi kiểu tô, độ dày nét, độ đục.
3. **Ghép hình.** Thử bốn phép, đổi khoảng cách hai hình.
4. **Đường cong.** Kéo hai chấm tròn P1, P2 ngay trên hình.

## Câu hỏi gợi mở

- Muốn vẽ chữ S bằng một đoạn cong, bạn đặt P1 và P2 ở đâu?
- Đổi thứ tự hai hình thì phép nào cho kết quả khác?

## Tự kiểm tra

**Câu 1.** In logo lên tấm biển rộng 5 m, nên dùng bản bitmap 200 × 200 hay bản vectơ?

<details><summary>Xem đáp án</summary>

Vectơ phóng to không vỡ hình.

<p class="kq">Đáp án: Bản vectơ</p>
</details>

**Câu 2.** Có một hình tròn to và một hình tròn nhỏ hơn nằm lệch lên trên. Dùng phép nào để được trăng khuyết?

<details><summary>Xem đáp án</summary>

Lấy hình dưới, bỏ phần bị hình trên che.

<p class="kq">Đáp án: Phép hiệu (Difference)</p>
</details>
