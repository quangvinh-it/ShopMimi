// Lab 5 uses temporary in-memory data. Changes reset when the server restarts.
export const products = [
  {
    id: 1,
    name: "Áo thun basic",
    price: 150000,
    category: "Thời trang",
    stock: 12,
    image_url: "/images/ao-thun.png.png",
    description: "Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.",
  },
  {
    id: 2,
    name: "Quần jean slim",
    price: 420000,
    category: "Thời trang",
    stock: 5,
    image_url: "/images/quan-jean.png.png",
    description: "Quần jean co giãn nhẹ, ống đứng ôm vừa.",
  },
  {
    id: 3,
    name: "Tai nghe Bluetooth",
    price: 690000,
    category: "Điện tử",
    stock: 0,
    image_url: "/images/tai-nghe.png.png",
    description: "Tai nghe không dây, pin 20 giờ, Bluetooth 5.3.",
  },
  {
    id: 4,
    name: "Bình giữ nhiệt 500ml",
    price: 185000,
    category: "Gia dụng",
    stock: 20,
    image_url: "/images/binh-giu-nhiet.png.png",
    description: "Bình giữ nhiệt tiện dụng, phù hợp mang theo hằng ngày.",
  },
  {
    id: 5,
    name: "Balo laptop 15 inch",
    price: 550000,
    category: "Phụ kiện",
    stock: 8,
    image_url: "/images/balo.png.png",
    description: "Balo nhiều ngăn, có ngăn đựng laptop 15 inch.",
  },
  {
    id: 6,
    name: "Chuột không dây",
    price: 245000,
    category: "Điện tử",
    stock: 15,
    image_url: "/images/chuot.png.png",
    description: "Chuột không dây nhỏ gọn, kết nối ổn định.",
  },
];

let nextId = products.length + 1;

export function generateId() {
  return nextId++;
}
