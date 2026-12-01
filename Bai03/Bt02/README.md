# BÀI 03 – SỬ DỤNG CLIPBOARD API

## 1. Giới thiệu

Xây dựng ứng dụng quản lý văn bản bằng React Native và Expo.

Ứng dụng sử dụng Clipboard API để thực hiện sao chép, dán và xóa nội dung văn bản.

## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- Expo Clipboard API

## 3. Giao diện ứng dụng

### Giao diện chính

Ứng dụng có giao diện đơn giản, gồm ô nhập văn bản, số ký tự, các nút chức năng và khu vực hiển thị nội dung đã dán.

<img width="327" height="635" alt="image" src="https://github.com/user-attachments/assets/87b692cb-32d6-4f85-87ce-b04f51bb2039" />


## 4. Các chức năng chính

- **Nhập văn bản:** Cho phép người dùng nhập nội dung.
- **Sao chép:** Sao chép nội dung vào Clipboard.
- **Dán:** Lấy nội dung đã sao chép và hiển thị lên ứng dụng.
- **Xóa:** Xóa nội dung nhập và kết quả.
- **Đếm ký tự:** Hiển thị số ký tự đang nhập.
- **Kiểm tra dữ liệu:** Thông báo khi người dùng chưa nhập nội dung.
- **Ẩn bàn phím:** Tự động ẩn bàn phím sau khi sao chép.

## 5. Hình ảnh kết quả

### Chức năng nhập văn bản

<img width="326" height="639" alt="image" src="https://github.com/user-attachments/assets/06bd0da2-bab6-44a9-ac07-8f9a9a5fedee" />


### Chức năng sao chép và dán

<img width="326" height="640" alt="image" src="https://github.com/user-attachments/assets/95870c18-6d2f-4877-a0f6-f46e7f407507" />


### Chức năng xóa

<img width="314" height="639" alt="image" src="https://github.com/user-attachments/assets/a33a37dd-be86-4447-a860-381117961779" />


## 6. Cách chạy ứng dụng

Cài đặt thư viện:

```bash
npx expo install expo-clipboard
```

Khởi chạy ứng dụng:

```bash
npx expo start
```
## Link expo: https://snack.expo.dev/@sam79vs/clipboardapp

## 7. Kết luận

Ứng dụng đã thực hiện các chức năng cơ bản của Clipboard API, giúp người dùng nhập, sao chép, dán và quản lý nội dung văn bản một cách thuận tiện.
