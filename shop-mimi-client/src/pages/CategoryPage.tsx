import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";

export default function CategoryPage() {
  const { name } = useParams();
  const categoryName = name ? decodeURIComponent(name) : "";
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) =>
        setProducts(data.filter((p) => p.category === categoryName))
      )
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [categoryName]);

  if (loading) return <p className="container status">Đang tải sản phẩm...</p>;
  if (error) return <p className="container status error">{error}</p>;

  return (
    <div>
      <div className="container" style={{ marginTop: "1rem" }}>
        <Link to="/">← Về trang chủ</Link>
      </div>
      <ProductList title={`Danh mục: ${categoryName}`} items={products} />
    </div>
  );
}