export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Áo thun",
    category: "Thời trang",
    price: 150000,
    stock: 20,
    image: "/images/ao-thun.png.png",
  },
  {
    id: 2,
    name: "Bình giữ nhiệt",
    category: "Gia dụng",
    price: 220000,
    stock: 15,
    image: "/images/binh-giu-nhiet.png.png",
  },
  {
    id: 3,
    name: "Chuột không dây",
    category: "Công nghệ",
    price: 320000,
    stock: 10,
    image: "/images/chuot.png.png",
  },
  {
    id: 4,
    name: "Quần jean",
    category: "Thời trang",
    price: 450000,
    stock: 8,
    image: "/images/quan-jean.png.png",
  },
  {
    id: 5,
    name: "Balo",
    category: "Phụ kiện",
    price: 550000,
    stock: 5,
    image: "/images/balo.png.png",
  },
  {
    id: 6,
    name: "Tai nghe Bluetooth",
    category: "Công nghệ",
    price: 890000,
    stock: 0,
    image: "/images/tai-nghe.png.png",
  },
];