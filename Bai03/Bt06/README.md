 
# BÀI 06 – OFFLINENOTEAPP

## 1. Giới thiệu
**Tên ứng dụng:** OfflineNoteApp

Ứng dụng ghi chú được xây dựng bằng React Native và Expo. Ứng dụng cho phép người dùng tạo, chỉnh sửa, xóa, tìm kiếm và phân loại ghi chú. Dữ liệu được lưu lại để sử dụng khi mở ứng dụng lần sau.

## 2. Link ứng dụng Expo
- **Tên bài nộp:** OfflineNoteApp
https://snack.expo.dev/@sam79vs/offlinenoteapp

## 3. Các chức năng chính
- Thêm ghi chú mới.
- Chỉnh sửa và xóa ghi chú.
- Tìm kiếm ghi chú.
- Phân loại ghi chú thường và quan trọng.
- Tự động lưu dữ liệu bằng AsyncStorage.
- Lưu bản nháp khi ứng dụng chuyển sang Background.
- Khôi phục dữ liệu khi mở lại ứng dụng.
- Sao chép nội dung ghi chú.
- Dán nội dung từ Clipboard.
- Vuốt sang trái để xóa, vuốt sang phải để đánh dấu quan trọng.
- Hiển thị hộp thoại xác nhận trước khi xóa.

## 4. Các API sử dụng

| API | Chức năng |
|---|---|
| AsyncStorage | Lưu và đọc dữ liệu ghi chú |
| AppState | Theo dõi trạng thái ứng dụng |
| Clipboard | Sao chép và dán nội dung |
| Keyboard | Ẩn bàn phím khi cần |
| PanResponder | Xử lý thao tác vuốt |
| Alert | Hiển thị thông báo |

## 5. Các Component trong ứng dụng

### 5.1. Header
Hiển thị tên ứng dụng OfflineNoteApp.


### 5.2. SearchBar
Cho phép nhập từ khóa để tìm kiếm ghi chú.



### 5.3. CategoryMenu
Hiển thị các mục Tất cả, Bình thường và Quan trọng.



### 5.4. NoteCard
Hiển thị thông tin từng ghi chú và các nút Sao chép, Sửa, Xóa. Hỗ trợ thao tác vuốt.



### 5.5. NoteForm
Hiển thị biểu mẫu nhập tiêu đề, nội dung và các nút Dán, Lưu, Hủy.


## 6. Hình ảnh giao diện ứng dụng

### Giao diện chính
<img width="330" height="637" alt="image" src="https://github.com/user-attachments/assets/0055b269-4153-48e9-abd2-b871560eb8a7" />


### Giao diện thêm ghi chú
<img width="314" height="474" alt="image" src="https://github.com/user-attachments/assets/8cb50e0e-5d24-47dd-afb7-919ca3733c37" />


### Giao diện ghi chú sau khi lưu
<img width="336" height="637" alt="image" src="https://github.com/user-attachments/assets/255df98a-047b-48dd-b3d5-9dba145f342f" />


### Giao diện xác nhận xóa
<img width="320" height="597" alt="image" src="https://github.com/user-attachments/assets/fb73fa35-f00f-4b2d-95a0-2970fb699580" />


## 7. Cấu trúc thư mục

```text
Bt06/
├── App.js
├── components/
│   ├── Header.js
│   ├── SearchBar.js
│   ├── CategoryMenu.js
│   ├── NoteCard.js
    └── NoteForm.js


## 8. Kết luận
Ứng dụng OfflineNoteApp giúp người dùng quản lý ghi chú thuận tiện. Qua bài thực hành, em đã sử dụng các API của React Native và Expo để xử lý lưu trữ dữ liệu, Clipboard, trạng thái ứng dụng, bàn phím và thao tác vuốt.

