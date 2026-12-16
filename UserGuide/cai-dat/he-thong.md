---
description: (Cài đặt hệ thống)
icon: wrench-simple
---

# Hệ thống

## <mark style="color:$primary;">Màn hình chức năng</mark>

<figure><img src="../.gitbook/assets/hệ thống 1.png" alt=""><figcaption></figcaption></figure>

<figure><img src="../.gitbook/assets/hệ thống 2.png" alt=""><figcaption></figcaption></figure>

<figure><img src="../.gitbook/assets/hệ thống 3.png" alt=""><figcaption></figcaption></figure>

## <mark style="color:$primary;">Giới thiệu chức năng</mark>

\- Cài đặt hệ thống là chức năng cho phép thiết lập và quản lý các thông số vận hành của phần mềm trên thiết bị đang sử dụng.

\- Thông qua chức năng này, có thể cấu hình phương thức đồng bộ dữ liệu, quản lý bộ nhớ lưu trữ thực hiện sao lưu, theo dõi nhật ký hoạt động, thiết lập cách thức khởi động ứng dụng và điều chỉnh hiệu suất hoạt động.

\- Chức năng cài đặt hệ thống hỗ trợ:

* **Đồng bộ dữ liệu:** Thiết lập chế độ đồng bộ thủ công hoặc tự động, đồng bộ khi khởi động và chủ động thực hiện đồng bộ dữ liệu.
* **Quản lý lưu trữ và sao lưu:** Kiểm soát dung lượng lưu trữ tệp đính kèm, tự động dọn dẹp dữ liệu tạm và tạo bản sao lưu.
* **Chẩn đoán và nhật ký:** Thiết lập mức độ ghi nhật ký, quản lý tệp log và thu thập thông tin kỹ thuật khi xảy ra sự cố.
* **Quản lý khởi động:** Thiết lập cách phần mềm khởi động cùng Windows, thu nhỏ hoặc chạy dưới khau hệ thống.
* **Tối ưu hiệu suất:** Điều chỉnh các thiết lập phần cứng, tiết kiệm pin và kích thước trang dữ liệu để phù hợp với thiết bị.

\- Màn hình cài đặt hệ thống được chia thành 5 nhóm chức năng chính:

* [**Nhóm đồng bộ hóa.**](he-thong.md#id-1.-nhom-dong-bo-hoa)
* [**Nhóm lưu trữ và sao lưu.**](he-thong.md#id-2.-nhom-luu-tru-va-sao-luu)
* [**Nhóm chẩn đoán và nhật ký.**](he-thong.md#id-3.-nhom-chan-doan-va-nhat-ky)
* [**Nhóm khởi động và khay hệ thống.**](he-thong.md#id-4.-nhom-khoi-dong-va-khay-he-thong)
* [**Nhóm hiệu suất.**](he-thong.md#id-5.-nhom-hieu-suat)

## <mark style="color:$primary;">Giới thiệu các nhóm chức năng</mark>

#### 1. Nhóm đồng bộ hóa

\- Nhóm chức năng này cho phép thiết lập phương thức đồng bộ dữ liệu giữa ứng dụng và hệ thống, giúp dữ liệu được cập nhật theo chế độ đã lựa chọn.

| **Tên chức năng**         | **Ý nghĩa**                                                           | **Hướng dẫn sử dụng**                                                                                           |
| ------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Bật đồng bộ**           | Cho phép ứng dụng thực hiện đồng bộ dữ liệu nền.                      | Bật để cho phép ứng dụng thực hiện đồng bộ dữ liệu trong quá trình hoạt động.                                   |
| **Chế độ đồng bộ**        | Lựa chọn phương thức đồng bộ dữ liệu thủ công hoặc tự động theo lịch. | Chọn **Thủ công** nếu muốn chủ động thực hiện đồng bộ. Chọn **Tự động** nếu muốn hệ thống tự thực hiện đồng bộ. |
| **Đồng bộ khi khởi động** | Tự động đồng bộ dữ liệu khi mở ứng dụng.                              | Bật để hệ thống thực hiện đồng bộ dữ liệu khi khởi động phần mềm.                                               |
| **Đồng bộ ngay**          | Thực hiện đồng bộ dữ liệu theo cấu hình hiện tại.                     | Nhấn vào chức năng để yêu cầu hệ thống thực hiện đồng bộ ngay lập tức.                                          |

#### 2. Nhóm lưu trữ và sao lưu

\- Nhóm chức năng này hỗ trợ quản lý dung lượng lưu trữ, kiểm soát dữ liệu tạm và tạo bản sao nhằm đảm bảo quá trình vận hành ứng dụng.

| **Tên chức năng**      | **Ý nghĩa**                                                                               | **Hướng dẫn sử dụng**                                                                       |
| ---------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **Cache tệp đính kèm** | Thiết lập dung lượng tối đa dành cho việc lưu trữ tệp đính kèm cục bộ trên thiết bị (MB). | Nhập hoặc chọn dung lượng phù hợp với khả năng lưu trữ của thiết bị.                        |
| **Tự động dọn cache**  | Cho phép hệ thống tự động xóa dữ liệu tạm theo số ngày đã cấu hình.                       | Bật để hệ thống tự động dọn dẹp bộ nhớ đệm, hạn chế tích lũy dữ liệu tạm.                   |
| **Dọn cache sau**      | Thiết lập số ngày lưu giữ dữ liệu tạm trước khi thực hiện dọn dẹp.                        | Nhập số ngày phù hợp. Ví dụ: Nhập 30 để thiết lập thời gian lưu giữ dữ liệu tạm là 30 ngày. |
| **Tải tệp khi cần**    | Chỉ tải tệp đính kèm khi mở hoặc có nhu cầu sử dụng.                                      | Bật để hạn chế tải toàn bộ tệp đính kèm về thiết bị, giúp tiết kiệm dung lượng lưu trữ.     |
| **Sao lưu ngay**       | Tạo bản sao lưu từ dữ liệu hiện tại trong Trung tâm dữ liệu.                              | Nhấn để thực hiện sao lưu dữ liệu khi cần tạo bản dự phòng.                                 |

#### 3. Nhóm chẩn đoán và nhật ký

&#x20;\- Nhóm chức năng này cung cấp các công cụ hỗ trợ theo dõi hoạt động của ứng dụng, ghi nhận thông tin kỹ thuật và thu thập dữ liệu phục vụ quá trình kiểm tra, xử lý sự cố.

##### **A. Chức năng Logging**

&#x20;\- Logging cho phép thiết lập các thông số ghi nhật ký hoặt động của ứng dụng, có thể mở rộng nhóm Logging để cấu hình chi tiết.

<table data-header-hidden data-search="false"><thead><tr><th></th><th></th><th></th></tr></thead><tbody><tr><td><strong>Tên chức năng</strong></td><td><strong>Ý nghĩa</strong></td><td><strong>Hướng dẫn sử dụng</strong></td></tr><tr><td><strong>Bật logging</strong></td><td>Cho phép ứng dụng ghi nhận các sự kiện kỹ thuật để hỗ trợ truy vết và xử lý lỗi.</td><td>Bật khi cần theo dõi hoạt động hoặc kiểm tra sự cố của ứng dụng.</td></tr><tr><td><strong>Mức độ log</strong></td><td>Thiết lập mức độ chi tiết của thông tin nhật ký hệ thống.</td><td>Lựa chọn mức độ ghi log phù hợp với nhu cầu theo dõi và chẩn đoán.</td></tr><tr><td><strong>Ghi log ra file</strong></td><td>Cho phép lưu nhật ký hoạt động thành tệp trong thư mục trên thiết bị.</td><td>Bật để lưu thông tin nhật ký ra tệp, thuận tiện cho việc kiểm tra và gửi bộ phận kỹ thuật.</td></tr><tr><td><strong>Thư mục log</strong></td><td>Thiết lập đường dẫn thư mục lưu trữ các tệp nhật ký.</td><td>Nhập đường dẫn thư mục muốn sử dụng để lưu trữ log.</td></tr><tr><td><strong>Giữ log trong</strong></td><td>Thiết lập số ngày lưu giữ nhật ký trước khi hệ thống thực hiện dọn dẹp.</td><td>Nhập số ngày phù hợp. Ví dụ: Nhập 7 để thiết lập thời gian lưu giữ nhật ký là 7 ngày.</td></tr><tr><td><strong>Kích thước file log</strong></td><td>Thiết lập dung lượng tối đa cho mỗi tệp nhật ký (MB).</td><td>Nhập dung lượng phù hợp để giới hạn kích thước tệp log.</td></tr><tr><td><strong>Performance counters</strong></td><td>Cho phép ghi thêm các thông tin đo lường hiệu năng vào nhật ký.</td><td>Bật khi cần thu thập thêm dữ liệu về hiệu suất hoạt động để phục vụ phân tích kỹ thuật.</td></tr><tr><td><strong>Log SQL queries</strong></td><td>Cho phép ghi lại các truy vấn SQL để phục vụ chẩn đoán.</td><td>Bật khi cần kiểm tra, phân tích các truy vấn cơ sở dữ liệu theo hướng dẫn của bộ phận kỹ thuật.</td></tr></tbody></table>

##### **B. Các chức năng hỗ trợ chẩn đoán**

| **Tên chức năng**  | **Ý nghĩa**                                              | **Hướng dẫn sử dụng**                                                                              |
| ------------------ | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **Mở thư mục log** | Mở vị trí chứa các tệp nhật ký của ứng dụng.             | Nhấn để truy cập thư mục log khi cần kiểm tra thông tin hoạt động hoặc tìm nguyên nhân xảy ra lỗi. |
| **Gửi chẩn đoán**  | Tải log và thông tin môi trường để gửi hỗ trợ phân tích. | Nhấn để thu thập và gửi thông tin kỹ thuật đến bộ phận hỗ trợ khi ứng dụng gặp sự cố.              |

#### 4. Nhóm khởi động và khay hệ thống

&#x20;\- Nhóm chức năng này cho phép thiết lập cách thức phần mềm khởi động và hoạt động trên Windows, bao gồm khởi động cùng hệ điều hành, thu nhỏ ứng dụng và hiển thị biểu tượng trên khay hệ thống.

| **Tên chức năng**              | **Ý nghĩa**                                                                    | **Hướng dẫn sử dụng**                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| **Khởi động cùng Windows**     | Cho phép phần mềm tự động khởi chạy khi mở máy tính và đăng nhập Windows.      | Bật nếu muốn phần mềm tự động khởi động cùng Windows.                                                      |
| **Thu nhỏ xuống system tray**  | Cho phép ứng dụng chuyển xuống khay hệ thống khi thực hiện thao tác thu nhỏ.   | Bật để khi thu nhỏ cửa sổ, ứng dụng chuyển xuống khu vực System Tray thay vì hiển thị trên thanh tác vụ.   |
| **Đóng xuống system tray**     | Cho phép ứng dụng chuyển xuống khay hệ thống khi nhấn nút đóng cửa sổ.         | Bật nếu muốn ẩn cửa sổ ứng dụng khi nhấn nút đóng nhưng vẫn duy trì ứng dụng hoạt động dưới khay hệ thống. |
| **Hiển thị icon system tray**  | Cho phép hiển thị biểu tượng phần mềm tại khu vực khay hệ thống của Windows.   | Bật để có thể nhận biết và truy cập ứng dụng thông qua biểu tượng trên khay hệ thống.                      |
| **Khởi động ở chế độ thu nhỏ** | Cho phép phần mềm khởi động trong trạng thái thu nhỏ thay vì mở cửa sổ đầy đủ. | Bật nếu muốn ứng dụng khởi động ở chế độ thu nhỏ.                                                          |

&#x20;\- System Tray là khu vực hiển thị các biểu tượng ứng dụng đang chạy ở góc phải thanh tác vụ Windows, gần đồng hồ hệ thống.

#### 5. Nhóm hiệu suất

&#x20;\- Nhóm chức năng này cho phép điều chỉnh các thiết lập liên quan đến hiệu năng xử lý, nức độ sử dụng tài nguyên và cách hiển thị dữ liệu, giúp ứng dụng hoạt động phù hợp với cấu hình thiết bị.

| **Tên chức năng**            | **Ý nghĩa**                                                   | **Hướng dẫn sử dụng**                                                                  |
| ---------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **Tăng tốc phần cứng**       | Cho phép ứng dụng sử dụng GPU để tăng hiệu năng hiển thị.     | Bật để sử dụng GPU hỗ trợ xử lý đồ họa và hiển thị giao diện.                          |
| **Chế độ tiết kiệm pin**     | Giảm mức độ sử dụng tài nguyên trên thiết bị dùng pin.        | Bật để giảm hoạt động tiêu thụ tài nguyên, hỗ trợ tiết kiệm pin.                       |
| **Kích thước trang dữ liệu** | Thiết lập số dòng dữ liệu trong mỗi lần truy vấn văn bản lớn. | Nhấn để mở thiết lập và lựa chọn số dòng dữ liệu phù hợp với nhu cầu sử dụng.          |
| **Đặt lại hệ thống**         | Khôi phục cấu hình thiết bị về trạng thái mặc định.           | Nhấn để thực hiện khôi phục các thiết lập hệ thống về cấu hình mặc định khi cần thiết. |

**Sau khi hoàn tất các thiết lập, thực hiện:**

1. Kiểm tra lại toàn bộ thông tin đã cấu hình.
2. Nếu xuất hiện thông báo Có thay đổi chưa lưu, cần lưu lại các thay đổi trước khi rời khỏi màn hình.![](../.gitbook/assets/image.png)
3. Nhấn nút **Lưu** (<mark style="color:red;">**Phím tắt Ctrl + S**</mark>) ở góc dưới bên phải để ghi nhận các thiết lập.
4. Khi muốn khôi phục các thông tin đã lưu trước đó, có thể sử dụng chức năng **Đặt lại** theo thiết kế của phần mềm.

{% hint style="danger" %}
<mark style="color:$danger;">**Lưu ý quan trọng**</mark>

<mark style="color:$danger;">Các thiết lập trong màn hình Cài đặt hệ thống được áp dụng riêng cho từng thiết bị. Khi có thay đổi chưa được lưu, hệ thống hiển thị thông báo nhắc nhở. Nhấn</mark> <mark style="color:$danger;"></mark><mark style="color:$danger;">**Lưu**</mark> <mark style="color:$danger;"></mark><mark style="color:$danger;">để ghi nhận các thay đổi về cấu hình hệ thống.</mark>
{% endhint %}
