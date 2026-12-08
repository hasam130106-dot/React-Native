
# BÀI TẬP – XÂY DỰNG ỨNG DỤNG SETTINGS APP

## 1. Giới thiệu
Xây dựng ứng dụng cài đặt bằng React Native, cho phép người dùng quản lý thông tin cá nhân và tùy chỉnh giao diện ứng dụng. Các cấu hình được lưu bằng AsyncStorage để tự động khôi phục khi mở lại ứng dụng.

## 2. Các chức năng chính

- Thiết kế giao diện nhập họ tên và email.
- Cho phép lựa chọn ngôn ngữ Tiếng Việt hoặc English.
- Cho phép thay đổi cỡ chữ.
- Chuyển đổi giao diện sáng và tối.
- Bật/tắt thông báo bằng Switch.
- Lưu toàn bộ cấu hình bằng AsyncStorage.
- Tự động đọc và khôi phục cấu hình khi mở lại ứng dụng.
- Khôi phục toàn bộ cài đặt về mặc định.
- Hiển thị hộp thoại xác nhận trước khi khôi phục.
- Có hai lựa chọn HỦY và ĐỒNG Ý trong hộp thoại.

## 3. Công nghệ và thư viện sử dụng

- React Native
- Expo
- JavaScript
- @react-native-async-storage/async-storage

## 4. Giao diện ứng dụng

### 4.1. Màn hình giao diện
<img width="327" height="523" alt="image" src="https://github.com/user-attachments/assets/68edb625-6c7d-4121-8659-ba6de49a542c" />   <img width="282" height="596" alt="image" src="https://github.com/user-attachments/assets/90136efc-e993-4f95-8d7a-8af5b68479a5" />

 ## Giao diện tối:
 
 <img width="314" height="642" alt="image" src="https://github.com/user-attachments/assets/7306e872-6dfe-4b60-98f7-8faec93af91d" />



### 4.2. Hộp thoại xác nhận khôi phục

<img width="323" height="626" alt="image" src="https://github.com/user-attachments/assets/bf00a8db-5290-43f6-94f7-0243b2082485" />


## 5. Kiểm thử ứng dụng

- Thay đổi họ tên và email.
- Thay đổi ngôn ngữ và cỡ chữ.
- Bật/tắt giao diện tối và thông báo.
- Đóng ứng dụng và mở lại để kiểm tra dữ liệu đã lưu.
- Nhấn khôi phục mặc định để kiểm tra hộp thoại xác nhận.
- Chọn HỦY để giữ nguyên cấu hình.
- Chọn ĐỒNG Ý để đưa cấu hình về mặc định.
- 
Link expo: https://snack.expo.dev/@sam79vs/-settingsapp
## 6. Kết quả
Ứng dụng hoàn thành các chức năng cài đặt, lưu trữ, khôi phục dữ liệu và xác nhận đặt lại cấu hình theo yêu cầu bài thực hành.
