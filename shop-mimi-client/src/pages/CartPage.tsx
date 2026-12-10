import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";
import { createOrder, type OrderReceipt } from "../services/orderService";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  async function handleOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const order = await createOrder({
        customerName,
        phone,
        address,
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          quantity,
        })),
      });
      clear();
      setReceipt(order);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Đặt hàng thất bại. Vui lòng thử lại.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <div className="container status order-success" role="status">
        <h2>Đặt hàng thành công!</h2>
        <p>Mã đơn hàng: <strong>#{receipt.id}</strong></p>
        <p>Tổng thanh toán: <strong>{formatPrice(receipt.total)}</strong></p>
        <p>Đơn hàng đã được lưu.</p>
        <Link className="btn order-continue" to="/">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container status">
        <p>Giỏ hàng đang trống.</p>
        <Link to="/">← Tiếp tục mua sắm</Link>
      </div>
    );
  }

  return (
    <div className="container" aria-busy={submitting}>
      <div className="cart-header">
        <h2 className="section-title">Giỏ hàng</h2>
        <button className="btn btn-danger" onClick={clear} disabled={submitting}>
          Xóa hết
        </button>
      </div>

      <table className="cart-table">
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th>Đơn giá</th>
            <th>Số lượng</th>
            <th>Thành tiền</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ product, quantity }) => (
            <tr key={product.id}>
              <td>
                <Link to={`/products/${product.id}`}>{product.name}</Link>
              </td>
              <td>{formatPrice(product.price)}</td>
              <td>
                <div className="qty">
                  <button
                    onClick={() => changeQuantity(product.id, quantity - 1)}
                    disabled={submitting}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => changeQuantity(product.id, quantity + 1)}
                    disabled={submitting || quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
              </td>
              <td>{formatPrice(product.price * quantity)}</td>
              <td>
                <button
                  className="link-btn"
                  onClick={() => remove(product.id)}
                  disabled={submitting}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-summary">
        <span>
          Tổng cộng: <strong>{formatPrice(total)}</strong>
        </span>
      </div>

      <form className="checkout-form" onSubmit={handleOrder}>
        <h3>Thông tin nhận hàng</h3>
        <label>
          Họ và tên
          <input
            autoComplete="name"
            maxLength={100}
            minLength={2}
            name="customerName"
            onChange={(event) => setCustomerName(event.target.value)}
            required
            value={customerName}
          />
        </label>
        <label>
          Số điện thoại
          <input
            autoComplete="tel"
            inputMode="numeric"
            maxLength={10}
            name="phone"
            onChange={(event) => setPhone(event.target.value)}
            pattern="0[0-9]{9}"
            placeholder="0912345678"
            required
            title="Số điện thoại gồm 10 số và bắt đầu bằng 0"
            value={phone}
          />
        </label>
        <label>
          Địa chỉ giao hàng
          <textarea
            autoComplete="street-address"
            maxLength={255}
            minLength={5}
            name="address"
            onChange={(event) => setAddress(event.target.value)}
            required
            rows={3}
            value={address}
          />
        </label>
        {error && (
          <p className="checkout-error" role="alert">
            {error}
          </p>
        )}
        <button className="btn checkout-submit" disabled={submitting} type="submit">
          {submitting ? "Đang lưu đơn hàng..." : "Xác nhận đặt hàng"}
        </button>
      </form>
    </div>
  );
}