USE shopmini;

INSERT INTO categories (name) VALUES
  ('Thời trang'),
  ('Điện tử'),
  ('Gia dụng'),
  ('Phụ kiện');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Áo thun basic', 150000, 'https://placehold.co/400x300?text=Ao+thun', 'Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.', 12, 1),
  ('Quần jean slim', 420000, 'https://placehold.co/400x300?text=Quan+jean', 'Quần jean co giãn nhẹ, ống đứng ôm vừa.', 5, 1),
  ('Tai nghe Bluetooth', 690000, 'https://placehold.co/400x300?text=Tai+nghe', 'Tai nghe không dây, pin 20 giờ, Bluetooth 5.3.', 0, 2),
  ('Bình giữ nhiệt 500ml', 185000, 'https://placehold.co/400x300?text=Binh+giu+nhiet', 'Bình giữ nhiệt tiện dụng, phù hợp mang theo hằng ngày.', 20, 3),
  ('Balo laptop 15 inch', 550000, 'https://placehold.co/400x300?text=Balo', 'Balo nhiều ngăn, có ngăn đựng laptop 15 inch.', 8, 4),
  ('Chuột không dây', 245000, 'https://placehold.co/400x300?text=Chuot', 'Chuột không dây nhỏ gọn, kết nối ổn định.', 15, 2),
  ('Áo khoác hoodie', 390000, 'https://placehold.co/400x300?text=Hoodie', 'Áo khoác hoodie nỉ mềm, giữ ấm tốt.', 10, 1),
  ('Váy công sở', 320000, 'https://placehold.co/400x300?text=Vay', 'Váy công sở thiết kế đơn giản, dễ phối đồ.', 7, 1),
  ('Bàn phím cơ', 890000, 'https://placehold.co/400x300?text=Ban+phim', 'Bàn phím cơ gõ êm, phù hợp làm việc và chơi game.', 6, 2),
  ('Đèn bàn LED', 220000, 'https://placehold.co/400x300?text=Den+ban', 'Đèn bàn LED tiết kiệm điện, có thể điều chỉnh độ sáng.', 11, 3),
  ('Túi tote canvas', 120000, 'https://placehold.co/400x300?text=Tui+tote', 'Túi tote canvas nhẹ, tiện dụng khi đi học và đi làm.', 18, 4),
  ('Ví da nam', 280000, 'https://placehold.co/400x300?text=Vi+da', 'Ví da bò thật, nhiều ngăn đựng thẻ.', 9, 4);
