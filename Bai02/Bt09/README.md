# BÀI 09 – XÂY DỰNG ỨNG DỤNG FLASHCARD

## 1. Giới thiệu

Xây dựng ứng dụng học từ vựng tiếng Anh bằng React Native và Expo.

Ứng dụng giúp người dùng ghi nhớ từ vựng thông qua thẻ Flashcard, xem nghĩa tiếng Việt và theo dõi tiến độ học tập.

## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- React Hooks (useState)

## 3. Các chức năng chính

- **Màn hình bắt đầu:** Hiển thị bộ từ vựng English Vocabulary.
- **Thẻ Flashcard:** Hiển thị từ tiếng Anh và nghĩa tiếng Việt.
- **Thanh tiến độ:** Theo dõi số lượng từ đã học.
- **Nút Đã nhớ:** Đánh dấu từ vựng đã ghi nhớ.
- **Nút Cần ôn tập:** Đánh dấu từ vựng cần học lại.
- **Nút Quay lại:** Trở về từ vựng trước đó.
- **Nút Tiếp theo:** Chuyển sang từ vựng tiếp theo.
- **Màn hình kết quả:** Tổng kết số từ đã nhớ và số từ cần ôn tập.
- **Học lại:** Cho phép bắt đầu lại bộ từ vựng.

## 4. Cấu trúc thư mục

```text
Bt09/
├── components/
│   ├── DeckCard.js
│   ├── Flashcard.js
│   ├── ProgressBar.js
│   ├── StudyControls.js
│   └── ResultSummary.js
├── App.js
└── README.md
```

## 5. Mô tả chức năng các file

| File | Chức năng |
|---|---|
| App.js | Quản lý dữ liệu và trạng thái học tập |
| DeckCard.js | Hiển thị bộ từ vựng |
| Flashcard.js | Hiển thị từ tiếng Anh và nghĩa tiếng Việt |
| ProgressBar.js | Hiển thị tiến độ học |
| StudyControls.js | Các nút điều khiển học tập |
| ResultSummary.js | Hiển thị kết quả sau khi học |

## 6. Giao diện ứng dụng

### Màn hình học từ vựng

<img width="325" height="629" alt="image" src="https://github.com/user-attachments/assets/e14cfcbf-c301-4ceb-a4e4-43c0be6c7567" />


### Mô tả giao diện

- Tiêu đề FLASHCARD.
- Thanh tiến độ học tập.
- Thẻ từ vựng.
- Các nút Đã nhớ, Cần ôn tập, Quay lại và Tiếp theo.
 <img width="316" height="619" alt="image" src="https://github.com/user-attachments/assets/19013c16-2142-42cc-a811-36caf415dad0" />


## 7. Link chạy ứng dụng Expo

https://snack.expo.dev/@sam79vs/flashcardapp

## 8. Kết luận

Ứng dụng Flashcard giúp người dùng học và ghi nhớ từ vựng tiếng Anh dễ dàng. Qua bài thực hành, em đã sử dụng React Native, chia giao diện thành các component và quản lý trạng thái bằng useState.
