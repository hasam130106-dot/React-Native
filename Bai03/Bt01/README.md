
# BÀI THỰC HÀNH – ỨNG DỤNG QUẢN LÝ THÔNG TIN

## 1. Giới thiệu

Xây dựng ứng dụng quản lý thông tin bằng React Native và Expo.

Ứng dụng cho phép người dùng thực hiện các thao tác lưu thông tin, xóa dữ liệu và thoát ứng dụng thông qua các nút chức năng và hộp thoại xác nhận.

## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- React Hooks (`useState`)
- StyleSheet

## 3. Chức năng ứng dụng

- **Lưu thông tin:** Hiển thị thông báo lưu thành công.
- **Xóa dữ liệu:** Hiển thị hộp thoại xác nhận trước khi xóa.
- **Thoát ứng dụng:** Hiển thị hộp thoại xác nhận thoát.
- **Trạng thái dữ liệu:** Cập nhật nội dung sau mỗi thao tác.
- **Trạng thái hoạt động:** Hiển thị kết quả của từng thao tác.

## 4. Cấu trúc thư mục

```text
MyApp/
├── App.js
├── components/
│   ├── Header.js
│   ├── SaveButton.js
│   ├── DeleteButton.js
│   ├── ExitButton.js
│   └── ConfirmModal.js
└── README.md
```

## 5. Mô tả các Component

| Component | Chức năng |
|---|---|
| App.js | Màn hình chính và quản lý trạng thái |
| Header.js | Hiển thị tiêu đề ứng dụng |
| SaveButton.js | Nút lưu thông tin |
| DeleteButton.js | Nút xóa dữ liệu |
| ExitButton.js | Nút thoát |
| ConfirmModal.js | Hiển thị hộp thoại xác nhận và thông báo |

## 6. Hình ảnh giao diện

### 6.1. Giao diện chính

<img width="319" height="595" alt="image" src="https://github.com/user-attachments/assets/f0f7eb09-16cf-43c9-851d-68ee27e75132" />


### 6.2. Hộp thoại lưu thành công

<img width="332" height="628" alt="image" src="https://github.com/user-attachments/assets/0f32384e-7e42-448f-ad2e-68d887c2f306" />


### 6.3. Hộp thoại xác nhận xóa

<img width="321" height="629" alt="image" src="https://github.com/user-attachments/assets/ed3824a9-d46a-4956-a06b-3dd8f733729b" />


### 6.4. Hộp thoại xác nhận thoát

<img width="337" height="631" alt="image" src="https://github.com/user-attachments/assets/7f5916db-e388-42e3-8f32-3ee26cfab0df" />


### 6.5. Kết quả sau khi xóa dữ liệu

<img width="323" height="600" alt="image" src="https://github.com/user-attachments/assets/691055b1-1940-4e0b-b38a-662edc79c8ff" />


## 7. Cách chạy ứng dụng

Cài đặt thư viện:

```bash
npm install
```

Chạy ứng dụng:

```bash
npx expo start
```

Quét mã QR bằng Expo Go để xem ứng dụng trên điện thoại.

## link expo: https://snack.expo.dev/@sam79vs/allertapp

## 8. Kết luận

Ứng dụng đã xây dựng được giao diện quản lý thông tin với ba chức năng chính: lưu thông tin, xóa dữ liệu và thoát ứng dụng.

Thông qua bài thực hành, em đã hiểu cách chia Component, sử dụng Props, quản lý trạng thái bằng useState và tạo hộp thoại Modal trong React Native.
