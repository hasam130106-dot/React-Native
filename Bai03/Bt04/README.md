# BÀI 04 – XÂY DỰNG ỨNG DỤNG PROFILEAPP

## 1. Giới thiệu

Xây dựng ứng dụng quản lý hồ sơ sinh viên bằng React Native và Expo.

Ứng dụng cho phép nhập, lưu trữ, cập nhật và xóa thông tin cá nhân của sinh viên.

## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- AsyncStorage

## 3. Chức năng ứng dụng

- Nhập mã sinh viên, họ tên, lớp, email và sở thích.
- Kiểm tra thông tin bắt buộc trước khi lưu.
- Lưu dữ liệu bằng AsyncStorage.
- Tự động đọc dữ liệu đã lưu khi mở ứng dụng.
- Cập nhật thông tin sinh viên.
- Xóa hồ sơ.
- Hiển thị hộp thoại xác nhận trước khi xóa.

## 4. Giao diện ứng dụng

### Giao diện chính

<img width="326" height="649" alt="image" src="https://github.com/user-attachments/assets/fb362bdb-a85a-43f9-a9f2-2d59d1c582a5" />


### Giao diện nhập thông tin

<img width="328" height="637" alt="image" src="https://github.com/user-attachments/assets/4a12d079-66f2-4397-bfc1-8943791bc17b" />


### Giao diện thông báo lưu thành công

<img width="334" height="629" alt="image" src="https://github.com/user-attachments/assets/019ba953-d46c-44aa-8192-7c1ae3f19097" />


### Giao diện xác nhận xóa

<img width="344" height="635" alt="image" src="https://github.com/user-attachments/assets/0e4b7aca-f720-4583-a621-be8dfa17c295" />


### Giao diện sau khi xóa

<img width="332" height="630" alt="image" src="https://github.com/user-attachments/assets/1f46162c-99c7-45c1-a152-960a8ab9faa7" />


## 5. Các thành phần và xử lý chính

- `useState`: Quản lý dữ liệu nhập và trạng thái hộp thoại.
- `useEffect`: Tự động đọc dữ liệu khi ứng dụng khởi động.
- `TextInput`: Nhập thông tin sinh viên.
- `TouchableOpacity`: Thực hiện thao tác lưu và xóa.
- `Modal`: Hiển thị hộp thoại xác nhận xóa và thông báo.
- `AsyncStorage.setItem()`: Lưu thông tin.
- `AsyncStorage.getItem()`: Đọc thông tin.
- `AsyncStorage.removeItem()`: Xóa thông tin.

## 6. Link ứng dụng Expo


https://snack.expo.dev/@sam79vs/profileapp
## 7. Kết luận

Ứng dụng ProfileApp hoàn thành các chức năng quản lý hồ sơ sinh viên, sử dụng AsyncStorage để lưu trữ dữ liệu và Modal để xác nhận thao tác xóa.
