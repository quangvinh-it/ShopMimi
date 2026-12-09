# ShopMini - Lab 5

API Express dùng dữ liệu tạm trong bộ nhớ. Khởi động lại server sẽ khôi phục 6 sản phẩm mẫu; MySQL ở Lab 5 chỉ dùng để tạo schema và dữ liệu seed, chưa được kết nối với API.

## Chạy API

Trong thư mục `shop-mini-server`:

```bash
npm install
npm run dev
```

Server chạy tại `http://localhost:4000`. Tạo file `.env` từ `.env.example` nếu chưa có; `.env` và `node_modules` được loại khỏi Git.

## CSDL MySQL

Mở và chạy `database/schema.sql`, sau đó `database/seed.sql` trong MySQL Workbench hoặc phpMyAdmin. Schema tạo 5 bảng (`categories`, `products`, `users`, `orders`, `order_items`); seed tạo 4 danh mục và 12 sản phẩm.

## API

Các request mẫu và kiểm tra mã phản hồi nằm trong `requests.http`. Các API gồm:

- `GET /api/health`
- `GET /api/products`, `GET /api/products/:id`
- `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id`
- `PATCH /api/products/:id/stock`
- `GET /api/categories`

CRUD hiện lưu dữ liệu trong bộ nhớ theo yêu cầu Lab 5; kết nối MySQL được thực hiện ở buổi sau.
