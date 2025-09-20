# Hướng dẫn sử dụng App Quản lý Products & Suppliers

App này giúp bạn quản lý **sản phẩm (Products)** và **nhà cung cấp (Suppliers)** qua giao diện web đơn giản.

---

## 1. Trang chủ

- Khi mở app, bạn có thể truy cập các trang chính:
  - **/products** – xem danh sách sản phẩm
  - **/suppliers** – xem danh sách nhà cung cấp

---

## 2. Quản lý Products

### Xem danh sách sản phẩm
- Truy cập: `/products`
- Hiển thị các thông tin: tên, giá, số lượng, nhà cung cấp

### Thêm sản phẩm mới
- Truy cập: `/products/new`
- Nhập các thông tin:
  - Tên sản phẩm
  - Giá
  - Số lượng
  - Chọn nhà cung cấp từ danh sách
- Nhấn **Lưu** để thêm sản phẩm

### Chỉnh sửa sản phẩm
- Truy cập: `/products/:id/edit` (nhấn nút “Sửa” trên danh sách)
- Thay đổi thông tin cần thiết, nhấn **Lưu**

### Xóa sản phẩm
- Trên danh sách sản phẩm, nhấn **Xóa** tương ứng sản phẩm muốn xóa
- Xác nhận để xóa sản phẩm

---

## 3. Quản lý Suppliers

### Xem danh sách nhà cung cấp
- Truy cập: `/suppliers`
- Hiển thị các thông tin: tên, địa chỉ, số điện thoại

### Thêm nhà cung cấp mới
- Truy cập: `/suppliers/new`
- Nhập các thông tin:
  - Tên nhà cung cấp
  - Địa chỉ
  - Số điện thoại
- Nhấn **Lưu** để thêm nhà cung cấp

### Chỉnh sửa nhà cung cấp
- Truy cập: `/suppliers/:id/edit` (nhấn nút “Sửa” trên danh sách)
- Thay đổi thông tin cần thiết, nhấn **Lưu**

### Xóa nhà cung cấp
- Trên danh sách nhà cung cấp, nhấn **Xóa**
- Xác nhận để xóa nhà cung cấp

---

## 4. Ghi chú

- Khi thêm sản phẩm, **bắt buộc chọn nhà cung cấp** từ danh sách đã có
- App tự động lưu tất cả thay đổi vào cơ sở dữ liệu
- Giao diện đơn giản, dễ sử dụng cho sinh viên hoặc quản lý cơ bản
