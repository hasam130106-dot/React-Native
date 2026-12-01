
# BÀI TẬP 02 – XÂY DỰNG ỨNG DỤNG REACT NATIVE

# SÂM STORE – ỨNG DỤNG BÁN TRANG SỨC VÀNG 

## 1. Giới thiệu

SÂM STORE là ứng dụng bán trang sức vàng nam được xây dựng bằng React Native và Expo. Ứng dụng cung cấp giao diện mua sắm đơn giản, giúp người dùng xem sản phẩm, xem chi tiết, thêm sản phẩm vào giỏ hàng và thực hiện thanh toán giả lập.

## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- Redux Toolkit
- React Redux
- React Native Components

## 3. Các chức năng chính

- Hiển thị danh sách 8 sản phẩm trang sức vàng nam.
- Hiển thị hình ảnh, tên, giá và mô tả sản phẩm.
- Xem chi tiết sản phẩm.
- Thêm sản phẩm vào giỏ hàng.
- Tăng và giảm số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Tính tổng số lượng và tổng tiền.
- Quản lý giỏ hàng bằng Redux.
- Thanh toán giả lập.
- Hiển thị thông báo đặt hàng thành công.
- Xóa giỏ hàng sau khi hoàn tất thanh toán.

## 4. Danh sách sản phẩm

1. Dây chuyền vàng nam.
2. Nhẫn vàng nam.
3. Lắc tay vàng.
4. Đồng hồ vàng.
5. Bông tai vàng.
6. Mặt dây chuyền vàng.
7. Nhẫn vàng trơn.
8. Vòng tay vàng nam.

## 5. Cấu trúc thư mục

```text
SÂM-STORE/
│
├── App.js
│
├── components/
│   ├── ProductCard.js
│   ├── ProductDetail.js
│   ├── CartItem.js
│   ├── CartBadge.js
│   └── CartSummary.js
│
├── redux/
│   ├── store.js
│   └── cartSlice.js
│
└── README.md
```

## 6. Mô tả chức năng các thành phần

- **App.js:** Quản lý giao diện chính, danh sách sản phẩm, giỏ hàng và thanh toán.
- **ProductCard.js:** Hiển thị thông tin sản phẩm.
- **ProductDetail.js:** Hiển thị chi tiết sản phẩm.
- **CartItem.js:** Hiển thị sản phẩm trong giỏ hàng.
- **CartBadge.js:** Hiển thị số lượng sản phẩm trong giỏ.
- **CartSummary.js:** Thành phần tổng kết giỏ hàng (có thể giữ trong dự án nếu còn sử dụng).
- **store.js:** Khởi tạo Redux Store.
- **cartSlice.js:** Quản lý trạng thái giỏ hàng.

## 7. Hình ảnh giao diện ứng dụng

### 7.1. Màn hình trang chủ

<img width="332" height="639" alt="image" src="https://github.com/user-attachments/assets/84a45332-a402-475f-841d-6c5e99973b8d" />


### 7.2. Màn hình chi tiết sản phẩm

<img width="530" height="566" alt="image" src="https://github.com/user-attachments/assets/4727db9d-d8e8-4773-b620-bf5aeb0b3096" />


### 7.3. Màn hình giỏ hàng

<img width="321" height="556" alt="image" src="https://github.com/user-attachments/assets/966effdb-c924-43ed-808a-c0b35ef9e1f2" />


### 7.4. Màn hình thanh toán thành công

<img width="334" height="584" alt="image" src="https://github.com/user-attachments/assets/bf7d6b45-8433-411a-87fb-b5e6ff02757b" />


## 8. Link chạy ứng dụng Expo

https://snack.expo.dev/@sam79vs/shoppingapp

## 9. Kết luận

Ứng dụng SÂM STORE giúp thực hành xây dựng ứng dụng mua sắm bằng React Native, sử dụng các component để thiết kế giao diện và Redux để quản lý trạng thái giỏ hàng. Qua bài tập, em hiểu thêm về cách hiển thị danh sách sản phẩm, xử lý sự kiện, quản lý dữ liệu và xây dựng chức năng thanh toán giả lập.
