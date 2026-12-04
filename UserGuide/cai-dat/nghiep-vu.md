---
description: (Cài đặt nghiệp vụ)
icon: calculator
---

# Nghiệp vụ

## <mark style="color:$primary;">Màn hình chức năng</mark>

<figure><img src="../.gitbook/assets/màn hình chính cài đặt nghiệp vụ.png" alt=""><figcaption></figcaption></figure>

## <mark style="color:$primary;">Giới thiệu chức năng</mark>

\- Chức năng **Cài đặt nghiệp vụ** sử dụng để thiết lập các quy định và thông số kế toán áp dụng trong quá trình sử dụng phần mềm. Các thiết lập này ảnh hưởng trực tiếp đến cách phần mềm hạch toán, ghi sổ, xử lý chứng từ, tính giá xuất kho và kê khai thuế.

\- Thông qua chức năng này có thể:

* Thiết lập chế độ và chính sách kế toán áp dụng cho doanh nghiệp.
* Khai báo các tài khảon kế toán mặc định cho từng nghiệp vụ.
* Cấu hình tài khoản gợi ý khi lập chứng từ nhanh.
* Thiết lập cách thức ghi sổ và kiểm tra dữ liệu.
* Cấu hình phương pháp tính thuế GTGT và quy tắc làm tròn.
* Thiết lập các nghiệp vụ mở rộng như kỳ kê khai thuế, khấu hao, phân bố và khóa sổ.

{% hint style="danger" %}
<mark style="color:$danger;">**Lưu ý:**</mark> <mark style="color:$danger;"></mark><mark style="color:$danger;">nên hoàn thiện các thông tin cài đặt nghiệp vụ trước khi bắt đầu nhập chứng từ để đảm bảo phần mềm xử lý dữ liệu thống nhất với chính sách kế toán của doanh nghiệp.</mark>
{% endhint %}

&#x20;\- Màn hình Cài đặt nghiệp vụ được chia thành 6 nhóm chính:

* [**Nhóm chính sách kế toán.**](nghiep-vu.md#id-1.-nhom-chinh-sach-ke-toan)
* [**Nhóm tài khoản hạch toán mạc định.**](nghiep-vu.md#id-2.-nhom-tai-khoan-hach-toan-mac-dinh)
* [**Nhóm gợi ý chứng từ nhanh.**](nghiep-vu.md#id-3.-nhom-goi-y-chung-tu-nhanh)
* [**Nhóm hành vi ghi sổ.**](nghiep-vu.md#id-4.-nhom-hanh-vi-ghi-so)
* [**Nhóm thuế GTGT.**](nghiep-vu.md#id-5.-nhom-thue-gtgt)
* [**Nhóm tác vụ mở rộng.**](nghiep-vu.md#id-6.-nhom-tac-vu-mo-rong)

## <mark style="color:$primary;">Giới thiệu các nhóm chức năng</mark>

#### 1. Nhóm chính sách kế toán

<figure><img src="../.gitbook/assets/Chính sách kế toán.png" alt=""><figcaption></figcaption></figure>

\- Nhóm này cho phép thiết lập các chính sách kế toán cơ bản mà doanh nghiệp áp dụng trong quá trình hạch toán.

| **Tên trường**                    | **Ý nghĩa**                                                                      |  **Cách thiết lập**                                                                          |
| --------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **Chế độ kế toán**                | Xác định chế độ kế toán được áp dụng cho doanh nghiệp.                           | Chọn chế độ kế toán phù hợp với doanh nghiệp. Ví dụ: Thông tư 99/2025/TT-BTC – Doanh nghiệp. |
| **Tiền tệ mặc định**              | Xác định đồng tiền được sử dụng mặc định khi ghi nhận các nghiệp vụ kế toán.     | Chọn loại tiền tệ sử dụng chủ yếu. Ví dụ: VND – Việt Nam Đồng.                               |
| **Phương pháp tính giá xuất kho** | Xác định phương pháp tính giá trị hàng tồn kho khi xuất kho.                     | Chọn phương pháp tính giá xuất kho phù hợp. Ví dụ: Bình quân cuối kỳ.                        |
| **Phạm vi tính giá tồn kho**      | Xác định phạm vi áp dụng khi tính giá xuất kho và xác định giá trị hàng tồn kho. | Chọn tính theo từng kho hoặc phạm vi khác theo tùy chọn của phần mềm.                        |

\- **Giải thích thêm:** các trường dữ liệu trong nhóm này thường sẽ là mạc định khóa không thể lựa chọn hoặc thay đổi ngoài ra:

* Chế độ kê toán: Là căn cứ để phần mềm áp dựng hệ thống tài khoàn và các quy định kế toán tương ứng.
* Tiền tệ mặc định: Là loại tiền được tự động sử dụng khi lập chứng từ mới.
* Phương pháp tính giá xuất kho: Quyết định cách xác định giá trị hàng xuất kho để tính giá vốn xuất.
* Phạm vi tính giá tồn kho: Nếu chọn theo từng khi, hệ thống thực hiện tính giá xuất kho riêng cho từng kho không gộp chung giá trị giữa các kho.

#### 2. Nhóm tài khoản hạch toán mặc định

<figure><img src="../.gitbook/assets/Tài khoản hạch toán mặc định.png" alt=""><figcaption></figcaption></figure>

\- Nhóm này cho phép thiết lập các tài khoản kế toán mặc định tương ứng với từng nghiệp vụ. Khi lập chứng từ, phần mềm có thể tự động gợi ý tài khoản đã được thiết lập, giúp giảm thao tác nhập liệu và hạn chế sai sót.

<table data-header-hidden data-search="false"><thead><tr><th></th><th></th><th></th></tr></thead><tbody><tr><td><strong>Tên trường</strong></td><td><strong>Ý nghĩa</strong></td><td> <strong>Cách thiết lập</strong></td></tr><tr><td><strong>Tiền mặt</strong></td><td>Tài khoản mặc định sử dụng cho các nghiệp vụ thu, chi bằng tiền mặt.</td><td>Chọn tài khoản tiền mặt, ví dụ TK 111 – Tiền mặt.</td></tr><tr><td><strong>Ngân hàng</strong></td><td>Tài khoản mặc định sử dụng cho các giao dịch qua ngân hàng.</td><td>Chọn tài khoản tiền gửi ngân hàng, ví dụ TK 112 – Tiền gửi không kỳ hạn.</td></tr><tr><td><strong>Phải thu khách hàng</strong></td><td>Tài khoản mặc định dùng để theo dõi công nợ phải thu khách hàng.</td><td>Chọn tài khoản phù hợp, ví dụ TK 131 – Phải thu của khách hàng.</td></tr><tr><td><strong>Phải trả nhà cung cấp</strong></td><td>Tài khoản mặc định dùng để theo dõi công nợ phải trả nhà cung cấp.</td><td>Chọn tài khoản phù hợp, ví dụ TK 331 – Phải trả cho người bán.</td></tr><tr><td><strong>VAT đầu vào</strong></td><td>Tài khoản mặc định dùng để hạch toán thuế GTGT đầu vào được khấu trừ.</td><td>Chọn tài khoản, ví dụ TK 1331 – Thuế GTGT được khấu trừ của hàng hóa, dịch vụ.</td></tr><tr><td><strong>VAT đầu vào TSCĐ</strong></td><td>Tài khoản mặc định dùng để hạch toán thuế GTGT đầu vào được khấu trừ của tài sản cố định.</td><td>Chọn tài khoản, ví dụ TK 1332 – Thuế GTGT được khấu trừ TSCĐ.</td></tr><tr><td><strong>VAT đầu ra</strong></td><td>Tài khoản mặc định dùng để hạch toán thuế GTGT đầu ra phải nộp.</td><td>Chọn tài khoản, ví dụ TK 33311 – Thuế GTGT đầu ra.</td></tr><tr><td><strong>Doanh thu</strong></td><td>Tài khoản mặc định dùng để ghi nhận doanh thu bán hàng và cung cấp dịch vụ.</td><td>Chọn tài khoản, ví dụ TK 511 – Doanh thu bán hàng và cung cấp dịch vụ.</td></tr><tr><td><strong>Giá vốn hàng bán</strong></td><td>Tài khoản mặc định dùng để ghi nhận giá vốn của hàng hóa, sản phẩm đã bán.</td><td>Chọn tài khoản, ví dụ TK 632 – Giá vốn hàng bán.</td></tr></tbody></table>

**Cách thực hiện:**

* Tại màn hình chính chọn biểu tượng bánh răng chức năng Cài đặt ở bên dưới góc trái màn hình.
* Chọn mục nghiệp vụ.
* Lăn chuột xuống nhóm mục tài khoản hạch toán mặc định.
* Chọn tài khoản tương ứng tại từng trường.
* Kiểm tra lại mã và tên tài khoản đã chọn.
* Đảm bảo các tài khoản phù hợp với chế độ kế toán doanh nghiệp đang áp dụng
* Thực hiện **Lưu** (<mark style="color:red;">**Phím tắt Ctrl + S**</mark>), hoặc có thể reset về mặc định bằng chức năng **Đặt lại**.

#### 3. Nhóm gợi ý chứng từ nhanh

<figure><img src="../.gitbook/assets/Gợi ý chứng từ nhanh.png" alt=""><figcaption></figcaption></figure>

\- Nhóm này cho phép thiết lập tài khoản Nợ và tài khoản Có được gợi ý tự động khi tạo chứng từ nhanh bằng các phím tắt.

\- Mục đích là giúp lập chứng từ nhanh hơn, hạn chế phải lựa chọn lại tài khoản trong những nghiệp vụ thường xuyên phát sinh.

<table data-header-hidden data-search="false"><thead><tr><th></th><th></th><th></th><th></th></tr></thead><tbody><tr><td><strong>Tên chứng từ</strong></td><td><strong>Phím tắt</strong></td><td><strong>Ý nghĩa</strong></td><td><strong>Tài khoản Nợ/Có</strong></td></tr><tr><td><strong>Chứng từ mới</strong></td><td>N</td><td>Gợi ý tạo chứng từ kế toán mới.</td><td> tự chọn TK Nợ và TK Có.</td></tr><tr><td><strong>Phiếu thu</strong></td><td>F1</td><td>Gợi ý lập chứng từ thu tiền.</td><td>Mặc định: Nợ TK 111, Có TK 131.</td></tr><tr><td><strong>Phiếu chi</strong></td><td>F2</td><td>Gợi ý lập chứng từ chi tiền.</td><td>Mặc định: Nợ TK 331, Có TK 111.</td></tr><tr><td><strong>Mua hàng và dịch vụ</strong></td><td>F3</td><td>Gợi ý lập chứng từ mua hàng hóa, dịch vụ.</td><td> thiết lập TK Nợ và TK Có.</td></tr><tr><td><strong>Bán hàng và hóa đơn</strong></td><td>F4</td><td>Gợi ý lập chứng từ bán hàng, xuất hóa đơn.</td><td>Mặc định: Nợ TK 131, Có TK 511.</td></tr><tr><td><strong>Phiếu kế toán</strong></td><td>F5</td><td>Gợi ý lập chứng từ kế toán tổng hợp.</td><td> tự chọn TK Nợ và TK Có.</td></tr><tr><td><strong>Nhập hoặc xuất kho</strong></td><td>F6</td><td>Gợi ý lập chứng từ nhập kho hoặc xuất kho.</td><td> thiết lập TK Nợ và TK Có.</td></tr></tbody></table>

**Cách thực hiện:**

* Chọn loại chứng từ cần thiết lập.
* Tại cột TK Nợ, chọn tài khoản cần gợi ý.
* Tại cột TK Có, chọn tài khoản cần gợi ý.
* Kiểm tra lại các tài khoản đã thiết lập.

\- Khi tạo chứng từ bằng phím tắt tương ứng, phần mềm sẽ tự động gợi ý các tài khoản đã được cấu hình.

{% hint style="danger" %}
<mark style="color:$danger;">**Lưu ý:**</mark> <mark style="color:$danger;"></mark><mark style="color:$danger;">Tài khoản được gợi ý không đồng nghĩa với tài khoản bắt buộc sử dụng. vẫn cần kiểm tra và điều chỉnh theo nghiệp vụ thực tế.</mark>
{% endhint %}

#### 4. Nhóm hành vi ghi sổ

<figure><img src="../.gitbook/assets/Hành vi ghi sổ.png" alt=""><figcaption></figcaption></figure>

&#x20;\- Nhóm này cho phép thiết lập cách phần mềm hỗ trợ nhập liệu, kiểm tra và ghi sổ chứng từ.

<table data-header-hidden data-search="false"><thead><tr><th></th><th></th><th></th></tr></thead><tbody><tr><td><strong>Tên trường</strong></td><td><strong>Ý nghĩa</strong></td><td><strong>Hướng dẫn sử dụng</strong></td></tr><tr><td><strong>Chế độ gợi ý tài khoản</strong></td><td>Xác định cách phần mềm hỗ trợ lựa chọn tài khoản Nợ/Có khi lập chứng từ.</td><td>Chọn Tự động gợi ý để phần mềm đề xuất tài khoản hoặc Nhập thủ công để tự lựa chọn.</td></tr><tr><td><strong>Yêu cầu cân đối</strong></td><td>Kiểm tra tính cân đối giữa tổng phát sinh Nợ và tổng phát sinh Có trước khi lưu.</td><td>Bật để yêu cầu chứng từ phải cân đối trước khi lưu.</td></tr><tr><td><strong>Cho phép số tiền âm</strong></td><td>Cho phép nhập số tiền âm trên chứng từ kế toán.</td><td>Bật nếu nghiệp vụ có nhu cầu sử dụng số tiền âm; tắt nếu không cho phép.</td></tr><tr><td><strong>Enter để chuyển dòng</strong></td><td>Cho phép sử dụng phím Enter để chuyển đến dòng nhập liệu tiếp theo.</td><td>Bật để thao tác nhập chứng từ nhanh hơn bằng bàn phím.</td></tr><tr><td><strong>Phím mũi tên chuyển ô</strong></td><td>Cho phép sử dụng các phím mũi tên để di chuyển giữa các ô nhập liệu.</td><td>Bật nếu muốn sử dụng phím mũi tên để chuyển vị trí nhập liệu.</td></tr><tr><td><strong>Đồng bộ trạng thái chứng từ con</strong></td><td>Tự động đồng bộ trạng thái ghi sổ của các chứng từ con khi ghi sổ hoặc bỏ ghi sổ chứng từ cha.</td><td>Bật nếu muốn trạng thái chứng từ cha và chứng từ con được đồng bộ.</td></tr><tr><td><strong>Khi chứng từ con lệch trạng thái</strong></td><td>Xác định cách phần mềm xử lý khi trạng thái ghi sổ của chứng từ con không đồng nhất với chứng từ cha.</td><td>Chọn cách xử lý phù hợp. Trên màn hình đang thiết lập là Cảnh báo.</td></tr></tbody></table>

**Giải thích một số tùy chọn quan trọng:**

* **Chế độ gợi ý tài khoản - Tự động gợi ý**: Phần mềm tự động đề xuất tài khoản dựa trên cấu hình và thông tin nghiệp vụ.
* **Yêu cầu cân đối:** Giúp hạn chế tình trạng chứng từ có tổng Nợ và tổng Có không bằng nhau.
* **Đồng bộ trạng thái chứng từ con:** Giúp đảm bảo trạng thái ghi sổ giữa chứng từ tổng hợp và các chứng từ thành phần được thống nhất.

#### 5. Nhóm thuế GTGT

<figure><img src="../.gitbook/assets/Thuế GTGT.png" alt=""><figcaption></figcaption></figure>

\- Nhóm này cho phép thiết lập các thông tin liên quan đến phương pháp tính thuế GTGT, kỳ kê khai và cách làm tròn số tiền thuế.

| **Tên trường**            | **Ý nghĩa**                                                       | **Hướng dẫn sử dụng**                                                         |
| ------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| **Phương pháp tính VAT**  | Xác định phương pháp tính thuế GTGT mà doanh nghiệp áp dụng.      | Chọn Khấu trừ hoặc Trực tiếp tùy theo phương pháp tính thuế của doanh nghiệp. |
| **Kỳ kê khai thuế GTGT**  | Xác định chu kỳ kê khai thuế GTGT của doanh nghiệp.               | Chọn Theo tháng hoặc Theo quý.                                                |
| **Giá bao gồm VAT**       | Xác định giá nhập liệu đã bao gồm thuế GTGT hay chưa.             | Chọn Giá chưa bao gồm VAT hoặc Giá đã bao gồm VAT.                            |
| **Quy tắc làm tròn thuế** | Xác định phạm vi thực hiện làm tròn số tiền thuế GTGT.            | Chọn Từng dòng hoặc Tổng chứng từ.                                            |
| **Độ chính xác làm tròn** | Xác định số chữ số thập phân được giữ lại khi thực hiện làm tròn. | Nhập hoặc chọn số chữ số thập phân theo nhu cầu.                              |

#### 6. Nhóm tác vụ mở rộng

<figure><img src="../.gitbook/assets/Tác vụ mở rộng.png" alt=""><figcaption></figcaption></figure>

\- Nhóm này cung cấp các chức năng thiết lập chuyên sâu liên quan đến các nghiệp vụ kế toán như kê khai thuế, khấu hao tài sản, phân bổ chi phí, xử lý chênh lệch tỷ giá và khóa sổ kế toán.

| **Tên chức năng**       | **Ý nghĩa**                                                                                                                    | **Hướng dẫn sử dụng**                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| **Kỳ kê khai thuế**     | Thiết lập kỳ kê khai thuế theo tháng, quý hoặc năm, phục vụ việc theo dõi và thực hiện nghĩa vụ kê khai thuế của doanh nghiệp. | Chọn chức năng để thiết lập kỳ kê khai thuế phù hợp với doanh nghiệp.                  |
| **Khấu hao và phân bổ** | Thiết lập các quy tắc liên quan đến việc tính khấu hao tài sản cố định, phân bổ công cụ dụng cụ và chi phí trả trước.          | Chọn chức năng để khai báo các quy tắc khấu hao và phân bổ áp dụng trong doanh nghiệp. |
| **Chênh lệch tỷ giá**   | Thiết lập các quy tắc đánh giá và hạch toán chênh lệch tỷ giá phát sinh trong quá trình sử dụng ngoại tệ.                      | Chọn chức năng để thiết lập cách xử lý chênh lệch tỷ giá trong kỳ và cuối kỳ.          |
| **Khóa sổ**             | Thiết lập quy trình khóa sổ kế toán, các điều kiện và quy tắc kiểm tra trước khi thực hiện khóa sổ.                            | Chọn chức năng để thiết lập các điều kiện kiểm tra và quy trình khóa sổ kế toán.       |

{% hint style="danger" %}
<mark style="color:$danger;">**Lưu ý:**</mark> <mark style="color:$danger;"></mark><mark style="color:$danger;">Các chức năng trong nhóm Tác vụ mở rộng có màn hình thiết lập riêng. Cần truy cập từng chức năng để khai báo và lưu thông tin theo nhu cầu quản lý của doanh nghiệp.</mark>
{% endhint %}

**Sau khi hoàn tất các thiết lập, thực hiện:**

1. Kiểm tra lại toàn bộ thông tin đã cấu hình.
2. Nếu xuất hiện thông báo Có thay đổi chưa lưu, cần lưu lại các thay đổi trước khi rời khỏi màn hình.![](../.gitbook/assets/image.png)
3. Nhấn nút **Lưu** (<mark style="color:red;">**Phím tắt Ctrl + S**</mark>) ở góc dưới bên phải để ghi nhận các thiết lập.
4. Khi muốn khôi phục các thông tin đã lưu trước đó, có thể sử dụng chức năng **Đặt lại** theo thiết kế của phần mềm.

{% hint style="danger" %}
<mark style="color:$danger;">**Lưu ý khi thay đổi cài đặt:**</mark>

<mark style="color:$danger;">Một số thiết lập như chế độ kế toán, tài khoản mặc định, phương pháp tính giá xuất kho và phương pháp tính thuế có thể ảnh hưởng đến quá trình hạch toán và xử lý dữ liệu. cần kiểm tra kỹ trước khi thay đổi để tránh ảnh hưởng đến số liệu kế toán đã ghi nhận.</mark>
{% endhint %}
