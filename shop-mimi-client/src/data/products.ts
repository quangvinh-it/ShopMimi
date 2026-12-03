export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  description: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Áo thun",
    category: "Thời trang",
    price: 150000,
    stock: 20,
    image: "/images/ao-thun.png.png",
    description: "Áo thun cotton thoáng mát, dễ phối đồ và phù hợp mặc hàng ngày.",
  },
  {
    id: 2,
    name: "Bình giữ nhiệt",
    category: "Gia dụng",
    price: 220000,
    stock: 15,
    image: "/images/binh-giu-nhiet.png.png",
    description: "Bình giữ nhiệt tiện dụng, giúp giữ nóng hoặc lạnh đồ uống trong thời gian dài.",
  },
  {
    id: 3,
    name: "Chuột không dây",
    category: "Công nghệ",
    price: 320000,
    stock: 10,
    image: "/images/chuot.png.png",
    description: "Chuột không dây kết nối ổn định, thao tác chính xác và tiết kiệm pin.",
  },
  {
    id: 4,
    name: "Quần jean",
    category: "Thời trang",
    price: 450000,
    stock: 8,
    image: "/images/quan-jean.png.png",
    description: "Quần jean bền đẹp, form thoải mái và dễ dàng phối cùng nhiều trang phục.",
  },
  {
    id: 5,
    name: "Balo",
    category: "Phụ kiện",
    price: 550000,
    stock: 5,
    image: "/images/balo.png.png",
    description: "Balo nhiều ngăn, thiết kế gọn gàng và phù hợp cho học tập hoặc đi làm.",
  },
  {
    id: 6,
    name: "Tai nghe Bluetooth",
    category: "Công nghệ",
    price: 890000,
    stock: 0,
    image: "/images/tai-nghe.png.png",
    description: "Tai nghe Bluetooth với chất lượng âm thanh rõ ràng và kết nối thuận tiện.",
  },
];