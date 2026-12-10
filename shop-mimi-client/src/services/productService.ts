import type { Product } from "../data/products";

type ApiProduct = Omit<Product, "image"> & {
  image?: string;
  image_url?: string | null;
};

export async function getProducts(): Promise<Product[]> {
  const res = await fetch("/api/products?limit=50");
  if (!res.ok) {
    throw new Error(`Không tải được danh sách sản phẩm (mã lỗi ${res.status})`);
  }

  const payload: { items: ApiProduct[] } | ApiProduct[] = await res.json();
  const products = Array.isArray(payload) ? payload : payload.items;
  return products.map(({ image, image_url, ...product }) => ({
    ...product,
    image: image ?? image_url ?? "",
  }));
}

export async function getProductById(id: number): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.id === id);
}