insert into public.categories (name)
values ('Thời trang'), ('Điện tử'), ('Gia dụng'), ('Phụ kiện')
on conflict (name) do nothing;

insert into public.products (
  name, price, image_url, description, stock, category_id
)
select seed.name, seed.price, seed.image_url, seed.description, seed.stock, category.id
from (
  values
    ('Áo thun basic', 150000, 'https://placehold.co/400x300?text=Ao+thun', 'Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.', 12, 'Thời trang'),
    ('Quần jean slim', 420000, 'https://placehold.co/400x300?text=Quan+jean', 'Quần jean co giãn nhẹ, ống đứng ôm vừa.', 5, 'Thời trang'),
    ('Tai nghe Bluetooth', 690000, 'https://placehold.co/400x300?text=Tai+nghe', 'Tai nghe không dây, pin 20 giờ, Bluetooth 5.3.', 0, 'Điện tử'),
    ('Bình giữ nhiệt 500ml', 185000, 'https://placehold.co/400x300?text=Binh+giu+nhiet', 'Bình giữ nhiệt tiện dụng, phù hợp mang theo hằng ngày.', 20, 'Gia dụng'),
    ('Balo laptop 15 inch', 550000, 'https://placehold.co/400x300?text=Balo', 'Balo nhiều ngăn, có ngăn đựng laptop 15 inch.', 8, 'Phụ kiện'),
    ('Chuột không dây', 245000, 'https://placehold.co/400x300?text=Chuot', 'Chuột không dây nhỏ gọn, kết nối ổn định.', 15, 'Điện tử'),
    ('Áo khoác gió', 390000, 'https://placehold.co/400x300?text=Ao+khoac+gio', 'Áo khoác gió nhẹ, phù hợp mặc hằng ngày.', 10, 'Thời trang'),
    ('Váy công sở', 320000, 'https://placehold.co/400x300?text=Vay', 'Váy công sở thiết kế đơn giản, dễ phối đồ.', 7, 'Thời trang'),
    ('Bàn phím cơ', 890000, 'https://placehold.co/400x300?text=Ban+phim', 'Bàn phím cơ gõ êm, phù hợp làm việc và chơi game.', 6, 'Điện tử'),
    ('Đèn bàn LED', 220000, 'https://placehold.co/400x300?text=Den+ban', 'Đèn bàn LED tiết kiệm điện, có thể điều chỉnh độ sáng.', 11, 'Gia dụng'),
    ('Túi tote canvas', 120000, 'https://placehold.co/400x300?text=Tui+tote', 'Túi tote canvas nhẹ, tiện dụng khi đi học và đi làm.', 18, 'Phụ kiện'),
    ('Ví da nam', 280000, 'https://placehold.co/400x300?text=Vi+da', 'Ví da bò thật, nhiều ngăn đựng thẻ.', 9, 'Phụ kiện')
) as seed(name, price, image_url, description, stock, category_name)
join public.categories as category on category.name = seed.category_name
where not exists (select 1 from public.products limit 1)
on conflict (name) do update
set price = excluded.price,
    image_url = excluded.image_url,
    description = excluded.description,
    stock = excluded.stock,
    category_id = excluded.category_id;
