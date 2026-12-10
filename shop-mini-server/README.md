# ShopMini API - Lab 6

Express 5 REST API dùng Supabase/PostgreSQL. Giữ các yêu cầu nghiệp vụ Lab 6: lọc/tìm kiếm/phân trang sản phẩm, kiểm tra dữ liệu, xử lý lỗi và đặt/hủy đơn có transaction. Lưu ý tài liệu Lab 6 chấm riêng kết nối MySQL; chọn Supabase nghĩa là tiêu chí pool MySQL không áp dụng.

## Thiết lập Supabase

1. Tạo project Supabase, rồi mở **Project Settings → API**.
2. Điền `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` và `SUPABASE_SECRET_KEY` trong `.env`. Server chỉ sử dụng secret key; không đưa key này vào client hoặc commit `.env`.
3. Trong **SQL Editor**, chạy `database/schema.sql`, sau đó `database/seed.sql`. Schema tạo/cập nhật 5 bảng, cột tìm kiếm không dấu, quyền API và các hàm transaction. Seed có 4 danh mục cùng 12 sản phẩm mẫu và chỉ thêm sản phẩm khi bảng đang trống.
4. Trong `shop-mini-server` chạy:

   ```bash
   npm install
   npm run dev
   ```

Server kiểm tra quyền truy cập bảng `products` trước khi mở `http://localhost:4000`. Frontend Vite chuyển `/api` tới API này.

## API

- `GET /api/health`
- `GET /api/categories`
- `GET /api/products?keyword=ao&categoryId=1&sort=price_asc&page=1&limit=12`
- `GET /api/products/:id`
- `POST /api/products`, `PUT /api/products/:id`, `PATCH /api/products/:id/stock`, `DELETE /api/products/:id`
- `POST /api/orders`, `GET /api/orders?status=pending`, `GET /api/orders/:id`
- `PATCH /api/orders/:id/status`

`requests.http` có các request mẫu cho phân trang, validation, đặt hàng, hết tồn kho và hủy đơn. Hàm RPC trong schema khóa tồn kho, lấy giá từ database và cập nhật đơn/tồn kho nguyên tử.
