import type { Product } from "../data/products";

type ApiProduct = Omit<Product, "image"> & {
  image_url: string | null;
};

export async function getProducts(): Promise<Product[]> {
  const res = await fetch("/api/products");
  if (!res.ok) {
    throw new Error(`Không tải được danh sách sản phẩm (mã lỗi ${res.status})`);
  }

  const products: ApiProduct[] = await res.json();
  return products.map(({ image_url, ...product }) => ({
    ...product,
    image: image_url ?? "",
  }));
}

export async function getProductById(id: number): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.id === id);
}