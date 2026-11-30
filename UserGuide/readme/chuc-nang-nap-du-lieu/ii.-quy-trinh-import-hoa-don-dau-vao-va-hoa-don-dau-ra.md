---
description: (Hóa đơn đầu vào & Hóa đơn đầu ra)
---

# II. Quy trình nạp dữ liệu “Hóa đơn đầu vào” và “Hóa đơn đầu ra”

<figure><img src="../../.gitbook/assets/5 bước.png" alt=""><figcaption></figcaption></figure>

{% stepper %}
{% step %}
### <mark style="color:$primary;">Bước 1: Chọn dữ liệu & cấu hình</mark>

**Điều kiện để nạp dữ liệu:** Chuẩn hóa dữ liệu file nạp dữ liệu.

* Chọn loại dữ liệu để hiển thị ra file mẫu nạp dữ liệu phù hợp với loại dữ liệu cần nạp vào.
* Tải file mẫu về (<mark style="color:red;">**Phím tắt Alt + M**</mark>), chuẩn hóa lại dữ liệu từng cột trong file dữ liệu đã chuẩn bị sẵn sang các cột tương ứng trong file mẫu đã tải.
* Có thể không cần chuẩn hóa trước, vẫn có thể thực hiện nạp dữ liệu, nhưng sẽ phải gán lại cột dữ liệu tương ứng ở bước **“Gán cột dữ liệu”**. Phần này sẽ mất thời gian để chọn từng loại dữ liệu phù hợp với cột dữ liệu truyền vào.

{% hint style="danger" %}
_<mark style="color:$danger;">Khuyến khích việc chuẩn hóa trước file dữ liệu để tiết kiệm thời gian và tránh sai sót thông tin khi bước vào bước</mark> <mark style="color:$danger;"></mark><mark style="color:$danger;">**“Gán cột dữ liệu”**</mark><mark style="color:$danger;">.</mark>_
{% endhint %}

<figure><img src="../../.gitbook/assets/Bước 1 (2).png" alt=""><figcaption></figcaption></figure>

#### **Cấu hình nhanh**

<figure><img src="../../.gitbook/assets/cauhinhnhanh1.png" alt=""><figcaption></figcaption></figure>

* Cấu hình nhanh loại dữ liệu nạp vào (<mark style="color:red;">**Phím tắt Alt + C**</mark>).
* Tùy theo loại dữ liệu nạp vào sẽ có mỗi quy trình khác nhau.
* Đối với loại nạp dữ liệu chọn là **“Bảng kê ngân hàng”**, quy trình sẽ rút ngắn lại chỉ còn 3 bước và không có bước số 3 **“Đối chiếu hàng hóa”**.

<figure><img src="../../.gitbook/assets/cauhinhbangke1.png" alt=""><figcaption></figcaption></figure>

#### Đính kèm file nạp dữ liệu

Sau khi chuẩn hóa dữ liệu theo file dữ liệu mẫu, có thể sử dụng các cách sau để đính kèm file:

* Kéo thả file vào khung nạp dữ liệu.
* Bấm vào nút **“Chọn file”** (<mark style="color:red;">**Phím tắt Alt + E**</mark>) để mở hộp thoại folder, sau đó tìm đến folder chứa file và chọn file đã chuẩn hóa.

Nếu muốn thay đổi file đã đính, bấm vào nút **“Chọn file khác”** (<mark style="color:red;">**Phím tắt Alt + E**</mark>).

* Nút tiếp theo: (<mark style="color:red;">**Phím tắt Alt + T**</mark>)
* Nút hủy: (<mark style="color:red;">**Phím tắt ESC**</mark>)

#### Cấu hình chi tiết

**1) Cấu hình chứng từ chung**

* **Loại chứng từ:** Chọn loại chứng từ trong danh sách hiển thị sẵn.

<figure><img src="../../.gitbook/assets/loaichungtu.png" alt=""><figcaption></figcaption></figure>

* **Gộp số chứng từ:** Bấm chọn loại gộp.

<figure><img src="../../.gitbook/assets/gộp chứng từ 1.png" alt=""><figcaption></figcaption></figure>

\+ Gộp lại: Thực hiện gộp các chứng từ dựa trên các dòng dữ liệu trong file có chung mã hóa đơn,seri hóa đơn, ngày hóa đơn, hệ thống sẽ tự động gộp lại thành bảng kê cho chứng từ đó.

**+ Tách riêng:** Thực hiện tách riêng từng dòng dữ liệu trong file, mỗi dòng dữ liệu là một chứng từ.

* **Ngày chứng từ:** Chọn loại ngày.

**+ Dùng ngày cụ thể:** Khi chọn sẽ hiển thị ô nhập ngày cụ thể.

**+ Dùng cột trong file:** Hệ thống sẽ lấy cột ngày trong file.

**+ Dùng cột ngày hóa đơn:** Hệ thống sẽ lấy ngày theo ngày của hóa đơn.

* **Diễn giải chung:**

<figure><img src="../../.gitbook/assets/diễn giải chung 1.png" alt=""><figcaption></figcaption></figure>

* **Dùng mẫu diễn giải:** Khi chọn sẽ hiện khung nhập vào nội dung hoặc chọn các gợi ý có sẵn.
* **Dùng cột trong file:** Sử dụng diễn giải trong file nạp dữ liệu.

**2) Định khoản mặc định**

<figure><img src="../../.gitbook/assets/định khoản mạc định 1.png" alt=""><figcaption></figcaption></figure>

* **Dùng mặc định:** Khi chọn sẽ hiện các tài khoản kế toán cần chọn để định khoản.
* **Dùng cột trong file:** Sử dụng cột định khoản trong file nạp dữ liệu.

&#x20;**Chọn loại kho xuất/nhập tùy theo loại dữ liệu đầu ra,đầu vào:**

<figure><img src="../../.gitbook/assets/chọn kho nhập-xuất.png" alt=""><figcaption></figcaption></figure>

* **Dùng mặc định:** Khi chọn sẽ hiện danh sách các kho hiện có trên hệ thống.
* **Dùng cột trong file:** Sử dụng dữ liệu kho trong file nạp dữ liệu đính kèm.

**3) Nguồn dữ liệu số tiền**

<figure><img src="../../.gitbook/assets/nguồn dữ liệu số tiền 1.png" alt=""><figcaption></figcaption></figure>

* **Số tiền:** Dùng cột trong file nạp dữ liệu hoặc tính tự động để kiểm tra và tính số tiền các cột trong file.
* **Tiền thuế:** Dùng cột trong file nạp dữ liệu hoặc tính tự động để kiểm tra và tính số tiền các cột trong file.
* **Tổng cộng (Bao gồm thuế):** Dùng cột trong file nạp dữ liệu hoặc tính tự động để kiểm tra và tính số tiền các cột trong file.

**4) Loại bảng kê VAT**

<figure><img src="../../.gitbook/assets/VAT.png" alt=""><figcaption></figcaption></figure>

* **Chung một loại:** Chọn loại VAT trong danh sách hệ thống.
* **Dùng cột trong file:** Sử dụng cột thuế trong file.

**5) Tự động sinh dữ liệu**

<figure><img src="../../.gitbook/assets/tự động sinh dữ liệu.png" alt=""><figcaption></figcaption></figure>

* **Tự động tạo sản phẩm mới** gồm các thông tin: Nguồn mã sản phẩm, Nguồn danh mục sản phẩm, Phân hệ mặc định (phân loại hàng hóa theo kho).
* **Tự động tạo đối tác mới:** Nếu trong file tồn tại đối tác mới, hệ thống sẽ mặc định tự động tạo mới đối tác.
{% endstep %}

{% step %}
### <mark style="color:$primary;">Bước 2: Gán cột dữ liệu</mark>

<figure><img src="../../.gitbook/assets/bước 2 (2).png" alt=""><figcaption></figcaption></figure>

Thực hiện kiểm tra các cột dữ liệu nạp vào không bị xung đột thông tin.

Các cột thông tin hiển thị dữ liệu:

* **Cột trường thông tin:** Hiển thị các thông tin cần thiết để nạp vào hệ thống; các trường dữ liệu quan trọng sẽ được đánh dấu sao bắt buộc.
* **Cột chứa dữ liệu:** Chọn thông tin tương ứng với thông tin của **“Cột trường thông tin”**; các thông tin được chọn là các cột trong file mà hệ thống kiểm tra được.
* **Cột dữ liệu mẫu:** Gợi ý mẫu dữ liệu nạp vào theo cột.
* **Cột mô tả:** Mô tả ý nghĩa của trường dữ liệu.

Các chức năng:

* Nút tiếp theo: (<mark style="color:red;">**Phím tắt Alt + T**</mark>)
* Nút hủy (<mark style="color:red;">**Phím tắt ESC**</mark>): thực hiện hủy nạp dữ liệu, sau khi bấm hủy hệ thống hiển thị khung hủy nạp dữ liệu, bấm <mark style="color:red;">**Enter**</mark> để xác nhận hủy, <mark style="color:red;">**Phím tắt ESC**</mark> để ở lại tiếp tục nạp dữ liệu
* Quay về bước trước: (<mark style="color:red;">**Phím tắt Alt + Q**</mark>)
{% endstep %}

{% step %}
### <mark style="color:$primary;">Bước 3: Đối chiếu đối tượng (Đang nâng cấp)</mark>

<figure><img src="../../.gitbook/assets/bước 3 (3).png" alt=""><figcaption></figcaption></figure>

\- Thực hiện đối chiếu đối tượng dùng để kiểm tra xác định và thiết lập mối liên kết giữa đối tượng hạch toán trong dữ liệu chứng từ với đối tác đã có trong danh mục của hệ thống.

* Đối chiếu mã đối tượng hạch toán với danh mục hiện có.
* Ghép nối đối tượng hạch toán với đối tác tương ứng.
* Kiểm tra các trường hợp một đối tượng dùng chung cho nhiều đối tác hoặc một đối tác được liên kết với nhiều đối tượng.
* Phát hiện các trường hợp trùng lặp hoặc có nguy cơ ghi đè thông tin.
* Tạo mới đối tượng hạch toán và bổ sung liên kết còn thiếu.

<mark style="color:$primary;">**Gồm 3 nhóm chính cần chú ý**</mark>

**1. Nhóm các chức năng thao tác.**

<table data-header-hidden data-search="false"><thead><tr><th width="279" valign="top"></th><th width="196" valign="top"></th><th valign="top"></th></tr></thead><tbody><tr><td valign="top"><strong>Tên chức năng</strong></td><td valign="top"><strong>Ý nghĩa</strong></td><td valign="top"><strong>Hướng dẫn sử dụng</strong></td></tr><tr><td valign="top"><strong>Quay lại (</strong><mark style="color:red;"><strong>Phím tắt Alt + Q</strong></mark><strong>)</strong></td><td valign="top">Quay về bước trước trong quy trình nạp dữ liệu.</td><td valign="top">Chọn để trở về bước 2 – Gán cột dữ liệu khi cần kiểm tra hoặc điều chỉnh dữ liệu đã thiết lập.</td></tr><tr><td valign="top"><strong>Hủy (</strong><mark style="color:red;"><strong>Phím tắt ESC</strong></mark><strong>)</strong></td><td valign="top">Hủy quá trình nạp dữ liệu chứng từ.</td><td valign="top">Chọn khi không muốn tiếp tục thực hiện quá trình nạp dữ liệu.</td></tr><tr><td valign="top"><strong>Tiếp theo (</strong><mark style="color:red;"><strong>Phím tắt Alt + T</strong></mark><strong>)</strong></td><td valign="top">Chuyển sang bước tiếp theo của quy trình.</td><td valign="top">Chọn sau khi đã hoàn thành việc đối chiếu và xử lý các vấn đề cần thiết để chuyển sang bước 4 – Đối chiếu hàng hóa.</td></tr><tr><td valign="top"><strong>Hoàn tác (</strong><mark style="color:red;"><strong>Phím tắt Ctrl + Z</strong></mark><strong>)</strong></td><td valign="top">Hoàn tác thao tác vừa thực hiện.</td><td valign="top">Chọn để quay lại trạng thái trước đó nếu thao tác vừa thực hiện cần được khôi phục.</td></tr><tr><td valign="top"><strong>Sao chép (</strong><mark style="color:red;"><strong>Phím tắt Ctrl + C</strong></mark><strong>)</strong></td><td valign="top">Sao chép thông tin đối tượng phục vụ thao tác trên danh sách.</td><td valign="top">Chọn đối tượng cần thao tác và sử dụng chức năng sao chép theo thiết kế của phần mềm.</td></tr><tr><td valign="top"><strong>Tách đối tượng (</strong><mark style="color:red;"><strong>Phím tắt Alt + D</strong></mark><strong>)</strong></td><td valign="top">Tách một đối tượng đang được sử dụng chung thành các đối tượng riêng biệt.</td><td valign="top">Chọn đối tượng cần tách, sau đó thực hiện tách khi một mã đối tượng đang được nhiều đối tác sử dụng nhưng cần theo dõi công nợ riêng.</td></tr><tr><td valign="top"><strong>Bỏ qua (</strong><mark style="color:red;"><strong>Phím tắt Alt + B</strong></mark><strong>)</strong></td><td valign="top">Bỏ qua đối tượng đang được chọn, không tiếp tục xử lý đối tượng đó trong lần nhập này.</td><td valign="top">Chọn đối tượng cần bỏ qua rồi nhấn Bỏ qua. Sử dụng khi không muốn ghi nhận đối tượng đó vào dữ liệu nhập.</td></tr><tr><td valign="top"><strong>Kiểm tra lại (</strong><mark style="color:red;"><strong>Phím tắt F5</strong></mark><strong>)</strong></td><td valign="top">Kiểm tra lại thông tin đối tượng và các mối liên kết.</td><td valign="top">Chọn sau khi chỉnh sửa mã đối tượng, mã đối tác hoặc thực hiện tách đối tượng để cập nhật kết quả kiểm tra.</td></tr><tr><td valign="top"><strong>Lọc (</strong><mark style="color:red;"><strong>Phím tắt Alt + L</strong></mark><strong>)</strong></td><td valign="top">Lọc danh sách theo trạng thái xử lý.</td><td valign="top">Chọn điều kiện lọc để hiển thị các đối tượng cần xử lý hoặc các nhóm đối tượng theo trạng thái tương ứng.</td></tr><tr><td valign="top"><strong>Sắp xếp (</strong><mark style="color:red;"><strong>Phím tắt Alt + S</strong></mark><strong>)</strong></td><td valign="top">Sắp xếp thứ tự hiển thị danh sách.</td><td valign="top">Chọn để sắp xếp danh sách theo tiêu chí được phần mềm hỗ trợ.</td></tr><tr><td valign="top"><strong>Thu gọn tất cả (</strong><mark style="color:red;"><strong>Phím tắt Ctrl + Shift + dấu trừ</strong></mark><strong>)</strong></td><td valign="top">Thu gọn các nhóm đối tượng đang được mở rộng.</td><td valign="top">Chọn để ẩn các dòng đối tác chi tiết bên dưới từng mã đối tượng, giúp dễ quan sát danh sách tổng hợp.</td></tr><tr><td valign="top"><strong>Tìm kiếm (</strong><mark style="color:red;"><strong>Phím tắt Ctrl + F</strong></mark><strong>)</strong></td><td valign="top">Tìm nhanh thông tin đối tượng hoặc đối tác.</td><td valign="top">Nhập mã đối tượng, mã đối tác, mã số thuế hoặc tên đối tác vào ô tìm kiếm.</td></tr><tr><td valign="top"><strong>Ẩn (</strong><mark style="color:red;"><strong>Phím tắt Alt + V</strong></mark><strong>)</strong></td><td valign="top">Thu gọn khu vực thông tin bên phải.</td><td valign="top">Chọn để ẩn khu vực cảnh báo và thiết lập xử lý, mở rộng diện tích hiển thị bảng dữ liệu.</td></tr></tbody></table>

**2. Nhóm danh sách dữ liệu cần đối chiếu.**

<table data-header-hidden data-search="false"><thead><tr><th valign="top"></th><th valign="top"></th><th valign="top"></th></tr></thead><tbody><tr><td valign="top"><strong>Tên trường</strong></td><td valign="top"><strong>Ý nghĩa</strong></td><td valign="top"><strong>Hướng dẫn sử dụng</strong></td></tr><tr><td valign="top"><strong>Chọn</strong></td><td valign="top">Cho phép chọn một hoặc nhiều dòng dữ liệu.</td><td valign="top">Tích vào ô vuông đầu dòng để chọn đối tượng cần thực hiện thao tác.</td></tr><tr><td valign="top"><strong>Mã đối tượng</strong></td><td valign="top">Mã định danh của đối tượng hạch toán được lấy từ dữ liệu chứng từ.</td><td valign="top">Kiểm tra mã đối tượng. Có thể chọn mã có sẵn hoặc nhập mã mới tùy theo nhu cầu.</td></tr><tr><td valign="top"><strong>Tên đối tượng</strong></td><td valign="top">Tên tương ứng với mã đối tượng hạch toán.</td><td valign="top">Nhập hoặc chỉnh sửa tên đối tượng để đảm bảo dễ nhận biết và phù hợp với dữ liệu cần nhập.</td></tr><tr><td valign="top"><strong>Đối tác liên kết</strong></td><td valign="top">Hiển thị số lượng đối tác đang được liên kết với đối tượng hạch toán.</td><td valign="top">Kiểm tra số lượng đối tác liên kết. Nhấn biểu tượng mũi tên bên cạnh dòng đối tượng để xem danh sách đối tác chi tiết.</td></tr><tr><td valign="top"><strong>Mã đối tác</strong></td><td valign="top">Mã định danh của đối tác trong danh mục đối tác.</td><td valign="top">Chọn mã đối tác phù hợp với thông tin đối tượng cần liên kết.</td></tr><tr><td valign="top"><strong>MST</strong></td><td valign="top">Mã số thuế của đối tác.</td><td valign="top">Kiểm tra mã số thuế để xác định đúng đối tác, đặc biệt khi có nhiều đối tác tên gần giống nhau.</td></tr><tr><td valign="top"><strong>Tên đối tác</strong></td><td valign="top">Tên đơn vị hoặc cá nhân tương ứng với mã đối tác.</td><td valign="top">Kiểm tra hoặc chỉnh sửa tên đối tác để đảm bảo đúng thông tin cần ghi nhận.</td></tr><tr><td valign="top"><strong>Trạng thái khi lưu</strong></td><td valign="top">Hiển thị kết quả xử lý dự kiến của từng dòng dữ liệu khi lưu.</td><td valign="top">Kiểm tra trạng thái để biết đối tượng đã khớp, cần ghi đè hay sẽ được tạo mới.</td></tr></tbody></table>

**3. Nhóm gợi ý cách xử lý và cảnh báo.**

\- Đây là khu vực nằm bên phải màn hình, hiển thị các vấn đề được phát hiện trong quá trình đối chiếu. Cần đọc kỹ các cảnh báo để xác định trường hợp nào cần chỉnh sửa, tách đối tượng hoặc kiểm tra lại thông tin trước khi lưu.

**Các trường hợp cảnh báo trên màn hình:**

**Trường hợp 1:** Thông tin đối tác có nguy cơ bị ghi đè

Phần mềm cảnh báo khi thông tin đối tác nhập vào có sự khác biệt với thông tin đang được lưu trong danh mục.

Ví dụ: Tên đối tác trong danh mục đang là CÔNG TY TNHH MTV TMDV SÀI GÒN - BUÔN MA THUỘT, nhưng dữ liệu nhập vào có tên khác.

Cách xử lý:

* Kiểm tra lại mã số thuế và tên đối tác.
* Nếu đúng là cùng một đối tác, xác nhận thông tin cần sử dụng.
* Nếu không phải cùng một đối tác, chọn lại mã đối tác hoặc mã số thuế phù hợp.
* Có thể chọn Bỏ qua nếu không muốn ghi thông tin này vào danh mục đối tác.

**Trường hợp 2:** Một mã đối tượng được dùng chung cho nhiều đối tác

Ví dụ: Mã CO001 đang được sử dụng chung cho 8 đối tác.

Phần mềm cảnh báo rằng công nợ của các đối tác này đang được theo dõi trên cùng một sổ. Nếu cần theo dõi công nợ riêng cho từng đối tác,   cần thực hiện tách đối tượng.

Cách xử lý:

1. Kiểm tra danh sách các đối tác đang liên kết với mã CO001.
2. Xác định các đối tác có nhu cầu theo dõi công nợ riêng.
3. Chọn đối tượng cần tách.
4. Nhấn Tách đối tượng.
5. Kiểm tra lại mã đối tượng sau khi tách.

Thực hiện tương tự đối với mã DO001 đang được dùng chung cho 3 đối tác.

**Trường hợp 3:** Một đối tác đang sử dụng nhiều mã đối tượng

Ví dụ trên màn hình:

* Đối tác TTCCL1 đang sử dụng 2 mã đối tượng.
* Đối tác MSGVL đang sử dụng 2 mã đối tượng.

Phần mềm cảnh báo mỗi mã được sử dụng để theo dõi một số công nợ riêng.

Cách xử lý:

* Kiểm tra các mã đối tượng đang liên kết với đối tác.
* Xác định mục đích sử dụng của từng mã.
* Nếu các mã được sử dụng để theo dõi các khoản công nợ riêng biệt thì giữ nguyên theo nhu cầu quản lý.
* Nếu các mã bị trùng hoặc không cần theo dõi riêng, cần kiểm tra và điều chỉnh lại liên kết phù hợp.

Lưu ý: Không nên tự ý gộp hoặc tách các mã đối tượng khi chưa xác định rõ nhu cầu theo dõi công nợ của doanh nghiệp.

| **Tùy chọn**                                      | **Ý nghĩa**                                                                                  | **Hướng dẫn sử dụng**                                                            |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Tạo đối tượng hạch toán còn thiếu**             | Tự động tạo mới đối tượng hạch toán nếu mã đối tượng chưa tồn tại trong danh mục.            | Tích chọn nếu muốn phần mềm tự động tạo các đối tượng còn thiếu khi lưu dữ liệu. |
| **Thêm liên kết đối tượng với đối tác còn thiếu** | Tự động bổ sung liên kết giữa đối tượng hạch toán và đối tác nếu chưa có liên kết tương ứng. | Tích chọn nếu muốn phần mềm tự động thiết lập các liên kết còn thiếu.            |

{% hint style="danger" %}


<mark style="color:$danger;">**Lưu ý:**</mark>

* <mark style="color:$danger;">Khi tích chọn, phần mềm sẽ thực hiện thao tác tương ứng trong quá trình lưu dữ liệu.</mark>
* <mark style="color:$danger;">Khi bỏ chọn, phần mềm không tự động thực hiện thao tác tạo mới hoặc bổ sung liên kết tương ứng.</mark>
* <mark style="color:$danger;">Liên kết mới không làm thay đổi đối tượng mặc định của đối tác.</mark>
* <mark style="color:$danger;">Tùy chọn tự tạo đối tác được thiết lập tại bước 1 – Chọn dữ liệu và cấu hình.</mark>
{% endhint %}
{% endstep %}

{% step %}
### <mark style="color:$primary;">Bước 4: Đối chiếu hàng hóa</mark>

<figure><img src="../../.gitbook/assets/bước 3.png" alt=""><figcaption></figcaption></figure>

**1) Thông tin import**

<figure><img src="../../.gitbook/assets/thông tin import 1.png" alt=""><figcaption></figcaption></figure>

\- Hiển thị các thông tin cơ bản về một đối tượng hàng: Tên loại hàng, tên đối tác, đơn vị tính kèm số lượng hóa đơn cho một loại đối tượng hàng.

\- Kiểm tra lại các thông tin xem đã đúng hay chưa.

**2) Lựa chọn**

<figure><img src="../../.gitbook/assets/lựa chọn.png" alt=""><figcaption></figcaption></figure>

Hiển thị các lựa chọn chức năng. Khi chọn chức năng, nội dung chức năng sẽ hiển thị ở cột thông tin hệ thống:

* **So khớp:** Hệ thống so sánh đối chiếu sản phẩm trong file nạp dữ liệu với sản phẩm trên hệ thống. Ví dụ: trên hệ thống đã tồn tại mã sản phẩm,tên sản phẩm, nhưng trong file nạp dữ liệu cùng mã sản phẩm nhưng tên sản phẩm khác với tên sản phẩm trong dữ liệu trên hệ thống, hệ thống sẽ mạc định lấy tên trên hệ thống để làm dữ liệu gốc.
* **Sản phẩm khác:** Nếu muốn chọn loại sản phẩm khác trên hệ thống thay cho sản phẩm trong file.
* **Tạo mới sản phẩm:** Tạo mới một sản phẩm không có trong hệ thống.

**3) Thông tin hệ thống**

<figure><img src="../../.gitbook/assets/thông tin hệ thống.png" alt=""><figcaption></figcaption></figure>

Hiển thị thông tin dựa theo sự lựa chọn ở cột **“Lựa chọn”**:

* **So khớp:** Hệ thống hiển thị thông tin hàng hóa khi so sánh với hàng hóa đã có trên hệ thống. Nếu hàng hóa đã có sẽ hiển thị thông tin loại hàng hóa đó; nếu chưa có, sẽ hiển thị thông báo **“Không tìm thấy mặt hàng”**.
* **Sản phẩm khác:** Hiển thị danh sách sản phẩm đã có trong hệ thống. Khi chọn sản phẩm, sẽ hiện tên sản phẩm kèm nội thông tin sản phẩm đã chọn.
* **Tạo mới sản phẩm:** Hiển thị các thông tin cần tạo mới sản phẩm gồm: Tên sản phẩm, mã sản phẩm, đơn vị tính, phân loại danh mục (sẽ hiện danh sách loại hàng có trong hệ thống).
* Tick chọn **“Ghi nhớ đối chiếu cho lần import sau”** để ghi nhận lại các thông tin cho lần import kế tiếp, không phải chọn lại.

**4) Xác nhận dữ liệu**

<figure><img src="../../.gitbook/assets/xác nhận dữ liệu.png" alt=""><figcaption></figcaption></figure>

Khi lựa chọn là **“So khớp”**:

* Trường hợp thông tin trùng khớp với thông tin trong hệ thống, hệ thống sẽ hiển thị cảnh báo **“Cần xác nhận”** cùng nút **“Xác nhận”**. Khi bấm nút xác nhận, cảnh báo sẽ đổi sang trạng thái **“Đã đối chiếu”**.
* Trường hợp thông tin sản phẩm không có trong hệ thống, hệ thống so sánh không khớp sẽ hiển thị cảnh báo **“Chưa có sản phẩm khớp”**.

Khi lựa chọn là **“Sản phẩm khác”**:

* Trường hợp chưa chọn sản phẩm sẽ hiện cảnh báo **“Chưa chọn sản phẩm”**.
* Trường hợp đã chọn sản phẩm trên danh sách sản phẩm của hệ thống, hệ thống sẽ hiển thị cảnh báo **“Cần xác nhận”** cùng nút **“Xác nhận”**. Khi bấm nút **“Xác nhận”**, cảnh báo sẽ đổi sang trạng thái **“Đã đối chiếu”**.

Khi lựa chọn là **“Thêm mới sản phẩm”**:

* Nếu chưa nhập đủ thông tin sẽ hiển thị cảnh báo **“Thiếu thông tin tạo mới”**.
* Khi nhập đủ thông tin, hệ thống sẽ hiển thị cảnh báo **“Cần xác nhận”** cùng nút **“Xác nhận”**. Khi bấm nút xác nhận, cảnh báo sẽ đổi sang trạng thái **“Đã đối chiếu”**.

#### Các chức năng trên thanh công cụ

* **Lọc** (<mark style="color:red;">**Phím tắt Alt + L**</mark>):![](../../.gitbook/assets/Lọc.png) Có 2 trạng thái lọc theo tình trạng của cột xác nhận dữ liệu: đã xác nhận, chưa xử lý.
* **Xác nhận tất cả** (<mark style="color:red;">**Phím tắt Alt + A**</mark>): Chức năng xác nhận tất cả nếu các thông tin đã hợp lệ.
* **Tìm mã, tên hàng đối tác hoặc hàng lỗi** (<mark style="color:red;">**Phím tắt Ctrl + F**</mark>): Tìm kiếm các thông tin trong bảng thông qua dữ liệu nhập vào.
* **Tiếp theo** (<mark style="color:red;">**Phím tắt Alt + T**</mark>): Chuyển qua bước kế tiếp. Nếu các dữ liệu chưa được xác nhận hết sẽ hiển thị cảnh báo.

<figure><img src="../../.gitbook/assets/cảnh báo.png" alt=""><figcaption></figcaption></figure>

* **Hủy** (<mark style="color:red;">**Phím tắt ESC**</mark>)
* **Quay về bước trước** (<mark style="color:red;">**Phím tắt Alt + Q**</mark>)
{% endstep %}

{% step %}
### <mark style="color:$primary;">Bước 5: Kiểm tra & lưu</mark>

<figure><img src="../../.gitbook/assets/bước 4 thành cônng.png" alt=""><figcaption></figcaption></figure>

1. Hiển thị thông tin các trường dữ liệu được nạp vào.
2. Hiển thị kết quả sau khi hệ thống chạy xác thực đối chiếu với dữ liệu trong hệ thống.

<figure><img src="../../.gitbook/assets/bước 4 fail.png" alt=""><figcaption></figcaption></figure>

Nếu có dữ liệu đã tồn tại hoặc lỗi, hệ thống sẽ hiển thị cảnh báo ở mục kết quả xác thực.

#### <mark style="color:$primary;">Các chức năng trên thanh công cụ</mark>

* **Chạy xác thực** (<mark style="color:red;">**Phím tắt F5**</mark>): Click chọn chức năng để thực hiện kiểm tra, rà soát lại các chứng từ nhập vào xem hợp lệ hay chưa. Nếu chưa, hệ thống sẽ cảnh báo ở bên phải màn hình, mục **“Kết quả xác thực”**.
* **Đánh lại số chứng từ** (<mark style="color:red;">**Phím tắt Alt + R**</mark>): Dùng để đánh lại số chứng từ trong danh sách chứng từ import vào.
* **Lọc** (<mark style="color:red;">**Phím tắt Alt + L**</mark>): Dùng để lọc chứng từ theo các trường hợp: hợp lệ, có lỗi, để hiển thị danh sách các chứng từ theo điều kiện.
* **Hủy** (<mark style="color:red;">**Phím tắt ESC**</mark>): Dùng để thoát khỏi chức năng **“Nạp dữ liệu”**.
* **Tìm** (<mark style="color:red;">**Phím tắt Ctrl + F**</mark>): Tìm chứng từ theo thông tin nhập vào.
* **Lưu dữ liệu** (<mark style="color:red;">**Phím tắt Ctrl + S**</mark>): Thực hiện import danh sách chứng từ vào hệ thống.
* **Quay về bước trước** (<mark style="color:red;">**Phím tắt Alt + Q**</mark>).
* Có thể chỉnh sửa trực tiếp các thông tin chứng từ trong bảng.
{% endstep %}
{% endstepper %}
