# BÀI 03 – THIẾT KẾ GIAO DIỆN RESPONSIVE VỚI REACT NATIVE

## 1. Giới thiệu

Xây dựng ứng dụng bán hàng SÂM STORE bằng React Native và Expo.

Ứng dụng hiển thị danh sách 6 sản phẩm và tự động thay đổi số cột theo kích thước màn hình.

## 2. Chức năng chính

- Hiển thị chiều rộng và chiều cao màn hình.
- Xác định màn hình ngang hoặc dọc.
- Hiển thị danh sách 6 sản phẩm.
- Màn hình nhỏ hiển thị 1 cột.
- Màn hình vừa hiển thị 2 cột.
- Màn hình rộng hiển thị 3 cột.
- Tự động cập nhật giao diện khi thay đổi kích thước cửa sổ.
- Mỗi sản phẩm được xây dựng bằng Component `ProductCard`.

## 3. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- FlatList
- useWindowDimensions

## 4. Cấu trúc thư mục

```text
Bai03/
│
├── App.js
├── components/
│   └── ProductCard.js
└── README.md
```

## 5. Giao diện ứng dụng

### Giao diện màn hình rộng

<img width="921" height="638" alt="image" src="https://github.com/user-attachments/assets/8ec8696d-c4ff-4255-9208-4403e00d4bc3" />


### Giao diện màn hình vừa

<img width="772" height="645" alt="image" src="https://github.com/user-attachments/assets/11f1ed5a-8ed8-4ce7-a578-12239a947636" />


### Giao diện màn hình nhỏ

<img width="295" height="639" alt="image" src="https://github.com/user-attachments/assets/ed6bb423-d2d6-434e-acb6-78d2a9af3000" />


### Giao diện hiển thị thông tin kích thước

<img width="641" height="640" alt="image" src="https://github.com/user-attachments/assets/72263b72-4296-41c5-9b87-473fd6f4f5b0" />


## 6. Kết quả

Ứng dụng đã thực hiện được các yêu cầu:

- Hiển thị đầy đủ danh sách sản phẩm.
- Tự động thay đổi số cột theo kích thước màn hình.
- Cập nhật chiều rộng, chiều cao và hướng màn hình.
- Tách giao diện sản phẩm thành Component riêng.

## 7. Liên kết Expo

https://snack.expo.dev/@sam79vs/screenapp
