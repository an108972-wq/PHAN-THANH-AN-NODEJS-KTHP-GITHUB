# TravelMate - Quản lý đồ dùng du lịch

Ứng dụng web Node.js để quản lý vali đồ dùng khi đi du lịch.

## Cài đặt

1. Cài đặt dependencies:
   ```bash
   npm install
   ```

2. Chạy server:
   ```bash
   npm run dev
   ```

   Hoặc dùng VS Code Tasks: Ctrl+Shift+P > "Tasks: Run Task" > "Run TravelMate Server"

3. Truy cập: http://localhost:3000

## Tính năng

- Đăng ký/đăng nhập tài khoản
- Quản lý danh sách đồ dùng (thêm, sửa, xóa)
- Phân loại đồ dùng (Cá nhân, Công nghệ, Quần áo, Giấy tờ)
- Phân trang
- In danh sách (cho du lịch)

## Cấu trúc

- `src/app.js`: Main app
- `src/routes/`: API routes
- `src/controllers/`: Business logic
- `src/services/`: Data services
- `src/views/`: EJS templates
- `src/public/`: Static files

## Database

Hiện dùng JSON file (`src/database.json`). Để production, chuyển sang MongoDB.