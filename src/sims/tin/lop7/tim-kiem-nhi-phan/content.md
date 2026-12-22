<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 7, Kết nối tri thức, Bài 15 (trang 74–77). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- Tìm kiếm nhị phân chỉ dùng được cho danh sách đã sắp xếp.
- Mỗi lần so sánh với phần tử giữa, thuật toán bỏ đi được một nửa danh sách.
- Danh sách 1 000 phần tử chỉ cần nhiều nhất 10 lần so sánh.

## Lý thuyết

**Tìm kiếm nhị phân** chỉ dùng được cho danh sách **đã sắp xếp**. Mỗi lần so sánh, nó bỏ đi được một nửa danh sách.

**Mô tả thuật toán** (dãy xếp từ bé đến lớn)

1. Nếu vùng tìm kiếm không có phần tử nào thì kết luận không tìm thấy và kết thúc.
2. Xác định **vị trí giữa** của vùng tìm kiếm. Vị trí này chia vùng tìm kiếm thành nửa trước và nửa sau.
3. Nếu giá trị cần tìm **bằng** giá trị ở vị trí giữa thì kết luận tìm thấy và kết thúc.
4. Nếu giá trị cần tìm **nhỏ hơn** giá trị ở vị trí giữa thì vùng tìm kiếm mới là nửa trước. Ngược lại, vùng tìm kiếm mới là nửa sau.
5. Lặp lại từ Bước 1.

**Lưu ý:** nửa trước và nửa sau **không gồm** phần tử giữa, vì phần tử đó đã được so sánh rồi.

**Cách tìm vị trí giữa:** lấy vị trí đầu cộng vị trí cuối, chia cho 2 rồi lấy phần nguyên. Vùng từ 1 đến 10 có vị trí giữa là 5, vì 11 : 2 = 5,5.

**Sắp xếp giúp tìm kiếm nhanh hơn.** Danh sách càng dài thì chênh lệch càng lớn:

| Số phần tử | Tuần tự, nhiều nhất | Nhị phân, nhiều nhất |
|---|---|---|
| 10 | 10 lần | 4 lần |
| 100 | 100 lần | 7 lần |
| 1 000 | 1 000 lần | 10 lần |

> **Đơn giản hóa:** số lần so sánh ở đây đếm mỗi lần lật một lá giữa là một lần, dù ở Bước 3 và Bước 4 ta xét cả bằng, nhỏ hơn và lớn hơn.

## Hướng dẫn

1. **Lật lá giữa.** Tìm số 15 trong mười lá bài. Ngoặc phía trên cho biết vùng còn phải tìm.
2. **Không có.** Tìm số 7. Theo dõi vùng tìm kiếm co lại tới khi rỗng.
3. **Thuật toán.** Bước đang làm được tô vàng ở hình bên phải.
4. **Tự thử.** Gõ số cần tìm và chọn số lá bài.
5. **Nhanh cỡ nào.** Gõ số phần tử của danh sách, tới một triệu, rồi đếm số lần so sánh.

## Câu hỏi gợi mở

- Danh sách một triệu phần tử thì tìm nhị phân cần nhiều nhất bao nhiêu lần?
- Chỉ cần tìm một lần trong danh sách lộn xộn, có nên sắp xếp trước không?
- Trò chơi đoán số từ 1 đến 100, nên đoán số nào đầu tiên?

## Tự kiểm tra

**Câu 1.** Trong dãy 2, 3, 5, 6, 8, 9, 11, 15, 16, 18, tìm số 9 bằng tìm kiếm nhị phân phải so với những số nào?

<details><summary>Xem đáp án</summary>

Vùng 1 đến 10, giữa là vị trí 5: số 8. Vì 9 > 8 nên xét vùng 6 đến 10, giữa là vị trí 8: số 15. Vì 9 < 15 nên xét vùng 6 đến 7, giữa là vị trí 6: số 9.

<p class="kq">Đáp án: 8, 15, 9</p>
</details>

**Câu 2.** Danh sách 5, 1, 8, 3 dùng ngay tìm kiếm nhị phân được không?

<details><summary>Xem đáp án</summary>

Danh sách chưa có thứ tự nên bỏ đi một nửa có thể bỏ nhầm số cần tìm.

<p class="kq">Đáp án: Không, phải sắp xếp trước</p>
</details>
