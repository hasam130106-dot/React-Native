# BÀI 02 – QUẢN LÝ SỔ ĐIỂM SINH VIÊN

## 1. Giới thiệu

Xây dựng ứng dụng quản lý sổ điểm sinh viên bằng React Native và Expo.

Ứng dụng cho phép người dùng thêm môn học, nhập điểm số, xem danh sách môn học, tính điểm trung bình và lưu dữ liệu để sử dụng khi mở lại ứng dụng.

## 2. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- FlatList
- Modal
- AsyncStorage
- useState, useEffect

## 3. Cấu trúc chương trình

```text
ScoreManagerApp/
├── App.js
├── package.json
└── components/
    ├── Header.js
    ├── SubjectItem.js
    └── AddSubjectModal.js
```

## 4. Chức năng chính

- Hiển thị tiêu đề ứng dụng.
- Hiển thị danh sách môn học và điểm số bằng FlatList.
- Thêm môn học mới bằng Modal.
- Nhập tên môn học và điểm số từ 0 đến 10.
- Tự động tính điểm trung bình.
- Hiển thị tổng số môn học.
- Lưu dữ liệu bằng AsyncStorage.
- Tự động tải dữ liệu khi mở lại ứng dụng.

## 5. Mô tả các Component

**App.js**

- Quản lý dữ liệu môn học.
- Xử lý thêm môn học.
- Tính điểm trung bình.
- Lưu và đọc dữ liệu bằng AsyncStorage.
- Kết nối các component.

**Header.js**

- Hiển thị tiêu đề Sổ Điểm Sinh Viên.
- Hiển thị nội dung giới thiệu ứng dụng.

**SubjectItem.js**

- Hiển thị tên môn học.
- Hiển thị điểm số tương ứng.

**AddSubjectModal.js**

- Tạo cửa sổ nhập thông tin môn học.
- Cho phép nhập tên môn và điểm.
- Có nút Lưu và Đóng.

## 6. Hình ảnh giao diện

### Ảnh 1: Giao diện chính

<img width="321" height="622" alt="image" src="https://github.com/user-attachments/assets/3ece2227-ca7b-4fbe-83cb-b7147ab83577" />


### Ảnh 2: Giao diện thêm môn học

<img width="331" height="631" alt="image" src="https://github.com/user-attachments/assets/de9111a7-2e75-4ff7-8db9-5e42b4ec3c4f" />


### Ảnh 3: Danh sách môn học và điểm số

<img width="327" height="637" alt="image" src="https://github.com/user-attachments/assets/1a1943ce-c3c1-4a12-947e-f2b6e8612c15" />


### Ảnh 4: Kết quả tính điểm trung bình

<img width="292" height="142" alt="image" src="https://github.com/user-attachments/assets/a28014cc-8426-4568-8919-f0ac20ce3e88" />


## 7. Link ứng dụng Expo

https://snack.expo.dev/@sam79vs/so-diem-sinh-vien

## 8. Kết luận

Ứng dụng đã xây dựng được các chức năng quản lý sổ điểm sinh viên cơ bản. Qua bài thực hành, em hiểu cách sử dụng FlatList, Modal, AsyncStorage và cách chia giao diện thành các Component trong React Native.
