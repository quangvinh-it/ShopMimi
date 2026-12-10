export function notFound(req, res) {
  res.status(404).json({
    message: `Không tìm thấy ${req.method} ${req.originalUrl}`,
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err.code === "PGRST202") {
    return res.status(503).json({
      message:
        "Supabase chưa có hàm API cần thiết. Chạy database/schema.sql trong Supabase SQL Editor rồi thử lại.",
    });
  }

  if (err.code === "23503") {
    const details = `${err.message || ""} ${err.details || ""}`;
    const status = details.includes("order_items_product_id_fkey") ? 409 : 400;
    const message =
      status === 409
        ? "Không xóa được vì dữ liệu đang được sử dụng (ví dụ: đã có đơn hàng)"
        : "Dữ liệu tham chiếu không tồn tại (ví dụ: sai categoryId)";
    return res.status(status).json({ message });
  }

  if (err.code === "23505") {
    return res.status(409).json({ message: "Dữ liệu bị trùng" });
  }
  if (err.code === "23514") {
    return res.status(400).json({ message: "Dữ liệu không hợp lệ" });
  }
  const status = err.status || 500;
  if (status === 500) console.error(err);
  const message =
    status === 500
      ? "Lỗi máy chủ, vui lòng thử lại sau"
      : status === 400 && err.type === "entity.parse.failed"
        ? "JSON không hợp lệ"
        : err.message;

  res.status(status).json({ message });
}
