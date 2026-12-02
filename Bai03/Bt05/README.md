# BÀI 03 – DEVICE STATE APP

## 1. Giới thiệu

Xây dựng ứng dụng theo dõi trạng thái thiết bị bằng React Native và Expo.

Ứng dụng giúp kiểm tra trạng thái hoạt động, kết nối mạng và ghi lại lịch sử thay đổi của ứng dụng.

## 2. Chức năng chính

- Hiển thị trạng thái hoạt động của ứng dụng.
- Kiểm tra trạng thái kết nối mạng.
- Hiển thị loại kết nối mạng.
- Màu xanh khi có mạng, màu đỏ khi mất mạng.
- Ghi nhận thời gian chuyển Background và Foreground.
- Hiển thị lịch sử 5 sự kiện gần nhất.
- Tự động cập nhật và hủy Listener khi Component bị unmount.

## 3. Công nghệ sử dụng

- React Native
- Expo
- React Hooks (useState, useEffect)
- AppState
- NetInfo

## 4. Link ứng dụng Expo

https://snack.expo.dev/@sam79vs/devicestateapp

## 5. Hình ảnh giao diện

### 5.1. Giao diện chính

<img width="320" height="510" alt="image" src="https://github.com/user-attachments/assets/8dfcf415-a144-40a2-a0b0-21835d5e6ce8" />


### 5.2. Khi có kết nối mạng

<img width="307" height="405" alt="image" src="https://github.com/user-attachments/assets/cfadc47d-30d9-4d62-9ef7-c8dbaeffcf33" />

### 5.3. Khi mất kết nối mạng

<img width="324" height="523" alt="image" src="https://github.com/user-attachments/assets/8bc84ad7-a4b1-4ca2-9b30-ca5d1bc8329b" />


### 5.4. Lịch sử sự kiện

<img width="318" height="625" alt="image" src="https://github.com/user-attachments/assets/b1898921-a979-49da-920d-87390f6f92a8" />


## 6. Cấu trúc thư mục

```text
Bt05/
├── App.js
├── README.md
└── images/
    ├── giaodien.png
    ├── coketnoi.png
    ├── matketnoi.png
    └── lichsu.png
```

## 7. Kết luận

Ứng dụng DeviceStateApp đã thực hiện các chức năng theo dõi trạng thái hoạt động, kết nối mạng và lịch sử sự kiện. Qua bài thực hành, em hiểu thêm cách sử dụng API trong React Native để theo dõi trạng thái thiết bị.

