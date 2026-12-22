<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 12, Kết nối tri thức, Bài 3 "Một số thiết bị mạng thông dụng"; phần Khoa học máy tính: Bài 22 "Tìm hiểu thiết bị mạng", 23 "Đường truyền mạng và ứng dụng", 24 "Sơ bộ về thiết kế mạng"; phần Tin học ứng dụng: Bài 22 "Thực hành kết nối các thiết bị số". TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng -->

## Ghi nhớ

- Hub gửi tín hiệu tới mọi cổng, Switch chỉ gửi tới đúng máy nhận.
- Router nối các mạng với nhau và chọn đường; modem đổi dạng tín hiệu để truyền đi xa.
- Thiết kế mạng gồm bốn bước: khảo sát, thiết kế logic, thiết kế vật lí, chọn hệ điều hành mạng.

## Lý thuyết

**1. Các thiết bị mạng**

| Thiết bị | Việc làm |
| --- | --- |
| **Hub** (bộ chia) | nhận tín hiệu ở một cổng, chép ra mọi cổng còn lại; dễ xung đột khi nhiều máy cùng gửi |
| **Switch** (bộ chuyển mạch) | chỉ chuyển tín hiệu tới cổng của máy nhận |
| **WAP** (điểm truy cập không dây) | nối các thiết bị vào mạng bằng sóng Wi-Fi |
| **Router** (bộ định tuyến) | nối các mạng khác nhau, chọn đường cho dữ liệu; cổng WAN nối ra ngoài |
| **Modem** | đổi tín hiệu số thành tín hiệu truyền được trên đường dài và đổi ngược lại |

**2. Đường truyền**

- **Có dây**: *cáp xoắn* gồm 4 đôi dây đồng, đầu nối RJ45, dùng trong tòa nhà; *cáp quang* truyền bằng ánh sáng, đi xa và rất nhanh.
- **Không dây**: *NFC* (vài xentimét), *Bluetooth* (khoảng 10 m), *Wi-Fi* (trong nhà, trường học), *mạng di động 3G, 4G, 5G* (quanh trạm phát sóng), *vệ tinh* (vùng phủ rất rộng, dùng cả cho định vị).

**3. Cấu trúc mạng**

- **Tuyến**: các máy bám vào một đường trục.
- **Vòng**: các máy nối thành vòng.
- **Sao**: các máy nối về một thiết bị ở giữa. Dễ lắp, dễ mở rộng nên phổ biến nhất.
- Mạng lớn thường là nhiều hình sao nối tầng với nhau.

**4. Bốn bước thiết kế mạng**

1. **Khảo sát** nhu cầu: bao nhiêu máy, đặt ở đâu, dùng để làm gì.
2. **Thiết kế logic**: chọn kiểu nối, chia mạng thành các phần (phân đoạn) để giảm xung đột và cô lập sự cố.
3. **Thiết kế vật lí**: chọn thiết bị, đường dây, vị trí đặt.
4. **Chọn hệ điều hành mạng**: *workgroup* (các máy ngang hàng, hợp với mạng nhỏ) hoặc *domain* (máy chủ giữ tài khoản chung).

> Tầm và tốc độ trong bài là con số tiêu biểu để so sánh, thực tế thay đổi theo thiết bị. Ở bước Kiểu nối, bài chỉ xét còn đường nối hay không. Với mạng tuyến dùng cáp đồng trục và mạng vòng một chiều đời cũ, đứt một chỗ có thể làm cả mạng ngừng chạy.

## Hướng dẫn

1. **Hub, Switch.** Chọn thiết bị ở giữa, bấm vào máy B, C hoặc D để đổi máy nhận. Bấm **Tiến** xem lá thư đi đâu.
2. **Ra mạng.** Theo lá thư từ laptop ra Internet.
3. **Đường truyền.** Chọn việc, xem máy gạch dần những đường không hợp.
4. **Kiểu nối.** Bấm vào số trên dây để làm đứt, bấm lại để nối. Với kiểu sao, bấm được cả vào Switch ở giữa.
5. **Thiết kế.** Đổi số phòng và số máy, xem cần bao nhiêu bộ chia.

## Câu hỏi gợi mở

- Vì sao ngày nay ít ai mua Hub nữa?
- Nếu hai ngôi nhà đối diện nhau muốn chung mạng thì bạn chọn đường truyền nào?

## Tự kiểm tra

**Câu 1.** Có 4 máy cắm vào Hub. Máy A gửi cho máy B thì có mấy máy nhận được tín hiệu?

<details><summary>Xem đáp án</summary>

Hub chép tín hiệu ra mọi cổng còn lại: B, C và D. Chỉ B dùng, C và D bỏ đi.

<p class="kq">Đáp án: 3 máy</p>
</details>

**Câu 2.** Mạng hình sao có 5 máy, đứt dây của máy 2. Mấy máy còn liên lạc được với nhau?

<details><summary>Xem đáp án</summary>

Mỗi máy có dây riêng về thiết bị ở giữa nên chỉ máy 2 mất mạng.

<p class="kq">Đáp án: 4 máy</p>
</details>

**Câu 3.** Phòng có 40 máy, dùng bộ chia 24 cổng, mỗi bộ dành 1 cổng nối lên. Cần mấy bộ?

<details><summary>Xem đáp án</summary>

Mỗi bộ còn 23 cổng cho máy. Một bộ không đủ, hai bộ được 46 máy.

<p class="kq">Đáp án: 2 bộ</p>
</details>
