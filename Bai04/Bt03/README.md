
# BÀI 04 - BT03: STUDENT APP

## 1. Giới thiệu

**Tên ứng dụng:** StudentApp

StudentApp là ứng dụng quản lý sinh viên được xây dựng bằng React Native và Expo SQLite. Ứng dụng cho phép quản lý lớp học, sinh viên, tìm kiếm, lọc, sắp xếp và thống kê kết quả học tập.

## 2. Công nghệ sử dụng

- React Native
- Expo
- Expo SQLite
- JavaScript
- SQL
- React Hooks (useState, useEffect, useCallback)

## 3. Các chức năng chính

### 3.1. Quản lý lớp học
- Thêm lớp học mới.
- Sửa tên lớp học.
- Xóa lớp học.
- Hiển thị danh sách lớp học.

### 3.2. Quản lý sinh viên
- Thêm sinh viên mới.
- Chỉnh sửa thông tin sinh viên.
- Xóa sinh viên.
- Hiển thị danh sách sinh viên.
- Lưu thông tin sinh viên vào cơ sở dữ liệu.

### 3.3. Tìm kiếm và sắp xếp
- Tìm kiếm sinh viên theo mã sinh viên.
- Tìm kiếm theo họ và tên.
- Lọc sinh viên theo lớp.
- Sắp xếp theo họ tên.
- Sắp xếp theo điểm.

### 3.4. Thống kê
- Thống kê số lượng sinh viên từng lớp.
- Tính điểm trung bình của từng lớp.

### 3.5. Kiểm tra dữ liệu
- Không cho phép bỏ trống thông tin.
- Kiểm tra email hợp lệ.
- Kiểm tra số điện thoại.
- Điểm phải nằm trong khoảng từ 0 đến 10.
- Không cho phép trùng mã sinh viên.

## 4. Thiết kế cơ sở dữ liệu

Sử dụng thư viện Expo SQLite để tạo và quản lý cơ sở dữ liệu.

### Bảng classes

| Tên trường | Kiểu dữ liệu |
|---|---|
| id | INTEGER PRIMARY KEY |
| name | TEXT |

### Bảng students

| Tên trường | Kiểu dữ liệu |
|---|---|
| id | INTEGER PRIMARY KEY |
| class_id | INTEGER |
| code | TEXT UNIQUE |
| fullname | TEXT |
| email | TEXT |
| phone | TEXT |
| score | REAL |

**Quan hệ:** Một lớp học có nhiều sinh viên. Trường `class_id` trong bảng students liên kết với `id` trong bảng classes.

## 5. Cấu trúc thư mục

```text
Bt03/
│
├── database/
│   └── database.js
│
├── App.js
├── app.json
├── package.json
└── README.md
```

## 6. Một số hình ảnh giao diện ứng dụng

### 6.1. Giao diện chính

<img width="376" height="667" alt="image" src="https://github.com/user-attachments/assets/1221966e-d6bf-4b12-981c-2e40915a61ba" />

<img width="404" height="595" alt="image" src="https://github.com/user-attachments/assets/6ae59f00-bcf4-478b-8abf-7ea439ea0ea9" />



### 6.2. Giao diện thêm sinh viên

<img width="1023" height="743" alt="image" src="https://github.com/user-attachments/assets/5e8ccd2a-e161-49a2-91cb-ae58ef611973" />


### 6.3. Danh sách sinh viên

<img width="343" height="649" alt="image" src="https://github.com/user-attachments/assets/84b7fc33-8595-4eeb-8afa-f38b121e7bee" />


### 6.4. Quản lý lớp học

<img width="352" height="618" alt="image" src="https://github.com/user-attachments/assets/c2762aaf-6c83-465e-b9bd-a58f99e58c19" />


### 6.5. Giao diện thống kê

<img width="347" height="535" alt="image" src="https://github.com/user-attachments/assets/235cb875-a837-40ce-afaa-4d1a25009952" />


### 6.6. Chức năng tìm kiếm và lọc

<img width="349" height="592" alt="image" src="https://github.com/user-attachments/assets/d79b4ba6-be9e-4474-905d-ffdec4dc310c" />


## 7. Cài đặt và chạy ứng dụng

Bước 1: Cài đặt thư viện:

```bash
npx expo install expo-sqlite
```

Bước 2: Chạy ứng dụng:

```bash
npx expo start
```

Bước 3: Quét mã QR bằng Expo Go hoặc chạy trên môi trường phù hợp.

## 8. Kiểm thử

- Cơ sở dữ liệu có 3 lớp học ban đầu.
- Có 20 sinh viên mẫu.
- Kiểm tra thêm, sửa, xóa sinh viên.
- Kiểm tra thêm, sửa, xóa lớp học.
- Kiểm tra tìm kiếm và lọc sinh viên.
- Kiểm tra sắp xếp theo tên và điểm.
- Kiểm tra chức năng thống kê.
- Kiểm tra dữ liệu sau khi khởi động lại ứng dụng.

## 9. Link ứng dụng Expo

**Tên ứng dụng:** StudentApp

Link Expo Snack/Expo Project:

https://snack.expo.dev/@sam79vs/studentapp

## 10. Link GitHub

**Repository:** React-Native / Bai04 / Bt03

Link GitHub Bt03:https://github.com/hasam130106-dot/React-Native/tree/main/Bai04/Bt03



---

**KẾT THÚC BÀI THỰC HÀNH 04 - BT03**

