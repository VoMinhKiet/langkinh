<!-- NHAP-AI: can doi chieu SGK -->
<!-- Nguồn: Tin học 12, Kết nối tri thức, Bài 4 (trang 21–25), Bài 5 (26–33). TODO-KIEMTRA: số trang -->

## Ghi nhớ

- IP lo địa chỉ và dẫn đường; TCP lo chia nhỏ dữ liệu thành gói rồi ghép lại đủ gói.
- Router đọc địa chỉ trên gói rồi chọn đường chuyển đi tiếp.
- DNS đổi tên miền dễ nhớ thành địa chỉ IP.

## Lý thuyết

**Giao thức mạng** là tập hợp các quy định về cách trao đổi dữ liệu giữa các máy trên mạng. Hai máy phải theo cùng một giao thức thì mới hiểu được nhau.

Internet hoạt động nhờ bộ giao thức **TCP/IP**, trong đó hai giao thức quan trọng nhất là:

- **IP** lo **địa chỉ** và **dẫn đường**. Mỗi thiết bị trên mạng có một **địa chỉ IP**. Địa chỉ IPv4 gồm bốn số từ 0 đến 255, cách nhau bằng dấu chấm, chẳng hạn `203.0.113.5`.
- **TCP** lo việc **chia nhỏ và ghép lại**. Dữ liệu được cắt thành nhiều **gói tin**, mỗi gói có **số thứ tự**. Nơi nhận xếp lại theo số, thiếu gói nào thì báo để nơi gửi gửi lại gói đó.

**Bộ định tuyến (router)** là các trạm trung chuyển. Nó đọc địa chỉ nơi nhận trên gói rồi chọn đường chuyển gói đi tiếp. Các gói của cùng một lá thư có thể đi nhiều đường khác nhau và tới nơi không theo thứ tự gửi.

**DNS** là hệ thống tên miền. Con người nhớ tên như `thuvien.edu.vn`, máy lại cần số. Máy chủ DNS đổi tên miền thành địa chỉ IP.

**UDP** là giao thức gọn nhẹ hơn TCP: gửi đi luôn, không kiểm tra, không gửi lại.

| | TCP | UDP |
|---|---|---|
| Bảo đảm đủ gói, đúng thứ tự | Có | Không |
| Tốc độ | Chậm hơn vì phải kiểm tra | Nhanh |
| Dùng khi | Tải tệp, thư điện tử, trang web | Gọi video, xem trực tiếp, trò chơi |

**Địa chỉ và cổng.** Một máy chạy nhiều ứng dụng cùng lúc, nên TCP và UDP dùng thêm **số hiệu cổng** (port) để biết gói tin thuộc ứng dụng nào. Trang web thường dùng cổng 80 (HTTP) hoặc 443 (HTTPS).

> **Đơn giản hóa:** trong hình, chặng nào cũng đi mất thời gian như nhau, và chỉ vẽ lần báo thiếu gói. TCP thật phải kết nối trước khi gửi, liên tục báo đã nhận và tự gửi lại khi chờ quá lâu. Gói tin thật chứa được khoảng 1 460 byte dữ liệu chứ không phải vài kí tự. Địa chỉ IP trong bài là địa chỉ dành riêng làm ví dụ.

## Hướng dẫn

1. **Địa chỉ.** Bấm **Tiến** để xem máy An hỏi địa chỉ của thư viện.
2. **Chia gói.** Lá thư được cắt, đánh số rồi ghi địa chỉ.
3. **Đường đi.** Hình trái là đường đi của các gói qua bốn trạm. Hình phải cho biết từng gói đang ở đâu và lá thư đã ghép được tới đâu.
4. **Rơi gói.** Gói số 3 bị rơi. Theo dõi tin báo thiếu đi ngược về máy gửi.
5. **Tự thử.** Đổi số kí tự mỗi gói, chọn gói bị rơi và đổi giữa TCP với UDP.

## Câu hỏi gợi mở

- Chia thư thành gói thật nhỏ thì có lợi và có hại gì?
- Đang gọi video mà mất một gói, có nên dừng hình để đợi gửi lại không?
- Nếu trạm 3 hỏng, các gói đi đường vòng phải làm sao?

## Tự kiểm tra

**Câu 1.** Lá thư có 18 kí tự, mỗi gói chứa 5 kí tự. Cần bao nhiêu gói?

<details><summary>Xem đáp án</summary>

18 chia 5 được 3, dư 3. Ba gói đầy và một gói chứa 3 kí tự còn lại.

<p class="kq">Đáp án: 4 gói</p>
</details>

**Câu 2.** Giao thức nào ghi địa chỉ nơi nhận và dẫn đường cho gói tin?

<details><summary>Xem đáp án</summary>

TCP chia gói và bảo đảm đủ gói. Phần địa chỉ và dẫn đường là việc của IP.

<p class="kq">Đáp án: IP</p>
</details>

**Câu 3.** Địa chỉ `192.168.1.300` có hợp lệ không?

<details><summary>Xem đáp án</summary>

Mỗi số trong địa chỉ IPv4 dài 8 bit nên chỉ từ 0 đến 255. Số 300 vượt quá.

<p class="kq">Đáp án: Không hợp lệ</p>
</details>
