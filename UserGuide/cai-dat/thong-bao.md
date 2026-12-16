---
description: (Cài đặt thông báo)
icon: message
---

# Thông báo

## <mark style="color:$primary;">Màn hình chức năng</mark>

<figure><img src="../.gitbook/assets/Màn hình thông báo.png" alt=""><figcaption></figcaption></figure>

## <mark style="color:$primary;">Giới thiệu chức năng</mark>

&#x20;\- Chức năng Cài đặt thông báo được sử dụng để thiết lập cách thức nhận thông báo, các sự kiện cần được thông báo và lịch nhắc việc trong quá trình sử dụng phần mềm.

&#x20;\- Thông qua các chức năng này, có thể tùy chỉnh kênh nhận thông báo, lựa chọn các sự kiện cần theo dõi, thiết lập lịch nhắn hạn thuế, hóa đơn và nhận bản tin tổng hợp công việc.

&#x20;\- Chức năng giúp:

* Không bỏ lỡ các thông báo liên quan đến công việc kế toán.
* Theo dõi các chứng từ và tác vụ đang chờ phê duyệt.
* Kịp thời phát hiện lỗi hệ thống, lỗi đồng bộ hoặc lưu dữ liệu.
* Chủ động theo dõi thời gian kê khai thuế, nộp thuế và xử lý hóa đơn.
* Quản lý thông báo theo phòng ban, vai trò và thời gian làm việc.

&#x20;\- Màn hình Cài đặt thông báo được chia thành 3 nhóm chính:

* [**Nhóm kênh thông báo.**](thong-bao.md#id-1.-nhom-kenh-thong-bao)
* [**Nhóm sự kiện nghiệp vụ.**](thong-bao.md#id-2.-nhom-su-kien-nghiep-vu)
* [**Nhóm lịch nhắc và hiển thị.**](thong-bao.md#id-3.-nhom-lich-nhac-va-hien-thi)

## <mark style="color:$primary;">Giới thiệu các nhóm chức năng</mark>

#### 1. Nhóm kênh thông báo

&#x20;\- Nhóm này cho phép lựa chọn các phương thức nhận thông báo từ phần mềm.

| **Tên trường**     | **Ý nghĩa**                                                          | **Hướng dẫn sử dụng**                                                            |
| ------------------ | -------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Email**          | Nhận thông báo thông qua địa chỉ email đã đăng ký trên hệ thống.     | Bật để nhận thông báo qua email. Tắt nếu không muốn nhận thông báo qua kênh này. |
| **Trong ứng dụng** | Hiển thị thông báo trực tiếp trong trung tâm thông báo của phần mềm. | Bật để theo dõi thông báo ngay trong phần mềm khi đang sử dụng.                  |
| **Thông báo đẩy**  | Nhận thông báo từ hệ điều hành khi ứng dụng đang chạy.               | Bật để nhận thông báo đẩy trên thiết bị khi có sự kiện phát sinh.                |

{% hint style="danger" %}
<mark style="color:$danger;">**Lưu ý:**</mark> <mark style="color:$danger;"></mark><mark style="color:$danger;">có thể bật hoặc tắt từng kênh thông báo độc lập tùy theo nhu cầu sử dụng.</mark>
{% endhint %}

#### 2. Nhóm sự kiện nghiệp vụ

&#x20;\- Nhóm này cho phép lựa chọn những sự kiện phát sinh trong quá trình sử dụng phần mềm cần được thông báo.

| **Tên trường**        | **Ý nghĩa**                                                               | **Hướng dẫn sử dụng**                                                                   |
| --------------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **Yêu cầu phê duyệt** | Thông báo khi có chứng từ hoặc tác vụ cần  phê duyệt.                     | Bật để nhận thông báo khi phát sinh yêu cầu phê duyệt liên quan đến công việc của mình. |
| **Lỗi hệ thống**      | Thông báo khi các tác vụ nền, quá trình đồng bộ hoặc lưu dữ liệu gặp lỗi. | Bật để nhận cảnh báo khi hệ thống phát sinh lỗi, giúp  kịp thời kiểm tra và xử lý.      |

{% hint style="danger" %}
<mark style="color:$danger;">**Lưu ý:**</mark> <mark style="color:$danger;"></mark><mark style="color:$danger;">Khi bật các tùy chọn này, phần mềm sẽ gửi thông báo khi sự kiện tương ứng phát sinh nên bật để không bỏ lỡ các công việc cần xử lý.</mark>
{% endhint %}

#### 3. Nhóm lịch nhắc và hiển thị

&#x20;\- Nhóm này cung cấp các chức năng thiết lập cách hiển thị thông báo, lịch nhắc việc và đối tượng nhận thông báo.

| **Tên chức năng**       | **Ý nghĩa**                                                                                                      | **Hướng dẫn sử dụng**                                                                                               |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Tùy chọn hiển thị**   | Thiết lập cách thông báo được hiển thị trên phần mềm, bao gồm âm báo, banner, số lượng thông báo và mức ưu tiên. | Chọn chức năng để tùy chỉnh cách hiển thị thông báo theo nhu cầu sử dụng.                                           |
| **Nhắc hạn thuế**       | Thiết lập lịch nhắc các thời hạn liên quan đến kê khai thuế, nộp tờ khai và nộp thuế.                            | Chọn chức năng để thiết lập lịch nhắc, giúp  chủ động thực hiện nghĩa vụ thuế đúng hạn.                             |
| **Nhắc hóa đơn**        | Thiết lập thông báo nhắc về các hóa đơn chờ phát hành, sai trạng thái hoặc cần xử lý.                            | Chọn chức năng để cấu hình các nội dung và lịch nhắc hóa đơn cần theo dõi.                                          |
| **Bản tin tổng hợp**    | Gửi bản tổng hợp công việc theo ngày hoặc tuần.                                                                  | Chọn chức năng để thiết lập việc nhận bản tin tổng hợp, giúp  nắm bắt các công việc và tình hình xử lý trong kỳ.    |
| **Kênh nhận thông báo** | Thiết lập nhóm  nhận thông báo theo phòng ban hoặc vai trò.                                                      | Chọn chức năng để xác định nhóm  hoặc bộ phận được nhận các thông báo tương ứng.                                    |
| **Không làm phiền**     | Thiết lập khoảng thời gian tạm dừng gửi thông báo ngoài giờ làm việc.                                            | Chọn chức năng để thiết lập khung giờ không nhận thông báo, hạn chế làm gián đoạn công việc và thời gian nghỉ ngơi. |

**Sau khi hoàn tất các thiết lập, thực hiện:**

1. Kiểm tra lại toàn bộ thông tin đã cấu hình.
2. Nếu xuất hiện thông báo Có thay đổi chưa lưu, cần lưu lại các thay đổi trước khi rời khỏi màn hình.![](../.gitbook/assets/image.png)
3. Nhấn nút **Lưu** (<mark style="color:red;">**Phím tắt Ctrl + S**</mark>) ở góc dưới bên phải để ghi nhận các thiết lập.
4. Khi muốn khôi phục các thông tin đã lưu trước đó, có thể sử dụng chức năng **Đặt lại** theo thiết kế của phần mềm.

{% hint style="danger" %}


<mark style="color:$danger;">**Lưu ý khi sử dụng**</mark>

* <mark style="color:$danger;">Nên bật kênh thông báo Trong ứng dụng để thuận tiện theo dõi các thông báo phát sinh trong quá trình làm việc.</mark>
* <mark style="color:$danger;">Nên bật thông báo Yêu cầu phê duyệt đối với có trách nhiệm phê duyệt chứng từ.</mark>
* <mark style="color:$danger;">Nên bật thông báo Lỗi hệ thống để kịp thời phát hiện các vấn đề trong quá trình xử lý dữ liệu.</mark>
* <mark style="color:$danger;">Nên thiết lập lịch nhắc thuế và hóa đơn để hạn chế bỏ sót thời hạn xử lý.</mark>
* <mark style="color:$danger;">Cần kiểm tra phòng ban và vai trò được phân quyền nhận thông báo để đảm bảo thông tin được gửi đúng người.</mark>
* <mark style="color:$danger;">Sau khi thay đổi thiết lập, cần nhấn Lưu để áp dụng cấu hình mới.</mark>
{% endhint %}

